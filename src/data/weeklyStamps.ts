// 2027 年 52 周 · 52 枚简笔画邮票。
// 每周一个主题：取自那一周特有的日子 / 事件（节日、节气、纪念日、天文事件等），
// 配一幅手写坐标的简笔画；色值来自站点调色板（锈红 / 松绿 / 青铜 + 少量扩展色）。
// week 即 2027 年 ISO 周号（周一至周日，2027 年正好 52 周）。

export interface StampDef {
  week: number;
  /** 主题名，用在提示与读屏标签里，例如「春节」 */
  theme: string;
  /** 那一周里的代表日期（月-日），仅用于说明 */
  date: string;
  /** 邮票内框的浅色底 */
  tint: string;
  /** 简笔画 SVG 片段（在 76×94 的坐标系里，画面区约 x 14–62 / y 14–72） */
  art: string;
}

const K = "#1a1c1e"; // 墨
const R = "#a83c1c"; // 锈红
const P = "#2f5d50"; // 松绿
const B = "#8a6a2f"; // 青铜
const A = "#d9a441"; // 琥珀
const U = "#5d8fa8"; // 靛蓝
const G = "#5c8a5e"; // 草绿
const Q = "#c95a4a"; // 朱红
const W = "#fffefa"; // 纸白
const F = "#f3e4c4"; // 米黄
const PK = "#d48a8a"; // 粉

