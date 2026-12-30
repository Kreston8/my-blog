import {
  INK, PAPER, WHITE, VERM, CRIMSON, FIRE, GOLD, BRASS, PINE, JADE, TEAL, SKY, INDIGO, NAVY, PLUM, ROSE,
  type StampDef,
} from "./weeklyStampsTypes";

// 2027 第 27–39 周（7 月 – 9 月底）
export const Q3: StampDef[] = [
  {
    week: 27,
    theme: "小暑 · 蒲扇西瓜",
    date: "7月7日 小暑",
    bg: "#23604e",
    art: `
      <circle cx="68" cy="24" r="7" fill="${GOLD}" stroke="${PAPER}" stroke-width="1.4"/>
      <path d="M14 50a26 26 0 0 0 52 0z" fill="${VERM}" stroke="${PAPER}" stroke-width="2.4"/>
      <path d="M14 50a26 26 0 0 0 52 0" fill="none" stroke="${JADE}" stroke-width="5"/>
      <g fill="${INK}" stroke="none"><ellipse cx="28" cy="60" rx="1.6" ry="2.4" transform="rotate(20 28 60)"/><ellipse cx="40" cy="64" rx="1.6" ry="2.4"/><ellipse cx="52" cy="60" rx="1.6" ry="2.4" transform="rotate(-20 52 60)"/></g>
      <g transform="rotate(16 68 68)">
        <circle cx="68" cy="68" r="12" fill="${GOLD}" stroke="${PAPER}" stroke-width="2"/>
        <path d="M68 56v24M58 62l20 12M58 74l20-12" stroke="${BRASS}" stroke-width="1.4" fill="none"/>
        <rect x="66.5" y="80" width="3" height="9" rx="1.5" fill="${BRASS}" stroke="${PAPER}" stroke-width="1.2"/>
      </g>
    `,
  },
  {
    week: 28,
    theme: "海河夜游 · 津湾广场",
    date: "津门夏夜",
    bg: "#12203f",
    art: `
      <circle cx="22" cy="24" r="6" fill="${GOLD}" stroke="${PAPER}" stroke-width="1.4"/>
      <g stroke="${PAPER}" stroke-width="1.8">
        <rect x="14" y="50" width="10" height="24" fill="${INDIGO}"/>
        <rect x="25" y="42" width="12" height="32" fill="${PLUM}"/>
        <path d="M25 42l6-8 6 8z" fill="${PLUM}"/>
        <rect x="38" y="48" width="11" height="26" fill="${TEAL}"/>
        <rect x="50" y="38" width="13" height="36" fill="${INDIGO}"/>
        <path d="M50 38l6-8 7 8z" fill="${INDIGO}"/>
        <rect x="64" y="52" width="12" height="22" fill="${PLUM}"/>
      </g>
      <g fill="${GOLD}" stroke="none">
        <rect x="28" y="46" width="2.4" height="3"/><rect x="32" y="46" width="2.4" height="3"/><rect x="28" y="54" width="2.4" height="3"/><rect x="32" y="54" width="2.4" height="3"/>
        <rect x="41" y="52" width="2.4" height="3"/><rect x="45" y="52" width="2.4" height="3"/><rect x="41" y="60" width="2.4" height="3"/>
        <rect x="54" y="42" width="2.4" height="3"/><rect x="58" y="42" width="2.4" height="3"/><rect x="54" y="52" width="2.4" height="3"/><rect x="58" y="52" width="2.4" height="3"/>
        <rect x="67" y="56" width="2.4" height="3"/><rect x="72" y="56" width="2.4" height="3"/>
      </g>
      <path d="M14 74h68" stroke="${PAPER}" stroke-width="2.2"/>
      <path d="M16 82c10 6 54 6 64 0l-8 10H24z" fill="${VERM}" stroke="${PAPER}" stroke-width="2"/>
      <path d="M28 86h28" stroke="${GOLD}" stroke-width="2" stroke-dasharray="3 3"/>
      <g stroke="${JADE}" stroke-width="1.8" fill="none" opacity=".8"><path d="M20 78v8M38 78v8M58 78v8M72 78v8"/></g>
      <g fill="${PAPER}" stroke="none"><circle cx="64" cy="22" r="1.3"/><circle cx="76" cy="32" r="1.1"/><circle cx="44" cy="24" r="1.1"/></g>
    `,
  },
  {
    week: 29,
    theme: "大暑 · 水上公园荷塘",
    date: "7月23日 大暑",
    bg: "#1d5044",
    art: `
      <g fill="${PINE}" stroke="${JADE}" stroke-width="2"><ellipse cx="30" cy="72" rx="16" ry="8"/><ellipse cx="60" cy="80" rx="14" ry="7"/></g>
      <g fill="none" stroke="${JADE}" stroke-width="1.6"><path d="M30 64v8M30 72l-8-4M30 72l8-4M60 73v7M60 80l-8-4M60 80l8-4"/></g>
      <path d="M46 70V44" stroke="${JADE}" stroke-width="2.6"/>
      <g stroke="${PAPER}" stroke-width="2">
        <path d="M46 42c-4-10-2-18 0-22 2 4 4 12 0 22z" fill="${ROSE}"/>
        <path d="M46 44c-8-6-14-6-18-2 4 6 10 8 18 2z" fill="${ROSE}"/>
        <path d="M46 44c8-6 14-6 18-2-4 6-10 8-18 2z" fill="${ROSE}"/>
        <path d="M46 44c-2-8-2-12 0-16 2 4 2 8 0 16z" fill="${PAPER}"/>
      </g>
      <circle cx="46" cy="44" r="2.6" fill="${GOLD}" stroke="none"/>
      <g stroke="${PAPER}" stroke-width="1.8" fill="none"><path d="M64 34h8M68 34l-4-5M68 34l-4 5M68 34l4-5M68 34l4 5"/></g>
      <circle cx="74" cy="34" r="1.6" fill="${PAPER}" stroke="none"/>
      <ellipse cx="30" cy="86" rx="11" ry="3" fill="none" stroke="${JADE}" stroke-width="1.4" opacity=".7"/>
      <ellipse cx="60" cy="90" rx="8" ry="2.4" fill="none" stroke="${JADE}" stroke-width="1.2" opacity=".6"/>
    `,
  },
  {
    week: 30,
    theme: "八一 · 航母公园",
    date: "8月1日 建军节",
    bg: "#142544",
    art: `
      <circle cx="20" cy="26" r="7" fill="${GOLD}" stroke="${PAPER}" stroke-width="1.4"/>
      <path d="M14 68h68l-8 12H22z" fill="${PAPER}" fill-opacity=".16" stroke="${PAPER}" stroke-width="2.2"/>
      <path d="M20 68l8-10h38l8 10z" fill="${PAPER}" fill-opacity=".24" stroke="${PAPER}" stroke-width="2"/>
      <rect x="42" y="46" width="18" height="14" fill="${INDIGO}" stroke="${PAPER}" stroke-width="2"/>
      <path d="M48 46V36M54 46V38M48 38h6" stroke="${PAPER}" stroke-width="2" fill="none"/>
      <path d="M42 28l2.6 6 6.4.8-4.8 4.4 1.2 6.4-5.4-3-5.4 3 1.2-6.4-4.8-4.4 6.4-.8z" fill="${VERM}" stroke="${GOLD}" stroke-width="1.6"/>
      <g fill="${PAPER}" stroke="none"><circle cx="28" cy="34" r="1.6"/><circle cx="34" cy="28" r="1.5"/><circle cx="40" cy="34" r="1.5"/><circle cx="72" cy="40" r="1.3"/></g>
      <path d="M14 86c8-5 16-5 24 0s16 5 24 0" fill="none" stroke="${JADE}" stroke-width="2.2"/>
    `,
  },
  {
    week: 31,
    theme: "七夕 · 日全食 · 天津之眼",
    date: "8月2日 日全食 / 8月8日 七夕",
    bg: "#1a2444",
    art: `
      <circle cx="48" cy="40" r="20" fill="none" stroke="${GOLD}" stroke-width="2.4"/>
      <g stroke="${GOLD}" stroke-width="1.6" opacity=".85"><path d="M48 14v6M48 60v4M22 40h6M68 40h6M30 22l4 4M66 22l-4 4M30 58l4-4M66 58l-4-4"/></g>
      <circle cx="48" cy="40" r="14" fill="${INK}"/>
      <circle cx="48" cy="62" r="15" fill="none" stroke="${PAPER}" stroke-width="2.2"/>
      <circle cx="48" cy="62" r="3" fill="${GOLD}"/>
      <g stroke="${PAPER}" stroke-width="1.4"><path d="M48 62V47M48 62l12-7M48 62l-12-7M48 62l10 12M48 62l-10 12M48 62l15 2M48 62l-15 2"/></g>
      <g fill="${GOLD}" stroke="${PAPER}" stroke-width="1.2"><circle cx="48" cy="46" r="1.8"/><circle cx="60" cy="54" r="1.8"/><circle cx="36" cy="54" r="1.8"/><circle cx="59" cy="74" r="1.8"/><circle cx="37" cy="74" r="1.8"/><circle cx="63" cy="64" r="1.8"/><circle cx="33" cy="64" r="1.8"/></g>
      <path d="M48 77l-8 9M48 77l8 9" stroke="${PAPER}" stroke-width="2.2"/>
      <path d="M14 90c8-4 16-4 24 0s16 4 24 0 10-4 16 0" fill="none" stroke="${JADE}" stroke-width="2"/>
      <g fill="${PAPER}" stroke="none"><circle cx="20" cy="22" r="1.3"/><circle cx="78" cy="28" r="1.2"/><circle cx="16" cy="52" r="1.1"/></g>
    `,
  },
  {
    week: 32,
    theme: "盘山 · 避暑",
    date: "津门山水",
    bg: "#1f5a3c",
    art: `
      <circle cx="68" cy="28" r="8" fill="${GOLD}" stroke="${PAPER}" stroke-width="1.4"/>
      <path d="M14 78l16-24 12 15 14-23 22 32z" fill="${PINE}" stroke="${PAPER}" stroke-width="2"/>
      <path d="M14 78l14-13 10 9 12-11 14 13 14-9 8 11z" fill="${TEAL}" opacity=".5" stroke="none"/>
      <g fill="none" stroke="${PAPER}" stroke-width="2" opacity=".85"><path d="M20 90c10-6 20-6 30 0s16 5 24 0"/></g>
      <g stroke="${PAPER}" stroke-width="2">
        <path d="M30 82V66M25 73l5-9 5 9M25 80l5-9 5 9M64 84V64M59 72l5-9 5 9M59 80l5-9 5 9"/>
      </g>
      <g fill="none" stroke="${PAPER}" stroke-width="1.6" opacity=".8"><path d="M18 34c4-5 9-5 13 0s9 5 12 0"/></g>
    `,
  },
  {
    week: 33,
    theme: "中国医师节 · 听诊器",
    date: "8月19日 中国医师节",
    bg: "#1c5a63",
    art: `
      <path d="M26 24v12a14 14 0 0 0 28 0V24" fill="none" stroke="${PAPER}" stroke-width="2.6"/>
      <circle cx="26" cy="22" r="3.2" fill="${GOLD}" stroke="${PAPER}" stroke-width="1.6"/><circle cx="54" cy="22" r="3.2" fill="${GOLD}" stroke="${PAPER}" stroke-width="1.6"/>
      <path d="M40 50v8c0 14 22 16 22 0v-6" fill="none" stroke="${PAPER}" stroke-width="2.6"/>
      <circle cx="62" cy="46" r="7" fill="${GOLD}" stroke="${PAPER}" stroke-width="2"/><circle cx="62" cy="46" r="3" fill="${TEAL}" stroke="none"/>
      <rect x="18" y="62" width="20" height="20" rx="4" fill="${VERM}" stroke="${PAPER}" stroke-width="2"/>
      <path d="M28 67v10M23 72h10" stroke="${PAPER}" stroke-width="3.2"/>
      <g stroke="${PAPER}" stroke-width="1.8" fill="none" opacity=".8"><path d="M44 68l5-3 5 6 5-3"/></g>
    `,
  },
  {
    week: 34,
    theme: "处暑 · 海河落日",
    date: "8月23日 处暑",
    bg: "#3a2a55",
    art: `
      <circle cx="48" cy="52" r="17" fill="${GOLD}" stroke="${FIRE}" stroke-width="3"/>
      <g stroke="${FIRE}" stroke-width="1.8" opacity=".8"><path d="M14 40h14M68 40h14M20 30c8 2 14 2 20 0M56 30c8 2 14 2 20 0"/></g>
      <path d="M14 68h68" stroke="${PAPER}" stroke-width="2.2"/>
      <g fill="none" stroke="${PAPER}" stroke-width="2"><path d="M18 68c4-8 12-8 16 0M38 68c4-8 12-8 16 0"/></g>
      <g stroke="${GOLD}" stroke-width="2" fill="none"><path d="M28 78h40M34 84h28M40 90h16"/></g>
      <g fill="none" stroke="${PAPER}" stroke-width="1.8" opacity=".85"><path d="M20 36c4-4 8-4 10 0M28 26c4-4 8-4 10 0"/></g>
    `,
  },
  {
    week: 35,
    theme: "渤海开海 · 梭子蟹",
    date: "9月1日 渤海开海",
    bg: "#173f5a",
    art: `
      <circle cx="70" cy="24" r="8" fill="${GOLD}" stroke="${PAPER}" stroke-width="1.4"/>
      <ellipse cx="48" cy="54" rx="17" ry="12" fill="${FIRE}" stroke="${PAPER}" stroke-width="2.2"/>
      <g fill="none" stroke="${PAPER}" stroke-width="1.8"><path d="M38 50c6 4 14 4 20 0M40 58c4 3 12 3 16 0"/></g>
      <circle cx="42" cy="48" r="2" fill="${INK}" stroke="none"/><circle cx="54" cy="48" r="2" fill="${INK}" stroke="none"/>
      <g stroke="${PAPER}" stroke-width="2.4" fill="none" stroke-linecap="round">
        <path d="M32 52c-6-4-10-8-12-14 5 0 9 3 12 8M64 52c6-4 10-8 12-14-5 0-9 3-12 8"/>
        <path d="M34 62c-6 4-12 6-16 6M36 68c-4 4-8 6-12 8M62 62c6 4 12 6 16 6M60 68c4 4 8 6 12 8"/>
      </g>
      <g fill="${VERM}" stroke="${PAPER}" stroke-width="1.8"><path d="M22 34c4 2 6 6 4 10-3-2-5-6-4-10z"/><path d="M74 34c-4 2-6 6-4 10 3-2 5-6 4-10z"/></g>
      <path d="M14 88c8-4 16-4 24 0s16 4 24 0" fill="none" stroke="${PAPER}" stroke-width="2"/>
    `,
  },
  {
    week: 36,
    theme: "教师节 · 黑板粉笔",
    date: "9月10日 教师节",
    bg: "#1e4a3f",
    art: `
      <rect x="16" y="20" width="64" height="46" rx="3" fill="${PINE}" stroke="${GOLD}" stroke-width="3"/>
      <g stroke="${PAPER}" stroke-width="1.8" fill="none" opacity=".9">
        <path d="M24 32h16M24 40h12M24 48h18M24 56h10"/>
        <circle cx="62" cy="40" r="8"/><path d="M54 40h16M62 32v16"/><path d="M52 58l10-14 10 14z"/>
      </g>
      <g fill="${PAPER}" stroke="none"><rect x="24" y="74" width="16" height="5" rx="2.5"/><rect x="44" y="76" width="10" height="4" rx="2" fill="${FIRE}"/></g>
      <path d="M38 84h18" stroke="${PAPER}" stroke-width="2"/>
      <g fill="${ROSE}" stroke="${PAPER}" stroke-width="1.4"><circle cx="66" cy="76" r="4"/><circle cx="72" cy="72" r="3"/><circle cx="62" cy="71" r="3"/></g>
      <circle cx="66" cy="76" r="1.4" fill="${GOLD}" stroke="none"/>
    `,
  },
  {
    week: 37,
    theme: "中秋 · 海上生明月",
    date: "9月15日 中秋节",
    bg: "#14244a",
    art: `
      <circle cx="48" cy="40" r="20" fill="${GOLD}" stroke="${PAPER}" stroke-width="2"/>
      <g fill="${BRASS}" opacity=".6"><circle cx="40" cy="32" r="3.4"/><circle cx="56" cy="44" r="2.6"/><circle cx="44" cy="48" r="2"/></g>
      <g fill="none" stroke="${GOLD}" stroke-width="1.6" opacity=".8"><path d="M20 24c5-5 10-5 15 0s10 5 15 0"/></g>
      <g fill="${PAPER}" stroke="${PAPER}" stroke-width="1.6">
        <ellipse cx="28" cy="76" rx="8" ry="6"/>
        <circle cx="34" cy="70" r="4.6"/>
        <ellipse cx="32" cy="62" rx="2.2" ry="6" transform="rotate(-12 32 62)"/>
        <ellipse cx="37" cy="62" rx="2.2" ry="6" transform="rotate(10 37 62)"/>
        <circle cx="20" cy="76" r="2.6"/>
      </g>
      <circle cx="35.6" cy="69.4" r="1.1" fill="${INK}" stroke="none"/>
      <g fill="none" stroke="${JADE}" stroke-width="2.2"><path d="M14 88c8-5 16-5 24 0s16 5 24 0 10-4 16 0"/><path d="M20 95c8-4 16-4 24 0s14 4 20 0" opacity=".7"/></g>
      <g stroke="${GOLD}" stroke-width="2" opacity=".8"><path d="M50 88h18M54 93h10"/></g>
    `,
  },
  {
    week: 38,
    theme: "秋分 · 中国农民丰收节",
    date: "9月23日 秋分 · 丰收节",
    bg: "#6b3f1f",
    art: `
      <circle cx="68" cy="26" r="8" fill="${GOLD}" stroke="${PAPER}" stroke-width="1.4"/>
      <g stroke="${PAPER}" stroke-width="2" fill="none"><path d="M48 22c4-4 8-4 10 0M56 16c3-3 6-3 8 0"/></g>
      <path d="M24 58h48l-6 30H30z" fill="${BRASS}" stroke="${PAPER}" stroke-width="2.2"/>
      <g stroke="${BRASS}" stroke-width="1.6" fill="none"><path d="M28 66h40M30 76h36M32 84h32"/></g>
      <g stroke="${PAPER}" stroke-width="2">
        <circle cx="32" cy="52" r="7" fill="${VERM}"/>
        <circle cx="48" cy="45" r="8" fill="${FIRE}"/>
        <circle cx="64" cy="52" r="7" fill="${GOLD}"/>
      </g>
      <g fill="none" stroke="${JADE}" stroke-width="2.4"><path d="M40 54c-2-8 2-14 8-16M56 54c2-6 0-12-4-16M48 38c0-5 2-8 4-10"/></g>
      <path d="M16 92c8-4 16-4 24 0s16 4 24 0" fill="none" stroke="${JADE}" stroke-width="2" opacity=".7"/>
    `,
  },
  {
    week: 39,
    theme: "国庆 · 海河焰火",
    date: "10月1日 国庆节",
    bg: "#151d3a",
    art: `
      <g stroke="${GOLD}" stroke-width="2.4" fill="none"><path d="M48 44V20M48 44l16-14M48 44l18 4M48 44l12 18M48 44l-12 18M48 44l-18 4M48 44l-16-14"/></g>
      <g fill="${VERM}" stroke="${PAPER}" stroke-width="1.4"><circle cx="48" cy="18" r="2"/><circle cx="65" cy="29" r="2"/><circle cx="67" cy="49" r="2"/><circle cx="61" cy="63" r="2"/><circle cx="35" cy="63" r="2"/><circle cx="29" cy="49" r="2"/><circle cx="31" cy="29" r="2"/></g>
      <g stroke="${JADE}" stroke-width="2" fill="none"><path d="M24 30l-6-10M24 30l-10 6M74 64l8-8M74 64l10 2"/></g>
      <g fill="${GOLD}" stroke="none"><circle cx="20" cy="20" r="1.6"/><circle cx="26" cy="26" r="1.4"/><circle cx="80" cy="54" r="1.6"/><circle cx="72" cy="70" r="1.4"/></g>
      <path d="M14 80h68" stroke="${PAPER}" stroke-width="2.2"/>
      <g fill="none" stroke="${PAPER}" stroke-width="1.8"><path d="M18 80c4-8 10-8 14 0M38 80c4-8 10-8 14 0M58 80c4-8 10-8 14 0"/></g>
      <g stroke="${GOLD}" stroke-width="2" opacity=".7"><path d="M22 88h10M40 90h16M64 88h10"/></g>
    `,
  },
];
