---
title: 备份成功不等于能恢复：一次 xtrabackup + binlog 的 PITR 演练，我踩了 5 个坑
description: 备份脚本天天显示成功，真到要恢复的时候呢？一次完整的 xtrabackup + binlog 时间点恢复演练，步骤、命令、校验和五个真踩过的坑，照着就能练。
pubDate: 2027-01-04T08:00:00+08:00
collection: DBA 手记
collectionDescription: 从五个线上现场出发，把执行计划、锁、复制、备份恢复与表膨胀一次讲清楚。
tags: [MySQL, 备份恢复, XtraBackup, PITR]
enableComments: true
---

每天凌晨 2 点，备份脚本准时跑完，日志里漂漂亮亮地写着 `completed OK`。磁盘上整整齐齐躺着 30 天的全备，看起来万无一失。

直到有人问了一句：「如果现在有人误删了一张表，我们多久能恢复？」

会议室安静了。备份在，但没人恢复过；binlog 开着，但没人确认过它够不够用；脚本是一个人两年前写的，原作者已经离职了。

于是周五下午，我们拿测试实例做了一次完整演练：用 `xtrabackup` 物理全备 + binlog 归档，把 `shop.orders` 恢复到误删之前的那个时间点。目标很朴素：**RPO 尽量接近 0，RTO 控制在 30 分钟以内**。结果第一次恢复就失败了。

先给结论：**备份不是「跑完了」，而是「能恢复，并且验证过」。** 这篇把演练的每一步、每条命令和踩过的五个坑完整记录下来，你可以直接照着做一遍。

## 一、先明确演练场景与前提

演练环境假设：

- MySQL 8.0，业务库 `shop`，binlog 开启，`binlog_format = ROW`，`gtid_mode = ON`；
- 每天 02:00 用 XtraBackup 8.0 做一次物理全备，备份保留 7 天；
- binlog 由 `mysqlbinlog --raw --stop-never` 持续归档到备份盘，保存 14 天；
- 事故：2026-12-29 14:32:05，有人把 `shop.orders` 误 `TRUNCATE` 了；
- 目标：恢复 `shop` 到 14:32:05 之前的完整状态。

PITR（Point-In-Time Recovery，时间点恢复）的原理只有一句话：

> **用一次全量备份还原出基线，再用全量备份时间点到目标时间点之间的 binlog 重新回放一遍。**

所以它依赖两个前提，缺一不可：

1. 全备本身完整、可恢复，并且记录了它对应的 binlog 位点；
2. 从全备位点到故障时刻之间的**所有** binlog 都还在，而且没损坏。

## 二、检查你的备份脚本到底备了什么

演练用的全备命令（先建好一个空目录）：

```bash
mkdir -p /backup/mysql/full/20261229

xtrabackup --backup \
  --user=backup --password='***' \
  --target-dir=/backup/mysql/full/20261229 \
  --datadir=/var/lib/mysql
```

备份完成后，先确认两件事：

```bash
ls -lh /backup/mysql/full/20261229 | head

# 关键文件 1：备份对应的 binlog 位点
cat /backup/mysql/full/20261229/xtrabackup_binlog_info
# 输出示例（制表符分隔）：
# mysql-bin.000418    19472301    3e11fa47-71ca-11e1-9e33-c80aa9429562:1-41000

# 备份目录里还会有 backup-my.cnf、ibd 文件、redo log 等；
# 这一步还没 prepare，不能直接拿去启动
```

`xtrabackup_binlog_info` 的三个字段分别是：**binlog 文件名、位点、GTID 集合**。这就是 PITR 的起点。如果 `gtid_mode = ON`，恢复后备份里已经包含了冒号前面那段 GTID；后面的重放从下一个 GTID 开始。

如果你的备份是增量的，命令会长这样：

```bash
# 增量备份，基准是全备
xtrabackup --backup \
  --user=backup --password='***' \
  --target-dir=/backup/mysql/inc/20261229-1200 \
  --incremental-basedir=/backup/mysql/full/20261229 \
  --datadir=/var/lib/mysql
```

