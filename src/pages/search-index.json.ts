import { getCollection, getEntry } from "astro:content";
import type { APIRoute } from "astro";
import { PAGE_COPY, PROJECTS, SITE_DESCRIPTION, SITE_TITLE, WEEKLY_SUBMIT } from "../consts";
import { NAV_GROUPS, SITE_PICKS } from "../data/links";
import { TOOL_GROUPS } from "../data/tools";
import type { SearchIndexItem } from "../utils/search";
import { getPublishedPosts } from "../utils/blog";
import { withBase } from "../utils/withBase";

/** 把 Markdown / HTML 揉成一行纯文本：只留读得到的字，供全文检索用。 */
const toPlainText = (value: string) =>
  value
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/^\s{0,3}#{1,6}\s+/gm, "")
    .replace(/^\s{0,3}>\s?/gm, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/```[a-zA-Z0-9]*/g, " ")
    .replace(/[ \t]+/g, " ")
    .replace(/\s*\n\s*/g, " ")
    .trim();

/** 单条正文最多收这么多字，避免索引被长文撑爆。 */
const MAX_CONTENT_LENGTH = 12000;
const trimContent = (value: string) => toPlainText(value).slice(0, MAX_CONTENT_LENGTH);

const PAGES_DATE = "2026-01-01T00:00:00.000Z";

export const GET: APIRoute = async () => {
  const [posts, issues, about] = await Promise.all([
    getPublishedPosts(),
    getCollection("weekly"),
    getEntry("about", "index"),
  ]);

  // 导航页：把所有工具与链接的名称、说明拼成一条，搜“DBeaver”这类词也能找到。
  const navigationText = [
    PAGE_COPY.navigation.title,
    PAGE_COPY.navigation.description,
    ...TOOL_GROUPS.flatMap((group) => [group.title, group.intro, ...group.items.flatMap((item) => [item.name, item.desc, ...(item.tags ?? [])])]),
    ...NAV_GROUPS.flatMap((group) => [group.title, group.intro, ...group.items.flatMap((item) => [item.name, item.desc])]),
    ...SITE_PICKS.flatMap((item) => [item.name, item.desc]),
  ].join(" ");

  const index: SearchIndexItem[] = [
    ...posts.map((post) => ({
      id: post.id,
      title: post.data.title,
      description: post.data.description,
      tags: post.data.tags ?? [],
      pubDate: post.data.pubDate.toISOString(),
      url: withBase(`/blog/${post.id}/`),
      content: trimContent(post.body ?? ""),
    })),
    ...issues.map((issue) => ({
      id: `weekly-${issue.id}`,
      title: `第 ${issue.data.issue} 期 · ${issue.data.title}`,
      description: issue.data.description ?? issue.data.title,
      tags: ["周刊", ...(issue.data.tags ?? [])],
      pubDate: issue.data.pubDate.toISOString(),
      url: withBase(`/weekly/${issue.id}/`),
      content: trimContent(
        [
          issue.body ?? "",
          ...issue.data.items.map((item) => [item.tag, item.title, item.note].filter(Boolean).join(" ")),
        ].join(" "),
      ),
    })),
    ...PROJECTS.map((project) => ({
      id: `project-${project.id}`,
      title: project.title,
      description: project.excerpt,
      tags: [project.category, ...project.chips],
      pubDate: project.releaseDate ? `${project.releaseDate}T00:00:00.000Z` : PAGES_DATE,
      url: withBase(`/projects/${project.id}/`),
      content: trimContent(
        [
          project.excerpt,
          project.highlights.join(" "),
          project.sections.map((section) => `${section.heading} ${section.body}`).join(" "),
          project.legal,
        ].join(" "),
      ),
    })),
    // 固定页面：关于、导航，以及几个列表页的说明文字。
    {
      id: "page-about",
      title: PAGE_COPY.about.title,
      description: PAGE_COPY.about.description,
      tags: [],
      pubDate: PAGES_DATE,
      url: withBase("/about/"),
      content: trimContent(about?.body ?? ""),
    },
    {
      id: "page-navigation",
      title: PAGE_COPY.navigation.title,
      description: PAGE_COPY.navigation.description,
      tags: ["工具", "链接", "书签"],
      pubDate: PAGES_DATE,
      url: withBase("/navigation/"),
      content: trimContent(navigationText),
    },
    {
      id: "page-home",
      title: `${SITE_TITLE} · 首页`,
      description: SITE_DESCRIPTION,
      tags: [],
      pubDate: PAGES_DATE,
      url: withBase("/"),
      content: trimContent(
        "种一棵树最好的时间，是十年前，其次是现在。数据库与运维，顺手做点小工具。这里记录可复现的实验、能直接下载的成品，以及每周值得留下的一两件事。",
      ),
    },
    {
      id: "page-weekly",
      title: PAGE_COPY.weekly.title,
      description: PAGE_COPY.weekly.description,
      tags: [],
      pubDate: PAGES_DATE,
      url: withBase("/weekly/"),
      content: PAGE_COPY.weekly.description,
    },
    {
      id: "page-weekly-submit",
      title: `周刊${PAGE_COPY.weeklySubmit.title}`,
      description: PAGE_COPY.weeklySubmit.description,
      tags: ["周刊", WEEKLY_SUBMIT.kicker],
      pubDate: PAGES_DATE,
      url: withBase("/weekly/submit/"),
      content: trimContent(PAGE_COPY.weeklySubmit.description),
    },
    {
      id: "page-blog",
      title: PAGE_COPY.blog.title,
      description: PAGE_COPY.blog.description,
      tags: [],
      pubDate: PAGES_DATE,
      url: withBase("/blog/"),
      content: PAGE_COPY.blog.description,
    },
    {
      id: "page-projects",
      title: PAGE_COPY.projects.title,
      description: PAGE_COPY.projects.description,
      tags: [],
      pubDate: PAGES_DATE,
      url: withBase("/projects/"),
      content: PAGE_COPY.projects.description,
    },
  ].sort((a, b) => Date.parse(b.pubDate) - Date.parse(a.pubDate));

  return new Response(JSON.stringify(index), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
};
