// 导航页图标归类：根据条目的标签 / 名称 / 说明自动选一个线性图标。
// 只有这一处规则，新增条目不需要额外配置 icon 字段。

export type NavIconKey =
  | "database"
  | "terminal"
  | "window"
  | "backup"
  | "gauge"
  | "cluster"
  | "monitor"
  | "migrate"
  | "audit"
  | "cloud"
  | "book"
  | "chat"
  | "briefcase"
  | "feed"
  | "link";

// 标签是作者显式写的，优先级最高。
const TAG_ICONS: Record<string, NavIconKey> = {
  GUI: "window",
  CLI: "terminal",
  书: "book",
  文档: "book",
  博客: "feed",
  监控: "monitor",
  告警: "monitor",
  可视化: "monitor",
  压测: "gauge",
  备份: "backup",
  迁移: "migrate",
  同步: "migrate",
  校验: "migrate",
  平台: "audit",
  云: "cloud",
  国产: "cloud",
  分布式: "cloud",
};

const RULES: [RegExp, NavIconKey][] = [
  // 文档、手册、书排在前面：这些站点的说明里常顺带提到「备份」「分布式」，不该被后面的规则抢走。
  [/手册|文档|文档库|reference|manual|docs|免费书|教材|style guide/i, "book"],
  [/\bcli\b|命令行|终端|mycli|pgcli|mysqlsh/i, "terminal"],
  [/\bgui\b|客户端|workbench|navicat|heidisql|dbeaver|studio|窗口/i, "window"],
  [/阿里云|腾讯云|polar|tidb|oceanbase|达梦|kingbase|金仓|gbase|opengauss|国产|分布式/i, "cloud"],
  [/备份|恢复|mysqldump|xtrabackup|pgbackrest|rman|binlog|闪回|回滚/i, "backup"],
  [/压测|性能|慢查询|慢日志|执行计划|explain|sysbench|optimizer|tpcc|mysqlslap|query-digest/i, "gauge"],
  [/高可用|组复制|逻辑复制|replication|mgr|orchestrator|proxysql|patroni|keepalived|consul|选主|切主|切换|拓扑/i, "cluster"],
  [/监控|告警|prometheus|exporter|grafana|alertmanager|zabbix|pmm|看板/i, "monitor"],
  [/迁移|信创|ora2pg|datax|同步|转换|schema conversion|dbforge|校验|checksum/i, "migrate"],
  [/审核|平台|工单|inception|sqle|archery|yearning|gh-ost|\bddl\b/i, "audit"],
  [/社区|问答|论坛|stack|v2ex|issues?\b|提问|exchange|forums/i, "chat"],
  [/招聘|求职|直聘|猎聘|智联|脉脉|职友集|背调|公示|执行信息|就业/i, "briefcase"],
  [/周刊|博客|blog|planet|awesome|订阅|推荐|feed|rss/i, "feed"],
];

export function navIconKey(name: string, tags: string[] = [], desc = ""): NavIconKey {
  for (const tag of tags) {
    const mapped = TAG_ICONS[tag.trim()];
    if (mapped) return mapped;
  }
  const haystack = `${name} ${tags.join(" ")} ${desc}`;
  for (const [pattern, key] of RULES) {
    if (pattern.test(haystack)) return key;
  }
  return "link";
}
