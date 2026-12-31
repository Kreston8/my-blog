# LogFlow Theme

[简体中文](README.md) | [English](README.en.md)

一个简洁、内容优先的 Astro 博客主题，适合中文写作、个人主页和技术文档。

> A compact, content-first Astro theme for blogs and personal sites.

![主题总览](public/screenshots/overview.png)

## 功能

- Markdown/MDX、代码高亮、一键复制和可选文章头图
- 周刊与文章两条内容线（/weekly/ 与 /blog/），各有列表、标签与详情页；周刊列表页与每期详情页都带投稿入口（/weekly/submit/）
- 项目、导航（工具 + 链接合并）、关于（含友链）各自独立成页（/projects/ /navigation/ /about/）；旧地址 /toolbox/、/links/ 已通过 public/_redirects 301 到 /navigation/，/friends/ 301 到 /about/
- 专题、标签、年份归档
- 零依赖静态文章搜索，支持标题、摘要和标签
- 明暗主题、响应式移动端导航和键盘焦点样式
- RSS、sitemap、canonical、Open Graph 和 Twitter Card
- 可选 Giscus 评论与 GitHub 活跃度组件
- 纸质编辑风格：暖白底、细线分隔、衬线标题 + 等宽数字，锈红作为唯一强调色


## 快速开始

```bash
git clone git@github.com:Kreston8/my-blog.git
cd my-blog
npm install
npm run dev
```

开发地址默认为 `http://localhost:4321`。要求 Node.js `>=22.12.0`。

```bash
npx astro check
npm run build
npm run preview
```

## 首次配置

大多数站点信息集中在 `src/consts.ts`：

| 配置 | 用途 | 必填 |
| --- | --- | --- |
| `SITE_TITLE` | 站点标题、Header、RSS | 是 |
| `SITE_DESCRIPTION` | 默认 SEO 描述 | 是 |
| `SITE_URL` | 生产站点地址 | 部署时是 |
| `COPYRIGHT_NAME` | 页脚版权名称 | 否 |
| `PAGE_COPY` | 各页面标题和描述 | 否 |
| `NAV_LINKS` | 桌面端和移动端导航 | 否 |
| `SOCIAL_LINKS` | 页脚社交链接 | 否 |
| `HOME` | 首页头像、简介、格言和文章数量 | 否 |
| `GH_CONTRIBUTE` | GitHub 活跃度区块 | 否 |
| `COMMENTS` | Giscus 评论系统 | 否 |
| `SEARCH` | 搜索开关和最大结果数 | 否 |

友链位于 `src/config/friend-links.ts`，按 `FriendLink` 接口添加即可；未填写 `avatar` 时自动使用 favicon。

颜色、字体、间距、宽度和圆角等设计令牌位于 `src/styles/global.css` 顶部的 CSS 变量中。

## 写作

文章放在 `src/content/blog/`，支持 `.md` 和 `.mdx`。最小 Frontmatter：

```yaml
---
title: 我的第一篇文章
description: 一句话摘要
pubDate: 2026-07-16
---
```

完整字段：

```yaml
---
title: Frontmatter 使用实践
description: 文章摘要
pubDate: 2026-07-16
updatedDate: 2026-07-17
collection: Astro
collectionDescription: Astro 主题开发记录
tags:
  - Astro
  - Theme
heroImage: ./cover.png
---
```

`title`、`description` 和 `pubDate` 必填，其余字段可选。无 `heroImage` 时不会出现破损图片或空的社交图片元信息。

### 文章排期（每日定时发布）

- 构建时只展示 `pubDate` 不晚于当前时间的文章：未来日期的文章不会生成详情页，也不会出现在列表、标签、专题、搜索和侧栏（逻辑在 `src/utils/blog.ts`）。
- `.github/workflows/deploy-cloudflare.yml` 每天 UTC 00:00（北京时间 08:00）自动重新构建并部署，到点的文章自动上线；也可以在 Actions 页面手动点 `workflow_dispatch`。
- 本地验证排期：`BUILD_NOW=2027-01-03T08:00:00+08:00 npm run build`（Windows PowerShell：`$env:BUILD_NOW='2027-01-03T08:00:00+08:00'; npm run build`）。

### 周刊

周刊放在 `src/content/weekly/`，每期一个 md。和「文章」并列，是站点的第二条内容线：

```yaml
---
title: 小灵岛的通知岛上了 Android
issue: 1                  # 期号
pubDate: 2026-12-28
description: 第 1 期：……
tags: [周刊, 数据库]
items:                    # 本期条目，按日期倒序展示
  - date: 2026-12-28
    tag: 项目
    title: 小灵岛（xiaoldao）
    url: https://xiaoldao.kreston8.xyz/
    note: 一句话说明
---
```

会生成 `/weekly/`（列表，按期号倒序）、`/weekly/<id>/`（详情）、`/weekly/tags/<tag>/`（标签）。
`/blog/` 仍是文章；导航栏里「周刊」「文章」并排。

