// 站点基础信息：用于 Header、SEO、RSS、sitemap 与页脚。
export const SITE_TITLE = "Kreston8";
export const SITE_DESCRIPTION = "数据库与运维，顺便做点小工具。";
export const SITE_URL = "https://kreston8.xyz";
export const COPYRIGHT_NAME = "唐浩";
export const WEEKLY_TITLE = "唐浩科技周刊";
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

// 周刊投稿：读者推荐自己发现的有意思的网站、项目、工具、文章、语录或图片（不是投整期周刊）。
// 每期周刊按分类各收 1–2 条，投稿会归到对应分类里。入口同时显示在周刊列表页与每期详情页，
// 表单指向 /weekly/submit/；投稿不经过本站服务器——投稿页在浏览器里拼好邮件（mailto）
// 或 GitHub Issue 链接，由读者自己发出。enabled=false 时隐藏入口。
export const WEEKLY_SUBMIT = {
  enabled: true,
  kicker: "投稿",
  title: "投稿有趣的东西",
  description: "发现有意思的网站、项目、工具、文章、语录或图片？投稿给周刊。",
  cta: "去投稿",
  email: "kreston8@163.com",
  githubRepo: "Kreston8/my-blog",
  githubLabel: "周刊投稿",
  types: [
    { name: "网站", hint: "有意思的站点、在线小实验、冷门宝藏页", requireLink: true },
    { name: "项目", hint: "开源项目、独立作品、GitHub 上的好玩仓库", requireLink: true },
    { name: "工具", hint: "顺手的软件、插件、命令行小工具", requireLink: true },
    { name: "文章", hint: "好读的博文、教程、清单或帖子", requireLink: true },
    { name: "语录", hint: "一句话、一段书摘，或你自己写过的一句", requireLink: false },
    { name: "图片", hint: "有意思的插画、摄影、截图或梗图，给图片或原帖链接", requireLink: true },
  ],
  note: "选中的会写进某一期周刊的对应分类，并注明推荐人；链接和措辞可能会被精简。",
} as const;

// 周刊页头「52 格进度墙」的目标年份：按该年的 ISO 周（周一至周日，2027 年正好 52 周）统计，
// 哪一周发了周刊就点亮对应格，没发就留白；跨年后改这里的 year 即可。
export const WEEKLY_GOAL = {
  year: 2027,
  weeks: 52,
} as const;

// 底部赞赏弹窗：微信与支付宝收款码图片，替换 public/support/ 下同名文件即可更新。
export const SUPPORT = {
  label: "赞赏",
  title: "请我喝杯奶茶",
  note: "如果您觉得还不错，就赏杯奶茶喝吧",
  wechat: "/support/wechat-qr.png",
  wechatLabel: "微信收款码",
  alipay: "/support/alipay-qr.png",
  alipayLabel: "支付宝收款码",
} as const;

