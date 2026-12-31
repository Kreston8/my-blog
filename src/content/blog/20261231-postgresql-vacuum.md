---
title: PostgreSQL 删了 1000 万行，表反而变大了：VACUUM 到底在做什么？
description: 在 PostgreSQL 里，DELETE 只是给行打了个「死亡标记」。从 MVCC 的死元组、autovacuum 的触发阈值，到长事务和复制槽如何卡住回收，把表膨胀这件事一次讲清。
pubDate: 2027-01-05T08:30:00+08:00
collection: DBA 手记
collectionDescription: 从五个线上现场出发，把执行计划、锁、复制、备份恢复与表膨胀一次讲清楚。
tags: [PostgreSQL, VACUUM, MVCC, 表膨胀]
enableComments: true
---

一张 400GB 的 PostgreSQL 日志表，业务按保留 90 天的规则清理数据。某天 DBA 做了一次性大清理：

```sql
DELETE FROM events WHERE created_at < now() - interval '90 days';
-- 影响 1000 万行，耗时 6 分钟
```

一周后，监控报警：表大小没有变小，反而比清理前还多了 8GB；查询也变慢了。开发一脸疑惑：「数据不是删了吗？为什么表还变大了？」

先给结论：**在 PostgreSQL 里，`DELETE` 只是把行标记为「对当前及之后的事务不可见」，真正回收空间的是 `VACUUM`。而 `VACUUM` 能不能回收、什么时候回收，取决于还有没有事务或复制槽需要这些旧版本。** 表变大，往往是「死元组没被干掉，新数据又在后面接着长」。

## 一、MVCC：为什么删了不等于没了

PostgreSQL 的 MVCC（多版本并发控制）通过保留行的多个版本来实现「读不阻塞写、写不阻塞读」：

- 每一行有一个创建事务 `xmin` 和一个删除/更新事务 `xmax`；
- `UPDATE` 在 PostgreSQL 里**不是原地修改**，而是写一个新版本，把旧版本标为已删除；
- `DELETE` 只是把旧版本标记为已删除；
- 其他事务的快照如果还需要看到旧版本，旧版本就必须留着。

所以删掉的 1000 万行变成了 1000 万个**死元组（dead tuple）**，仍然占着磁盘页面。`VACUUM` 的职责，就是找出那些「对任何事务都不再可见」的死元组，把它们的空间标记为可复用。

这里要分清两件事：

| 操作 | 能做什么 | 不能做什么 |
| --- | --- | --- |
| `DELETE` | 把行标记为不可见 | 不释放磁盘空间 |
| 普通 `VACUUM` | 清理死元组，空间留给**同一张表**复用；可截断文件末尾的空页 | 通常不会把中间的空洞还给操作系统 |
| `VACUUM FULL` | 重写整张表，把空间还给操作系统 | 持有 `ACCESS EXCLUSIVE` 锁，阻塞所有读写，需要额外磁盘空间 |
| `pg_repack` | 在线重建表，接近 `VACUUM FULL` 的效果 | 需要安装扩展，过程中有短暂锁表 |

一张表如果不断插入、删除、更新，而清理又跟不上，就会形成「后半段写新数据、前半段全是空洞」的形态，体积自然下不去。

## 二、先做一个小实验，看 VACUUM 到底改变了什么

```sql
CREATE TABLE events_demo (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  payload text,
  created_at timestamptz DEFAULT now()
);

INSERT INTO events_demo (payload)
SELECT repeat('x', 200) FROM generate_series(1, 1000000);

SELECT pg_size_pretty(pg_total_relation_size('events_demo')) AS size_before;
```

假设这时表大约是 260MB。接着删掉一半：

```sql
DELETE FROM events_demo WHERE id <= 500000;

SELECT pg_size_pretty(pg_total_relation_size('events_demo')) AS size_after_delete;
SELECT n_live_tup, n_dead_tup, last_autovacuum, autovacuum_count
FROM pg_stat_user_tables
WHERE relname = 'events_demo';
```

你会看到：

- 表大小几乎不变；
- `n_dead_tup` 涨到约 50 万；
- `last_autovacuum` 可能还没动静。

执行一次普通 `VACUUM`：

```sql
VACUUM (VERBOSE) events_demo;
```

`VERBOSE` 的输出里会打印清理了多少死元组、有多少页面被截断。清理完再看表大小，一般情况下**几乎不会变小**——因为空间只是被标记为可复用，文件还在。想确认到底有多少空闲空间，用 `pgstattuple`：

```sql
CREATE EXTENSION IF NOT EXISTS pgstattuple;

SELECT
  tuple_count,
  dead_tuple_count,
  round(dead_tuple_percent::numeric, 2) AS dead_pct,
  round(free_percent::numeric, 2) AS free_pct
FROM pgstattuple('events_demo');
```