> 注意：XtraBackup 大版本要和 MySQL 对齐（MySQL 8.0 用 PXB 8.0）；`--target-dir` 必须是不存在或空的目录，否则会创建带时间戳的子目录，后面的 `--prepare` 路径就对不上了。

## 三、binlog 归档：别只靠数据库自己轮转

binlog 默认只保留 30 天（`binlog_expire_logs_seconds = 2592000`），而且一旦磁盘紧张、被手工 `PURGE` 或者主库重建，binlog 就可能断档。所以需要独立归档。MySQL 自带的 `mysqlbinlog` 就能当归档工具：

```bash
mkdir -p /backup/mysql/binlog
cd /backup/mysql/binlog

# 从指定 binlog 开始，持续拉取原始 binlog 文件到当前目录
nohup mysqlbinlog --read-from-remote-server \
  --host=primary --port=3306 \
  --user=binlog_archiver --password='***' \
  --raw --stop-never \
  mysql-bin.000418 \
  > /var/log/mysql/binlog-archiver.log 2>&1 &
```

归档进程要配 systemd 或进程守护，并监控两件事：

- 归档目录里最新的 binlog 文件名和源库 `SHOW BINARY LOGS` 里的最新文件是否一致；
- 归档文件的大小是否和源库一致（定时 `stat` 比对，或者校验 checksum）。

否则会出现最绝望的情况：**全备在，binlog 却少了一段。**

## 四、正式演练：恢复、重放、验证

为了不污染生产，演练在隔离实例（另一台机器或用容器起的 MySQL）上进行。恢复实例启动时不要对业务开放端口：

```bash
# 只监听本地 socket，不开放 TCP，避免恢复过程中被业务连上
mysqld_safe --skip-networking &
```

### 第 1 步：准备全备

```bash
xtrabackup --prepare --target-dir=/backup/mysql/full/20261229
```

`--prepare` 会回放备份中的 redo log、完成崩溃恢复，使数据文件处于一致状态。**没有 `--prepare` 的备份不能直接启动。**

如果是增量备份，顺序非常关键：

```bash
# ① 先准备全备，但只做日志前滚（不完成回滚阶段）
xtrabackup --prepare --apply-log-only \
  --target-dir=/backup/mysql/full/20261229

# ② 依次合并每个增量，除最后一个之外都要带 --apply-log-only
xtrabackup --prepare --apply-log-only \
  --target-dir=/backup/mysql/full/20261229 \
  --incremental-dir=/backup/mysql/inc/20261229-1200

# ③ 最后一个增量不带 --apply-log-only，完成回滚未提交事务
xtrabackup --prepare \
  --target-dir=/backup/mysql/full/20261229 \
  --incremental-dir=/backup/mysql/inc/20261229-1800
```

记住这个口诀：**全备和中间增量都只前滚，最后一步才回滚。** 顺序反了，未提交事务会被提前回滚，后续增量里对同一行的修改就会乱套。

### 第 2 步：停库、清空数据目录、拷回

```bash
systemctl stop mysqld

# 数据目录必须为空（或不存在），否则 copy-back 会拒绝执行
rm -rf /var/lib/mysql/*

xtrabackup --copy-back \
  --target-dir=/backup/mysql/full/20261229 \
  --datadir=/var/lib/mysql

# 拷回的文件属主是当前执行用户，必须改回 mysql
chown -R mysql:mysql /var/lib/mysql

# 开启 SELinux 的机器还要恢复上下文
restorecon -Rv /var/lib/mysql

systemctl start mysqld
```

启动后先确认数据停在备份的时间点：`shop.orders` 的行数、最新一条记录的时间、以及 `@@GLOBAL.gtid_executed` 是否对应 `xtrabackup_binlog_info` 里的 GTID。

### 第 3 步：定位误操作的位点

把包含 14:32 那个时间段的 binlog 解码出来：

```bash
cd /backup/mysql/binlog

mysqlbinlog --base64-output=decode-rows -v mysql-bin.000420 \
  > /tmp/binlog420.sql
```

在解码结果里找到误操作那条语句：

```bash
grep -n -i -B 8 "TRUNCATE\|DROP TABLE" /tmp/binlog420.sql
```

你会看到类似这样的结构（数字是示意）：