周刊页头右侧是「2027 集邮册」：[WeeklyStamps.astro](src/components/WeeklyStamps.astro) 里 52 枚「国潮」简笔画邮票按 **2027 年 1 月 1 日（当年第一个周五）起每 7 天一期**排列：第 1 期 1/1–1/7，第 2 期 1/8–1/14，…，第 52 期 12/24–12/30；每枚邮票显示的日期就是该期的周五日期（如「2027年1月1日（周五）」）。画面：深色满版底 + 米白粗线 + 撞色块，宽纸边与齿孔花边，底部印「2027 · 当周主题名」。主题以国内节日 / 二十四节气 + 天津地标、气候与老味为主——小寒糖葫芦、腊八粥、古文化街灯会、煎饼果子、桃花堤、五大道海棠、独乐寺、滨海图书馆、解放桥开桥、瓷房子、风筝魏、海河龙舟、盘山、航母公园、天津之眼与日全食、渤海开海、黄崖关长城、海河红嘴鸥、鼓楼雪景、狗不理包子、十八街麻花、天津建卫 623 年、世纪钟等（完整清单与图案见 `src/data/weeklyStampsQ1–Q4.ts`）。构建时按每期周刊的 `pubDate` 自动点亮：发布日落在第 N 期的 7 天区间，第 N 枚邮票就变彩色，并在放大集邮册里用泼墨字体命名「第n期」（n 为 issue 号）；没发的期保持灰色、没有名字。页头缩略集邮册点击弹出放大版（`<dialog>`），鼠标经过任意邮票会微微放大；左键点击任意邮票（灰色或彩色）会在弹窗详情栏显示该格日期、主题与状态，彩色邮票的详情里给出可点击的「第n期《标题》」链接进入该期。跨年后改 `WEEKLY_GOAL.year` 即可，新增周刊后重新构建（push 到 main）自动生效。

### 周刊投稿

`/weekly/` 列表页和每期 `/weekly/<id>/` 详情页都会显示投稿入口，指向 `/weekly/submit/`。
读者投的是**单条推荐**——一个有意思的网站、项目、工具、文章、语录或图片，不是整期周刊；每条会归入某一期周刊的对应分类（网站 / 项目 / 工具 / 文章 / 语录 / 图片），每期每个分类收 1–2 条。
投稿页把表单内容整理成一段文字，交给读者的邮件客户端（`mailto:`）或 GitHub Issue，不经过本站服务器，也不需要额外的接口或密钥。
收件邮箱、GitHub 仓库与 Label、推荐类型、文案都在 `src/consts.ts` 的 `WEEKLY_SUBMIT` 里配置；`enabled: false` 时入口和表单一起隐藏。
在 GitHub 提交的投稿会带上 `周刊投稿` label（仓库里没有这个 label 时 GitHub 会忽略，可自行新建）。

## 搜索

搜索索引在构建时生成，包含 `src/content/blog/` 的文章和 `src/content/weekly/` 的周刊（标题、摘要、标签），不会收录正文。索引会在首次打开搜索时由浏览器加载，不依赖服务端或第三方搜索服务。

点击 Header 中的搜索图标，或按 `Ctrl/Command + K`、`/` 打开搜索；使用 `↑`、`↓` 选择结果，按 `Enter` 打开。通过 `src/consts.ts` 中的 `SEARCH.enabled` 控制入口，通过 `SEARCH.maxResults` 设置最多显示的结果数。

## Giscus

在 GitHub 仓库启用 Discussions 后，修改 `src/consts.ts` 中的 `COMMENTS` 并填写 `repoId`、`categoryId`。评论默认关闭；字段不完整时页面会显示配置提示。

## 图片与头像

- 头像：省略 `avatar` 即使用 `public/favicon.svg`。
- 文章图片：可放在文章目录并通过 `heroImage` 引用，但不是必需项。
- favicon：替换 `public/favicon.svg` 即可更新默认头像和站点图标。

## 部署

推送到 `main` 后由 GitHub Actions 自动构建并部署到 **Cloudflare Workers**（静态资源，配置见 `wrangler.jsonc`，工作流 `.github/workflows/deploy-cloudflare.yml`）：

- 站点地址：<https://kreston8.xyz>
- 部署前需要在仓库 Settings → Secrets and variables → Actions 配置两个 secret：
  - `CLOUDFLARE_API_TOKEN` — Cloudflare → My Profile → API Tokens → Create Token（模板选 Edit Cloudflare Workers）
  - `CLOUDFLARE_ACCOUNT_ID` — Cloudflare 控制台 Workers & Pages 页面右侧的 Account ID
- 缺 secret 时工作流会在 Check 步骤直接报错，不会白跑构建。
- wrangler 版本固定在 `devDependencies`（v4），本地与 CI 用同一条命令：`npm ci && npm run build && npx wrangler deploy`。
- 本地验证部署配置（不上传）：`npx wrangler deploy --dry-run`；带接口的完整本地预览：`npx wrangler dev`（静态页面 + `/api/views` 一起跑）。
- 阅读次数：`worker/index.js` 里的 `/api/views` 接口 + 一个 Durable Object（`PageViews`，SQLite 存储，绑定见 `wrangler.jsonc`）。静态页面仍由 assets 直接发，只有这个接口进 Worker；按页面路径计数，不记录访客信息，也没有第三方脚本。首次部署时 `migrations` 会自动创建这个 Durable Object。

## 自定义边界

- 站点文案与行为：`src/consts.ts`
- 友链：`src/config/friend-links.ts`
- 文章与 About：`src/content/`
- 颜色、字体、间距和布局密度：`src/styles/global.css`
- 页面结构：`src/pages/`、`src/layouts/`、`src/components/`
- 导航页图标：`public/nav-icons/` 与 `src/data/nav-icons.json`，由 `python scripts/fetch_nav_icons.py` 抓取生成（需要 Pillow，SVG 图标还需要本地 Node + sharp）。key 规则：普通站点用域名，GitHub 上的项目按 `github.com/<owner>/<repo>` 单独取它自己的头像或官网 favicon（不再是统一的 GitHub logo，清单见脚本里的 `SOURCES`）；页面上直接显示原图标、不套底框，抓不到的退回线性图标。新增条目后跑一次脚本即可

优先通过配置和内容完成定制，只有需要改变结构时才修改组件或布局。

## License

MIT
