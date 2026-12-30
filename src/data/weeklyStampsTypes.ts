// 2027 · 52 枚「国潮」简笔画邮票：国内节日 / 二十四节气 + 天津地标、气候与老味。
// 画面规格：viewBox 96×120；内画面板 x 13–83 / y 13–99；默认描边为米白粗线，底色为深色满版，撞色块填充。
export interface StampDef {
  week: number;
  /** 主题名（用于读屏与提示），例如「小寒 · 冰糖葫芦」 */
  theme: string;
  /** 那一周的代表日子或说明，例如「1月5日 小寒」「天津老味」 */
  date: string;
  /** 邮票内画面的深色底 */
  bg: string;
  /** 简笔画 SVG 片段（坐标系 96×120，画面区 x 13–83 / y 13–99） */
  art: string;
}

export const INK = "#14161a";
export const PAPER = "#fff6e2";
export const WHITE = "#fffdf6";
export const VERM = "#d5432f";
export const CRIMSON = "#9e2434";
export const FIRE = "#e8783f";
export const GOLD = "#f2b64a";
export const BRASS = "#c98f2e";
export const PINE = "#2f6a55";
export const JADE = "#6fc0a8";
export const TEAL = "#2e8a96";
export const SKY = "#8fc7df";
export const INDIGO = "#243a63";
export const NAVY = "#141f3a";
export const PLUM = "#6b3f77";
export const ROSE = "#e78e9c";