```text
# at 83401013
#261229 14:32:05 server id 1  end_log_pos 83401452 CRC32 0x...  Query   thread_id=88 ...
TRUNCATE TABLE shop.orders;

# at 83401452
#261229 14:32:06 server id 1  ... Query   thread_id=91 ...
...
```

这里 `# at 83401013` 就是 `TRUNCATE` 事件的**起始位点**。要恢复到它之前，重放时就要停在这个位置——`--stop-position` 是排他语义，位点等于 83401013 及之后的事件不会被输出：

```bash
# 先只重放第一个 binlog，从全备记录的位点开始，到误操作之前为止
mysqlbinlog \
  --start-position=19472301 \
  --stop-position=83401013 \
  mysql-bin.000418 \
  | mysql -uroot -p
```

如果归档文件跨了多个 binlog（比如 `.000418`、`.000419`、`.000420`），按顺序逐段重放：

```bash
# 000418：从全备位点播到文件末尾
mysqlbinlog --start-position=19472301 mysql-bin.000418 | mysql -uroot -p
# 000419：整个文件
mysqlbinlog mysql-bin.000419 | mysql -uroot -p
# 000420：播到误操作之前
mysqlbinlog --stop-position=83401013 mysql-bin.000420 | mysql -uroot -p
```

### 第 4 步：用 GTID 方式重放（推荐）

开了 GTID 的库，用 GTID 定位比数字位点更不容易看走眼。`xtrabackup_binlog_info` 里已有备份点的 GTID 集合，比如 `uuid:1-41000`，误操作事务是 `uuid:41052`，那要重放的就是 `41001-41051`：

```bash
mysqlbinlog \
  --skip-gtids \
  --include-gtids='3e11fa47-71ca-11e1-9e33-c80aa9429562:41001-41051' \
  mysql-bin.000418 mysql-bin.000419 mysql-bin.000420 \
  | mysql -uroot -p
```

`--skip-gtids` 的作用是：重放出来的事务不再携带原 GTID，避免和恢复实例里已有的 `gtid_executed` 冲突。**代价是这些重放事务会获得新的 GTID**——对一个要独立承担业务的新主库没问题；如果还指望保留原 GTID 集合并把旧副本挂回来，就要改用精确位点、或者用空事务补齐 GTID 的方式，演练时要提前想清楚。

### 第 5 步：验证，而不是「没报错就算成功」

```bash
# 1) 结构和数据完整性
mysqlcheck -uroot -p --databases shop

# 2) 业务校验：行数、金额总和、最新订单时间
mysql -uroot -p -e "
SELECT COUNT(*) AS rows_before_truncate,
       MAX(created_at) AS latest_order
FROM shop.orders;"
```

再对几个关键接口做冒烟测试，确认恢复实例能正常读、也能正常写。**流量切换前一定要人工确认这四个字：数据正确。**

## 五、我踩的 5 个坑

### 坑 1：没 `--prepare` 就直接 `--copy-back`

第一次演练时，看到备份目录里有 `ibdata1`、`mysql.ibd`，心想「数据都在，直接拷回去不就行了」。结果 MySQL 启动失败，错误日志里是 redo log 不一致。

**原因**：物理备份拷回来的是崩溃一致性状态，必须经过 `--prepare` 回放 redo 并完成恢复；增量备份还要按「全备前滚 → 中间增量前滚 → 最后一个增量完整回滚」的顺序合并。

### 坑 2：binlog 归档断了一天

我们在恢复重放时报错「找不到某个 binlog 文件」。去归档目录一看，中间有一天的文件是空的：归档进程那晚因为磁盘空间不足退出了，没人发现，第二天磁盘恢复后也没自动拉起。

**改进**：

- 归档进程交给 systemd 托管（`Restart=always`）；
- 监控最新归档 binlog 与 `SHOW BINARY LOGS` 的最后一项是否一致；
- 归档目录独立磁盘，设容量告警；
- 备份脚本跑完后，顺带校验一遍「全备位点之后到今天」的 binlog 连续性。

### 坑 3：GTID 冲突，重放到一半停了

