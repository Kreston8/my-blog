// 站点基础信息：用于 Header、SEO、RSS、sitemap 与页脚。
export const SITE_TITLE = "Kreston8";
export const SITE_DESCRIPTION = "数据库与运维，顺便做点小工具。";
export const SITE_URL = "https://kreston8.xyz";
export const COPYRIGHT_NAME = "唐浩";
export const WEEKLY_TITLE = "唐浩的周刊";

// 静态页面标题与概述：同时用于页面标题区域和 SEO description。
export const PAGE_COPY = {
  weekly: {
    title: "唐浩的周刊",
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
    description: "做过的事，落成能跑的东西：通知岛、桌面宠物、数据库实验与工具。",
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

// 项目与技能：从首页搬到 /projects 页，封面与摘要用于卡片展示。
export interface Project {
  title: string;
  excerpt: string;
  cover: string;
  repo: string;
  repoLabel: string;
  chips: string[];
}

export const PROJECTS: Project[] = [
  {
    title: "小灵岛 · 通知岛",
    excerpt: "Android 顶部通知胶囊，为微信、取件码、外卖、闹钟和音乐弹开。纯 Java，两个 overlay 窗口，没有 WebView。",
    cover: "/projects/xiaoldao.svg",
    repo: "https://github.com/Kreston8/xiaoldao",
    repoLabel: "xiaoldao",
    chips: ["Android", "Java", "Overlay"],
  },
  {
    title: "Fly Island",
    excerpt: "Windows 轻量灵动岛：追踪 AI Agent 会话、处理审批，顺带收消息提醒、歌词、剪贴板与待办。",
    cover: "/projects/fly-island.svg",
    repo: "https://github.com/Kreston8/fly-island",
    repoLabel: "fly-island",
    chips: ["TypeScript", "Windows", "灵动岛"],
  },
  {
    title: "islandcn",
    excerpt: "面向 React 的开源灵动岛组件，按 shadcn 的方式安装，把通知做成一眼能读完的形状。",
    cover: "/projects/islandcn.svg",
    repo: "https://github.com/Kreston8/islandcn",
    repoLabel: "islandcn",
    chips: ["React", "shadcn", "UI"],
  },
  {
    title: "KuroCat-Puppy",
    excerpt: "Windows 金毛幼犬桌面宠物：13 帧 PNG 精灵，脑袋会跟着光标转（9 个方向）。",
    cover: "/projects/kurocat-puppy.svg",
    repo: "https://github.com/Kreston8/KuroCat-Puppy",
    repoLabel: "KuroCat-Puppy",
    chips: ["C++", "桌面宠物", "Sprite"],
  },
  {
    title: "nl2sql-mini",
    excerpt: "一个精简的自然语言转 SQL 实验：把问题翻译成可执行查询，顺便看模型在表结构上的边界。",
    cover: "/projects/nl2sql-mini.svg",
    repo: "https://github.com/Kreston8/nl2sql-mini",
    repoLabel: "nl2sql-mini",
    chips: ["Python", "SQL", "LLM"],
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
  description: "数据库与运维，顺便做点小工具。",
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