export const STAMPS: StampDef[] = [
  {
    week: 1,
    theme: "哈尔滨国际冰雪节",
    date: "1月5日",
    tint: "#e2edf3",
    art: `
      <circle cx="38" cy="52" r="13" fill="${W}"/>
      <circle cx="38" cy="33" r="9" fill="${W}"/>
      <path d="M29 42h18" stroke="${R}" stroke-width="3.2"/>
      <rect x="32" y="19" width="12" height="6" rx="1" fill="${P}"/>
      <rect x="27" y="24" width="22" height="3" rx="1.5" fill="${P}"/>
      <circle cx="35" cy="31" r="1.2" fill="${K}" stroke="none"/><circle cx="41" cy="31" r="1.2" fill="${K}" stroke="none"/>
      <path d="M38 33l6 2.5-6 1.5z" fill="${A}" stroke="none"/>
      <circle cx="38" cy="48" r="1.2" fill="${K}" stroke="none"/><circle cx="38" cy="56" r="1.2" fill="${K}" stroke="none"/>
      <path d="M25 48l-8-6M51 48l8-6"/>
      <circle cx="15" cy="24" r="1.4" fill="${U}" stroke="none"/><circle cx="61" cy="30" r="1.4" fill="${U}" stroke="none"/><circle cx="58" cy="64" r="1.4" fill="${U}" stroke="none"/><circle cx="16" cy="60" r="1.4" fill="${U}" stroke="none"/>
    `,
  },
  {
    week: 2,
    theme: "腊八节",
    date: "1月15日",
    tint: "#f5ead4",
    art: `
      <path d="M18 44h40c0 11-8 17-20 17S18 55 18 44z" fill="${W}"/>
      <ellipse cx="38" cy="44" rx="20" ry="5" fill="${F}"/>
      <path d="M29 36c3-3-3-5 0-9M38 34c3-3-3-5 0-9M47 36c3-3-3-5 0-9"/>
      <circle cx="30" cy="43" r="1.5" fill="${R}" stroke="none"/><circle cx="38" cy="45" r="1.5" fill="${P}" stroke="none"/><circle cx="46" cy="43" r="1.5" fill="${A}" stroke="none"/><circle cx="42" cy="46" r="1.3" fill="${R}" stroke="none"/>
      <path d="M54 40l8-8"/><ellipse cx="63" cy="31" rx="3.4" ry="2.4" fill="${W}" transform="rotate(-45 63 31)"/>
    `,
  },
  {
    week: 3,
    theme: "世界企鹅关注日",
    date: "1月20日",
    tint: "#dbe8f0",
    art: `
      <ellipse cx="38" cy="45" rx="15" ry="21" fill="${K}"/>
      <ellipse cx="38" cy="49" rx="9" ry="14" fill="${W}" stroke="none"/>
      <circle cx="32" cy="33" r="4" fill="${W}" stroke="none"/><circle cx="44" cy="33" r="4" fill="${W}" stroke="none"/>
      <circle cx="33" cy="34" r="1.5" fill="${K}" stroke="none"/><circle cx="43" cy="34" r="1.5" fill="${K}" stroke="none"/>
      <path d="M34 38l4 3 4-3z" fill="${A}" stroke="none"/>
      <path d="M24 40c-6 7-5 15 0 20M52 40c6 7 5 15 0 20" fill="${K}"/>
      <path d="M30 65l-6 6h10zM46 65l6 6H42z" fill="${A}" stroke="${K}"/>
    `,
  },
  {
    week: 4,
    theme: "国际斑马日",
    date: "1月31日",
    tint: "#f1efe5",
    art: `
      <ellipse cx="38" cy="36" rx="13" ry="15" fill="${W}"/>
      <path d="M27 24l-3-9 8 5M49 24l3-9-8 5" fill="${W}"/>
      <path d="M28 23l4 4M32 22l4 4M36 21v5M40 22l4 4M44 22l4 4" stroke-width="2.4"/>
      <path d="M28 50l-2 20h24l-2-20" fill="${W}"/>
      <path d="M27 56h22M27 62h22M29 68h18" stroke-width="2.2"/>
      <path d="M31 30l6 3M45 30l-6 3M33 38l5 2M43 38l-5 2M31 46l4 2M45 46l-4 2" stroke-width="2"/>
      <ellipse cx="38" cy="47" rx="7" ry="4.5" fill="${F}"/>
      <circle cx="35" cy="47" r="1" fill="${K}" stroke="none"/><circle cx="41" cy="47" r="1" fill="${K}" stroke="none"/>
      <circle cx="33" cy="33" r="1.3" fill="${K}" stroke="none"/><circle cx="43" cy="33" r="1.3" fill="${K}" stroke="none"/>
    `,
  },
  {
    week: 5,
    theme: "春节",
    date: "2月6日",
    tint: "#f7d9cf",
    art: `
      <path d="M38 12v6"/>
      <rect x="29" y="18" width="18" height="5" rx="1.5" fill="${A}"/>
      <rect x="30" y="57" width="16" height="5" rx="1.5" fill="${A}"/>
      <ellipse cx="38" cy="40" rx="15" ry="17" fill="${Q}"/>
      <path d="M31 24c-3 5-3 27 0 32M45 24c3 5 3 27 0 32M38 23v34" stroke="${W}" stroke-width="1.8" stroke-opacity=".75"/>
      <path d="M38 63v6M34 69v5M42 69v5M38 69v6" stroke="${R}"/>
    `,
  },
  {
    week: 6,
    theme: "情人节",
    date: "2月14日",
    tint: "#f8dde0",
    art: `
      <path d="M38 62C14 44 22 22 38 34 54 22 62 44 38 62Z" fill="${Q}"/>
      <path d="M28 34c0-5 5-7 8-4" stroke="${W}" stroke-width="2"/>
    `,
  },
  {
    week: 7,
    theme: "元宵节",
    date: "2月20日",
    tint: "#f6ead9",
    art: `
      <path d="M18 46h40c0 11-8 16-20 16S18 57 18 46z" fill="${W}"/>
      <ellipse cx="38" cy="46" rx="20" ry="4.5" fill="${F}"/>
      <circle cx="29" cy="43" r="6" fill="${W}"/><circle cx="38" cy="41" r="6" fill="${W}"/><circle cx="47" cy="43" r="6" fill="${W}"/>
      <path d="M30 33c3-3-3-5 0-9M46 33c3-3-3-5 0-9"/>
      <path d="M33 60h10" stroke="${R}" stroke-width="2.4"/>
    `,
  },
  {
    week: 8,
    theme: "国际北极熊日",
    date: "2月27日",
    tint: "#e3edf2",
    art: `
      <circle cx="38" cy="36" r="13" fill="${W}"/>
      <circle cx="27" cy="26" r="5" fill="${W}"/><circle cx="49" cy="26" r="5" fill="${W}"/>
      <circle cx="27" cy="26" r="2" fill="${U}" stroke="none"/><circle cx="49" cy="26" r="2" fill="${U}" stroke="none"/>
      <ellipse cx="38" cy="42" rx="6.5" ry="4.8" fill="${W}"/>
      <ellipse cx="38" cy="40" rx="2.4" ry="1.8" fill="${K}" stroke="none"/>
      <circle cx="32" cy="32" r="1.4" fill="${K}" stroke="none"/><circle cx="44" cy="32" r="1.4" fill="${K}" stroke="none"/>
      <path d="M38 45v2M34 48c2 2 6 2 8 0"/>
      <path d="M24 56c-1 8 2 14 14 14s15-6 14-14" fill="${W}"/>
    `,
  },
  {
    week: 9,
    theme: "国际海豹日",
    date: "3月1日",
    tint: "#e2edf1",
    art: `
      <ellipse cx="38" cy="48" rx="18" ry="12" fill="${U}"/>
      <circle cx="38" cy="30" r="10" fill="${U}"/>
      <ellipse cx="38" cy="52" rx="11" ry="7" fill="${W}" stroke="none" fill-opacity=".85"/>
      <circle cx="34" cy="28" r="1.4" fill="${K}" stroke="none"/><circle cx="42" cy="28" r="1.4" fill="${K}" stroke="none"/>
      <path d="M35.5 33l2.5 1.8 2.5-1.8z" fill="${K}" stroke="none"/>
      <path d="M30 35l-7 2M30 37l-7 5M46 35l7 2M46 37l7 5" stroke-width="1.6"/>
      <path d="M22 58c-4 2-6 4-6 4M54 58c4 2 6 4 6 4"/>
    `,
  },
  {
    week: 10,
    theme: "植树节",
    date: "3月12日",
    tint: "#e6efe3",
    art: `
      <rect x="34" y="48" width="8" height="20" rx="1.5" fill="${B}"/>
      <circle cx="38" cy="32" r="12" fill="${G}"/><circle cx="27" cy="42" r="9" fill="${G}"/><circle cx="49" cy="42" r="9" fill="${G}"/>
      <circle cx="38" cy="44" r="8" fill="${G}" stroke="none"/>
      <circle cx="33" cy="30" r="1.6" fill="${A}" stroke="none"/><circle cx="44" cy="38" r="1.6" fill="${Q}" stroke="none"/><circle cx="30" cy="45" r="1.6" fill="${A}" stroke="none"/>
      <path d="M18 70h40"/>
    `,
  },
  {
    week: 11,
    theme: "春分",
    date: "3月21日",
    tint: "#eaf0e6",
    art: `
      <path d="M38 12l18 24-18 26-18-26z" fill="${A}"/>
      <path d="M38 12v50M20 36h36" stroke-width="1.6"/>
      <path d="M38 62c6 5-4 9 2 14"/>
      <path d="M40 69l4-3 1 5M41 76l4-2 1 5" stroke="${R}" stroke-width="2"/>
    `,
  },
  {
    week: 12,
    theme: "世界水日",
    date: "3月22日",
    tint: "#e1edf3",
    art: `
      <path d="M38 12C24 30 22 40 23 47a15 15 0 0 0 30 0C54 40 52 30 38 12z" fill="${U}"/>
      <path d="M30 48c0 5 3 8 6 9" stroke="${W}" stroke-width="2"/>
      <circle cx="56" cy="26" r="4" fill="${U}" stroke="none" opacity=".7"/><circle cx="18" cy="30" r="2.4" fill="${U}" stroke="none" opacity=".7"/>
    `,
  },
  {
    week: 13,
    theme: "愚人节",
    date: "4月1日",
    tint: "#f3e7cf",
    art: `
      <path d="M20 54c2-12 8-20 8-30l10 16z" fill="${R}"/>
      <path d="M56 54c-2-12-8-20-8-30L38 40z" fill="${P}"/>
      <path d="M28 24l10 16 10-16-10 30z" fill="${A}"/>
      <rect x="17" y="52" width="42" height="8" rx="4" fill="${W}"/>
      <circle cx="28" cy="22" r="3" fill="${A}"/><circle cx="48" cy="22" r="3" fill="${A}"/><circle cx="38" cy="24" r="2.6" fill="${R}"/>
    `,
  },
  {
    week: 14,
    theme: "清明节",
    date: "4月5日",
    tint: "#e8f0e4",
    art: `
      <path d="M22 14c14 12 16 34 10 56" stroke="${B}" stroke-width="2.6"/>
      <path d="M30 26c6 2 10 8 12 14M27 38c7 2 11 8 13 14M25 50c6 2 9 7 10 12" stroke="${G}" stroke-width="2.4"/>
      <ellipse cx="46" cy="36" rx="2.4" ry="5" fill="${G}" transform="rotate(25 46 36)"/>
      <ellipse cx="44" cy="48" rx="2.4" ry="5" fill="${G}" transform="rotate(20 44 48)"/>
      <ellipse cx="40" cy="60" rx="2.2" ry="4.5" fill="${G}" transform="rotate(15 40 60)"/>
      <path d="M52 16l-3 8M58 30l-4 7" stroke="${U}" stroke-width="2"/>
    `,
  },
  {
    week: 15,
    theme: "世界航天日",
    date: "4月12日",
    tint: "#ece9f4",
    art: `
      <path d="M38 10c9 8 12 20 10 36H28c-2-16 1-28 10-36z" fill="${W}"/>
      <path d="M38 10c5 4 8 10 9.5 16h-19C30 20 33 14 38 10z" fill="${R}" stroke="none"/>
      <circle cx="38" cy="36" r="5" fill="${U}"/>
      <path d="M28 46l-10 14 10-4zM48 46l10 14-10-4z" fill="${R}"/>
      <path d="M32 55c0 7 3 12 6 14 3-2 6-7 6-14z" fill="${A}" stroke="none"/>
      <path d="M38 60v7" stroke="${R}" stroke-width="2"/>
      <circle cx="18" cy="22" r="1.3" fill="${U}" stroke="none"/><circle cx="58" cy="18" r="1.6" fill="${A}" stroke="none"/><circle cx="60" cy="40" r="1.2" fill="${U}" stroke="none"/>
    `,
  },
  {
    week: 16,
    theme: "世界读书日",
    date: "4月23日",
    tint: "#f3ead6",
    art: `
      <path d="M38 26C31 21 22 20 14 23v38c8-3 17-2 24 3z" fill="${W}"/>
      <path d="M38 26c7-5 16-6 24-3v38c-8-3-17-2-24 3z" fill="${W}"/>
      <path d="M20 30c5-1 9 0 13 2M20 37c5-1 9 0 13 2M20 44c5-1 9 0 13 2M43 32c4-2 8-3 13-2M43 39c4-2 8-3 13-2M43 46c4-2 8-3 13-2" stroke-width="1.6"/>
      <path d="M38 26v38" stroke-width="2.4"/>
      <path d="M52 30v14l-3-2-3 2V29z" fill="${R}" stroke="none"/>
    `,
  },
  {
    week: 17,
    theme: "劳动节",
    date: "5月1日",
    tint: "#f1ebdf",
    art: `
      <g transform="rotate(-40 38 44)">
        <rect x="34" y="24" width="8" height="42" rx="3.5" fill="${B}"/>
        <path d="M30 24v-9h5v5h6v-5h5v9z" fill="${B}"/>
        <circle cx="38" cy="66" r="7.5" fill="${B}"/>
        <circle cx="38" cy="66" r="3" fill="${W}" stroke="none"/>
      </g>
    `,
  },
  {
    week: 18,
    theme: "母亲节",
    date: "5月9日",
    tint: "#f9e4e2",
    art: `
      <path d="M38 70V42"/>
      <path d="M38 58c-6-1-9-4-10-8 5 0 9 3 10 8zM38 52c6-1 9-4 10-8-5 0-9 3-10 8z" fill="${G}"/>
      <circle cx="38" cy="26" r="5" fill="${Q}"/><circle cx="29" cy="30" r="5" fill="${Q}"/><circle cx="47" cy="30" r="5" fill="${Q}"/><circle cx="32" cy="38" r="5" fill="${Q}"/><circle cx="44" cy="38" r="5" fill="${Q}"/><circle cx="38" cy="33" r="4.2" fill="${A}" stroke="none"/>
    `,
  },
  {
    week: 19,
    theme: "国际家庭日",
    date: "5月15日",
    tint: "#f3e7dd",
    art: `
      <path d="M14 44L38 22l24 22z" fill="${R}"/>
      <rect x="36" y="24" width="7" height="14" fill="${R}"/>
      <rect x="22" y="44" width="32" height="24" fill="${W}"/>
      <rect x="34" y="54" width="9" height="14" fill="${B}"/>
      <rect x="25" y="48" width="7" height="7" fill="${U}"/>
      <path d="M21 70h34"/>
    `,
  },
  {
    week: 20,
    theme: "世界蜜蜂日",
    date: "5月20日",
    tint: "#f6ecd6",
    art: `
      <ellipse cx="40" cy="44" rx="15" ry="11" fill="${A}"/>
      <path d="M33 34c3 6 3 14 0 20M40 33c3 6 3 15 0 22M47 35c3 5 3 13 0 18" stroke="${K}" stroke-width="3" fill="none"/>
      <circle cx="24" cy="44" r="6.5" fill="${K}" stroke="none"/>
      <path d="M21 39c-3-6 3-9 5-5M27 39c1-6 7-5 6 0" stroke="${K}" stroke-width="2"/>
      <path d="M55 44l6 2-6 2z" fill="${K}" stroke="none"/>
      <ellipse cx="34" cy="29" rx="8" ry="4.5" fill="${W}" fill-opacity=".85" transform="rotate(-20 34 29)"/>
      <ellipse cx="46" cy="28" rx="8" ry="4.5" fill="${W}" fill-opacity=".85" transform="rotate(-10 46 28)"/>
    `,
  },
  {
    week: 21,
    theme: "世界水獭日",
    date: "5月26日",
    tint: "#e7ede4",
    art: `
      <circle cx="28" cy="26" r="4.5" fill="${B}"/><circle cx="48" cy="26" r="4.5" fill="${B}"/>
      <circle cx="38" cy="34" r="12" fill="${B}"/>
      <ellipse cx="38" cy="40" rx="6.5" ry="4.5" fill="${F}"/>
      <ellipse cx="38" cy="38" rx="2.4" ry="1.8" fill="${K}" stroke="none"/>
      <circle cx="33" cy="32" r="1.4" fill="${K}" stroke="none"/><circle cx="43" cy="32" r="1.4" fill="${K}" stroke="none"/>
      <path d="M33 42l-6 1M33 45l-6 4M43 42l6 1M43 45l6 4" stroke-width="1.5"/>
      <path d="M26 48c-2 10 2 20 12 20s14-10 12-20z" fill="${B}"/>
      <ellipse cx="38" cy="58" rx="6" ry="8" fill="${F}" stroke="none"/>
      <circle cx="30" cy="62" r="3" fill="${B}"/><circle cx="46" cy="62" r="3" fill="${B}"/>
    `,
  },
  {
    week: 22,
    theme: "儿童节",
    date: "6月1日",
    tint: "#f7e6e3",
    art: `
      <ellipse cx="38" cy="34" rx="14" ry="17" fill="${Q}"/>
      <path d="M38 51l-4 5h8z" fill="${Q}"/>
      <path d="M38 56c8 7-5 11 1 16"/>
      <path d="M30 26c1-4 4-6 7-6" stroke="${W}" stroke-width="2"/>
      <circle cx="56" cy="24" r="2" fill="${A}" stroke="none"/><circle cx="20" cy="46" r="1.8" fill="${A}" stroke="none"/>
    `,
  },
  {
    week: 23,
    theme: "端午节",
    date: "6月9日",
    tint: "#e7f0e3",
    art: `
      <path d="M38 16L61 56c-7 6-17 8-23 8s-16-2-23-8z" fill="${G}"/>
      <path d="M38 16l-8 46M38 16l8 46" stroke-width="1.6"/>
      <path d="M20 47c9 8 27 8 36 0M24 38c8 8 20 8 28 0" stroke="${R}" stroke-width="2.2" fill="none"/>
      <path d="M38 14l4 6h-8z" fill="${G}"/>
    `,
  },
  {
    week: 24,
    theme: "父亲节",
    date: "6月20日",
    tint: "#e6edf0",
    art: `
      <path d="M30 16h16l-4 10h-8z" fill="${W}"/>
      <path d="M34 26h8l6 32-10 12-10-12z" fill="${P}"/>
      <path d="M33 34h10M31 48h14M32 56h12" stroke="${W}" stroke-width="2"/>
    `,
  },
  {
    week: 25,
    theme: "夏至",
    date: "6月21日",
    tint: "#f9efd8",
    art: `
      <circle cx="38" cy="42" r="13" fill="${A}"/>
      <path d="M38 14v9M38 61v9M10 42h9M57 42h9M18 22l6 6M58 22l-6 6M18 62l6-6M58 62l-6-6" stroke-width="2.4"/>
      <circle cx="33" cy="39" r="1.6" fill="${K}" stroke="none"/><circle cx="43" cy="39" r="1.6" fill="${K}" stroke="none"/>
      <path d="M32 46c2 3 4 4 6 4s4-1 6-4" stroke-width="2.2"/>
    `,
  },
  {
    week: 26,
    theme: "七一建党节",
    date: "7月1日",
    tint: "#f6e3dd",
    art: `
      <path d="M24 14v58" stroke-width="2.8"/>
      <path d="M24 20c10-5 18 5 28 0v24c-10 5-18-5-28 0z" fill="${R}"/>
      <path d="M36 27l2 4 4.5.6-3.2 3 .8 4.4-4.1-2.2-4.1 2.2.8-4.4-3.2-3 4.5-.6z" fill="${A}" stroke="none"/>
    `,
  },
  {
    week: 27,
    theme: "小暑",
    date: "7月7日",
    tint: "#fbeae4",
    art: `
      <path d="M14 40a24 24 0 0 0 48 0z" fill="${Q}"/>
      <path d="M14 40a24 24 0 0 0 48 0" fill="none" stroke="${G}" stroke-width="4.5"/>
      <path d="M18 40h40" stroke="${G}" stroke-width="2"/>
      <ellipse cx="28" cy="48" rx="1.6" ry="2.4" fill="${K}" stroke="none" transform="rotate(20 28 48)"/>
      <ellipse cx="38" cy="52" rx="1.6" ry="2.4" fill="${K}" stroke="none"/>
      <ellipse cx="48" cy="48" rx="1.6" ry="2.4" fill="${K}" stroke="none" transform="rotate(-20 48 48)"/>
    `,
  },
  {
    week: 28,
    theme: "世界表情符号日",
    date: "7月17日",
    tint: "#faf0d8",
    art: `
      <circle cx="38" cy="42" r="20" fill="${A}"/>
      <circle cx="31" cy="37" r="2.6" fill="${K}" stroke="none"/><circle cx="45" cy="37" r="2.6" fill="${K}" stroke="none"/>
      <path d="M27 47c3 5 8 8 11 8s8-3 11-8" fill="none" stroke-width="2.6"/>
    `,
  },
  {
    week: 29,
    theme: "大暑",
    date: "7月23日",
    tint: "#f6e9e6",
    art: `
      <rect x="35" y="58" width="6" height="14" rx="3" fill="${F}"/>
      <rect x="23" y="14" width="30" height="46" rx="10" fill="${PK}"/>
      <path d="M29 26c7-3 13-3 18 0" stroke="${W}" stroke-width="2.2" fill="none"/>
      <path d="M29 38c7-3 13-3 18 0" stroke="${W}" stroke-width="2.2" fill="none"/>
    `,
  },
  {
    week: 30,
    theme: "建军节",
    date: "8月1日",
    tint: "#f8e3dd",
    art: `
      <polygon points="38,20 43.3,34.7 58.9,35.2 46.6,44.8 50.9,59.8 38,51 25.1,59.8 29.4,44.8 17.1,35.2 32.7,34.7" fill="${R}"/>
      <circle cx="16" cy="20" r="1.6" fill="${A}" stroke="none"/><circle cx="60" cy="24" r="1.2" fill="${A}" stroke="none"/>
    `,
  },
  {
    week: 31,
    theme: "日全食 · 七夕",
    date: "8月2日",
    tint: "#eae6f2",
    art: `
      <circle cx="38" cy="42" r="17" fill="${A}"/>
      <path d="M14 30l-5-5M16 56l-6 4M62 30l5-5M60 56l6 4M38 19v-6M38 65v6" stroke="${A}" stroke-width="2.2"/>
      <circle cx="42" cy="40" r="15" fill="#35383b"/>
      <circle cx="33" cy="34" r="1.4" fill="${W}" stroke="none"/><circle cx="52" cy="50" r="1.2" fill="${W}" stroke="none"/>
    `,
  },
  {
    week: 32,
    theme: "世界大象日",
    date: "8月12日",
    tint: "#e7edf0",
    art: `
      <ellipse cx="20" cy="40" rx="9" ry="13" fill="${U}"/><ellipse cx="56" cy="40" rx="9" ry="13" fill="${U}"/>
      <ellipse cx="38" cy="42" rx="15" ry="17" fill="${U}"/>
      <path d="M36 56c0 8-3 14-8 15-4 1-5-4-2-7" stroke-width="5" fill="none"/>
      <path d="M31 56c-2 4-3 8-3 11M45 56c2 4 3 8 3 11" stroke="${W}" stroke-width="2.8" fill="none"/>
      <circle cx="32" cy="38" r="1.6" fill="${K}" stroke="none"/><circle cx="44" cy="38" r="1.6" fill="${K}" stroke="none"/>
    `,
  },
  {
    week: 33,
    theme: "世界摄影日",
    date: "8月19日",
    tint: "#e9ecef",
    art: `
      <rect x="14" y="30" width="48" height="30" rx="5" fill="#3b4248"/>
      <path d="M27 30l4-7h14l4 7z" fill="#3b4248"/>
      <circle cx="38" cy="45" r="10.5" fill="${W}"/>
      <circle cx="38" cy="45" r="5.5" fill="${U}"/>
      <circle cx="55" cy="36" r="2.2" fill="${A}" stroke="none"/>
    `,
  },
  {
    week: 34,
    theme: "世界狗狗日",
    date: "8月26日",
    tint: "#f6ead6",
    art: `
      <path d="M26 28C16 30 14 48 22 52c4 1 5-6 5-12zM50 28c10 2 12 20 4 24-4 1-5-6-5-12z" fill="${B}"/>
      <circle cx="38" cy="38" r="13" fill="${A}"/>
      <ellipse cx="38" cy="45" rx="7" ry="5" fill="${F}"/>
      <ellipse cx="38" cy="42" rx="2.8" ry="2" fill="${K}" stroke="none"/>
      <circle cx="33" cy="35" r="1.5" fill="${K}" stroke="none"/><circle cx="43" cy="35" r="1.5" fill="${K}" stroke="none"/>
      <path d="M38 46v5c0 2.4 5 2.4 5 0v-5z" fill="${Q}" stroke="none"/>
    `,
  },
  {
    week: 35,
    theme: "开学日",
    date: "9月1日",
    tint: "#f7eedd",
    art: `
      <g transform="rotate(-38 38 44)">
        <rect x="31" y="18" width="14" height="42" fill="${A}"/>
        <path d="M31 60l7 12 7-12z" fill="${F}"/>
        <path d="M36 68l2 4 2-4z" fill="${K}" stroke="none"/>
        <rect x="31" y="14" width="14" height="8" rx="2" fill="${Q}"/>
        <path d="M31 26h14" stroke-width="1.8"/>
        <path d="M38 24v36" stroke="${W}" stroke-width="1.6" stroke-opacity=".6"/>
      </g>
    `,
  },
  {
    week: 36,
    theme: "教师节",
    date: "9月10日",
    tint: "#f8e6e2",
    art: `
      <path d="M38 27c-11-3-20 6-17 21 2 11 10 17 17 15 7 2 15-4 17-15 3-15-6-24-17-21z" fill="${Q}"/>
      <path d="M38 27c0-6 2-10 6-13" stroke-width="2.4"/>
      <path d="M44 18c5-3 10-2 12 1-3 4-8 4-12-1z" fill="${G}"/>
      <path d="M27 38c0-5 3-8 7-9" stroke="${W}" stroke-width="2"/>
    `,
  },
  {
    week: 37,
    theme: "中秋节",
    date: "9月15日",
    tint: "#f8ecd6",
    art: `
      <circle cx="38" cy="42" r="19" fill="${B}"/>
      <circle cx="38" cy="42" r="13.5" fill="${F}" stroke-width="1.6"/>
      <circle cx="38" cy="42" r="6" fill="none" stroke="${B}" stroke-width="1.6"/>
      <path d="M38 29v6M38 49v6M25 42h6M45 42h6" stroke="${B}" stroke-width="1.6"/>
      <circle cx="38" cy="42" r="2" fill="${B}" stroke="none"/>
    `,
  },
  {
    week: 38,
    theme: "国际和平日",
    date: "9月21日",
    tint: "#e6f0ea",
    art: `
      <path d="M16 48c8-9 18-10 26-7 4-6 10-11 16-12-1 8-5 13-11 16-4 13-18 17-31 11z" fill="${W}"/>
      <path d="M30 40c-2-9 5-16 13-16-2 6-5 10-9 13" fill="${W}"/>
      <path d="M58 29l6-2-4 5z" fill="${A}" stroke="none"/>
      <circle cx="52" cy="30" r="1.3" fill="${K}" stroke="none"/>
      <path d="M22 54c6 4 14 4 20 1" stroke="${U}" stroke-width="2"/>
      <path d="M28 50c4 1 8 1 11-1" stroke="${K}" stroke-width="1.6"/>
    `,
  },
  {
    week: 39,
    theme: "国庆节",
    date: "10月1日",
    tint: "#f4e7ea",
    art: `
      <g stroke-width="2.2">
        <path d="M38 30V14M38 30l12-10M38 30l14 2M38 30l10 12M38 30l-10 12M38 30l-14 2M38 30l-12-10" stroke="${R}"/>
        <circle cx="38" cy="14" r="1.6" fill="${A}" stroke="none"/><circle cx="50" cy="20" r="1.6" fill="${A}" stroke="none"/><circle cx="52" cy="32" r="1.6" fill="${A}" stroke="none"/><circle cx="48" cy="42" r="1.6" fill="${A}" stroke="none"/><circle cx="28" cy="42" r="1.6" fill="${A}" stroke="none"/><circle cx="24" cy="32" r="1.6" fill="${A}" stroke="none"/><circle cx="26" cy="20" r="1.6" fill="${A}" stroke="none"/>
        <path d="M20 56V46M20 56l6-7M20 56l-6-7" stroke="${P}"/>
        <path d="M56 58V48M56 58l6-7M56 58l-6-7" stroke="${U}"/>
        <path d="M38 54v14" stroke="${A}"/>
      </g>
    `,
  },
  {
    week: 40,
    theme: "世界动物日 · 重阳节",
    date: "10月4日",
    tint: "#eef1ec",
    art: `
      <circle cx="24" cy="28" r="6" fill="${K}" stroke="none"/><circle cx="52" cy="28" r="6" fill="${K}" stroke="none"/>
      <circle cx="38" cy="42" r="16" fill="${W}"/>
      <ellipse cx="30" cy="40" rx="4.5" ry="5.8" fill="${K}" stroke="none" transform="rotate(-20 30 40)"/>
      <ellipse cx="46" cy="40" rx="4.5" ry="5.8" fill="${K}" stroke="none" transform="rotate(20 46 40)"/>
      <circle cx="31" cy="39" r="1.5" fill="${W}" stroke="none"/><circle cx="45" cy="39" r="1.5" fill="${W}" stroke="none"/>
      <path d="M35 48l3 2.4 3-2.4z" fill="${K}" stroke="none"/>
      <path d="M38 50v3M33 54c2 2 3 2 5 0 2 2 3 2 5 0" stroke-width="1.8"/>
      <path d="M62 24v44" stroke="${G}" stroke-width="2.6"/><path d="M62 32c-5-1-7-4-7-7 4 0 6 3 7 7zM62 40c5-1 7-4 7-7-4 0-6 3-7 7z" fill="${G}" stroke="none"/>
    `,
  },
  {
    week: 41,
    theme: "世界粮食日",
    date: "10月16日",
    tint: "#f7eed8",
    art: `
      <path d="M38 68V24" stroke="${B}" stroke-width="2.4"/>
      <g fill="${A}">
        <ellipse cx="33" cy="30" rx="3.4" ry="6.4" transform="rotate(-28 33 30)"/>
        <ellipse cx="43" cy="30" rx="3.4" ry="6.4" transform="rotate(28 43 30)"/>
        <ellipse cx="33" cy="40" rx="3.4" ry="6.4" transform="rotate(-28 33 40)"/>
        <ellipse cx="43" cy="40" rx="3.4" ry="6.4" transform="rotate(28 43 40)"/>
        <ellipse cx="33" cy="50" rx="3.4" ry="6.4" transform="rotate(-28 33 50)"/>
        <ellipse cx="43" cy="50" rx="3.4" ry="6.4" transform="rotate(28 43 50)"/>
        <ellipse cx="38" cy="21" rx="3.6" ry="7"/>
      </g>
      <path d="M38 60c-6-2-9-6-10-11M38 56c6-2 9-6 10-11" stroke="${G}" stroke-width="2"/>
    `,
  },
  {
    week: 42,
    theme: "程序员节",
    date: "10月24日",
    tint: "#e9eef0",
    art: `
      <rect x="20" y="22" width="36" height="25" rx="2.5" fill="${W}"/>
      <path d="M30 30l-5 4 5 4M46 30l5 4-5 4M40 28l-4 12" stroke="${R}" stroke-width="2.2"/>
      <path d="M14 52h48l-5 9H19z" fill="${B}"/>
      <path d="M33 57h10" stroke="${W}" stroke-width="2"/>
    `,
  },
  {
    week: 43,
    theme: "万圣节",
    date: "10月31日",
    tint: "#f8ead6",
    art: `
      <ellipse cx="38" cy="46" rx="21" ry="16" fill="${A}"/>
      <path d="M29 32c-4 8-4 20 0 28M47 32c4 8 4 20 0 28M38 30v32" stroke="${B}" stroke-width="1.8"/>
      <path d="M36 30c0-6 3-10 8-11" stroke-width="2.4" fill="none"/>
      <path d="M30 42l6 5h-7zM46 42l-6 5h7z" fill="${K}" stroke="none"/>
      <path d="M28 52c6 5 14 5 20 0l-3 4H31z" fill="${K}" stroke="none"/>
    `,
  },
  {
    week: 44,
    theme: "立冬",
    date: "11月7日",
    tint: "#f6f0e2",
    art: `
      <ellipse cx="38" cy="61" rx="23" ry="6" fill="${W}"/>
      <path d="M20 48c0-9 8-14 14-9 6-5 14 0 14 9 0 6-6 10-14 10s-14-4-14-10z" fill="${F}"/>
      <path d="M27 44l3-4M34 42l2-5M42 43l3-4M49 47l4-2" stroke-width="1.6"/>
      <path d="M30 32c3-3-3-5 0-9M46 32c3-3-3-5 0-9"/>
    `,
  },
  {
    week: 45,
    theme: "双十一",
    date: "11月11日",
    tint: "#f6ead7",
    art: `
      <rect x="20" y="36" width="36" height="30" fill="${B}"/>
      <path d="M20 36l8-13h20l8 13z" fill="${A}"/>
      <rect x="35" y="23" width="6" height="43" fill="${W}" fill-opacity=".85" stroke-width="1.6"/>
      <rect x="43" y="48" width="10" height="8" fill="${W}" stroke-width="1.6"/>
      <path d="M46 52h4" stroke-width="1.4"/>
    `,
  },
  {
    week: 46,
    theme: "世界问候日",
    date: "11月21日",
    tint: "#f4eadf",
    art: `
      <path d="M22 22h32a6 6 0 0 1 6 6v16a6 6 0 0 1-6 6H34l-10 10 2-10h-4a6 6 0 0 1-6-6V28a6 6 0 0 1 6-6z" fill="${W}"/>
      <circle cx="29" cy="36" r="2" fill="${K}" stroke="none"/><circle cx="38" cy="36" r="2" fill="${K}" stroke="none"/><circle cx="47" cy="36" r="2" fill="${K}" stroke="none"/>
      <path d="M30 44c5 4 11 4 16 0" stroke-width="2.2"/>
    `,
  },
  {
    week: 47,
    theme: "感恩节",
    date: "11月25日",
    tint: "#f6ead9",
    art: `
      <g fill="${Q}"><ellipse cx="18" cy="34" rx="10" ry="4" transform="rotate(-50 18 34)"/></g>
      <g fill="${A}"><ellipse cx="16" cy="46" rx="11" ry="4.4" transform="rotate(-20 16 46)"/></g>
      <g fill="${B}"><ellipse cx="20" cy="58" rx="10" ry="4.2" transform="rotate(15 20 58)"/></g>
      <g fill="${P}"><ellipse cx="28" cy="28" rx="10" ry="4" transform="rotate(-75 28 28)"/></g>
      <ellipse cx="40" cy="48" rx="13" ry="12" fill="${B}"/>
      <circle cx="51" cy="32" r="6.5" fill="${B}"/>
      <path d="M57 31l6 2-5 3z" fill="${A}" stroke="none"/>
      <path d="M51 37c1 3 3 4 4 3" stroke="${R}" stroke-width="2.4"/>
      <circle cx="53" cy="30" r="1.3" fill="${K}" stroke="none"/>
      <path d="M36 60v8M44 60v8M32 69h7M41 69h7" stroke-width="2"/>
    `,
  },
  {
    week: 48,
    theme: "全国交通安全日",
    date: "12月2日",
    tint: "#e9ecef",
    art: `
      <rect x="28" y="12" width="20" height="48" rx="6" fill="#3b4248"/>
      <circle cx="38" cy="24" r="5.2" fill="${Q}"/><circle cx="38" cy="36" r="5.2" fill="${A}"/><circle cx="38" cy="48" r="5.2" fill="${G}"/>
      <path d="M38 60v12M28 72h20" stroke-width="2.6"/>
    `,
  },
  {
    week: 49,
    theme: "大雪 · 双十二",
    date: "12月7日",
    tint: "#e2edf4",
    art: `
      <g stroke="${U}" stroke-width="2.6">
        <path d="M38 16v52M15 29l46 26M61 29L15 55"/>
        <path d="M32 22l6 5 6-5M32 62l6-5 6 5M21 33l2 7-6 3M55 51l-2-7 6-3M55 33l-2 7 6 3M21 51l2-7-6-3" stroke-width="2"/>
      </g>
      <circle cx="38" cy="42" r="3.4" fill="${W}"/>
      <circle cx="18" cy="18" r="1.4" fill="${U}" stroke="none"/><circle cx="58" cy="20" r="1.4" fill="${U}" stroke="none"/><circle cx="56" cy="64" r="1.4" fill="${U}" stroke="none"/>
    `,
  },
  {
    week: 50,
    theme: "世界猴子日",
    date: "12月14日",
    tint: "#f3e8d8",
    art: `
      <circle cx="21" cy="40" r="6.5" fill="${B}"/><circle cx="55" cy="40" r="6.5" fill="${B}"/>
      <circle cx="21" cy="40" r="3" fill="${F}" stroke="none"/><circle cx="55" cy="40" r="3" fill="${F}" stroke="none"/>
      <circle cx="38" cy="42" r="15" fill="${B}"/>
      <path d="M30 32c4-2 8-2 12-2s8 0 12 2v10c0 7-5 12-12 12s-12-5-12-12z" fill="${F}" stroke="none"/>
      <circle cx="32" cy="40" r="2" fill="${K}" stroke="none"/><circle cx="44" cy="40" r="2" fill="${K}" stroke="none"/>
      <circle cx="36" cy="48" r="1.2" fill="${K}" stroke="none"/><circle cx="40" cy="48" r="1.2" fill="${K}" stroke="none"/>
      <path d="M32 53c2 3 4 4 6 4s4-1 6-4" stroke-width="2"/>
    `,
  },
  {
    week: 51,
    theme: "圣诞节 · 冬至",
    date: "12月25日",
    tint: "#e8f0ea",
    art: `
      <rect x="34" y="64" width="8" height="9" rx="1" fill="${B}"/>
      <path d="M38 16l13 20H25zM38 30l16 22H22zM38 44l19 24H19z" fill="${P}"/>
      <path d="M38 14l2.2 4.4 4.8.7-3.5 3.4.8 4.8-4.3-2.3-4.3 2.3.8-4.8-3.5-3.4 4.8-.7z" fill="${A}" stroke="none"/>
      <circle cx="31" cy="40" r="2.2" fill="${Q}" stroke="none"/><circle cx="45" cy="48" r="2.2" fill="${A}" stroke="none"/><circle cx="33" cy="56" r="2.2" fill="${U}" stroke="none"/><circle cx="46" cy="60" r="2.2" fill="${Q}" stroke="none"/>
    `,
  },
  {
    week: 52,
    theme: "跨年夜",
    date: "12月31日",
    tint: "#f5e9df",
    art: `
      <circle cx="26" cy="18" r="5.5" fill="${A}"/><circle cx="50" cy="18" r="5.5" fill="${A}"/>
      <path d="M22 69l-6 4M54 69l6 4" stroke-width="2.4"/>
      <circle cx="38" cy="44" r="20" fill="${W}"/>
      <path d="M38 26v3M38 59v3M20 44h3M53 44h3M25 31l2 2M51 31l-2 2M25 57l2-2M51 57l-2-2" stroke-width="1.8"/>
      <path d="M38 44V32M38 44l-8 5" stroke-width="3" stroke="${K}"/>
      <path d="M38 44l9-11" stroke="${R}" stroke-width="1.8"/>
      <circle cx="38" cy="44" r="2.4" fill="${R}" stroke="none"/>
    `,
  },
];
