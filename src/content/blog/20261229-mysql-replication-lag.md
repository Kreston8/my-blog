---
title: 主从延迟显示 0，业务却读到了旧数据：MySQL 复制的 5 个假象
description: 监控说延迟是 0，客服说刚提交的工单没显示。从 Seconds_Behind_Source 的计算方式，到并行复制、提交顺序和读写分离，拆穿复制延迟最常见的五个假象。
pubDate: 2027-01-03T08:00:00+08:00
collection: DBA 手记
collectionDescription: 从五个线上现场出发，把执行计划、锁、复制、备份恢复与表膨胀一次讲清楚。
tags: [MySQL, 主从复制, 排障]
enableComments: true
---

客服反馈：客户刚提交的工单「有时候不显示」，刷新一下又出来了。开发查了接口日志，数据确实写成功了；DBA 打开监控面板，主从延迟那一栏是一条贴着 0 的直线。

「主从没问题，延迟是 0。」

这句话看起来无懈可击，直到你问一句：**这个 0 是怎么算出来的？**

先给结论：MySQL 自带的 `Seconds_Behind_Source` 只是一个估算值，它既不统计瞬时尖刺，也不代表副本真的紧跟源库。要判断业务会不会读到旧数据，得把它背后的复制流程和 5 个假象拆开看。

## 一、先把复制流程和三个位置记住

MySQL 的异步复制就四步：

1. **源库**把事务写进 binlog，dump 线程把 binlog 发给副本；
2. **副本的 IO 线程**接收并写入本地 relay log；
3. **副本的 SQL/apply 线程**（8.0 多线程复制下是多个 worker）读 relay log 并应用；
4. 应用完成后，副本才能查到新数据。

执行 `SHOW REPLICA STATUS\G`（8.0.22 之前是 `SHOW SLAVE STATUS\G`），先认准三组位置：

| 字段 | 属于谁 | 含义 |
| --- | --- | --- |
| `Source_Log_File` / `Read_Source_Log_Pos` | 副本 IO 线程 | 已经从源库读到哪个 binlog 位置 |
| `Relay_Source_Log_File` / `Exec_Source_Log_Pos` | 副本 SQL 线程 | 已经应用（执行）到哪个位置 |
| `Seconds_Behind_Source` | 估算值 | 当前应用的 event 时间戳与副本当前时间的差值 |

排查第一步永远是判断**谁落后**：

- `Read_Source_Log_Pos` 落后于源库当前位点 → IO 线程没拉过来（网络、源库 binlog 发送慢、大事务传输）；
- `Exec_Source_Log_Pos` 落后于 `Read_Source_Log_Pos` → 已经拉过来了但应用慢（副本磁盘、大事务、并行度、锁冲突）；
- 两边都跟上了，业务还是读到旧数据 → 问题不在复制本身，在读写分离和延迟尖刺。

## 二、假象一：Seconds_Behind_Source = 0，不等于没有延迟

`Seconds_Behind_Source` 的计算方式可以粗略理解为：

```text
副本当前时间戳 - 正在应用的 binlog event 里记录的时间戳
```

它有三个天然缺陷：

1. **两个 event 之间是空档**：副本应用完一个事务、等待下一个事务时，SQL 线程空闲，值就是 0；延迟尖刺可能只存在了 200ms，1 分钟采一次的监控根本看不到；
2. **IO 线程落后时它也可能显示 0**：只要 SQL 线程把 relay log 里现有的都回放完了，即使源库还有一大段 binlog 没传过来，`Seconds_Behind_Source` 同样可以是 0。真正落后的是 `Read_Source_Log_Pos`；
3. **它依赖源库时钟**：binlog event 的时间戳来自源库，主从时钟漂移会让这个差值失真。所有节点都应该跑同一个 NTP/chrony 源。

再说多线程复制（MTS）。MySQL 8.0.27 起，复制默认开启多线程：`replica_parallel_workers = 4`、`replica_parallel_type = LOGICAL_CLOCK`，并且 `replica_preserve_commit_order = ON`（8.0.26 及更早版本这几个默认值要手动设置）。`Seconds_Behind_Source` 在多线程下的含义也更模糊——它反映的是最后一个已提交事务的时间戳，而不是每个 worker 的真实状态。