// 静态页面标题与概述：同时用于页面标题区域和 SEO description。
export const PAGE_COPY = {
  weekly: {
    title: "唐浩科技周刊",
    description: "每周一份清单：做了什么、读了什么、有什么值得留下。",
    descriptionItalic: false,
  },
  weeklySubmit: {
    title: "投稿",
    description: "推荐你最近发现的有意思的网站、项目、工具、文章、语录或图片：写清楚它是什么、有趣在哪，合适的会出现在之后的某一期周刊里。",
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
  navigation: {
    title: "导航",
    description: "工具箱和链接合成一页：干活时会点开的工具、会翻的文档与网站，按用途分组，鼠标悬停看说明。",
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
  about: {
    title: "关于",
    description: "关于作者、本站和内容授权；友链与交换方式也放在这里。",
    descriptionItalic: false,
  },
} as const;

// Header 导航入口：每一栏一个独立页面，不再是一张长页。
export const NAV_LINKS = [
  { href: "/", label: "首页" },
  { href: "/weekly", label: "周刊" },
  { href: "/blog", label: "文章" },
  { href: "/projects", label: "项目" },
  { href: "/navigation", label: "导航" },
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
  website?: string;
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
    excerpt: "Android 顶部通知胶囊，桌面还有一颗常驻小药丸：消息、取件码、外卖、待办、来电、闹钟和音乐歌词按白名单上岛。纯 Java，两个悬浮窗，没有 WebView；官网与 APK 已公开发布。",
    cover: "/projects/xiaoldao-cover.jpg",
    repo: "https://github.com/Kreston8/xiaoldao",
    repoLabel: "Kreston8/xiaoldao",
    release: "https://github.com/Kreston8/xiaoldao/releases/latest",
    website: "https://xiaoldao.kreston8.xyz/",
    releaseDate: "2026-11-26",
    chips: ["Android 8.0+", "Java", "Overlay", "MIT"],
    highlights: ["v2.25.14 已发布", "纯 Java · 无 WebView", "无账号 · 无统计"],
    sections: [
      {
        heading: "上线发布",
        body: "小灵岛已公开发布，当前版本 v2.25.14（minSdk 26，Android 8.0+）。单文件通用 APK，不需要 Root、Google Play 或注册账号。官网 xiaoldao.kreston8.xyz 提供中文文档、逐项开关说明与浅色主题实拍；CI 在每次 android/** 提交后自动构建并发布新包。",
      },
      {
        heading: "做了什么",
        body: "屏幕顶部一颗黑色胶囊，桌面还有一颗常驻小药丸，全部来自真实浅色桌面实拍：微信 / QQ 消息卡片、短信取件码（驿站名 + 取件码，双击只复制那串码）、外卖到达倒计时、便签待办、来电、闹钟提前十五分钟提醒，以及网易云音乐的逐字歌词条；药丸显示天气、AQI、小灵岛表情、每日一句、农历节气与屏幕时间。手势支持点按打开、双击复制、左滑永久关闭、上滑切换、长按后上滑隐藏三分钟；八种深色调色板与 0–100% 不透明度可调。",
      },
      {
        heading: "边界与隐私",
        body: "白名单只放行上述几类卡片，普通通知、验证码与导航不会上岛；除来电和闹钟外只在桌面显示，不绘制在状态栏之上，锁屏隐藏。天气为手填城市，不申请定位权限；蓝牙耳机电量因系统无公开 API 已在 2.16 移除。无埋点、无账号、无广告，全部开关关闭时应用不发起任何网络请求。",
      },
    ],
    gallery: [
      { src: "/projects/xiaoldao-card-messages.jpg", alt: "消息卡片：微信、QQ 的联系人头像、发送者和一行内容" },
      { src: "/projects/xiaoldao-card-pickup.jpg", alt: "取件码卡片：驿站名 + 取件码，双击只复制那串码" },
      { src: "/projects/xiaoldao-card-delivery.jpg", alt: "外卖卡片：美团 / 闪购 / 京东 / 七鲜，带实时到达倒计时" },
      { src: "/projects/xiaoldao-card-alarm.jpg", alt: "闹钟卡片：下一个闹钟提前十五分钟提醒" },
      { src: "/projects/xiaoldao-card-calls.jpg", alt: "来电卡片：Android 12+ 不提供号码，显示「未知号码」" },
      { src: "/projects/xiaoldao-card-music.jpg", alt: "音乐歌词条：专辑封面加当前那句歌词，逐字亮起" },
      { src: "/projects/xiaoldao-card-standby.jpg", alt: "桌面常驻小药丸：天气、AQI、表情、每日一句、农历节气、屏幕时间" },
      { src: "/projects/xiaoldao-card-todo.jpg", alt: "待办卡片：来自小米笔记等便签应用的通知" },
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
    excerpt: "约 430 行 Python 的最小 NL2SQL：一句中文问题 → 读 SQLite 表结构 → 调 LLM 生成一条 SELECT → 校验只读并执行，报错回喂重试一次。Gradio 单页界面，v1.0.0 已发布。",
    cover: "/projects/nl2sql-mini-flow.jpg",
    repo: "https://github.com/Kreston8/nl2sql-mini",
    repoLabel: "Kreston8/nl2sql-mini",
    release: "https://github.com/Kreston8/nl2sql-mini/releases/latest",
    website: "https://nl2sql-mini.kreston8.xyz/zh/",
    releaseDate: "2026-12-29",
    chips: ["Python", "SQLite", "Gradio", "LLM"],
    highlights: ["v1.0.0 已发布", "约 430 行 Python", "只放行 SELECT / WITH"],
    sections: [
      {
        heading: "上线发布",
        body: "v1.0.0 已在 GitHub Releases 发布，以源码形式提供，用于本地学习与实验，不提供托管服务、不采集用户数据。官网 nl2sql-mini.kreston8.xyz（中文 / English）与重写后的 README 同步上线，仓库附 MIT 许可。",
      },
      {
        heading: "工作原理",
        body: "schema.py 只列 sqlite_master 表名与 PRAGMA table_info 的列名、类型，不读任何数据行；sql_gen.py 把表结构、固定的表关系与两条业务规则（销售额只算 status='已完成'、明细加 LIMIT 1000）交给任意 OpenAI 兼容接口，temperature 0.1、max_tokens 500，429 等 2 秒、空输出等 1 秒，最多 5 次；executor.py 要求 SELECT / WITH 开头并拦截写操作关键词，以 PRAGMA query_only 执行、最多返回 1000 行；web.py 在报错时把 SQLite 错误回喂给模型重试一次，再把生成的 SQL、结果表与状态显示在 Gradio 页面上。",
      },
      {
        heading: "边界与隐私",
        body: "仅本地运行，离开本机的只有问题、表结构字符串与重试时的 SQLite 报错，不发送数据行。只读防护是关键词扫描加只读连接，不是沙箱；业务规则写死在 Prompt 里；没有 HTTP API，唯一入口是 web.py 起的 Gradio 页面（0.0.0.0:7860，同一局域网也能访问）。示例数据由 init_db.py 随机生成，不含真实个人信息。",
      },
    ],
    legal: "独立的非商业开源实验，与 DB-GPT、DeepSeek、OpenAI、智谱、通义千问等任何项目或厂商无隶属、背书或赞助关系；相关名称仅用于说明技术栈，商标归各自权利人所有。仓库不含第三方闭源代码、Logo 或付费素材；界面截图来自本地运行，只使用随机示例数据。",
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
  // 自定义主题：在官方主题上只改了评论数标题的字号，文件在 public/giscus/
  themeLight: `${SITE_URL}/giscus/light.css`,
  themeDark: `${SITE_URL}/giscus/dark.css`,
  lang: "zh-CN",
} as const;
