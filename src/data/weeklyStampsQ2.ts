import {
  INK, PAPER, WHITE, VERM, CRIMSON, FIRE, GOLD, BRASS, PINE, JADE, TEAL, SKY, INDIGO, NAVY, PLUM, ROSE,
  type StampDef,
} from "./weeklyStampsTypes";

// 2027 第 14–26 周（4 月 – 7 月初）
export const Q2: StampDef[] = [
  {
    week: 14,
    theme: "清明 · 五大道海棠",
    date: "4月5日 清明",
    bg: "#2f6b66",
    art: `
      <circle cx="70" cy="26" r="8" fill="${PAPER}" stroke="none" opacity=".9"/>
      <g stroke="${PAPER}" stroke-width="2">
        <rect x="22" y="50" width="34" height="36" fill="${PAPER}" fill-opacity=".14"/>
        <path d="M18 50l21-14 21 14z" fill="${VERM}"/>
        <rect x="36" y="28" width="6" height="12" fill="${VERM}"/>
        <rect x="27" y="58" width="7" height="10" fill="${GOLD}"/>
        <rect x="44" y="58" width="7" height="10" fill="${GOLD}"/>
        <rect x="36" y="72" width="8" height="14" fill="${BRASS}"/>
      </g>
      <g fill="none" stroke="${PAPER}" stroke-width="2.4"><path d="M62 88c6-12 8-22 7-34M69 60c4-2 8-3 12-6"/></g>
      <g fill="${ROSE}" stroke="${PAPER}" stroke-width="1.2">
        <circle cx="70" cy="48" r="4.2"/><circle cx="78" cy="52" r="3.2"/><circle cx="64" cy="60" r="3.6"/><circle cx="74" cy="38" r="3.2"/>
      </g>
      <g fill="${GOLD}" stroke="none"><circle cx="70" cy="48" r="1.4"/><circle cx="64" cy="60" r="1.2"/></g>
      <circle cx="20" cy="34" r="1.3" fill="${ROSE}" stroke="none"/><circle cx="60" cy="26" r="1.1" fill="${ROSE}" stroke="none"/>
    `,
  },
  {
    week: 15,
    theme: "独乐寺 · 蓟州古建",
    date: "津门古建",
    bg: "#2f4658",
    art: `
      <circle cx="70" cy="26" r="9" fill="${GOLD}" stroke="${PAPER}" stroke-width="1.4"/>
      <path d="M48 30v-8" stroke="${GOLD}" stroke-width="2.4"/>
      <circle cx="48" cy="20" r="2.6" fill="${GOLD}" stroke="none"/>
      <g stroke="${PAPER}" stroke-width="2">
        <path d="M16 48c10 2 16 0 32-10 16 10 22 12 32 10-4 6-8 8-12 9H28c-4-1-8-3-12-9z" fill="${TEAL}"/>
        <rect x="27" y="57" width="42" height="8" fill="${VERM}"/>
        <path d="M22 65c14 2 24 2 52 0l1 5H21z" fill="${GOLD}"/>
        <path d="M29 70v16M39 70v16M57 70v16M67 70v16"/>
        <path d="M24 86h48"/>
      </g>
      <g fill="none" stroke="${PAPER}" stroke-width="1.6" opacity=".8"><path d="M14 92c6-3 12-3 18 0s12 3 18 0"/></g>
      <g fill="none" stroke="${PAPER}" stroke-width="1.8" opacity=".85"><path d="M16 28c4-4 8-4 12 0s8 4 11 0"/></g>
    `,
  },
  {
    week: 16,
    theme: "世界读书日 · 滨海图书馆",
    date: "4月23日 世界读书日",
    bg: "#1e3a66",
    art: `
      <circle cx="48" cy="42" r="22" fill="${PAPER}" stroke="${GOLD}" stroke-width="2.2"/>
      <path d="M27 38c8-10 14-10 21 0M69 38c-8-10-14-10-21 0M29 56c16 6 22 6 38 0" fill="none" stroke="${GOLD}" stroke-width="1.8"/>
      <circle cx="48" cy="42" r="10" fill="${INDIGO}" stroke="${PAPER}" stroke-width="1.8"/>
      <circle cx="44" cy="38" r="3" fill="${PAPER}" stroke="none"/>
      <path d="M18 84c6-4 12-4 16 0 4-4 10-4 14 0M24 84v8M40 84v8" fill="none" stroke="${PAPER}" stroke-width="2"/>
      <path d="M48 74l1.8 4.6 4.8.4-3.6 3 .9 4.8-3.9-2.6-3.9 2.6.9-4.8-3.6-3 4.8-.4z" fill="${GOLD}" stroke="none"/>
      <g fill="${PAPER}" stroke="none"><circle cx="20" cy="26" r="1.3"/><circle cx="76" cy="22" r="1.2"/><circle cx="78" cy="60" r="1.1"/></g>
    `,
  },
  {
    week: 17,
    theme: "五一 · 解放桥开桥",
    date: "5月1日 劳动节",
    bg: "#26406b",
    art: `
      <circle cx="24" cy="28" r="9" fill="${GOLD}" stroke="${PAPER}" stroke-width="1.6"/>
      <path d="M14 72h68" stroke="${PAPER}" stroke-width="2.4"/>
      <g fill="none" stroke="${PAPER}" stroke-width="2">
        <path d="M20 72V56l10 8 10-8v16M30 68l10-8"/>
        <g transform="rotate(-24 46 72)"><path d="M46 72V54l12 9 12-9v18"/><path d="M58 69l12-9"/></g>
      </g>
      <path d="M14 86c8-5 16-5 24 0s16 5 24 0" fill="none" stroke="${JADE}" stroke-width="2.2"/>
      <path d="M18 94c8-4 16-4 24 0s14 4 20 0" fill="none" stroke="${JADE}" stroke-width="2" opacity=".75"/>
      <path d="M64 30c4-3 8-3 10 1M70 22c3-2 6-2 8 1" fill="none" stroke="${PAPER}" stroke-width="1.6"/>
    `,
  },
  {
    week: 18,
    theme: "母亲节 · 康乃馨",
    date: "5月9日 母亲节",
    bg: "#7a2c47",
    art: `
      <g stroke="${PAPER}" stroke-width="2" fill="${PAPER}" fill-opacity=".16"><path d="M22 62h52l-8 24H30z"/></g>
      <path d="M22 62c8 4 14 4 22 0" fill="none" stroke="${PAPER}" stroke-width="2"/>
      <g stroke="${PAPER}" stroke-width="1.8">
        <circle cx="48" cy="36" r="12" fill="${ROSE}"/>
        <circle cx="32" cy="48" r="9" fill="${VERM}"/>
        <circle cx="64" cy="48" r="9" fill="${ROSE}"/>
      </g>
      <g fill="none" stroke="${PAPER}" stroke-width="1.4">
        <path d="M48 28c3 2 3 10 0 12M41 33c3 2 7 5 7 10M55 33c-3 2-7 5-7 10M32 42c2 2 3 8 0 10M64 42c-2 2-3 8 0 10"/>
      </g>
      <path d="M48 60v26M34 60l8 23M62 60l-8 23" stroke="${JADE}" stroke-width="2.4" fill="none"/>
      <path d="M38 72c8 4 14 4 20 0" fill="none" stroke="${GOLD}" stroke-width="2.4"/>
      <path d="M22 30l2 5 5 .5-3.6 3.2.9 5-4.3-2.6-4.3 2.6.9-5-3.6-3.2 5-.5z" fill="${GOLD}" stroke="none" opacity=".7" transform="translate(64 -12) scale(.9)"/>
    `,
  },
  {
    week: 19,
    theme: "国际博物馆日 · 国家海洋博物馆",
    date: "5月18日 国际博物馆日",
    bg: "#16294a",
    art: `
      <circle cx="24" cy="26" r="7" fill="${GOLD}" stroke="${PAPER}" stroke-width="1.4"/>
      <path d="M20 54c4-12 14-20 28-20s24 8 28 20z" fill="${PAPER}"/>
      <path d="M30 54c4-8 10-12 18-12s14 4 18 12z" fill="${SKY}" stroke="${PAPER}" stroke-width="1.6"/>
      <path d="M14 60h68" stroke="${PAPER}" stroke-width="2.2"/>
      <g fill="none" stroke="${JADE}" stroke-width="2"><path d="M14 70c8-5 16-5 24 0s16 5 24 0 10-5 16 0"/><path d="M16 90c8-4 16-4 24 0s16 4 22 0" opacity=".7"/></g>
      <path d="M24 78c8-4 16-4 22 0" fill="none" stroke="${SKY}" stroke-width="2" opacity=".7"/>
      <path d="M48 82c6-8 18-10 26-4-2 4-6 6-10 5-2 4-8 6-14 4-2 0-3-2-2-5z" fill="${SKY}" stroke="${PAPER}" stroke-width="1.8"/>
      <circle cx="64" cy="80" r="1.2" fill="${INK}" stroke="none"/>
      <g fill="${PAPER}" stroke="none"><circle cx="70" cy="24" r="1.3"/><circle cx="76" cy="36" r="1.1"/><circle cx="20" cy="42" r="1.1"/></g>
    `,
  },
  {
    week: 20,
    theme: "小满 · 麦穗",
    date: "5月21日 小满",
    bg: "#2f5a33",
    art: `
      <circle cx="68" cy="26" r="8" fill="${GOLD}" stroke="${PAPER}" stroke-width="1.4"/>
      <g stroke="${PAPER}" stroke-width="2.2" fill="none"><path d="M48 92V28M34 92c0-22 4-36 10-44M64 92c0-20-4-32-10-40"/></g>
      <g fill="${GOLD}" stroke="${PAPER}" stroke-width="1.4">
        <ellipse cx="44" cy="34" rx="3.4" ry="6.4" transform="rotate(-28 44 34)"/><ellipse cx="52" cy="34" rx="3.4" ry="6.4" transform="rotate(28 52 34)"/>
        <ellipse cx="44" cy="44" rx="3.4" ry="6.4" transform="rotate(-28 44 44)"/><ellipse cx="52" cy="44" rx="3.4" ry="6.4" transform="rotate(28 52 44)"/>
        <ellipse cx="48" cy="24" rx="3.6" ry="7"/>
        <ellipse cx="36" cy="58" rx="3" ry="5.6" transform="rotate(-28 36 58)"/><ellipse cx="42" cy="58" rx="3" ry="5.6" transform="rotate(28 42 58)"/>
        <ellipse cx="58" cy="60" rx="3" ry="5.6" transform="rotate(-28 58 60)"/><ellipse cx="64" cy="60" rx="3" ry="5.6" transform="rotate(28 64 60)"/>
      </g>
      <path d="M16 94c8-4 16-4 24 0s16 4 24 0 8-2 12 0" fill="none" stroke="${JADE}" stroke-width="2" opacity=".7"/>
    `,
  },
  {
    week: 21,
    theme: "瓷房子 · 津门瓷韵",
    date: "津门地标",
    bg: "#2b4a6b",
    art: `
      <path d="M20 86V52l28-16 28 16v34z" fill="${PAPER}" fill-opacity=".12" stroke="${PAPER}" stroke-width="2.2"/>
      <path d="M16 54L48 32l32 22z" fill="${VERM}" stroke="${PAPER}" stroke-width="2"/>
      <path d="M38 82c-5-6-7-12-5-18 1-4 5-6 4-10h22c-1 4 3 6 4 10 2 6 0 12-5 18z" fill="${WHITE}" stroke="${PAPER}" stroke-width="2"/>
      <path d="M40 66h24M40 77h25" fill="none" stroke="${INDIGO}" stroke-width="1.8"/>
      <g fill="none" stroke="${INDIGO}" stroke-width="1.4"><circle cx="48" cy="58" r="3"/><circle cx="42" cy="71" r="2"/><circle cx="55" cy="71" r="2"/></g>
      <rect x="43" y="44" width="14" height="6" rx="2" fill="${WHITE}" stroke="${PAPER}" stroke-width="1.8"/>
      <circle cx="26" cy="70" r="7" fill="${WHITE}" stroke="${PAPER}" stroke-width="1.8"/>
      <path d="M23 70c2-2 4-2 6 0" stroke="${INDIGO}" stroke-width="1.6" fill="none"/>
      <circle cx="28" cy="40" r="4.6" fill="${WHITE}" stroke="${PAPER}" stroke-width="1.6"/>
      <circle cx="68" cy="40" r="4.6" fill="${WHITE}" stroke="${PAPER}" stroke-width="1.6"/>
      <path d="M18 90c8-3 16-3 24 0s16 3 22 0" fill="none" stroke="${PAPER}" stroke-width="1.8" opacity=".7"/>
    `,
  },
  {
    week: 22,
    theme: "儿童节 · 风筝魏",
    date: "6月1日 儿童节",
    bg: "#2c6f9b",
    art: `
      <circle cx="72" cy="26" r="8" fill="${GOLD}" stroke="${PAPER}" stroke-width="1.4"/>
      <path d="M48 30c10 0 18-4 26-10-2 10-8 16-16 20 6 2 10 6 12 12-8-2-14-4-18-8-2 8-4 14-6 20-2-6-4-12-6-20-4 4-10 6-18 8 2-6 6-10 12-12-8-4-14-10-16-20 8 6 16 10 26 10z" fill="${VERM}" stroke="${PAPER}" stroke-width="2"/>
      <circle cx="42" cy="42" r="2.4" fill="${INK}" stroke="none"/><circle cx="54" cy="42" r="2.4" fill="${INK}" stroke="none"/>
      <path d="M48 46l4 3-4 3-4-3z" fill="${GOLD}" stroke="none"/>
      <circle cx="48" cy="34" r="3" fill="${GOLD}" stroke="none"/>
      <path d="M48 70c4 6-4 10 2 16" fill="none" stroke="${PAPER}" stroke-width="2"/>
      <path d="M51 76l5-3 1 5M51 86l5-2 1 5" stroke="${GOLD}" stroke-width="2" fill="none"/>
      <g fill="none" stroke="${PAPER}" stroke-width="1.8" opacity=".8"><path d="M16 54c4-5 9-5 13 0s9 5 12 0"/><path d="M64 74c4-4 8-4 12 0"/></g>
      <path d="M20 34l6-8" stroke="${PAPER}" stroke-width="1.2" opacity=".7"/>
    `,
  },
  {
    week: 23,
    theme: "端午 · 海河龙舟",
    date: "6月9日 端午节",
    bg: "#1d5750",
    art: `
      <g stroke="${PAPER}" stroke-width="2" fill="${PAPER}" fill-opacity=".18"><path d="M22 22l8 8-8 8-8-8z"/></g>
      <path d="M22 22l8 8-8 8-8-8z" fill="${PINE}" stroke="${PAPER}" stroke-width="2"/><path d="M18 30h8" stroke="${PAPER}" stroke-width="1.2"/>
      <path d="M16 68c10 6 54 6 64 0l-8 12H24z" fill="${VERM}" stroke="${PAPER}" stroke-width="2.2"/>
      <path d="M68 64c6-8 4-18-4-22-4 6-8 10-10 16z" fill="${GOLD}" stroke="${PAPER}" stroke-width="2"/>
      <circle cx="68" cy="52" r="1.8" fill="${INK}" stroke="none"/>
      <path d="M70 46c2-6 6-8 10-7M66 44c-2-6-2-10 0-14" fill="none" stroke="${GOLD}" stroke-width="2.2"/>
      <g fill="${PAPER}" stroke="${PAPER}" stroke-width="1.8"><circle cx="30" cy="54" r="4"/><circle cx="42" cy="52" r="4"/><circle cx="54" cy="54" r="4"/></g>
      <path d="M30 58l-4 9M42 56l-4 9M54 58l-4 9" stroke="${PAPER}" stroke-width="2"/>
      <path d="M22 62V46l8 4-8 4" fill="${FIRE}" stroke="${PAPER}" stroke-width="1.6"/>
      <g fill="none" stroke="${JADE}" stroke-width="2.2"><path d="M14 88c8-5 16-5 24 0s16 5 24 0 10-4 16 0"/></g>
    `,
  },
  {
    week: 24,
    theme: "父亲节 · 领带",
    date: "6月20日 父亲节",
    bg: "#2c3e55",
    art: `
      <path d="M26 18h44l-8 14H34z" fill="${PAPER}"/>
      <path d="M40 24h16l-3 8H43z" fill="${INDIGO}" stroke="${PAPER}" stroke-width="1.8"/>
      <path d="M43 32h10l8 40-13 14-13-14z" fill="${GOLD}" stroke="${PAPER}" stroke-width="2.2"/>
      <g stroke="${VERM}" stroke-width="3" fill="none"><path d="M41 44h14M38 58h20M40 70h16"/></g>
      <g fill="${PAPER}" stroke="none"><circle cx="24" cy="66" r="1.8"/><circle cx="46" cy="88" r="1.6"/></g>
      <path d="M64 24l2 5 5 .5-3.6 3.2.9 5-4.3-2.6-4.3 2.6.9-5-3.6-3.2 5-.5z" fill="${FIRE}" stroke="${PAPER}" stroke-width="1.2"/>
    `,
  },
  {
    week: 25,
    theme: "夏至 · 夏至面",
    date: "6月21日 夏至",
    bg: "#2f5d50",
    art: `
      <circle cx="70" cy="26" r="8" fill="${GOLD}" stroke="${PAPER}" stroke-width="1.4"/>
      <path d="M20 60h56c0 14-10 22-28 22S20 74 20 60z" fill="${VERM}" stroke="${PAPER}" stroke-width="2.2"/>
      <ellipse cx="48" cy="60" rx="28" ry="6" fill="${PAPER}"/>
      <g fill="none" stroke="${BRASS}" stroke-width="2.4">
        <path d="M32 56c4-10 10-10 14 0s10 10 14 0 6-6 8-2"/>
        <path d="M34 50c4-8 10-8 12 0s8 8 12 0"/>
      </g>
      <path d="M28 24L52 56M66 22L54 56" stroke="${PAPER}" stroke-width="2.6"/>
      <g fill="none" stroke="${JADE}" stroke-width="2.4"><path d="M38 52l4 2M58 50l4 2M48 46l4 2"/></g>
      <ellipse cx="62" cy="58" rx="5" ry="3.6" fill="${WHITE}" stroke="${FIRE}" stroke-width="1.8"/>
      <circle cx="62" cy="58" r="1.8" fill="${FIRE}" stroke="none"/>
      <g stroke="${PAPER}" stroke-width="2" fill="none"><path d="M26 40c2-3-2-5 0-8M34 36c2-3-2-5 0-8"/></g>
    `,
  },
  {
    week: 26,
    theme: "七一 · 红旗",
    date: "7月1日 建党节",
    bg: "#7a1826",
    art: `
      <path d="M24 14v72" stroke="${GOLD}" stroke-width="3"/>
      <path d="M24 22c12-8 24 6 38 0 6-3 12-3 16 0v30c-4-3-10-3-16 0-14 6-26-8-38 0z" fill="${VERM}" stroke="${GOLD}" stroke-width="2.2"/>
      <path d="M44 34l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z" fill="${GOLD}" stroke="none"/>
      <g stroke="${GOLD}" stroke-width="1.8" opacity=".7"><path d="M14 24l5-5M78 20l6 6M12 44l6 4M80 48l-5 4"/></g>
      <g fill="${GOLD}" stroke="none"><circle cx="20" cy="52" r="1.6"/><circle cx="64" cy="26" r="1.4"/><circle cx="20" cy="70" r="1.4"/></g>
    `,
  },
];
