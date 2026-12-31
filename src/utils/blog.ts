import { getCollection, type CollectionEntry } from "astro:content";

/**
 * 站点文章排期：pubDate 晚于构建时刻的文章视为未发布，
 * 不出现在任何列表、搜索、侧栏里，也不生成详情页（直接 404）。
 * 每天由 GitHub Actions 定时（UTC 00:00 / 北京时间 08:00）重新构建，到点的文章自然出现。
 * 本地验证排期时可以用 BUILD_NOW 环境变量模拟构建时刻，例如 BUILD_NOW=2027-01-03T08:00:00+08:00。
 */
function resolveBuildNow() {
  const override = import.meta.env.BUILD_NOW;
  if (typeof override === "string" && override) {
    const parsed = new Date(override);
    if (!Number.isNaN(parsed.valueOf())) return parsed;
  }
  return new Date();
}

export function isPublishedPost(post: CollectionEntry<"blog">, now = resolveBuildNow()) {
  return post.data.pubDate.valueOf() <= now.valueOf();
}

/** 已到发布时间的文章，按发布时间倒序。 */
export async function getPublishedPosts(now = resolveBuildNow()) {
  const posts = await getCollection("blog");
  return posts
    .filter((post) => isPublishedPost(post, now))
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}
