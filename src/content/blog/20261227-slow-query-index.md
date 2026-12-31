---
title: EXPLAIN 明明走了索引，SQL 为什么还是慢？一次 2 秒接口的完整排查
description: 「有索引」不等于「索引有用」。从慢日志到 EXPLAIN ANALYZE，再到回表、排序和统计信息，把「走了索引却还是慢」拆成一套可以照着做的检查顺序。
pubDate: 2027-01-01T08:00:00+08:00
collection: DBA 手记
collectionDescription: 从五个线上现场出发，把执行计划、锁、复制、备份恢复与表膨胀一次讲清楚。
tags: [MySQL, 索引, 慢查询, EXPLAIN]
enableComments: true
---

周二下午四点，订单列表接口的 P95 从 80ms 涨到 2.1 秒。CPU 不高，连接数正常，慢日志里翻来覆去只有一条 SQL。

开发同学先开口：「这条 SQL 我看了，`EXPLAIN` 走索引了，`key = idx_status`。」

于是会议室的空气凝固了三秒——监控说数据库不忙，执行计划说走了索引，那这 2 秒到底花在哪儿了？

先给结论：**`EXPLAIN` 的 `key` 只回答「用了哪个索引」，不回答「这个索引帮你少读了多少行、少排了多少次序、少回了多少次表」。** 这篇就把这条慢 SQL 从头拆到尾，所有实验都可以在本地 MySQL 8.0 复现。

## 一、先别急着看 EXPLAIN，先看慢日志

排查慢查询的第一原则：先确定它真的是「执行慢」，而不是「等得久」。

慢日志至少要打开这几个参数：

```ini
[mysqld]
slow_query_log                = ON
slow_query_log_file           = /var/log/mysql/slow.log
long_query_time               = 0.5
log_slow_admin_statements     = ON
# MySQL 8.0.27+ 才有，旧版本叫 log_slow_slave_statements
log_slow_replica_statements   = ON
```

线上那条 SQL 在慢日志里长这样（格式经过裁剪）：

```text
# Query_time: 2.084120  Lock_time: 0.000135  Rows_sent: 20  Rows_examined: 100412
SET timestamp=1798684800;
SELECT id, user_id, amount
FROM orders
WHERE status = 'pending'
  AND created_at >= '2026-12-01'
ORDER BY created_at DESC
LIMIT 20;
```

真正扎眼的是两个数字：`Rows_sent: 20`，`Rows_examined: 100412`。为了拿 20 行，它读了十万行。而 `Lock_time` 只有 0.0001 秒，说明这次真的不是锁等待（如果是，那就是另一篇故事了）。

> 一个小习惯：`Lock_time` 占 `Query_time` 的比例很大时，先别优化 SQL，去查 `sys.innodb_lock_waits`，那是锁的问题。

## 二、造一张 500 万行的表，把问题复现出来

生产库不能乱试，我在测试库造了一张结构相同的表：

```sql
CREATE TABLE orders (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT UNSIGNED NOT NULL,
  status VARCHAR(16) NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  created_at DATETIME NOT NULL,
  KEY idx_status (status),
  KEY idx_user (user_id),
  KEY idx_created_at (created_at)
) ENGINE=InnoDB;
```

写入 500 万行。状态按比例分布：`pending` 只占 2%，`paid` 28%，`shipped` 50%，其余是 `cancelled`；`created_at` 分散在最近 240 天里：

```sql
SET SESSION cte_max_recursion_depth = 6000000;

INSERT INTO orders (user_id, status, amount, created_at)
WITH RECURSIVE seq(n) AS (
  SELECT 1
  UNION ALL
  SELECT n + 1 FROM seq WHERE n < 5000000
)
SELECT n % 200000,
       CASE
         WHEN n % 100 < 2  THEN 'pending'
         WHEN n % 100 < 30 THEN 'paid'
         WHEN n % 100 < 80 THEN 'shipped'
         ELSE 'cancelled'
       END,
       ROUND(1 + RAND() * 999, 2),
       NOW() - INTERVAL (n % 240) DAY
FROM seq;

ANALYZE TABLE orders;
```

