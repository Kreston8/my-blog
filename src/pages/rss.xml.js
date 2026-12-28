import { getCollection } from "astro:content";
import rss from "@astrojs/rss";
import { SITE_DESCRIPTION, SITE_TITLE } from "../consts";

export async function GET(context) {
  const posts = await getCollection("blog");
  const issues = await getCollection("weekly");

  const items = [
    ...posts.map((post) => ({
      ...post.data,
      link: `/blog/${post.id}/`,
      pubDate: post.data.pubDate,
    })),
    ...issues.map((issue) => ({
      title: `第 ${issue.data.issue} 期 · ${issue.data.title}`,
      description: issue.data.description ?? issue.data.title,
      pubDate: issue.data.pubDate,
      link: `/weekly/${issue.id}/`,
    })),
  ].sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf());

  return rss({
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    site: context.site,
    items,
  });
}
