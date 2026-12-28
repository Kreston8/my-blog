import { getCollection } from "astro:content";
import type { APIRoute } from "astro";
import type { SearchIndexItem } from "../utils/search";
import { withBase } from "../utils/withBase";

export const GET: APIRoute = async () => {
  const posts = await getCollection("blog");
  const issues = await getCollection("weekly");

  const index: SearchIndexItem[] = [
    ...posts.map((post) => ({
      id: post.id,
      title: post.data.title,
      description: post.data.description,
      tags: post.data.tags ?? [],
      pubDate: post.data.pubDate.toISOString(),
      url: withBase(`/blog/${post.id}/`),
    })),
    ...issues.map((issue) => ({
      id: `weekly-${issue.id}`,
      title: `第 ${issue.data.issue} 期 · ${issue.data.title}`,
      description: issue.data.description ?? issue.data.title,
      tags: ["周刊", ...(issue.data.tags ?? [])],
      pubDate: issue.data.pubDate.toISOString(),
      url: withBase(`/weekly/${issue.id}/`),
    })),
  ].sort((a, b) => Date.parse(b.pubDate) - Date.parse(a.pubDate));

  return new Response(JSON.stringify(index), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
};
