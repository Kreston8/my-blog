export interface SearchIndexItem {
  id: string;
  title: string;
  description: string;
  tags: string[];
  pubDate: string;
  url: string;
  /** 页面正文的纯文本，用于全文检索；旧索引里可能没有这个字段。 */
  content?: string;
}

export type PreparedSearchIndexItem = SearchIndexItem & {
  normalized: {
    title: string;
    description: string;
    tags: string;
    content: string;
  };
};

export function normalizeSearchValue(value: string) {
  return value.normalize("NFKC").toLowerCase();
}

export function getSearchTerms(query: string) {
  return Array.from(new Set(normalizeSearchValue(query).trim().split(/\s+/u).filter(Boolean)));
}

export function prepareSearchIndex(items: SearchIndexItem[]): PreparedSearchIndexItem[] {
  return items.map((item) => ({
    ...item,
    content: item.content ?? "",
    normalized: {
      title: normalizeSearchValue(item.title),
      description: normalizeSearchValue(item.description),
      tags: normalizeSearchValue(item.tags.join(" ")),
      content: normalizeSearchValue(item.content ?? ""),
    },
  }));
}

function countMatches(value: string, term: string) {
  let count = 0;
  let offset = 0;
  while ((offset = value.indexOf(term, offset)) !== -1) {
    count += 1;
    offset += Math.max(term.length, 1);
  }
  return count;
}

function getSearchScore(item: PreparedSearchIndexItem, terms: string[]) {
  const fields = item.normalized;
  const combined = `${fields.title} ${fields.tags} ${fields.description} ${fields.content}`;
  if (!terms.every((term) => combined.includes(term))) return -1;

  return terms.reduce(
    (score, term) =>
      score +
      countMatches(fields.title, term) * 12 +
      countMatches(fields.tags, term) * 8 +
      countMatches(fields.description, term) * 4 +
      // 正文命中算 1 分，重复太多也只算到 5 次，免得长文压过标题命中。
      Math.min(countMatches(fields.content, term), 5) * 1,
    0,
  );
}

export function rankSearchResults(
  items: PreparedSearchIndexItem[],
  terms: string[],
  maxResults: number,
) {
  return items
    .map((item) => ({ item, score: getSearchScore(item, terms) }))
    .filter((result) => result.score >= 0)
    .sort((a, b) => b.score - a.score || Date.parse(b.item.pubDate) - Date.parse(a.item.pubDate))
    .slice(0, maxResults)
    .map((result) => result.item);
}

/**
 * 结果里显示的一行摘要：标题/描述里有命中就用描述，
 * 只有在正文命中时，从正文里截一段命中词附近的文字出来。
 */
export function getSearchSnippet(item: PreparedSearchIndexItem, terms: string[], length = 72) {
  const description = item.description.trim();
  const descriptionNormalized = item.normalized.description;
  const descriptionHit = terms.some((term) => descriptionNormalized.includes(term));
  if (descriptionHit || !item.content) return description || item.content;

  const contentNormalized = item.normalized.content;
  let index = -1;
  for (const term of terms) {
    const found = contentNormalized.indexOf(term);
    if (found >= 0 && (index < 0 || found < index)) index = found;
  }
  if (index < 0) return description || item.content.slice(0, length);

  const start = Math.max(0, index - Math.floor(length / 3));
  const end = Math.min(item.content.length, start + length);
  const excerpt = item.content.slice(start, end).trim();
  return `${start > 0 ? "…" : ""}${excerpt}${end < item.content.length ? "…" : ""}`;
}