所以：**监控只看 `Seconds_Behind_Source`，等于只看了一张平均分。**

## 三、假象二：开了并行复制，延迟就一定会降

并行复制不是「多个 worker 各干各的」那么简单。`LOGICAL_CLOCK` 按照源库的组提交信息判断哪些事务可以并行回放，而 `replica_preserve_commit_order = ON` 要求副本上的提交顺序与源库完全一致。

这带来一个容易被忽略的场景：

- 源库上一个大事务（比如一次删 200 万行、跑了 20 秒）正在提交；
- 副本的 worker 1 在回放它；
- 其他 worker 早已把后面的小事务执行完，但因为要遵守提交顺序，必须等 worker 1；界面上看起来「worker 都在忙」，但延迟在涨。

另外两个参数也影响并行度：

- **源库**：`binlog_transaction_dependency_tracking`。默认是 `COMMIT_ORDER`，只能按组提交划分并行；`binlog_format = ROW` 时可以尝试设为 `WRITESET`，让不冲突的事务不产生虚假依赖，副本并行度更高（需要评估源库 CPU 开销）；
- **副本**：`replica_parallel_workers`。4 个 worker 对写压力大的库不够就加到 8 或 16，但前提是源库事务本身有并行空间。

排查哪些 worker 在忙：

```sql
SELECT WORKER_ID, SERVICE_STATE, LAST_APPLIED_TRANSACTION, APPLYING_TRANSACTION
FROM performance_schema.replication_applier_status_by_worker;
```

如果每个 worker 都在等同一个大事务提交，就回到源库去找它。

## 四、假象三：源库没有问题，是副本自己慢

复制延迟不一定是「源库写太快」。副本上的这些动作都会让应用线程慢下来：

- **备份和统计任务**：白天跑 `xtrabackup`、大查询、`ANALYZE TABLE`，占满磁盘 IO；
- **副本上的只读查询**：大报表、全表扫描把 buffer pool 冲掉，apply 线程的写放大更慢；
- **刷盘策略与硬件**：副本磁盘比源库差，`innodb_flush_log_at_trx_commit = 1`、`sync_binlog = 1` 时每次提交都刷盘，写入压力大时延迟累积；
- **表结构差异**：从库少了索引、多了触发器，回放同一批 row event 成本完全不同。

一个很实际的建议：副本的硬件和参数不应该比源库「低配」，尤其是要承接读流量的副本。开给副本的只读连接也要有白名单和超时，别让一个大报表把复制线程饿死。

## 五、假象四：延迟很小，业务却读到了旧数据

这是「刚提交的工单不显示」最常见的版本。假设异步复制延迟只有 50ms：

1. 用户在 12:00:00.000 提交工单，请求被路由到源库，写入成功；
2. 页面立刻发起查询，负载均衡把它分到了副本；
3. 副本上的回放还差 30ms 没完成；
4. 查询返回「没有这条工单」，用户刷新一下又看到了。

在延迟监控上，这 30ms 连一个小尖刺都算不上；但对用户来说，就是「数据丢了」。

**这是读写分离的语义问题，不是复制参数问题。** 解决办法也不能只在数据库侧调参数：

- **写后读走源库**：同一用户刚写入后的 N 秒内（比如 3 秒），该用户的读请求强制走源库；或者由网关按「写后读标记」路由；
- **按 GTID 等副本追上**：MySQL 8.0 提供 `WAIT_FOR_EXECUTED_GTID_SET()`，副本可以等某个 GTID 集合应用完成再返回：

```sql
-- 在副本上执行，等待指定 GTID 集合应用完成，超时 1 秒
SELECT WAIT_FOR_EXECUTED_GTID_SET('3e11fa47-71ca-11e1-9e33-c80aa9429562:41001', 1);
```

  业务需要把「写成功后源库返回的 GTID」带到读请求上（例如放到会话上下文），代理或 DAO 层据此等待。
- **代理层延迟阈值**：比如 ProxySQL 给副本设置 `max_replication_lag`，超过阈值就把读流量切回源库。但要注意，它判断延迟用的仍是副本上报的数据，对于毫秒级尖刺依然无能为力；
- **半同步复制**只保证「至少一个副本收到并写入 relay log 才返回」，并不保证其他副本或后续读请求能立刻读到，所以它不能消除读写分离的旧读问题。