然后执行那条线上 SQL：

```sql
EXPLAIN
SELECT id, user_id, amount
FROM orders
WHERE status = 'pending'
  AND created_at >= '2026-12-01'
ORDER BY created_at DESC
LIMIT 20;
```

| id | select_type | table | type | key | rows | filtered | Extra |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | SIMPLE | orders | ref | idx_status | 100412 | 3.33 | Using where; Using filesort |

这四个信息连起来读：

1. **`type = ref`、`key = idx_status`**：确实走了索引，但只是「按 `status = 'pending'` 找」。
2. **`rows = 100412`**：估算要扫描 10 万行。这张表约 2% 的数据是 `pending`，所以这个数字本身就是问题的起点。
3. **`filtered = 3.33`**：在索引过滤之后，只有约 3.33% 的行满足 `created_at >= '2026-12-01'`——因为 `created_at` 不在 `idx_status` 里，这个条件只能回表之后逐行判断。
4. **`Using filesort`**：`idx_status` 的最左列是 `status`，索引里同一状态的行按主键（`id`）排序，不按 `created_at` 排序，所以必须把满足条件的行读出来再排序。

换句话说，执行过程是：

- 走 `idx_status` 找到约 10 万条 `pending` 记录；
- 每一条都回表随机读一次，判断 `created_at`；
- 留下最近 31 天的约 1.3 万行；
- 对这 1.3 万行做 filesort，取前 20 行；
- 因为要 `SELECT id, user_id, amount`，回表还要再取 `amount` 等字段。

**索引是走了，但它只帮你解决了「status 等值」，剩下的过滤、排序、回表全压在服务层。** 这就是「有索引却慢」的典型形态。

## 三、EXPLAIN 是预测值，EXPLAIN ANALYZE 才是实测值

MySQL 8.0.18 以后可以直接看真实执行情况：

```sql
EXPLAIN ANALYZE
SELECT id, user_id, amount
FROM orders
WHERE status = 'pending'
  AND created_at >= '2026-12-01'
ORDER BY created_at DESC
LIMIT 20;
```

输出是一棵树（下面是结构节选，数字随机器变化）：

```text
-> Limit: 20 row(s)  (cost=... rows=20) (actual time=... rows=20 loops=1)
    -> Sort: orders.created_at DESC, limit input to 20 row(s)  (cost=... rows=...) (actual time=... rows=20 loops=1)
        -> Filter: ((orders.status = 'pending') and (orders.created_at >= '2026-12-01'))
           (cost=... rows=...) (actual time=... rows=...) (loops=1)
```

看三样东西就够了：

- **`actual time` 花在哪一层**：大头在 `Sort` 还是 `Filter`，还是回表相关的节点；
- **估算 `rows` 与 `actual rows` 差多少**：差 10 倍以内基本可信，差几十上百倍就是统计信息或数据分布的问题；
- **`loops`**：如果是嵌套循环里层，`actual time` 要乘以 loops 才是总量。

这条 SQL 的 `Sort` 节点是主要耗时点，`Using filesort` 不是「多了一步排序」，而是「把 1.3 万行读出来再排，而 LIMIT 20 本可以只读 20 行」。

## 四、改法：让一个索引同时解决过滤和排序

针对这条 SQL，正确的索引是 `(status, created_at)`：

```sql
ALTER TABLE orders ADD KEY idx_status_created (status, created_at);
```

再看执行计划：

```sql
EXPLAIN
SELECT id, user_id, amount
FROM orders
WHERE status = 'pending'
  AND created_at >= '2026-12-01'
ORDER BY created_at DESC
LIMIT 20;
```

变化很直接：

