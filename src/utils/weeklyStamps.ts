import { WEEKLY_GOAL } from "../consts";
import { STAMPS, type StampDef } from "../data/weeklyStamps";

export interface WeeklyIssueRef {
  id: string;
  number: number;
  title: string;
  pubDate: Date;
}

export interface StampState extends StampDef {
  /** 那一周发布的周刊；没有就是未集到（灰色、无名、不可点） */
  issue: WeeklyIssueRef | null;
}

/** ISO 8601 周：周一为一周开始，包含当年第一个周四的那一周是第 1 周。 */
export function isoWeek(date: Date): { year: number; week: number } {
  const d = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  const day = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - day);
  const yearStart = Date.UTC(d.getUTCFullYear(), 0, 1);
  const week = Math.ceil(((d.getTime() - yearStart) / 86400000 + 1) / 7);
  return { year: d.getUTCFullYear(), week };
}

/**
 * 把周刊映射到 52 枚邮票：稿件的 pubDate 落在目标年份第 N 周，就把第 N 枚邮票点亮并命名「第n期」
 * （n = 该期周刊的 issue 号）。同一周发了多期时取最新的一期；没有发布的周保持未集到。
 */
export function buildStamps(issues: WeeklyIssueRef[], year: number = WEEKLY_GOAL.year): StampState[] {
  const byWeek = new Map<number, WeeklyIssueRef>();
  for (const issue of issues) {
    const { year: weekYear, week } = isoWeek(issue.pubDate);
    if (weekYear !== year || week < 1 || week > WEEKLY_GOAL.weeks) continue;
    const prev = byWeek.get(week);
    const newer =
      !prev ||
      issue.pubDate.getTime() > prev.pubDate.getTime() ||
      (issue.pubDate.getTime() === prev.pubDate.getTime() && issue.number > prev.number);
    if (newer) byWeek.set(week, issue);
  }
  return STAMPS.map((stamp) => ({ ...stamp, issue: byWeek.get(stamp.week) ?? null }));
}
