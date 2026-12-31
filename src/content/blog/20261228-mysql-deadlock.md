---
title: 一条没走索引的 UPDATE，是怎么把整张表锁住的？
description: InnoDB 没有表锁？那是没遇到全表扫描的 UPDATE。从 performance_schema 的锁等待现场出发，看懂记录锁、间隙锁、临键锁，以及死锁日志该怎么读、怎么防。
pubDate: 2027-01-02T08:30:00+08:00
collection: DBA 手记
collectionDescription: 从五个线上现场出发，把执行计划、锁、复制、备份恢复与表膨胀一次讲清楚。
tags: [MySQL, InnoDB, 死锁, 锁]
enableComments: true
---

凌晨 00:07，工单系统的「批量提醒」任务开始跑。SQL 只有一句，看起来人畜无害：

```sql
UPDATE work_orders
SET last_notified_at = NOW()
WHERE status = 'pending';
```

它跑了 42 秒。几乎在同一时间，客服后台「只改一行」的 UPDATE 开始超时，新工单插不进去，连接池被打满。值班群里有人问：「InnoDB 不是行锁吗？怎么像把整张表锁了？」

先给结论：**InnoDB 确实锁的是行，但「行锁」是加在索引记录上的。WHERE 条件用不上索引时，它只能扫完整棵聚簇索引，扫到哪、锁到哪——从效果看，和锁表没有区别。** 更麻烦的是，两条都走了索引的 UPDATE，也可能因为加锁顺序相反，把彼此锁死。

## 一、InnoDB 锁的是索引记录，不是「行号」

这是理解后面所有现象的前提：

- InnoDB 的表数据本身就是聚簇索引，二级索引的叶子节点存的是「二级索引列 + 主键」。
- 加锁加在**索引记录**上。如果 SQL 能通过索引快速定位到少数几条记录，就只锁这几条。
- 如果 SQL 用不上索引，优化器只能全表扫描聚簇索引，InnoDB 在扫描过程中就会对读到的记录加锁。
- 在默认的 `REPEATABLE READ` 隔离级别下，除记录锁外还会加**间隙锁**，锁住索引记录之间的区间，防止别的事务在区间里插入。

所以「UPDATE 没走索引」的后果不是「多读了几行」，而是「读过的行都锁上、行与行之间的空隙也锁上」。业务侧的体感就是：**更新卡住、插入卡住、连接堆积**。

## 二、用一张五行的表把现场复现

先建一张小表，默认隔离级别下操作：

```sql
CREATE TABLE work_orders (
  id INT PRIMARY KEY,
  status VARCHAR(16) NOT NULL,
  note VARCHAR(100) DEFAULT NULL,
  KEY idx_status (status)
) ENGINE=InnoDB;

INSERT INTO work_orders VALUES
  (1, 'pending', ''),
  (2, 'pending', ''),
  (3, 'paid', ''),
  (4, 'cancelled', ''),
  (5, 'paid', '');
```

为了模拟「`status` 上没有索引」的线上情况，我们把二级索引删掉：

```sql
ALTER TABLE work_orders DROP INDEX idx_status;
```

### 会话 A：执行没走索引的 UPDATE，先不提交

```sql
-- 会话 A
BEGIN;
UPDATE work_orders SET note = 'notify' WHERE status = 'pending';
-- 这里不要 COMMIT
```

`EXPLAIN` 会告诉你 `type = ALL`、`key = NULL`：全表扫描。

### 会话 B：只改一行，却被卡住

```sql
-- 会话 B
BEGIN;
UPDATE work_orders SET note = 'x' WHERE id = 5;
-- 一直卡在 Waiting for ... lock
```

`id = 5` 是主键点查，条件本身和 `pending` 毫无关系，但它照样被卡住。原因很简单：会话 A 在扫聚簇索引时已经经过了 `id = 5` 这条记录，并给它加上了锁。

此时再开一个会话 C，插入一条新记录：

```sql
-- 会话 C
INSERT INTO work_orders VALUES (6, 'pending', '');
-- 卡住：被间隙锁挡住
```

### 看看数据库里到底有哪些锁

在会话 B、C 还卡着的时候，从另一个窗口查：

```sql
SELECT * FROM sys.innodb_lock_waits\G
```

`sys.innodb_lock_waits` 会把「谁在等、谁在挡」列得很清楚。想看具体的锁类型和锁住的范围，查 `performance_schema.data_locks`：

```sql
SELECT
  ENGINE_TRANSACTION_ID AS trx_id,
  OBJECT_NAME AS tbl,
  INDEX_NAME AS idx,
  LOCK_TYPE,
  LOCK_MODE,
  LOCK_DATA
FROM performance_schema.data_locks
ORDER BY trx_id, INDEX_NAME;
```

你会看到会话 A 持有大量 `X` 记录锁，以及 `X locks gap before rec` 之类的间隙锁——这就是「表像被锁住」的真相。

## 三、换个隔离级别会好吗？

