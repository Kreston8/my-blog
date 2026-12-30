// 2027 · 52 枚「国潮」简笔画邮票：国内节日 / 二十四节气 + 天津地标、气候与老味。
// 分四个季度文件维护：Q1（1–13 周）/ Q2（14–26 周）/ Q3（27–39 周）/ Q4（40–52 周）。
import type { StampDef } from "./weeklyStampsTypes";
import { Q1 } from "./weeklyStampsQ1";
import { Q2 } from "./weeklyStampsQ2";
import { Q3 } from "./weeklyStampsQ3";
import { Q4 } from "./weeklyStampsQ4";

export type { StampDef } from "./weeklyStampsTypes";

export const STAMPS: StampDef[] = [...Q1, ...Q2, ...Q3, ...Q4];