- `key` 变成 `idx_status_created`，`type` 是 `range`（等值列 `status` + 范围列 `created_at`）；
- `Extra` 里的 `Using filesort` 消失——索引里 `status` 相同的记录天然按 `created_at` 有序，倒序扫描就是 `ORDER BY created_at DESC`；
- 只要扫描到满足条件的前 20 行就可以停，回表次数从十万级降到个位数加几十。

为什么 `(status, created_at)` 比单独加 `idx_created_at` 好？因为查询条件是「等值 + 范围」：等值列在前，范围列在后，才能同时利用索引做过滤和排序。如果只建 `(created_at, status)`，范围列在前会让 `status` 无法参与索引的有序定位，优化器大概率还是另选索引再 filesort。

```sql
-- 这个索引对本查询的排序没有帮助，因为必须先按 created_at 范围扫描
ALTER TABLE orders ADD KEY idx_created_status (created_at, status);
```

记住这条经验：**索引不是「有几个列」的问题，而是「这些列在索引里按什么顺序排、查询能不能顺着它走」的问题。**

## 五、除了建错索引，「走了索引还是慢」还有这 5 种常见原因

### 1. 隐式类型转换，索引直接失效

```sql
-- phone 是 VARCHAR(20)，并且有索引 idx_phone
EXPLAIN SELECT * FROM users WHERE phone = 13800138000;   -- 字符串列和数字比较 → 全表扫描
EXPLAIN SELECT * FROM users WHERE phone = '13800138000'; -- 字符串比较 → 走 idx_phone
```

第一条会被 MySQL 改写成「先把 `phone` 转成数字再比较」，对列做了函数运算，自然用不上索引。同理还有：

```sql
-- 索引失效
WHERE DATE(created_at) = '2026-12-01'
-- 改成范围
WHERE created_at >= '2026-12-01' AND created_at < '2026-12-02'
```

联表查询时两张表的字符集或排序规则不一致（比如 `utf8mb4_general_ci` 对 `utf8mb4_0900_ai_ci`），也会导致被驱动表的索引用不上。

### 2. 索引区分度太低，优化器主动放弃它

如果一张表 99% 的行都是 `status = 'paid'`，查 `status = 'paid'` 时走索引再回表，还不如全表顺序扫描。`EXPLAIN` 会显示 `possible_keys` 里有这个索引，但 `key = NULL`。这时该做的是加更精确的复合索引，或者用直方图修正统计信息：

```sql
ANALYZE TABLE orders UPDATE HISTOGRAM ON status WITH 32 BUCKETS;
SELECT SCHEMA_NAME, TABLE_NAME, COLUMN_NAME, HISTOGRAM
FROM information_schema.COLUMN_STATISTICS
WHERE TABLE_NAME = 'orders';
```

直方图适用于数据分布倾斜、并且列上没有索引或索引区分度差的场景；用完后可以这样删除：

```sql
ANALYZE TABLE orders DROP HISTOGRAM ON status;
```

### 3. 统计信息不准，优化器选错索引

InnoDB 的统计信息默认是持久化存储的（`innodb_stats_persistent = ON`），大表在批量导入、大量增删之后，采样可能跟不上真实分布。三个检查动作：

```sql
SHOW INDEX FROM orders;          -- 看 Cardinality 是否离谱
ANALYZE TABLE orders;            -- 重新采样
EXPLAIN FORMAT=JSON SELECT ...;  -- 看 query_cost 与 chosen_range_scan
```

如果还看不出为什么选错，可以打开优化器追踪：

```sql
SET SESSION optimizer_trace = 'enabled=on';
SELECT id, user_id, amount
FROM orders
WHERE status = 'pending' AND created_at >= '2026-12-01'
ORDER BY created_at DESC
LIMIT 20;
SELECT TRACE FROM information_schema.OPTIMIZER_TRACE\G
SET SESSION optimizer_trace = 'enabled=off';
```

输出很长，重点看 `considered_execution_plans` 里每个候选计划的成本，以及最终为什么放弃某个索引。

### 4. 深分页：跑了索引，但白读了十万行

