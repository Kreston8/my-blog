import { WEEKLY_GOAL } from "../consts";

const MONO = "'JetBrains Mono', Consolas, 'Courier New', monospace";
const SERIF = "Georgia, 'Songti SC', 'Noto Serif SC', 'Source Han Serif SC', serif";
const SANS = "ui-sans-serif, 'PingFang SC', 'Microsoft YaHei', sans-serif";

/** ISO 8601 周：周一为一周开始，包含当年第一个周四的那一周是第 1 周。 */
export function isoWeek(date: Date): { year: number; week: number } {
  const d = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  const day = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - day);
  const yearStart = Date.UTC(d.getUTCFullYear(), 0, 1);
  const week = Math.ceil(((d.getTime() - yearStart) / 86400000 + 1) / 7);
  return { year: d.getUTCFullYear(), week };
}

/** 目标年份里已发周刊的周号（1–52）；同一周发多期也只算点亮一格。 */
export function litWeeks(dates: Date[], year: number = WEEKLY_GOAL.year): Set<number> {
  const lit = new Set<number>();
  for (const date of dates) {
    const { year: weekYear, week } = isoWeek(date);
    if (weekYear === year && week >= 1 && week <= WEEKLY_GOAL.weeks) lit.add(week);
  }
  return lit;
}

/** 周刊页头右侧的 52 格进度墙 SVG：4 行 × 13 列，每个格子 = 目标年的一周。 */
export function buildWeeklyGoalSvg(dates: Date[]): string {
  const { year, weeks } = WEEKLY_GOAL;
  const lit = litWeeks(dates, year);
  const litCount = lit.size;

  // 52 格：4 行 × 13 列，铺满 72–1128 的内容宽度
  const x0 = 72;
  const y0 = 232;
  const w = 72;
  const h = 42;
  const gx = 10;
  const gy = 10;
  const cols = 13;

  const tiles: string[] = [];
  for (let n = 1; n <= weeks; n += 1) {
    const row = Math.floor((n - 1) / cols);
    const col = (n - 1) % cols;
    const x = x0 + col * (w + gx);
    const y = y0 + row * (h + gy);
    const label = String(n).padStart(3, "0");
    if (lit.has(n)) {
      tiles.push(`    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#a83c1c" stroke="#a83c1c" stroke-width="1.2"/>`);
      tiles.push(`    <text x="${x + 9}" y="${y + 19}" fill="#fffefa" font-family="${MONO}" font-size="14" font-weight="700">${label}</text>`);
    } else {
      tiles.push(`    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#fffefa" stroke="#d9d6cb" stroke-width="1.2"/>`);
      tiles.push(`    <text x="${x + 8}" y="${y + 18}" fill="#b3b1a6" font-family="${MONO}" font-size="12">${label}</text>`);
    }
  }

  const caption =
    litCount === 0
      ? `${year} 年还没点亮一格：哪周发了周刊，哪周点亮。`
      : litCount >= weeks
        ? `${weeks} 格全部点亮：一整年，一期不落。`
        : `已点亮 ${litCount} 格，剩下 ${weeks - litCount} 格，一周一格慢慢写。`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 600" width="1200" height="600" role="img" aria-labelledby="weekly-goal-title weekly-goal-desc">
  <title id="weekly-goal-title">${year} 年周刊 52 格进度墙：已点亮 ${litCount} 格</title>
  <desc id="weekly-goal-desc">一年 ${weeks} 周的 ${weeks} 个格子排成 4 行 13 列；哪一周发了周刊，对应格子点亮为锈红色，没有发的周留白，目前点亮 ${litCount} 格。</desc>
  <rect width="1200" height="600" fill="#f4f2ea"/>
  <rect x="24" y="24" width="1152" height="552" rx="20" fill="#fcfbf6" stroke="#d9d6cb" stroke-width="1.5"/>

  <text x="72" y="84" fill="#a83c1c" font-family="${MONO}" font-size="14" letter-spacing="2.5">WEEKLY · ${year} · 52 WEEKS</text>
  <text x="1128" y="84" text-anchor="end" fill="#6b6c66" font-family="${MONO}" font-size="14" letter-spacing="2">${litCount} / ${weeks}</text>
  <line x1="72" y1="102" x2="1128" y2="102" stroke="#d9d6cb" stroke-width="1"/>

  <text x="72" y="190" fill="#1a1c1e" font-family="${SERIF}" font-size="60" font-weight="600" letter-spacing="1">先写满 <tspan fill="#a83c1c">${weeks}</tspan> 格</text>
  <text x="1128" y="188" text-anchor="end" fill="#5f615b" font-family="${SERIF}" font-size="28">一年 ${weeks} 期，从第 1 格开始。</text>

  <g>
${tiles.join("\n")}
  </g>

  <rect x="72" y="459" width="9" height="9" fill="#a83c1c"/>
  <text x="92" y="470" fill="#5f615b" font-family="${SANS}" font-size="18">${caption}</text>
  <text x="1128" y="469" text-anchor="end" fill="#8b8a82" font-family="${SANS}" font-size="14">每期六个分类：网站 · 项目 · 工具 · 文章 · 语录 · 图片</text>

  <line x1="72" y1="504" x2="1128" y2="504" stroke="#d9d6cb" stroke-width="1"/>
  <text x="72" y="548" fill="#1a1c1e" font-family="${SERIF}" font-size="24" font-weight="600">唐浩的周刊</text>
  <text x="1128" y="546" text-anchor="end" fill="#6b6c66" font-family="${MONO}" font-size="12.5" letter-spacing="1.5">KRESTON8 / LAB · ${year}</text>
</svg>
`;
}
