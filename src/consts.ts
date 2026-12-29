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