用 `mysqlbinlog` 直接重放时，报错提示某个 GTID 已经存在于 `gtid_executed` 中。原因是上一次重放中途失败，已经执行了一部分事务，这次从头重放时这些事务的 GTID 已经在集合里了。

**解决**：要么从头做一次干净的恢复（重新 `--prepare`、清空 datadir 再 `--copy-back`，不要在半成品上重试）；要么用 `--skip-gtids --include-gtids=...` 的方式重放。如果是要跳过某个坏事务、同时保留 GTID 一致性，可以在副本上注入一个空事务：

```sql
STOP REPLICA;
SET GTID_NEXT='3e11fa47-71ca-11e1-9e33-c80aa9429562:41052';
BEGIN;
COMMIT;
SET GTID_NEXT='AUTOMATIC';
START REPLICA;
```

这个技巧是给**副本跳过某个事务**用的，不要拿它来糊弄 PITR：PITR 的目标实例上，误操作事务根本不应该被重放（靠 `--stop-position` 或 `--include-gtids` 截掉），而不是执行后再跳过。

### 坑 4：文件拿到了，`mysqld` 起不来

`--copy-back` 之后目录属主是执行备份恢复命令的账号（比如 `root`），MySQL 进程写不了 redo log；在开启了 SELinux 的机器上，即使 `chown` 了也还会被 SELinux 拦下。

**解决**：

```bash
chown -R mysql:mysql /var/lib/mysql
restorecon -Rv /var/lib/mysql
```

如果是 AppArmor 环境（比如 Ubuntu），还要检查 `/etc/apparmor.d/usr.sbin.mysqld` 里的路径规则是否覆盖了新的 datadir。

### 坑 5：恢复成功，但没人验证

最危险的不是恢复失败，而是「看起来恢复了」。有一次演练只看到 `mysqld` 启动成功就结束了，后来才发现 `gtid_executed` 和预期差了 30 个事务，恢复实例缺了那个时间段的几笔订单。

**改进**：把验证写成脚本的一部分，至少要覆盖三层——

| 层级 | 检查项 |
| --- | --- |
| 数据库层 | `mysqlcheck`、`SHOW GLOBAL VARIABLES LIKE 'gtid_executed'`、`@@GLOBAL.gtid_purged` |
| 数据层 | 关键表行数、金额汇总、最大/最小时间戳、抽样记录比对 |
| 业务层 | 登录、查询、下单等核心接口冒烟测试 |

## 六、让演练变成制度，而不是感动自己

一次成功的演练能证明「今天备份可用」，但证明不了半年后的备份。建议把下面几件事落到自动化里：

1. **每天**：巡检备份任务结果的**大小**，而不仅是退出码。备份文件大小比前一天骤减 20% 以上就告警（很可能是空库/路径错）；
2. **每天**：校验 binlog 归档连续性，检查 `xtrabackup_binlog_info` 是否生成；
3. **每月**：在隔离实例上自动恢复最近一份全备，并随机选一个时间点做 PITR，记录恢复耗时（RTO）和是否通过校验；
4. **每季度**：更新一次恢复手册，确认文档里的命令与当前版本匹配、负责人知道去哪找密码和归档；
5. **每次大变更前**（升级、改配置、批量 DDL）：手动做一次快速恢复验证，别等出事才第一次操作。

物理备份之外，建议再补一层逻辑备份作为兜底：`mysqldump --single-transaction --routines --triggers --events` 适合跨版本迁移和单表误删的快速找回（配合 binlog 也可以做单表 PITR），但大库全量恢复速度慢，不能替代物理备份。

备份这件事的真相是：**你只有两种状态——「验证过能恢复」，和「以为能恢复」。** 前者需要每周每月付出一点麻烦，后者只需要一次事故就能让你明白区别。

到这里，这个系列在 MySQL 侧的四个现场就讲完了：慢查询、锁、复制、备份恢复。下一篇我们换一个数据库，去 PostgreSQL 看一个更反直觉的问题：**为什么删了 1000 万行，表反而变得更大了？**

[下一篇：PostgreSQL 删了 1000 万行，表反而变大了：VACUUM 到底在做什么？](/blog/20261231-postgresql-vacuum/)
