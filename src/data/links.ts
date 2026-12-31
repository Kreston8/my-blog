// 导航 + 网站推荐数据
// 用法：src/pages/navigation.astro 里 import { NAV_GROUPS, SITE_PICKS } 渲染

export interface LinkItem {
  name: string;
  url: string;
  desc: string;
  star?: boolean;
}

export interface LinkGroup {
  id: string;
  title: string;
  intro: string;
  items: LinkItem[];
}

/** 上：导航（干活时会点开的） */
export const NAV_GROUPS: LinkGroup[] = [
  {
    id: "docs",
    title: "文档与查证",
    intro: "遇到不确定的行为，先查文档，别靠记忆和博客。",
    items: [
      { name: "MySQL 官方手册", url: "https://dev.mysql.com/doc/", desc: "参数、复制、InnoDB、错误码，第一手。", star: true },
      { name: "PostgreSQL 文档", url: "https://www.postgresql.org/docs/", desc: "章节质量极高，MVCC/WAL/备份恢复可直接读通。", star: true },
      { name: "Oracle 文档库", url: "https://docs.oracle.com/en/database/", desc: "RMAN、DataGuard、AWR 的权威解释。", star: true },
      { name: "TiDB 文档", url: "https://docs.pingcap.com/", desc: "分布式库的架构与运维，讲 Region/TiKV 最清楚。" },
      { name: "OceanBase 文档", url: "https://www.oceanbase.com/docs", desc: "租户模型、OBServer、OBProxy 分层要分清。" },
      { name: "openGauss 文档", url: "https://docs.opengauss.org/", desc: "国产 PG 分支，很多产品的能力边界看它。" },
      { name: "Arch Wiki（系统排障）", url: "https://wiki.archlinux.org/", desc: "Linux 层面的坑基本都能在这里找到解释。" },
      { name: "MySQL Internals Manual", url: "https://dev.mysql.com/doc/dev/mysql-server/latest/", desc: "想讲清 InnoDB 结构时翻这里，比二手中文资料靠谱。" },
    ],
  },
  {
    id: "community",
    title: "社区与问答",
    intro: "提问前先搜；提问时给版本、给执行计划、给错误码。",
    items: [
      { name: "Stack Overflow · mysql", url: "https://stackoverflow.com/questions/tagged/mysql", desc: "具体报错和语法问题命中率高。", star: true },
      { name: "DBA StackExchange", url: "https://dba.stackexchange.com/", desc: "纯 DBA 向，方案类问题质量比 SO 高。" },
      { name: "Percona Community", url: "https://forums.percona.com/", desc: "XtraBackup/PT 工具的问题官方会回。" },
      { name: "V2EX · 数据库", url: "https://www.v2ex.com/go/db", desc: "国内一线 DBA 的日常吐槽与招聘，信息真。" },
      { name: "GitHub Issues（工具仓库）", url: "https://github.com/", desc: "用开源工具出问题，issue 里通常已经有人踩过。", star: true },
    ],
  },
  {
    id: "job",
    title: "求职与背调",
    intro: "找 DBA/数据库岗的实际入口，以及查公司底细。",
    items: [
      { name: "BOSS 直聘", url: "https://www.zhipin.com/", desc: "国内数据库岗最多，能直接聊技术负责人。", star: true },
      { name: "猎聘", url: "https://www.liepin.com/", desc: "中高端与原厂岗多一些，回复慢但岗位质量高。" },
      { name: "智联招聘", url: "https://www.zhaopin.com/", desc: "国企/事业单位/银行系岗位常挂这里。" },
      { name: "脉脉", url: "https://maimai.cn/", desc: "找内推、问真实团队情况，比招聘页靠谱。" },
      { name: "看准网 / 职友集", url: "https://www.jobui.com/", desc: "查公司薪资区间与岗位数量，做投递排序。" },
      { name: "国家企业信用信息公示系统", url: "https://www.gsxt.gov.cn/", desc: "查公司主体、参保人数，判断是不是外包壳。" },
      { name: "中国执行信息公开网", url: "http://zxgk.court.gov.cn/", desc: "入职前查一眼，避免欠薪/被执行的公司。" },
    ],
  },
];

/** 下：网站推荐（值得读、值得订阅的） */
export const SITE_PICKS: LinkItem[] = [
  { name: "Use The Index, Luke", url: "https://use-the-index-luke.com/", desc: "索引与执行计划的免费书，讲「为什么慢」讲得最透。", star: true },
  { name: "Percona Blog", url: "https://www.percona.com/blog/", desc: "MySQL 版本升级、参数、复制的实战坑，更新稳定。" },
  { name: "MySQL Server Blog（官方）", url: "https://dev.mysql.com/blog-archive/", desc: "新版本特性与行为变更的一手来源。" },
  { name: "Planet MySQL", url: "https://planet.mysql.com/", desc: "聚合各路 MySQL 作者的更新，省得一个个订。" },
  { name: "Cybertec · PostgreSQL", url: "https://www.cybertec-postgresql.com/en/blog/", desc: "PG 内核向文章，讲 MVCC/vacuum 很清楚。" },
  { name: "Baron Schwartz（VividCortex 博客）", url: "https://www.vividcortex.com/blog", desc: "性能方法论，讲「怎么量」比讲参数有用。" },
  { name: "High Scalability", url: "http://highscalability.com/", desc: "架构案例集，面试聊容量评估能借它的框架。" },
  { name: "DB-Engines", url: "https://db-engines.com/en/", desc: "数据库流行度与趋势，做选型对比时的客观依据。" },
  { name: "Awesome MySQL（GitHub）", url: "https://github.com/shlomi-noach/awesome-mysql", desc: "工具/资源清单，找冷门工具很快。" },
  { name: "Awesome Database Learning", url: "https://github.com/pingcap/awesome-database-learning", desc: "数据库学习路线与课程，补理论基础用。" },
  { name: "《数据库系统概念》配套站点", url: "https://db-book.com/", desc: "教材级基础，面试问「为什么用 B+ 树」时能讲透。" },
  { name: "SQL Style Guide", url: "https://www.sqlstyle.guide/", desc: "SQL 书写规范，写文档和评审时直接引用。" },
  { name: "High Performance MySQL (4th)", url: "https://www.oreilly.com/library/view/high-performance-mysql/9781492080503/", desc: "MySQL 性能优化的经典，第 4 版对 8.0。", star: true },
];
