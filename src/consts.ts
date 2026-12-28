// 站点基础信息：用于 Header、SEO、RSS、sitemap 与页脚。
export const SITE_TITLE = "柯士栋的博客";
export const SITE_DESCRIPTION = "写代码，也写生活。士之栋梁，始于足下。";
export const SITE_URL = "https://kreston8.xyz";
export const COPYRIGHT_NAME = "柯士栋";

// 静态页面标题与概述：同时用于页面标题区域和 SEO description。
export const PAGE_COPY = {
  weekly: {
    title: "周刊",
    description: "每周一份清单：做了什么、读了什么、有什么值得留下。",
    descriptionItalic: false,
  },
  blog: {
    title: "文章",
    description: "按时间浏览全部文章。",
    descriptionItalic: false,
  },
  projects: {
    title: "项目",
    description: "做过的事，落成能跑的东西：集群、脚本、检查清单、演练报告。",
    descriptionItalic: false,
  },
  toolbox: {
    title: "工具箱",
    description: "日常真在用的工具，按用途分组；★ 是高频使用的。",
    descriptionItalic: false,
  },
  links: {
    title: "链接",
    description: "导航与推荐：查文档、问人、看别人怎么写。",
    descriptionItalic: false,
  },
  collections: {
    title: "专题",
    description: "按系列阅读相关文章。",
    descriptionItalic: false,
  },
  tags: {
    title: "标签",
    description: "按主题浏览全部文章。",
    descriptionItalic: false,
  },
  years: {
    title: "文章归档",
    description: "按发布时间浏览全部文章。",
    descriptionItalic: false,
  },
  friends: {
    title: "友链",
    description: "收藏一些值得长期拜访的个人站点。",
    descriptionItalic: false,
  },
  about: {
    title: "关于",
    description: "关于作者、本站和内容授权。",
    descriptionItalic: false,
  },
} as const;

// Header 导航入口：每一栏一个独立页面，不再是一张长页。
export const NAV_LINKS = [
  { href: "/", label: "首页" },
  { href: "/weekly", label: "周刊" },
  { href: "/blog", label: "文章" },
  { href: "/projects", label: "项目" },
  { href: "/toolbox", label: "工具箱" },
  { href: "/links", label: "链接" },
  { href: "/friends", label: "友链" },
  { href: "/about", label: "关于" },
] as const;

// 项目与技能：从首页搬到 /projects 页，内容不变。
export interface Project {
  title: string;
  summary: string;
  repo: string;
  repoLabel: string;
  metrics: { label: string; value: string }[];
  chips: string[];
}

export const PROJECTS: Project[] = [
  {
    title: "MySQL 主从高可用实验",
    summary: "一主两从 GTID + 半同步，故障注入与手动切换演练，附切换检查清单与演练报告。",
    repo: "https://github.com/Kreston8/mysql-ha-lab",
    repoLabel: "mysql-ha-lab",
    metrics: [
      { label: "RTO", value: "— s" },
      { label: "报错窗口", value: "— s" },
      { label: "一致性", value: "— 表" },
    ],
    chips: ["MySQL 8.0", "GTID", "半同步", "Docker"],
  },
  {
    title: "Oracle → MySQL 迁移校验",
    summary: "ora2pg 结构迁移 + 类型映射 + 行数与分片校验和双向比对。",
    repo: "https://github.com/Kreston8/oracle2mysql-migration-check",
    repoLabel: "oracle2mysql-migration-check",
    metrics: [
      { label: "迁移表", value: "— 张" },
      { label: "改造点", value: "— 条" },
    ],
    chips: ["ora2pg", "兼容性", "校验和"],
  },
  {
    title: "压测与慢 SQL 治理",
    summary: "sysbench 造基线 → 慢日志定位 → 索引与 SQL 改写 → 复测对比。",
    repo: "https://github.com/Kreston8/mysql-bench-report",
    repoLabel: "mysql-bench-report",
    metrics: [
      { label: "QPS", value: "— → —" },
      { label: "P95", value: "— ms" },
    ],
    chips: ["sysbench", "EXPLAIN"],
  },
];

export interface Skill {
  name: string;
  version: string;
  chips: string[];
}

export const SKILLS: Skill[] = [
  { name: "MySQL", version: "8.0 / 5.7", chips: ["主从复制", "备份恢复", "慢查询", "参数调优"] },
  { name: "Oracle", version: "11g", chips: ["RMAN", "DataGuard", "AWR 基础"] },
  { name: "PostgreSQL", version: "14+", chips: ["流复制", "PITR", "MVCC"] },
  { name: "自动化", version: "Python · Shell", chips: ["Ansible", "Prometheus", "Grafana", "CI/CD"] },
];

// 页脚社交链接；icon 对应 SocialIcon 内置图标键名。
export const SOCIAL_LINKS = [
  {
    label: "GitHub",
    href: "https://github.com/kreston8",
    icon: "social/github",
  },
  {
    label: "Email",
    href: "mailto:kreston8@163.com",
    icon: "social/email",
  },
  {
    label: "RSS",
    href: "/rss.xml",
    icon: "social/rss",
  },
] as const;

// 首页个人信息与内容数量。
export const HOME = {
  avatar: {
    src: "/favicon.svg",
    alt: "Kreston8 avatar",
  },
  motto: "数据库·开发·AI·运维·思考",
  description: "写代码，也写生活。士之栋梁，始于足下。",
  recentPostsLimit: 6,
} as const;

// 首页 GitHub 贡献图。
export const GH_CONTRIBUTE = {
  title: "GitHub 活跃度",
  description: "最近一年的开源贡献记录",
  username: "Kreston8",
  profileUrl: "https://github.com/kreston8",
  errorMessage: "GitHub 贡献图暂时不可用。",
} as const;

// 静态全文搜索；关闭后 Header 不渲染搜索入口。
export const SEARCH = {
  enabled: true,
  maxResults: 8,
} as const;

// 友链数据维护在独立文件中。
export { FRIEND_LINKS } from "./config/friend-links";

// 评论系统配置，当前提供方为 giscus。
export const COMMENTS = {
  enabled: true,
  provider: "giscus",
  repo: "Kreston8/my-blog",
  repoId: "R_kgDOTjO1RQ",
  category: "Announcements",
  categoryId: "DIC_kwDOTjO1Rc4DB_Zg",
  mapping: "pathname",
  themeLight: "light_protanopia",
  themeDark: "transparent_dark",
  lang: "zh-CN",
} as const;