把会话切到 `READ COMMITTED` 再看同样的实验：

- 间隙锁基本消失（只有外键检查、唯一键冲突检查等少数场景会用到）；
- `UPDATE` 采用半一致读，不匹配 WHERE 条件的行锁会被提前释放；
- **但全表扫描依然在发生，匹配的行的锁依然要等到事务提交。** 如果线上的批量任务要改几万行、跑 40 秒，那 40 秒内这些行和它们的扫描路径仍然是阻塞的。

因此 `READ COMMITTED` + `binlog_format = ROW` 能减少间隙锁带来的额外阻塞和一部分死锁，但它**不是**没走索引的救命稻草。该加的索引、该拆的批次，一个都省不了。

## 四、都走主键了，为什么还会死锁？

第二个经典现场更让人困惑：两条 SQL 的 `EXPLAIN` 都漂亮，`type = const`，锁也最少，可系统还是每天报死锁。

```sql
CREATE TABLE accounts (
  id INT PRIMARY KEY,
  balance DECIMAL(12,2) NOT NULL
) ENGINE=InnoDB;

INSERT INTO accounts VALUES (1, 1000), (2, 1000);
```

两个转账请求同时进来：

```sql
-- 会话 A：先锁 1，再锁 2
BEGIN;
UPDATE accounts SET balance = balance - 100 WHERE id = 1;
UPDATE accounts SET balance = balance + 100 WHERE id = 2;
COMMIT;

-- 会话 B：先锁 2，再锁 1
BEGIN;
UPDATE accounts SET balance = balance - 100 WHERE id = 2;
UPDATE accounts SET balance = balance + 100 WHERE id = 1;
COMMIT;
```

执行顺序变成这样：

1. A 拿到 `id = 1` 的锁，B 拿到 `id = 2` 的锁；
2. A 想拿 `id = 2`，等 B；B 想拿 `id = 1`，等 A；
3. 循环等待形成，InnoDB 的等待图检测到环，立刻回滚其中一个代价较小的事务，抛出：

```text
ERROR 1213 (40001): Deadlock found when trying to get lock;
try restarting transaction
```

**死锁不是 bug，是并发系统里锁互相等待的必然产物；InnoDB 能做的就是尽快发现、选一个事务回滚。** 应用要做的，是让死锁尽量少发生，并且发生之后能自动重试。

## 五、死锁日志怎么读：以 InnoDB 自己记的为准

`SHOW ENGINE INNODB STATUS\G` 里的 `LATEST DETECTED DEADLOCK` 段落只保留最近一次死锁。想看全量，可以打开：

```sql
SET GLOBAL innodb_print_all_deadlocks = ON;
```

打开后每次死锁都会写进 MySQL 错误日志。日志很长，只需要抓这几个关键点：

```text
------------------------
LATEST DETECTED DEADLOCK
------------------------
*** (1) TRANSACTION:
TRANSACTION 42135, ACTIVE 0 sec starting index read
...
UPDATE accounts SET balance = balance - 100 WHERE id = 2

*** (1) HOLDS THE LOCK(S):
RECORD LOCKS ... index PRIMARY of table `shop`.`accounts`
lock_mode X locks rec but not gap
Record lock, heap no 2 PHYSICAL RECORD: n_fields 4 ...

*** (1) WAITING FOR THIS LOCK TO BE GRANTED:
RECORD LOCKS ... index PRIMARY of table `shop`.`accounts`
lock_mode X locks rec but not gap

*** (2) TRANSACTION:
TRANSACTION 42134, ACTIVE 0 sec starting index read
...
UPDATE accounts SET balance = balance - 100 WHERE id = 1

*** (2) HOLDS THE LOCK(S):
RECORD LOCKS ... lock_mode X locks rec but not gap

*** (2) WAITING FOR THIS LOCK TO BE GRANTED:
RECORD LOCKS ... lock_mode X locks rec but not gap

*** WE ROLL BACK TRANSACTION (2)
```

读法固定为四步：

1. **两段 `TRANSACTION` 的 SQL 分别是什么**——找到业务代码里对应的调用顺序；
2. **各自 `HOLDS THE LOCK(S)` 持有什么锁**——`lock_mode X locks rec but not gap` 是记录锁，`X locks gap before rec` 是间隙锁，`X` 表示排他；
3. **`WAITING FOR THIS LOCK TO BE GRANTED` 在等哪把锁**——和对方持有的锁对照，就能画出等待环；
4. **`WE ROLL BACK TRANSACTION`**——谁代价小回滚谁；`ACTIVE 0 sec` 说明事务本身很短，死锁往往来自并发顺序，而不是长事务。

### 锁模式速查

| 日志里的写法 | 含义 | 典型触发 |
| --- | --- | --- |
| `X locks rec but not gap` | 记录锁 | 唯一索引等值命中、主键点查 |
| `X locks gap before rec` | 间隙锁 | RR 下范围扫描、删除不存在的记录 |
| `X`（next-key） | 临键锁 = 记录锁 + 前方间隙 | RR 下普通索引范围查询/更新 |
| `S` | 共享锁 | `SELECT ... FOR SHARE` 等 |