`free_percent` 就是表里可以复用但还没用的空间比例。当 `free_pct` 很高而 `dead_tuple_count` 很低时，说明 `VACUUM` 已经清理过了，空间只是没还给操作系统——这是正常现象，不是故障。

## 三、Autovacuum 为什么没来救场？

PostgreSQL 的 autovacuum 默认按「比例 + 绝对值」触发：

- `autovacuum_vacuum_threshold = 50`：死元组超过 50 行；
- `autovacuum_vacuum_scale_factor = 0.2`：并且死元组超过表行数的 20%。

两个条件都满足才会触发。对一张 1 亿行的表来说，这意味着要积累 **2000 万个死元组** 才会自动清理一次。对日志表这种「一次删 1000 万行」的场景，删除期间表还在持续写入，死元组越攒越多，autovacuum 可能迟迟不启动，或者启动了也要跑很久。

大表应该改成按固定行数触发，而不是按比例：

```sql
ALTER TABLE events SET (
  autovacuum_vacuum_scale_factor = 0.0,
  autovacuum_vacuum_threshold = 50000,
  autovacuum_analyze_scale_factor = 0.0,
  autovacuum_analyze_threshold = 50000
);
```

这样只要积累 5 万个死元组就会清理，频率高了，但每次工作量小、时间短，对 IO 的冲击反而更容易预测。也可以只对单张表设参数，不影响其他表。

除了阈值，还有几类「卡住 autovacuum」的原因需要会看。

## 四、谁拦住了 VACUUM？三张系统视图 + 两个隐藏角色

### 1. 长事务和空闲事务

`VACUUM` 只能清理「对最新快照也可见不到」的版本。如果一个事务开了很久还没提交（甚至只是一直挂着 `idle in transaction`），它持有的旧快照就要求保留旧版本。查谁在拖后腿：

```sql
SELECT
  pid,
  state,
  xact_start,
  age(backend_xmin) AS xmin_age,
  left(query, 80) AS query
FROM pg_stat_activity
WHERE backend_xmin IS NOT NULL
ORDER BY age(backend_xmin) DESC NULLS LAST;
```

`backend_xmin` 是很老的 xid 时，它后面的所有死元组都清不掉。线上最好给应用加兜底参数：

```sql
-- 单个事务最长执行 30 分钟，空闲事务 5 分钟自动断开
ALTER ROLE app_user SET statement_timeout = '30min';
ALTER ROLE app_user SET idle_in_transaction_session_timeout = '5min';
```

### 2. 复制槽（Replication Slot）

逻辑复制、物理复制槽如果没有 consumer 在消费，或者长时间没确认进度，`pg_replication_slots.xmin` / `catalog_xmin` 会把数据库的清理水位钉住：

```sql
SELECT slot_name, slot_type, active, xmin, catalog_xmin
FROM pg_replication_slots;
```

如果看到一个 `active = false` 的槽，而 `xmin` 很老，恭喜你，表膨胀的元凶就是它。确认没用之后删除：

```sql
SELECT pg_drop_replication_slot('slot_name');
```

### 3. 备库反馈（hot_standby_feedback）

主库的 `pg_stat_replication.backend_xmin` 会受备库 `hot_standby_feedback` 的影响。开启它之后，备库会告诉主库「我需要这些旧版本」，主库就得替备库留着。如果备库上有一个跑了几小时的报表查询，主库上的死元组可能一直清不掉。这是备库延迟和主库膨胀之间的经典取舍。

### 4. 两阶段提交与未结束的事务

```sql
SELECT * FROM pg_prepared_xacts;
```

如果准备事务一直没提交或回滚，也会卡住真空水位。不需要 2PC 的应用建议保持 `max_prepared_transactions = 0`（这是默认值）。

## 五、VACUUM 的各种形态，别用错

| 写法 | 锁 | 并发性 | 适用场景 |
| --- | --- | --- | --- |
| `VACUUM` | `SHARE UPDATE EXCLUSIVE`（不阻塞读写） | 可与 DML 并发 | 日常清理，绝大多数场景 |
| `VACUUM (ANALYZE)` | 同上 | 并发 | 清理后顺便更新统计信息 |
| `VACUUM FULL` | `ACCESS EXCLUSIVE` | 阻塞所有读写 | 小表快速收缩，或紧急处理极端膨胀 |
| `CLUSTER` | `ACCESS EXCLUSIVE` | 阻塞读写 | 按索引重排物理顺序，顺便重建 |
| `pg_repack` | 短暂 `ACCESS EXCLUSIVE` | 在线重建 | 大表在线去膨胀，需要扩展和额外空间 |

几点容易踩的坑：

- **`VACUUM` 不能在事务块里执行**：`BEGIN; VACUUM; COMMIT;` 会报错；
- **`VACUUM FULL` 需要大约一张表大小的可用磁盘空间**，并且在执行期间业务写入全部阻塞，生产大表慎用；
- **普通 `VACUUM` 不会让表变小很多**，它只是把空间变成可复用；如果想真正把空间还给操作系统，只能重建表；
- 日志表、事件表这类「按时间清理」的表，最好的办法其实是**按时间分区**，清理时直接 `DROP PARTITION` 或 `DETACH PARTITION`，完全绕过大量 DELETE 和 VACUUM。

