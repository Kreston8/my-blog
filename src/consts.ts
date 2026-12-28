// 站点基础信息：用于 Header、SEO、RSS、sitemap 与页脚。
export const SITE_TITLE = "Kreston8";
export const SITE_DESCRIPTION = "数据库与运维，顺便做点小工具。";
export const SITE_URL = "https://kreston8.xyz";
export const COPYRIGHT_NAME = "唐浩";
export const WEEKLY_TITLE = "唐浩的周刊";
// 邮箱订阅：follow.it 订阅表单；enabled=false 或 action 为空时不渲染入口。
export const EMAIL_SUBSCRIBE = {
  enabled: true,
  action:
    "https://api.follow.it/subscription-form/j1.eyJhbGciOiJkaXIiLCJlbmMiOiJBMjU2R0NNIiwia2lkIjoiazEifQ..Rli8p-p3IaD4wiUg.NN8shfRkgAmcoaYEljr5mgWLLgqcRBUhy4smgz4OxN67K495-esK-hkn39m1k89bOXcUXAzEogeAxpjI.dNdRC0bnk9adi9OjKnAb-Q/8",
  label: "邮箱订阅",
  placeholder: "你的邮箱地址",
  submitLabel: "订阅周刊",
  note: "新一期周刊发到邮箱，可随时退订。",
} as const;

// 底部赞赏弹窗：微信与支付宝收款码图片，替换 public/support/ 下同名文件即可更新。
export const SUPPORT = {
  label: "赞赏",
  title: "请我喝杯咖啡",
  note: "觉得内容有用？扫码随意赞赏，感谢支持。",
  wechat: "/support/wechat-qr.png",
  wechatLabel: "微信收款码",
  alipay: "/support/alipay-qr.png",
  alipayLabel: "支付宝收款码",
} as const;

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

// 项目分类：用于项目页筛选。
export const PROJECT_CATEGORIES = ["全部", "Android", "Windows", "数据库 / AI"] as const;

// 项目与技能：从首页搬到 /projects 页，列表左图右文，点击标题进详情页。
export interface Project {
  id: string;
  title: string;
  category: string;
  excerpt: string;
  cover: string;
  repo: string;
  repoLabel: string;
  release?: string;
  chips: string[];
  releaseDate?: string;
  highlights: string[];
  sections: { heading: string; body: string }[];
  gallery?: { src: string; alt: string }[];
  legal: string;
}

