import { WEEKLY_GOAL } from "../consts";
import { STAMPS, type StampDef } from "../data/weeklyStamps";

export interface WeeklyIssueRef {
  id: string;
  number: number;
  title: string;
  pubDate: Date;
}

export interface StampState extends StampDef {
  /** 那一周发布的周刊；没有就是未集到（灰色、无可点链接） */
  issue: WeeklyIssueRef | null;
}

const DAY = 86400000;

/** 目标年份第一个周五的 UTC 零点毫秒数（2027-01-01 正好是周五）。 */
export function firstFriday(year: number): number {
  const jan1 = Date.UTC(year, 0, 1);
  const dow = new Date(jan1).getUTCDay(); // 0=周日 … 5=周五
  return jan1 + ((5 - dow + 7) % 7) * DAY;
}

/** 第 n 期（1–52）的发布日期：当年第一个周五起每 7 天一期，例如「2027年1月1日（周五）」。 */
export function stampDateLabel(year: number, week: number): string {
  const d = new Date(firstFriday(year) + (week - 1) * 7 * DAY);
  return `${year}年${d.getUTCMonth() + 1}月${d.getUTCDate()}日（周五）`;
}

/**
 * 把周刊映射到 52 枚邮票：第 N 期覆盖从当年第一个周五起第 N 段 7 天（第 1 期 1/1–1/7，第 2 期 1/8–1/14 …）。
 * 稿件的 pubDate 落在这段里，就点亮第 N 枚并命名「第n期」（n = 该期周刊的 issue 号）；同一段多期取最新的一期。
 * 没发周刊的期保持未集到；每枚邮票的显示日期统一换成该期的周五日期。
 */
export function buildStamps(issues: WeeklyIssueRef[], year: number = WEEKLY_GOAL.year): StampState[] {
  const start = firstFriday(year);
  const byWeek = new Map<number, WeeklyIssueRef>();
  for (const issue of issues) {
    const day = Date.UTC(issue.pubDate.getUTCFullYear(), issue.pubDate.getUTCMonth(), issue.pubDate.getUTCDate());
    const diff = Math.floor((day - start) / DAY);
    if (diff < 0 || diff >= WEEKLY_GOAL.weeks * 7) continue;
    const week = Math.floor(diff / 7) + 1;
    const prev = byWeek.get(week);
    const newer =
      !prev ||
      issue.pubDate.getTime() > prev.pubDate.getTime() ||
      (issue.pubDate.getTime() === prev.pubDate.getTime() && issue.number > prev.number);
    if (newer) byWeek.set(week, issue);
  }
  return STAMPS.map((stamp) => ({
    ...stamp,
    date: stampDateLabel(year, stamp.week),
    issue: byWeek.get(stamp.week) ?? null,
  }));
}
