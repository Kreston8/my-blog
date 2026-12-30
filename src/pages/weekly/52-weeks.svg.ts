import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { buildWeeklyGoalSvg } from "../../utils/weeklyGoal";

// 周刊页头右侧的 52 格进度墙：构建时读取周刊发布时间，按 ISO 周自动点亮。
// 哪一周发了周刊，对应格子就亮；没发的周留白。改稿件后重新构建（push 到 main）即生效。
export const GET: APIRoute = async () => {
  const issues = await getCollection("weekly");
  const svg = buildWeeklyGoalSvg(issues.map((issue) => issue.data.pubDate));
  return new Response(svg, {
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
};
