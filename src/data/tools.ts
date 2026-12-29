// DBA 工具箱数据（个人实际使用 + 社区高频推荐，按用途分组）
// 用法：在 src/pages/navigation.astro 里 import { TOOL_GROUPS } 渲染
// 维护约定：新增条目只加对象，不改渲染逻辑；"star" 表示我个人高频使用

export interface Tool {
  name: string;
  url: string;
  desc: string;
  /** 是否个人真正常用（首页/工具箱会打「常用」标记） */
  star?: boolean;
  tags?: string[];
}

export interface ToolGroup {
  id: string;
  title: string;
  intro: string;
  items: Tool[];
}

export const TOOL_GROUPS: ToolGroup[] = [
  {
    id: "daily",
    title: "日常运维客户端",
    intro: "连库、看状态、改数据。选一个用熟，别在工具间跳。",
    items: [
      { name: "DBeaver", url: "https://dbeaver.io/", desc: "免费跨库客户端，MySQL/Oracle/PG 通用，看执行计划和会话最顺手。", star: true, tags: ["GUI"] },
      { name: "MySQL Workbench", url: "https://dev.mysql.com/downloads/workbench/", desc: "官方客户端，可视化执行计划与性能报告，适合讲优化时截图。", tags: ["GUI"] },
      { name: "Navicat", url: "https://www.navicat.com.cn/", desc: "国内团队最常见，数据同步/结构对比功能省事（收费）。", tags: ["GUI"] },
      { name: "mycli", url: "https://github.com/dbcli/mycli", desc: "命令行补全 + 语法高亮，SSH 上去排障比 mysql 舒服。", star: true, tags: ["CLI"] },
      { name: "pgcli", url: "https://github.com/dbcli/pgcli", desc: "PostgreSQL 版 mycli，补全和分页体验好。", tags: ["CLI"] },
      { name: "HeidiSQL", url: "https://www.heidisql.com/", desc: "Windows 上轻量免费，临时连一个库看看数据够用。", tags: ["GUI", "Windows"] },
    ],
  },
  {
    id: "backup",
    title: "备份与恢复",
    intro: "备份的唯一评判标准是「能不能恢复」，不是「跑没跑完」。",
    items: [
      { name: "Percona XtraBackup", url: "https://www.percona.com/software/mysql-database/percona-xtrabackup", desc: "MySQL 物理热备 + 增量 + PITR，生产备份基本盘。", star: true, tags: ["MySQL", "物理备份"] },
      { name: "mysqldump", url: "https://dev.mysql.com/doc/refman/8.0/en/mysqldump.html", desc: "逻辑备份，跨版本可读、单表可捞；大库要注意锁与耗时。", star: true, tags: ["MySQL", "逻辑备份"] },
      { name: "pgBackRest", url: "https://pgbackrest.org/", desc: "PostgreSQL 备份标准方案，全备/增量/时间点恢复都支持。", tags: ["PG"] },
      { name: "RMAN（Oracle）", url: "https://docs.oracle.com/en/database/oracle/oracle-database/19/bradv/", desc: "Oracle 官方备份恢复，块级增量 + 归档，OCP 必考。", tags: ["Oracle"] },
      { name: "binlog2sql", url: "https://github.com/danfengcao/binlog2sql", desc: "从 binlog 反向生成回滚 SQL，误操作应急很好用。", tags: ["MySQL", "应急"] },
      { name: "my2sql", url: "https://github.com/liuhr/my2sql", desc: "binlog 解析工具，回滚/闪回/统计，中文文档友好。", tags: ["MySQL", "应急"] },
    ],
  },
  {
    id: "perf",
    title: "性能与压测",
    intro: "先有基线，再谈优化。没有数字的优化结论等于没做。",
    items: [
      { name: "sysbench", url: "https://github.com/akopytov/sysbench", desc: "oltp_read_write / oltp_point_select 造压测基线，DBA 标配。", star: true, tags: ["压测"] },
      { name: "Percona Toolkit", url: "https://www.percona.com/software/database-tools/percona-toolkit", desc: "pt-query-digest 分析慢日志、pt-table-checksum 校验一致性、pt-archiver 归档。", star: true, tags: ["诊断"] },
      { name: "mysqlslap", url: "https://dev.mysql.com/doc/refman/8.0/en/mysqlslap.html", desc: "官方自带压测，临时验证一条 SQL 的并发表现够用。", tags: ["压测"] },
      { name: "TPC-C / tpcc-mysql", url: "https://github.com/Percona-Lab/tpcc-mysql", desc: "事务型基准，比 sysbench 更贴近订单类业务。", tags: ["压测"] },
      { name: "EXPLAIN ANALYZE", url: "https://dev.mysql.com/doc/refman/8.0/en/explain.html", desc: "8.0.18+ 给真实耗时，比只看 rows 估值得靠谱得多。", star: true, tags: ["SQL"] },
      { name: "optimizer trace", url: "https://dev.mysql.com/doc/refman/8.0/en/optimizer-trace.html", desc: "优化器为什么选错索引，trace 里有答案。", tags: ["SQL"] },
    ],
  },
  {
    id: "ha",
    title: "高可用与复制",
    intro: "切换方案要能被演练验证；不能演练的方案等于没有。",
    items: [
      { name: "orchestrator", url: "https://github.com/openark/orchestrator", desc: "MySQL 拓扑管理与自动选主，8.0 时代替代 MHA。", tags: ["MySQL"] },
      { name: "ProxySQL", url: "https://github.com/sysown/proxysql", desc: "读写分离 + 连接池 + 故障摘除，切主后应用少改代码。", tags: ["MySQL", "中间件"] },
      { name: "MySQL Group Replication", url: "https://dev.mysql.com/doc/refman/8.0/en/group-replication.html", desc: "官方组复制（MGR），Paxos 多数派提交，比半同步更强。", tags: ["MySQL"] },
      { name: "Patroni", url: "https://github.com/patroni/patroni", desc: "PostgreSQL 高可用编排，配合 etcd/Consul 做自动切换。", tags: ["PG"] },
      { name: "Keepalived", url: "https://www.keepalived.org/", desc: "VIP 漂移，切换脚本的最后一步通常靠它。", tags: ["系统"] },
      { name: "Consul", url: "https://developer.hashicorp.com/consul", desc: "服务发现 + 健康检查，做数据库服务注册很常见。", tags: ["系统"] },
    ],
  },
  {
    id: "monitor",
    title: "监控与告警",
    intro: "指标不在多，在于「出问题时能指着它说话」。",
    items: [
      { name: "Prometheus", url: "https://prometheus.io/", desc: "拉模式时序库，告警规则写在 PromQL 里，可版本化。", star: true, tags: ["监控"] },
      { name: "mysqld_exporter", url: "https://github.com/prometheus/mysqld_exporter", desc: "MySQL 指标导出，连库跑 QPS/连接数/复制延迟。", star: true, tags: ["MySQL", "监控"] },
      { name: "postgres_exporter", url: "https://github.com/prometheus-community/postgres_exporter", desc: "PostgreSQL 指标导出，pg_stat_* 视图一把抓。", tags: ["PG", "监控"] },
      { name: "node_exporter", url: "https://github.com/prometheus/node_exporter", desc: "主机层指标，磁盘水位和 CPU 抖动靠它。", tags: ["监控"] },
      { name: "Grafana", url: "https://grafana.com/grafana/dashboards/", desc: "看板直接导社区模板，别自己从头画。", star: true, tags: ["可视化"] },
      { name: "Alertmanager", url: "https://prometheus.io/docs/alerting/latest/alertmanager/", desc: "分组、抑制、静默，避免告警风暴。", tags: ["告警"] },
      { name: "PMM (Percona Monitoring)", url: "https://www.percona.com/software/database-tools/percona-monitoring-and-management", desc: "开箱即用的数据库监控套件，快速搭起来看效果。", tags: ["监控"] },
      { name: "Zabbix", url: "https://www.zabbix.com/", desc: "传统企业常用，模板多；和 Prometheus 二选一即可。", tags: ["监控"] },
    ],
  },
  {
    id: "migrate",
    title: "迁移与信创",
    intro: "迁移的难点从来不是导数，是语法差异和一致性校验。",
    items: [
      { name: "ora2pg", url: "https://github.com/darold/ora2pg", desc: "Oracle → PG/MySQL 结构与数据迁移，兼容性报告很有用。", star: true, tags: ["迁移"] },
      { name: "AWS Schema Conversion Tool", url: "https://aws.amazon.com/dms/schema-conversion-tool/", desc: "免费 GUI，Oracle→MySQL 的存储过程改写评估有参考价值。", tags: ["迁移"] },
      { name: "pt-table-checksum", url: "https://docs.percona.com/percona-toolkit/pt-table-checksum.html", desc: "分块校验主从/迁移两侧一致性，比 CHECKSUM TABLE 适合大表。", star: true, tags: ["迁移", "校验"] },
      { name: "DataX", url: "https://github.com/alibaba/DataX", desc: "异构数据同步，国产化项目里常见。", tags: ["同步"] },
      { name: "Navicat Data Transfer", url: "https://www.navicat.com.cn/", desc: "小库搬家够用，注意字符集与时区。", tags: ["迁移"] },
      { name: "dbForge Studio", url: "https://www.devart.com/dbforge/", desc: "Schema Compare 做结构差异比对，迁移验收很省事。", tags: ["迁移"] },
    ],
  },
  {
    id: "audit",
    title: "SQL 审核与自动化平台",
    intro: "把「不许带 WHERE 的 UPDATE」变成流程，而不是靠人记。",
    items: [
      { name: "Archery", url: "https://github.com/hhyo/Archery", desc: "SQL 上线工单 + 审核 + 慢查询，国内团队用得最多。", star: true, tags: ["平台"] },
      { name: "Yearning", url: "https://github.com/cookieY/Yearning", desc: "轻量 SQL 审核，Go 写的，部署快。", tags: ["平台"] },
      { name: "goInception", url: "https://github.com/hanchuanchuan/goInception", desc: "审核引擎，可被自己的脚本调用，做自动拦截。", tags: ["平台"] },
      { name: "SQLE", url: "https://github.com/actiontech/sqle", desc: "支持多库的 SQL 审核平台，规则可自定义。", tags: ["平台"] },
      { name: "gh-ost", url: "https://github.com/github/gh-ost", desc: "大表在线 DDL，靠 binlog 追增量，生产改表首选。", star: true, tags: ["DDL"] },
    ],
  },
  {
    id: "cloud",
    title: "云与国产库",
    intro: "信创项目绕不开：知道每家产品的能力边界，比背参数重要。",
    items: [
      { name: "阿里云 RDS / PolarDB", url: "https://www.aliyun.com/product/rds", desc: "运维边界要清楚：备份策略、只读实例、代理层各管什么。", tags: ["云"] },
      { name: "腾讯云 TDSQL", url: "https://cloud.tencent.com/product/tdsql", desc: "分布式版本常见于金融，分片键设计是关键。", tags: ["云", "分布式"] },
      { name: "OceanBase", url: "https://www.oceanbase.com/docs", desc: "国产分布式库，多看它的 OBServer 与租户模型。", tags: ["国产"] },
      { name: "TiDB", url: "https://docs.pingcap.com/", desc: "HTAP 代表，理解 Region 与 TiKV 才好谈扩容。", tags: ["国产"] },
      { name: "达梦 DM8", url: "https://www.dameng.com/", desc: "Oracle 兼容度高，迁移项目里最常见。", tags: ["国产"] },
      { name: "人大金仓 KingbaseES", url: "https://www.kingbase.com.cn/", desc: "PG 系国产库，语法改造量比 Oracle→MySQL 小。", tags: ["国产"] },
      { name: "南大通用 GBase", url: "http://www.gbase.cn/", desc: "国产分析型与交易型两条产品线，信创项目常见。", tags: ["国产"] },
      { name: "openGauss", url: "https://opengauss.org/", desc: "华为开源的 PG 分支，很多国产库的技术底座。", tags: ["国产"] },
    ],
  },
  {
    id: "learn",
    title: "学习与查证",
    intro: "结论要有出处：官方文档 > 博客，执行计划 > 感觉。",
    items: [
      { name: "MySQL 8.0 Reference Manual", url: "https://dev.mysql.com/doc/refman/8.0/en/", desc: "第一手资料，参数含义与行为写得很清楚。", star: true, tags: ["文档"] },
      { name: "PostgreSQL Docs", url: "https://www.postgresql.org/docs/", desc: "PG 文档质量极高，MVCC 和 WAL 章节建议通读。", tags: ["文档"] },
      { name: "Oracle Database Docs", url: "https://docs.oracle.com/en/database/", desc: "RMAN/DataGuard/AWR 官方手册，面试问到细节全靠它。", tags: ["文档"] },
      { name: "Use The Index, Luke", url: "https://use-the-index-luke.com/", desc: "索引与执行计划讲得最透的免费书，中文也有。", star: true, tags: ["索引"] },
      { name: "Percona Blog", url: "https://www.percona.com/blog/", desc: "MySQL 内核与运维实践，版本升级踩坑常在这里首发。", tags: ["博客"] },
      { name: "DB-Engines Ranking", url: "https://db-engines.com/en/ranking", desc: "看数据库流行度趋势，写方案做选型对比时有据可依。", tags: ["选型"] },
      { name: "High Performance MySQL (4th)", url: "https://www.oreilly.com/library/view/high-performance-mysql/9781492080503/", desc: "MySQL 性能优化的经典，第 4 版对 8.0。", tags: ["书"] },
      { name: "MySQL Internals Manual", url: "https://dev.mysql.com/doc/dev/mysql-server/latest/", desc: "想讲清 InnoDB 结构时翻这里，比二手中文资料靠谱。", tags: ["进阶"] },
    ],
  },
];