## 六、假象五：没有延迟，只是复制断了

`Replica_IO_Running` 或 `Replica_SQL_Running` 其中一个不是 `Yes` 时，复制已经停了。此时 `Seconds_Behind_Source` 可能显示 `NULL`，也可能因为线程状态显示成 0 或旧值，而业务还在往副本读数据——**读到的就是越来越旧的数据**。

线上必须监控：

```sql
SHOW REPLICA STATUS\G
-- 关注：
-- Replica_IO_Running: Yes
-- Replica_SQL_Running: Yes
-- Last_IO_Error / Last_SQL_Error 是否为空
-- Relay_Log_Space 是否持续增长
```

常见的「复制悄悄停了」：主键冲突（1062）、更新找不到记录（1032）、从库磁盘满、GTID 不一致、alter 时副本没跟上。应用层可以做兜底，但第一时间能发现问题的，只有监控和告警。

## 七、要拿什么样的延迟数据才可信？

推荐用 **pt-heartbeat** 做一把「外部标尺」：源库上按固定间隔往一张心跳表写入当前时间戳，心跳表会通过 binlog 复制到副本；在副本上读取该时间戳与当前时间的差值，就是真实延迟。它不依赖 `Seconds_Behind_Source`，也能捕捉瞬时尖刺。

```bash
# 1) 在源库创建心跳表并持续写入（每秒 10 次）
pt-heartbeat --user=monitor --password='***' --host=source \
  --database=percona --create-table --update --interval=0.1 --daemonize

# 2) 在副本上持续观测延迟，输出历史日志
pt-heartbeat --user=monitor --password='***' --host=replica1 \
  --database=percona --monitor --interval=0.1 --log=/var/log/pt-heartbeat-replica1.log
```

观察一段时间后，你会发现：`Seconds_Behind_Source` 一直贴着 0，而 pt-heartbeat 偶尔会跳到 1 到 2 秒。正是这些尖刺在制造「偶尔读到旧数据」的工单。

监控告警建议同时满足三个条件才算故障：

1. 高精度延迟（pt-heartbeat）持续超过阈值，比如连续 3 个采样点超过 3 秒；
2. 副本线程状态正常，排除「复制断了」；
3. 业务侧有实际读流量落在该副本上。

## 八、排查复制延迟的顺序（可收藏）

1. **先确认复制是否在跑**：`SHOW REPLICA STATUS` 里的两个 `Running` 和错误字段；
2. **再确认谁落后**：`Read_Source_Log_Pos` 对比源库位点，`Exec_Source_Log_Pos` 对比 `Read_Source_Log_Pos`；
3. **拿真实延迟**：pt-heartbeat 或亚秒级监控，别只看 `Seconds_Behind_Source`；
4. **找大事务**：源库上查 `information_schema.innodb_trx`，按 `trx_rows_modified` 排序，看有没有跑了几十秒的写事务；
5. **看并行复制状态**：`replication_applier_status_by_worker` 里哪个 worker 在等；
6. **看副本负载**：备份、大查询、磁盘 IO、buffer pool 命中率；
7. **最后才调参数**：`replica_parallel_workers`、`replica_preserve_commit_order`、`binlog_transaction_dependency_tracking`，以及副本刷盘策略要结合数据安全性评估，不要为了延迟把 `sync_binlog` 和双 1 关掉。

那次工单问题最后并不是靠调参数解决的：源库把批量 `UPDATE` 拆成了小批次，副本的备份挪到了低峰，前端把「提交成功后的 3 秒内」的详情查询固定路由到了源库。监控面板上依然偶尔看到几毫秒的尖刺，但用户再也没有遇到过「提交了却不显示」。

复制延迟可以慢慢追，数据删了却追不回来。下一篇我们做一次大多数 DBA 都不想真用到、但必须练过一遍的演练：**用 xtrabackup + binlog 把数据库恢复到误操作之前**。

[下一篇：备份成功不等于能恢复：一次 xtrabackup + binlog 的 PITR 演练，我踩了 5 个坑](/blog/20261230-mysql-pitr-drill/)