export const PROJECTS: Project[] = [
  {
    id: "xiaoldao",
    title: "小灵岛 · 通知岛",
    category: "Android",
    excerpt: "Android 顶部通知胶囊，为微信、取件码、外卖、闹钟和音乐弹开。纯 Java，两个 overlay 窗口，没有 WebView；官网与 APK 已公开发布。",
    cover: "/projects/xiaoldao-light-usage.jpg",
    repo: "https://github.com/Kreston8/xiaoldao",
    repoLabel: "Kreston8/xiaoldao",
    release: "https://github.com/Kreston8/xiaoldao/releases/latest",
    releaseDate: "2026-11-26",
    chips: ["Android 8.0+", "Java", "Overlay", "MIT"],
    highlights: ["v2.25.14 已发布", "纯 Java · 无 WebView", "无账号 · 无统计"],
    sections: [
      {
        heading: "上线发布",
        body: "小灵岛已公开发布，当前版本 v2.25.14（minSdk 26，Android 8.0+）。单文件通用 APK，无需 Root、无需 Google Play、无需注册账号。官网 xiaoldao.kreston8.xyz 与 GitHub Pages 文档同步上线，CI 在每次 android/** 提交后自动构建并发布新包。",
      },
      {
        heading: "做了什么",
        body: "屏幕顶部一颗黑色胶囊，桌面一颗常驻小药丸：消息卡片、快递取件码双击复制、外卖倒计时、待办与闹钟提醒、音乐歌词条，以及天气 / AQI / 农历 / 屏幕时间等常驻信息。手势支持点按打开、双击复制、左滑关闭、上滑切换与长按隐藏三分钟。",
      },
      {
        heading: "边界与隐私",
        body: "白名单只放行上述几类卡片，普通通知、验证码与导航不会上岛；不绘制在状态栏之上，锁屏隐藏。天气为手填城市，不申请定位权限；无埋点、无账号、无广告，全部开关关闭时应用不发起任何网络请求。",
      },
    ],
    gallery: [
      { src: "/projects/xiaoldao-shot-island.jpg", alt: "小灵岛「岛」主页与运行状态真实截图" },
      { src: "/projects/xiaoldao-cards-square.jpg", alt: "小灵岛取件码、外卖、闹钟、来电与音乐卡片真实截图" },
      { src: "/projects/xiaoldao-usage-closeup.jpg", alt: "小灵岛使用中：取件码、外卖、闹钟与常驻小药丸" },
    ],
    legal: "「Dynamic Island」「灵动岛」为 Apple Inc. 商标；MIUI、HyperOS、小米、微信、美团、网易云音乐等均为各自权利人所有，仅用于说明兼容性，不代表授权或背书。图标与表情为本项目原创绘制，灵感致谢见仓库 NOTICE。截图不含真实个人信息。",
  },
  {
    id: "kurocat-puppy",
    title: "小金毛桌宠 · KuroCat-Puppy",
    category: "Windows",
    excerpt: "Windows 桌面上的小金毛幼犬：坐在键盘上陪打字，头会跟着鼠标转。13 张 PNG 序列帧编进单文件 EXE，9 方向注视带防抖，免安装、完全离线。",
    cover: "/projects/kurocat-cover.jpg",
    repo: "https://github.com/Kreston8/KuroCat-Puppy",
    repoLabel: "Kreston8/KuroCat-Puppy",
    release: "https://github.com/Kreston8/KuroCat-Puppy/releases/latest",
    releaseDate: "2026-11-26",
    chips: ["Windows 10/11", "C++17", "PNG 序列帧", "MIT"],
    highlights: ["v1.0.1 单文件 EXE", "9 方向视线跟随", "约 6.5 MB · 离线运行"],
    sections: [
      {
        heading: "上线发布",
        body: "v1.0.1 已在 GitHub Releases 发布：单个 GoldenPuppy-DesktopPet-v1.0.1.exe（约 6.5 MB），Windows 10 / 11 x64 双击运行，无需安装、无需运行库、不联网。README 提供了 SHA256 校验值与构建方式。",
      },
      {
        heading: "做了什么",
        body: "把上游矢量猫皮肤改造成 13 张 PNG 手绘序列帧，直接编入 exe 的 RCDATA 资源。支持待机、抬头、低头、捕猎、打字、摸头六种姿态；鼠标位置驱动 9 个朝向转头，带迟滞防抖；打字姿态下沉 21 px 贴到键帽，帧间 170 ms 交叉淡出。保留上游物理回弹、贴边与 4 套猫皮肤。",
      },
      {
        heading: "素材与扩展",
        body: "替换 windows/skin/ 下的同名 PNG 即可换成别的狗狗。程序按 idle.png 为基准自动抠底并依脚部地标对齐。README 中列出了 101–113 的资源 ID 与构图要求。",
      },
    ],
    gallery: [
      { src: "/projects/kurocat-preview-states.png", alt: "小金毛桌宠六种姿态真实渲染预览" },
    ],
    legal: "程序与物理、渲染框架、猫皮肤来自上游 chanke17/KuroCat（MIT，Copyright © 2026 chanke17），本仓库为改造分支并完整保留上游版权声明。小金毛贴图由本仓库作者提供；「Windows」等名称归各自权利人所有，仅用于说明运行环境。",
  },
  {
    id: "nl2sql-mini",
    title: "nl2sql-mini",
    category: "数据库 / AI",
    excerpt: "约 500 行 Python 的最小 NL2SQL：自然语言 → 提取 SQLite Schema → 调 LLM 生成 SQL → 只读执行，报错自动回喂重试。以源码形式公开发布。",
    cover: "/projects/nl2sql-mini-flow.jpg",
    repo: "https://github.com/Kreston8/nl2sql-mini",
    repoLabel: "Kreston8/nl2sql-mini",
    chips: ["Python", "FastAPI", "SQLite", "LLM"],
    highlights: ["约 500 行代码", "只允许 SELECT", "本地运行 · 无埋点"],
    sections: [
      {
        heading: "发布说明",
        body: "以源码形式公开发布，用于本地学习与实验，不提供托管服务、不采集用户数据，也不依赖任何特定厂商的闭源平台。仓库提供依赖清单、示例数据初始化脚本与 curl 验证命令。",
      },
      {
        heading: "工作原理",
        body: "schema.py 提取 SQLite 建表语句与每张表前 3 行示例数据拼成精简 Prompt，避免整库塞入；sql_gen.py 调用任意 OpenAI 兼容接口生成 SQL；executor.py 做安全检查，只允许 SELECT 执行；若报错，把错误信息回喂 LLM 自动重试一次，最后以 JSON 返回。",
      },
      {
        heading: "边界与隐私",
        body: "仅本地运行；输入的自然语言、表结构与生成的 SQL 会发送给你自己配置的 LLM 接口，本项目不额外上传任何数据。示例数据由 init_db.py 生成，不含真实个人信息；不要把生产库或敏感表直接接入未经验证的 LLM。",
      },
    ],
    legal: "独立的非商业开源实验，与 DB-GPT、DeepSeek、OpenAI、通义千问等任何项目或厂商无隶属、背书或赞助关系；相关名称仅用于说明技术栈，商标归各自权利人所有。仓库不含第三方闭源代码、Logo 或付费素材。",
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