## 六、一个和膨胀相关的细节：HOT 更新与 fillfactor

PostgreSQL 的 `UPDATE` 默认会写一个新版本。如果满足两个条件，它可以走 **HOT（Heap-Only Tuple）** 更新：

1. 被更新的列上没有索引；
2. 所在的页面有足够空闲空间放下新版本。

HOT 更新的新版本留在同一个页面，不需要改动索引，旧版本也能被更高效地 prune。但新表默认 `fillfactor = 100`，页面是满的，几乎没有 HOT 的空间。对于更新频繁、又不想让索引跟着膨胀的表，可以适当降低：

```sql
ALTER TABLE events SET (fillfactor = 80);
-- fillfactor 只影响新写入/重写的页面，已有数据需要 VACUUM FULL 或 pg_repack 才会生效
```

想知道 HOT 命中率，看 `pg_stat_user_tables` 里的 `n_tup_upd` 与 `n_tup_hot_upd`：

```sql
SELECT n_tup_upd, n_tup_hot_upd,
       round(n_tup_hot_upd::numeric / NULLIF(n_tup_upd, 0), 3) AS hot_ratio
FROM pg_stat_user_tables
WHERE relname = 'events';
```

`hot_ratio` 很低而更新很多时，值得检查是不是更新了带索引的列，或者 `fillfactor` 留得太满。

## 七、怎么监控：盯这几个数字

```sql
-- 1) 表级死元组与最近 autovacuum 时间
SELECT relname, n_live_tup, n_dead_tup, last_autovacuum, autovacuum_count
FROM pg_stat_user_tables
ORDER BY n_dead_tup DESC
LIMIT 10;

-- 2) autovacuum 正在干什么、跑到哪了
SELECT pid, relid::regclass AS table_name, phase,
       heap_blks_total, heap_blks_scanned, heap_blks_vacuumed
FROM pg_stat_progress_vacuum;

-- 3) 冻结年龄，防事务 ID 回卷
SELECT datname, age(datfrozenxid) AS xid_age
FROM pg_database
ORDER BY xid_age DESC;
```

对应的告警建议：

- 表死元组占比超过阈值（例如 20%）持续 30 分钟；
- `age(datfrozenxid)` 接近 `autovacuum_freeze_max_age`（默认 2 亿）时提前预警，别等数据库报「must be vacuumed within N transactions」；
- `pg_stat_progress_vacuum` 显示某个 autovacuum 跑了几个小时还没结束；
- `pg_replication_slots` 中出现 `active = false` 且 `xmin` 很老的槽；
- 存在超过 30 分钟的 `idle in transaction` 会话。

## 八、回到那张 400GB 的表

演练结束前，我们回到开头的 `events` 表。处理方式分三步：

1. **止血**：先删掉一个已经废弃、`active = false` 的逻辑复制槽——`xmin` 水位终于开始前进；再给 `events` 设置固定的 autovacuum 阈值；对业务低峰执行 `VACUUM (ANALYZE) events`，空间变为可复用，写入不再持续推高文件末尾；
2. **收缩**：`pg_repack` 在线重建一次，把 400GB 里约 90GB 的空洞还给操作系统；
3. **治本**：按 `created_at` 改为按月分区，保留 3 个月，旧分区直接 `DROP TABLE`，不再一次性 `DELETE` 1000 万行；把「复制槽不活跃」和「长事务」纳入告警。

一周后，表的大小回到了合理区间，清理任务从 6 分钟的 DELETE 和漫长的 autovacuum，变成了几秒钟的 `DROP TABLE`。

PostgreSQL 的空间管理哲学和 InnoDB 完全不同：**InnoDB 的表空间由 undo/redo 和 purge 线程异步清理，而 PostgreSQL 把回收旧版本的责任明确交给了 VACUUM。** 理解了这一点，再看到「删了数据表反而变大」，就不会慌了。

---

**DBA 手记系列**

1. [EXPLAIN 明明走了索引，SQL 为什么还是慢？](/blog/20261227-slow-query-index/)
2. [一条没走索引的 UPDATE，是怎么把整张表锁住的？](/blog/20261228-mysql-deadlock/)
3. [主从延迟显示 0，业务却读到了旧数据：MySQL 复制的 5 个假象](/blog/20261229-mysql-replication-lag/)
4. [备份成功不等于能恢复：一次 xtrabackup + binlog 的 PITR 演练，我踩了 5 个坑](/blog/20261230-mysql-pitr-drill/)
5. PostgreSQL 删了 1000 万行，表反而变大了：VACUUM 到底在做什么？（本篇）

如果这五篇能帮你少加一次班，或者下次排查时少走一点弯路，这个系列就没白写。
