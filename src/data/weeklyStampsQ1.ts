import {
  INK, PAPER, WHITE, VERM, CRIMSON, FIRE, GOLD, BRASS, PINE, JADE, TEAL, SKY, INDIGO, NAVY, ROSE,
  type StampDef,
} from "./weeklyStampsTypes";

// 2027 第 1–13 周（1 月 – 4 月初）
export const Q1: StampDef[] = [
  {
    week: 1,
    theme: "小寒 · 冰糖葫芦",
    date: "1月5日 小寒",
    bg: "#1f4e66",
    art: `
      <circle cx="20" cy="26" r="1.4" fill="${PAPER}" stroke="none"/><circle cx="78" cy="34" r="1.2" fill="${PAPER}" stroke="none"/><circle cx="24" cy="42" r="1" fill="${PAPER}" stroke="none"/>
      <path d="M30 96L66 26" stroke="${BRASS}" stroke-width="3.4"/>
      <g fill="${VERM}" stroke="${PAPER}" stroke-width="1.8">
        <circle cx="64" cy="34" r="8"/><circle cx="57.5" cy="46" r="8"/><circle cx="51" cy="58" r="8"/><circle cx="44.5" cy="70" r="8"/><circle cx="38" cy="82" r="8"/>
      </g>
      <g fill="none" stroke="${WHITE}" stroke-width="2.2" stroke-linecap="round">
        <path d="M59 32c2-2 4-2 6 0"/><path d="M52.5 44c2-2 4-2 6 0"/><path d="M46 56c2-2 4-2 6 0"/><path d="M39.5 68c2-2 4-2 6 0"/><path d="M33 80c2-2 4-2 6 0"/>
      </g>
      <path d="M14 92c8-5 16-5 24 0s16 5 28 0" fill="none" stroke="${PAPER}" stroke-width="2.2" opacity=".85"/>
    `,
  },
  {
    week: 2,
    theme: "腊八节 · 腊八粥",
    date: "1月15日 腊八",
    bg: "#3a2a55",
    art: `
      <g fill="none" stroke="${PAPER}" stroke-width="2">
        <path d="M28 48c3-3-3-6 0-10M40 44c3-3-3-6 0-10M52 48c3-3-3-6 0-10M64 46c3-3-3-6 0-9"/>
      </g>
      <path d="M21 58h54c0 15-11 23-27 23S21 73 21 58z" fill="${VERM}"/>
      <ellipse cx="48" cy="58" rx="27" ry="6.5" fill="${GOLD}" stroke="${PAPER}" stroke-width="2.2"/>
      <g stroke="none">
        <circle cx="35" cy="57" r="2.6" fill="${CRIMSON}"/><circle cx="48" cy="60" r="2.6" fill="${PINE}"/><circle cx="61" cy="57" r="2.6" fill="${FIRE}"/><circle cx="41" cy="61" r="2" fill="${PAPER}"/><circle cx="55" cy="55" r="2" fill="${PAPER}"/>
      </g>
      <path d="M62 62l10-13" stroke="${GOLD}" stroke-width="3"/>
      <ellipse cx="73" cy="48" rx="4.5" ry="3" fill="${PAPER}" transform="rotate(-55 73 48)"/>
      <circle cx="22" cy="26" r="1.3" fill="${PAPER}" stroke="none"/><circle cx="74" cy="24" r="1.1" fill="${PAPER}" stroke="none"/>
    `,
  },
  {
    week: 3,
    theme: "大寒 · 海河冰凌",
    date: "1月20日 大寒",
    bg: "#173e5c",
    art: `
      <circle cx="66" cy="32" r="8" fill="${PAPER}" stroke="none"/>
      <circle cx="66" cy="32" r="12" fill="none" stroke="${PAPER}" stroke-width="1" opacity=".4"/>
      <path d="M14 64l10-8 8 8 9-11 12 12 10-8 8 8v6H14z" fill="${SKY}" opacity=".4" stroke="none"/>
      <g fill="${JADE}" stroke="${PAPER}" stroke-width="1.8">
        <path d="M20 72l12-10 12 10-6 14H26z"/><path d="M46 68l10-8 12 10-8 12H48z"/><path d="M24 88l9-5 7 6-5 6H26z"/>
      </g>
      <g fill="none" stroke="${PAPER}" stroke-width="1.6">
        <path d="M30 74v10M25 79h10M26 76l8 6M34 76l-8 6"/><path d="M53 72v8M49 76h8"/>
      </g>
      <path d="M14 92c6-4 12-4 18 0s12 4 18 0 12-4 18 0 8 4 12 0" fill="none" stroke="${PAPER}" stroke-width="2" opacity=".85"/>
      <circle cx="24" cy="24" r="1.3" fill="${PAPER}" stroke="none"/><circle cx="38" cy="32" r="1.1" fill="${PAPER}" stroke="none"/>
    `,
  },
  {
    week: 4,
    theme: "小年 · 杨柳青年画",
    date: "1月30日 小年",
    bg: "#8e1f2a",
    art: `
      <g stroke="${GOLD}" stroke-width="1.8" fill="none" opacity=".9">
        <path d="M16 24c5-5 10-5 15 0s10 5 15 0"/><path d="M58 28c4-4 8-4 12 0s8 4 12 0"/>
      </g>
      <path d="M62 70c7 2 11 1 15-4-1 8-5 14-10 17 1-5 0-9-6-10z" fill="${GOLD}" stroke="${PAPER}" stroke-width="2"/>
      <path d="M22 68c4-16 22-24 38-17 9 4 11 14 5 22-8 9-24 10-34 5-6-3-9-6-9-10z" fill="${GOLD}" stroke="${PAPER}" stroke-width="2.2"/>
      <path d="M22 68l-9 7 3-14z" fill="${GOLD}" stroke="${PAPER}" stroke-width="2"/>
      <circle cx="32" cy="62" r="2.6" fill="${INK}" stroke="none"/>
      <g fill="none" stroke="${VERM}" stroke-width="1.8">
        <path d="M40 58c3 3 3 8 0 11M47 56c3 4 3 9 0 12M54 57c3 3 3 8 0 11M61 60c2 2 2 6 0 8"/>
      </g>
      <g stroke="${PAPER}" stroke-width="2">
        <path d="M30 42c0-8 6-14 12-16 4 6 4 14 0 18z" fill="${ROSE}"/>
        <path d="M41 46c0-8 4-12 8-15 4 7 4 13 0 17z" fill="${PAPER}"/>
        <path d="M20 42c4-4 8-4 12 0s8 4 12 0" fill="none"/>
      </g>
      <path d="M14 92c6-5 12-5 18 0s12 5 18 0 12-5 18 0 10 5 15 0" fill="none" stroke="${GOLD}" stroke-width="1.8"/>
    `,
  },
  {
    week: 5,
    theme: "春节 · 灯笼福字",
    date: "2月6日 春节",
    bg: "#7c1622",
    art: `
      <g fill="none" stroke="${GOLD}" stroke-width="1.6" opacity=".8">
        <path d="M16 22c5-5 10-5 15 0s10 5 15 0"/><path d="M60 20c4-4 8-4 12 0s8 4 10 0"/>
      </g>
      <path d="M48 13v11" stroke="${GOLD}" stroke-width="2"/>
      <ellipse cx="48" cy="42" rx="16" ry="18" fill="${VERM}" stroke="${GOLD}" stroke-width="2.4"/>
      <path d="M40 26c-3 5-3 27 0 32M56 26c3 5 3 27 0 32M48 24v36" fill="none" stroke="${GOLD}" stroke-width="1.6"/>
      <rect x="41" y="23" width="14" height="5" rx="1.5" fill="${GOLD}" stroke="none"/>
      <rect x="41" y="56" width="14" height="5" rx="1.5" fill="${GOLD}" stroke="none"/>
      <path d="M48 61v10M43 71v8M53 71v8M48 71v9" stroke="${GOLD}" stroke-width="2"/>
      <ellipse cx="20" cy="56" rx="7" ry="9" fill="${FIRE}"/>
      <path d="M20 47v25M20 71v6" stroke="${GOLD}" stroke-width="1.8"/>
      <ellipse cx="77" cy="58" rx="6" ry="8" fill="${FIRE}"/>
      <path d="M77 50v24M77 74v6" stroke="${GOLD}" stroke-width="1.8"/>
      <g transform="rotate(45 56 74)"><rect x="48" y="66" width="16" height="16" fill="${GOLD}" stroke="${PAPER}" stroke-width="1.8"/></g>
      <text x="56" y="78.5" text-anchor="middle" font-family="'Songti SC', Georgia, serif" font-size="11" font-weight="700" fill="${CRIMSON}" stroke="none">福</text>
    `,
  },
  {
    week: 6,
    theme: "破五 · 迎财神",
    date: "2月10日 正月初五",
    bg: "#1f3560",
    art: `
      <path d="M22 62c4-8 12-12 26-12s22 4 26 12c-2 10-14 16-26 16s-24-6-26-16z" fill="${GOLD}" stroke="${PAPER}" stroke-width="2.2"/>
      <ellipse cx="48" cy="49" rx="12" ry="6" fill="${FIRE}" stroke="${PAPER}" stroke-width="2"/>
      <g stroke="${PAPER}" stroke-width="1.8">
        <circle cx="24" cy="34" r="8" fill="${GOLD}"/><rect x="21" y="31" width="6" height="6" fill="${INDIGO}" stroke="none"/>
        <circle cx="72" cy="36" r="7" fill="${FIRE}"/><rect x="69.5" y="33.5" width="5" height="5" fill="${INDIGO}" stroke="none"/>
        <circle cx="62" cy="80" r="6" fill="${GOLD}"/><rect x="60" y="78" width="4" height="4" fill="${INDIGO}" stroke="none"/>
      </g>
      <path d="M48 22l2 5 5 .6-3.6 3.2.9 5-4.3-2.6-4.3 2.6.9-5-3.6-3.2 5-.6z" fill="${GOLD}" stroke="none"/>
    `,
  },
  {
    week: 7,
    theme: "元宵 · 古文化街灯会",
    date: "2月20日 元宵",
    bg: "#1b2a4d",
    art: `
      <circle cx="70" cy="27" r="10" fill="${GOLD}" stroke="${PAPER}" stroke-width="1.6"/>
      <g fill="none" stroke="${PAPER}" stroke-width="2.2">
        <path d="M24 88V42M72 88V42"/>
        <path d="M14 44c8-2 14-6 18-12h32c4 6 10 10 18 12-8 4-16 4-22 2H36c-6 2-14 2-22-2z" fill="${VERM}"/>
        <path d="M24 66h48M24 78h48"/>
      </g>
      <rect x="36" y="52" width="24" height="12" rx="1.5" fill="${GOLD}" stroke="${PAPER}" stroke-width="1.8"/>
      <text x="48" y="61.5" text-anchor="middle" font-family="'Songti SC', Georgia, serif" font-size="9" font-weight="700" fill="${CRIMSON}" stroke="none">古街</text>
      <g fill="${FIRE}" stroke="${GOLD}" stroke-width="1.4"><ellipse cx="30" cy="56" rx="5" ry="6"/><ellipse cx="66" cy="56" rx="5" ry="6"/></g>
      <path d="M30 62v8M66 62v8" stroke="${GOLD}" stroke-width="1.6"/>
      <circle cx="20" cy="24" r="1.3" fill="${PAPER}" stroke="none"/><circle cx="56" cy="20" r="1.1" fill="${PAPER}" stroke="none"/>
    `,
  },
  {
    week: 8,
    theme: "天津早点 · 煎饼果子",
    date: "津门味道",
    bg: "#245245",
    art: `
      <path d="M14 76h68" stroke="${PAPER}" stroke-width="1.6" opacity=".35"/>
      <path d="M22 44c6-12 20-20 36-18 16 2 24 14 20 26-4 12-20 24-34 32-8-10-16-24-22-40z" fill="${GOLD}" stroke="${PAPER}" stroke-width="2.4"/>
      <path d="M32 46c10 6 20 14 28 26M38 36c12 4 24 12 32 20" fill="none" stroke="${BRASS}" stroke-width="2"/>
      <circle cx="50" cy="52" r="6.5" fill="${PAPER}" stroke="${FIRE}" stroke-width="2.4"/>
      <circle cx="50" cy="52" r="3" fill="${FIRE}" stroke="none"/>
      <g stroke="${PAPER}" stroke-width="3" stroke-linecap="round"><path d="M16 68l24-6M16 76l24-6"/></g>
      <g stroke="${JADE}" stroke-width="2.4" stroke-linecap="round"><path d="M42 60l3 2M54 58l3 2M46 66l3 2M58 66l3 2M38 72l3 2"/></g>
      <path d="M60 30c4 4 8 4 12 0M66 22c3 3 6 3 9 0" fill="none" stroke="${PAPER}" stroke-width="1.8"/>
      <circle cx="24" cy="30" r="1.4" fill="${PAPER}" stroke="none"/>
    `,
  },
  {
    week: 9,
    theme: "惊蛰 · 春雷",
    date: "3月5日 惊蛰",
    bg: "#3d3566",
    art: `
      <path d="M20 34c-4-8 4-14 10-10 2-8 14-8 16 0 8-4 16 2 12 10" fill="none" stroke="${PAPER}" stroke-width="2.2"/>
      <path d="M54 22l-10 18h9l-7 18" fill="none" stroke="${GOLD}" stroke-width="3" stroke-linejoin="round"/>
      <g stroke="${JADE}" stroke-width="1.8" opacity=".85"><path d="M24 46l-4 8M36 50l-4 8M66 46l-4 8M72 56l-4 8M28 62l-4 8"/></g>
      <path d="M46 94V74" stroke="${JADE}" stroke-width="2.6"/>
      <path d="M46 80c-8-2-12-8-12-14 7 0 12 5 12 14z" fill="${JADE}" stroke="${PAPER}" stroke-width="1.8"/>
      <path d="M46 78c8-2 12-8 12-14-7 0-12 5-12 14z" fill="${JADE}" stroke="${PAPER}" stroke-width="1.8"/>
      <circle cx="68" cy="78" r="4.5" fill="${VERM}" stroke="${PAPER}" stroke-width="1.6"/><circle cx="68" cy="78" r="1.6" fill="${INK}" stroke="none"/>
      <path d="M16 92c8-4 16-4 24 0s16 4 26 0" fill="none" stroke="${PAPER}" stroke-width="2" opacity=".7"/>
    `,
  },
  {
    week: 10,
    theme: "龙抬头 · 春龙",
    date: "3月9日 二月初二",
    bg: "#1b3a5c",
    art: `
      <text x="48" y="74" text-anchor="middle" font-family="'KaiTi', 'STKaiti', 'Songti SC', 'Noto Serif SC', serif" font-size="46" font-weight="700" fill="${GOLD}" stroke="none">龙</text>
      <circle cx="70" cy="26" r="6" fill="${VERM}" stroke="${PAPER}" stroke-width="1.6"/>
      <g fill="none" stroke="${PAPER}" stroke-width="1.8" opacity=".85">
        <path d="M16 32c4-5 9-5 13 0s9 5 13 0"/><path d="M56 28c4-4 8-4 12 0s8 4 10 0"/><path d="M18 86c5-4 10-4 15 0s10 4 15 0"/><path d="M60 82c4-4 8-4 12 0"/>
      </g>
      <g stroke="${GOLD}" stroke-width="1.6" fill="none" opacity=".8"><path d="M22 46l-5-4M74 44l5-4M26 64l-5 3M72 62l5 3"/></g>
    `,
  },
  {
    week: 11,
    theme: "春分 · 桃花堤",
    date: "3月21日 春分",
    bg: "#6b2f52",
    art: `
      <circle cx="70" cy="28" r="9" fill="${PAPER}" stroke="none" opacity=".9"/>
      <g fill="none" stroke="${PAPER}" stroke-width="3" stroke-linecap="round">
        <path d="M14 80c14-2 26-10 34-22 4-6 8-10 12-12M28 72c6 2 10 2 16-2M42 58c8 2 14 0 20-4"/>
      </g>
      <g fill="${ROSE}" stroke="${PAPER}" stroke-width="1.4">
        <circle cx="34" cy="44" r="4.4"/><circle cx="57" cy="36" r="4"/><circle cx="28" cy="60" r="4.2"/><circle cx="45" cy="64" r="4.6"/><circle cx="60" cy="58" r="3.8"/><circle cx="70" cy="72" r="4.2"/><circle cx="22" cy="46" r="3.2"/>
      </g>
      <g fill="${GOLD}" stroke="none">
        <circle cx="34" cy="44" r="1.6"/><circle cx="57" cy="36" r="1.5"/><circle cx="28" cy="60" r="1.5"/><circle cx="45" cy="64" r="1.6"/><circle cx="60" cy="58" r="1.4"/><circle cx="70" cy="72" r="1.5"/>
      </g>
      <path d="M14 86c10-5 20-5 30 0s20 5 26 0" fill="none" stroke="${JADE}" stroke-width="2.4"/>
      <path d="M22 94c8-4 16-4 24 0s14 4 22 0" fill="none" stroke="${JADE}" stroke-width="2" opacity=".7"/>
    `,
  },
  {
    week: 12,
    theme: "中国水周 · 海河水",
    date: "3月22日 中国水周",
    bg: "#1c5a78",
    art: `
      <path d="M48 15C30 39 26 53 30 65a18 18 0 0 0 36 0c4-12 0-26-18-50z" fill="${SKY}" stroke="${PAPER}" stroke-width="2.4"/>
      <path d="M38 62c0 7 4 11 9 12" fill="none" stroke="${PAPER}" stroke-width="2.4"/>
      <path d="M36 52c4-3 8-3 12 0s8 3 12 0" fill="none" stroke="${PAPER}" stroke-width="1.8" opacity=".85"/>
      <path d="M14 86c8-5 16-5 24 0s16 5 24 0 8-3 8-3" fill="none" stroke="${PAPER}" stroke-width="2.2"/>
      <path d="M18 94c8-4 16-4 24 0s16 4 24 0" fill="none" stroke="${JADE}" stroke-width="2" opacity=".8"/>
      <circle cx="24" cy="30" r="2.4" fill="${SKY}" stroke="none"/><circle cx="72" cy="36" r="3" fill="${SKY}" stroke="none"/><circle cx="68" cy="22" r="1.6" fill="${SKY}" stroke="none"/>
    `,
  },
  {
    week: 13,
    theme: "愚人节 · 津味相声",
    date: "4月1日 愚人节",
    bg: "#6d2c3a",
    art: `
      <path d="M46 66L16 44a34 34 0 0 1 60 0z" fill="${GOLD}" stroke="${PAPER}" stroke-width="2.2"/>
      <g fill="none" stroke="${CRIMSON}" stroke-width="1.5"><path d="M46 66L22 40M46 66V30M46 66l12-34M46 66l22-20M46 66l28-8"/></g>
      <circle cx="46" cy="66" r="3" fill="${INK}" stroke="${PAPER}" stroke-width="1.6"/>
      <rect x="54" y="78" width="24" height="10" rx="2" fill="${FIRE}" stroke="${PAPER}" stroke-width="2"/>
      <path d="M58 83h16" stroke="${PAPER}" stroke-width="1.6"/>
      <g fill="none" stroke="${PAPER}" stroke-width="2"><path d="M18 78h20l-3 10H21z" fill="${PAPER}" fill-opacity=".15"/><path d="M20 78h16M28 70c2 3 2 5 0 8"/></g>
      <path d="M66 24c4 2 6 6 6 10M74 20c4 3 6 7 6 12" fill="none" stroke="${GOLD}" stroke-width="2"/>
      <circle cx="22" cy="26" r="1.3" fill="${PAPER}" stroke="none"/>
    `,
  },
];