一个常见误区：**「唯一索引等值查询只加记录锁」只在记录存在时成立**。如果 `WHERE id = 999` 查不到，InnoDB 仍需要对它落点的间隙加锁，防止别的事务插入这条记录。两个事务各自「删一条不存在的记录、再插入同一条」，就可能在临键锁/间隙锁上互相等待，形成死锁；这也是很多「明明只有一条 SQL」的死锁来源。

## 六、线上怎么止血，事后怎么根治

### 止血：先让业务活下来

1. 用 `sys.innodb_lock_waits`、`information_schema.innodb_trx` 找到阻塞源头；
2. 优先 `KILL` 掉那个跑了几十秒的批量事务，而不是一堆被挡住的短事务；
3. 检查连接池上限与 `innodb_lock_wait_timeout`（默认 50 秒）：这个值只是兜底上限，不是解决方案，但可以避免请求无限期挂着；
4. 确认没有长事务挂在应用侧（`idle in transaction` 的会话同样持有锁）。

### 根治：让锁的范围和时长都小下来

**第一，把索引补上。** 这是最划算的一步。批量按 `status` 更新，就给 `status` 建索引；有等值 + 范围 + 排序条件时，建复合索引，让一次任务只锁到目标行。

```sql
ALTER TABLE work_orders ADD KEY idx_status_notified (status, last_notified_at);
```

**第二，把大事务拆成小批次。** 不要一条 UPDATE 改 50 万行，改成按主键区间循环，每批 500 到 1000 行，提交后稍等再继续：

```sql
-- 每一轮只处理 1000 行，循环执行
UPDATE work_orders
SET last_notified_at = NOW()
WHERE status = 'pending'
  AND id > ?      -- 上一批最大的 id
ORDER BY id
LIMIT 1000;
```

配合主键游标挑出待更新 id，再按主键去更新，锁住的行数可控，失败也能断点续跑。

**第三，统一加锁顺序。** 转账、扣库存、批量处理订单时，先按主键排序再逐个操作；或者把多行更新一条 SQL 搞定，让数据库自己决定顺序：

```sql
-- 按 id 升序更新，避免两个事务一正一反
UPDATE accounts
SET balance = balance + CASE id WHEN 1 THEN -100 WHEN 2 THEN 100 END
WHERE id IN (1, 2)
ORDER BY id;
```

**第四，缩短事务，把 RPC 移出事务。** 事务里做「查库存 → 调第三方支付 → 写订单 → 发消息」是最容易死锁和长阻塞的写法。事务只包数据库写入，网络调用放到事务外。

**第五，给死锁加重试。** 1213 是死锁，1205 是锁等待超时，二者都应该由应用自动重试，但必须带退避和随机抖动，避免重试风暴：

```python
import random
import time

DEADLOCK_ERRNO = 1213
LOCK_WAIT_TIMEOUT_ERRNO = 1205

def run_in_transaction(func, max_attempts=4):
    for attempt in range(max_attempts):
        try:
            return func()
        except Exception as exc:
            errno = exc.args[0] if exc.args else None
            if errno not in (DEADLOCK_ERRNO, LOCK_WAIT_TIMEOUT_ERRNO) or attempt == max_attempts - 1:
                raise
            # 指数退避 + 抖动
            time.sleep(0.05 * (2 ** attempt) + random.random() * 0.05)
```

## 七、把锁问题写成检查表

出现「表被锁住 / 大量行锁等待 / 死锁」时，依次确认：

1. 慢 SQL 的 `type` 是不是 `ALL`、`key` 是不是 `NULL`？——**没走索引的 DML 是头号嫌疑**；
2. 按 `sys.innodb_lock_waits` 找到阻塞链，确认是哪个长事务；
3. 看 `performance_schema.data_locks`，区分记录锁、间隙锁、临键锁；
4. 死锁看 `LATEST DETECTED DEADLOCK`：两边 SQL、持有锁、等待锁、回滚了谁；
5. 业务上能否统一加锁顺序、拆批次、缩短事务？应用能否识别 1213/1205 并退避重试？
6. 把 `innodb_print_all_deadlocks = ON` 打开，把死锁日志纳入日志平台，再决定要不要禁掉某类写法。

那条 `UPDATE work_orders ... WHERE status = 'pending'` 后来只做了一件事：加上 `(status, last_notified_at)` 复合索引，并按主键每批 500 行更新。锁等待从分钟级降到秒级。

不过，还有一类问题比锁更隐蔽：锁会让请求「卡住」，还有的问题会让请求「顺利返回，但拿到的是旧数据」。下一篇我们聊主从复制——监控上的延迟一直是 0，业务却读到了旧数据，这到底是怎么回事？

[下一篇：主从延迟显示 0，业务却读到了旧数据：MySQL 复制的 5 个假象](/blog/20261229-mysql-replication-lag/)