```sql
-- 慢：先扫描前 100020 行，再丢掉 100000 行
SELECT id, user_id, amount FROM orders ORDER BY id LIMIT 100000, 20;

-- 快：游标翻页，只扫描 20 行
SELECT id, user_id, amount FROM orders WHERE id > 100000 ORDER BY id LIMIT 20;
```

如果必须跳页，可以用延迟关联把回表推迟到最后 20 行：

```sql
SELECT o.id, o.user_id, o.amount
FROM orders o
JOIN (SELECT id FROM orders ORDER BY id LIMIT 100000, 20) t ON t.id = o.id
ORDER BY o.id;
```

### 5. 回表太多，随机 IO 比全表扫描还慢

二级索引只存索引列和主键。如果查询需要很多没在索引里的列，每一行都要回表读聚簇索引，这是随机 IO；读取量一大，顺序全表扫描反而更快。能覆盖查询字段时，尽量用覆盖索引：

```sql
-- 只需要 status 和 created_at 时，索引本身就能回答
SELECT status, created_at FROM orders
WHERE status = 'pending' AND created_at >= '2026-12-01'
ORDER BY created_at DESC LIMIT 20;
```

`Extra` 里出现 `Using index` 就表示不回表。想看真实读了多少行/页，可以对比执行前后的 Handler 统计：

```sql
SHOW SESSION STATUS LIKE 'Handler_read%';
```

`Handler_read_next` 是顺序读索引，`Handler_read_rnd_next` 是全表扫描，`Handler_read_rnd` 常和排序/回表相关。数字大不大，比「索引命中率」这类指标可靠得多。

## 六、顺便排除：不是 SQL 慢，是在等锁

如果 `EXPLAIN` 很漂亮、`EXPLAIN ANALYZE` 单独跑也很快，但线上就是慢，先怀疑锁和元数据等待：

```sql
-- 谁在等谁
SELECT * FROM sys.innodb_lock_waits\G

-- 当前持有锁的事务和语句
SELECT trx_id, trx_started, trx_state, trx_mysql_thread_id, trx_query
FROM information_schema.innodb_trx
ORDER BY trx_started;
```

`MySQL 8.0` 也可以直接看 `performance_schema.data_locks` 和 `data_lock_waits`。另外，DDL 引起的元数据锁等待、长事务、连接池耗尽，都会让一条本身很快的 SQL 在接口层面「变慢」。

## 七、把排查顺序固定下来

下次再遇到「有索引还是慢」，按这个顺序走，基本不会偏：

1. **看慢日志**：`Query_time` 和 `Lock_time` 分开看，先分清执行慢还是等待久；
2. **看数据量**：`Rows_examined` 与 `Rows_sent` 的差值，是索引利用率的最直观指标；
3. **看 `EXPLAIN`**：不只看 `key`，重点看 `type`、`rows`、`filtered`、`Extra`；
4. **看实测**：`EXPLAIN ANALYZE` 找真实耗时节点，比较估算行数与实际行数；
5. **看索引设计**：等值在前、范围在后、排序字段跟着走；能覆盖就覆盖，避免大量回表；
6. **看统计信息**：`ANALYZE TABLE`、直方图、`optimizer_trace`；
7. **最后排除锁**：`sys.innodb_lock_waits` 与 `information_schema.innodb_trx`。

改完之后，我用同一张表再压了一次这条 SQL，执行计划里的 `Using filesort` 消失，扫描行数从十万级降到几十行。但那次排查也留下了一个尾巴：慢日志里另一条 SQL 的 `Lock_time` 占了 99.8%。它没有走索引，一条 `UPDATE` 让整张表的写入都排起了队。

下一篇，我们就把这条 UPDATE 拆开看：**为什么一条没走索引的 UPDATE，会把整张表锁住？**

[下一篇：一条没走索引的 UPDATE，是怎么把整张表锁住的？](/blog/20261228-mysql-deadlock/)
