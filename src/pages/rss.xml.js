import { getCollection } from "astro:content";
import rss from "@astrojs/rss";
import { PAGE_COPY, WEEKLY_TITLE } from "../consts";

const WEEKLY_SITE = new URL("/weekly/", "https://kreston8.xyz");

export async function GET(context) {
  const issues = (await getCollection("weekly")).sort(
    (a, b) => b.data.issue - a.data.issue,
  );

  return rss({
    title: WEEKLY_TITLE,
    description: PAGE_COPY.weekly.description,
    site: WEEKLY_SITE,
    items: issues.map((issue) => ({
      title: `第 ${issue.data.issue} 期 · ${issue.data.title}`,
      description: issue.data.description ?? issue.data.title,
      pubDate: issue.data.pubDate,
      link: `/weekly/${issue.id}/`,
    })),
  });
}
