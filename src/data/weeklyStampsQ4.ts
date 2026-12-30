import {
  INK, PAPER, WHITE, VERM, CRIMSON, FIRE, GOLD, BRASS, PINE, JADE, TEAL, SKY, INDIGO, NAVY, PLUM, ROSE,
  type StampDef,
} from "./weeklyStampsTypes";

// 2027 第 40–52 周（10 月 – 12 月底）
export const Q4: StampDef[] = [
  {
    week: 40,
    theme: "重阳 · 登高赏菊",
    date: "10月8日 重阳节",
    bg: "#5a2a3a",
    art: `
      <circle cx="70" cy="26" r="9" fill="${GOLD}" stroke="${PAPER}" stroke-width="1.4"/>
      <path d="M14 76l18-26 12 16 14-20 22 30z" fill="${PLUM}" stroke="${PAPER}" stroke-width="2"/>
      <path d="M14 76l14-13 10 9 12-12 14 15z" fill="${TEAL}" opacity=".55" stroke="none"/>
      <g transform="translate(38 76)">
        <g fill="${GOLD}" stroke="${PAPER}" stroke-width="1.6">
          <ellipse cx="0" cy="-9" rx="4" ry="9"/><ellipse cx="0" cy="9" rx="4" ry="9"/><ellipse cx="-9" cy="0" rx="9" ry="4"/><ellipse cx="9" cy="0" rx="9" ry="4"/>
          <ellipse cx="-6" cy="-6" rx="4" ry="8" transform="rotate(-45 -6 -6)"/><ellipse cx="6" cy="-6" rx="4" ry="8" transform="rotate(45 6 -6)"/>
        </g>
        <circle r="4" fill="${VERM}" stroke="${PAPER}" stroke-width="1.6"/>
      </g>
      <path d="M44 88c6-3 10-3 16 0" stroke="${PAPER}" stroke-width="2" fill="none"/>
      <g stroke="${PAPER}" stroke-width="1.8" fill="none" opacity=".85"><path d="M16 34c6-4 12-4 16 0M24 24c5-3 10-3 14 0"/></g>
    `,
  },
  {
    week: 41,
    theme: "黄崖关长城 · 秋",
    date: "津门秋色",
    bg: "#263c5a",
    art: `
      <circle cx="24" cy="26" r="8" fill="${GOLD}" stroke="${PAPER}" stroke-width="1.4"/>
      <path d="M14 84l16-22 12 12 14-24 22 32z" fill="${INDIGO}" stroke="${PAPER}" stroke-width="2"/>
      <path d="M14 84l16-18 10 8 14-18 18 26z" fill="${PINE}" opacity=".55" stroke="none"/>
      <path d="M18 76l14-18 8 10 12-16 14 20 8-4" fill="none" stroke="${PAPER}" stroke-width="2.4"/>
      <rect x="34" y="40" width="12" height="14" fill="${PAPER}" stroke="${PAPER}" stroke-width="1.6"/>
      <path d="M32 40h16v-3h-5v-3h-4v3h-7z" fill="${PAPER}"/>
      <g stroke="${BRASS}" stroke-width="1.4" fill="none"><path d="M38 40v14M42 40v14"/></g>
      <g fill="${VERM}" stroke="${PAPER}" stroke-width="1.2"><path d="M60 28c4-4 8-2 8 2 0 3-4 6-8 4z"/><path d="M68 40c4-4 8-2 8 2 0 3-4 6-8 4z" fill="${FIRE}"/><path d="M54 36c4-4 8-2 8 2 0 3-4 6-8 4z" fill="${GOLD}"/></g>
      <g fill="none" stroke="${PAPER}" stroke-width="1.6" opacity=".8"><path d="M18 90c6-3 12-3 18 0s12 3 18 0"/></g>
    `,
  },
  {
    week: 42,
    theme: "1024 · 程序员节",
    date: "10月24日 程序员节",
    bg: "#1b2238",
    art: `
      <text x="48" y="25" text-anchor="middle" font-family="'JetBrains Mono', Consolas, monospace" font-size="13" font-weight="700" fill="${GOLD}" letter-spacing="1.5" stroke="none">1024</text>
      <rect x="18" y="33" width="52" height="32" rx="3" fill="${INDIGO}" stroke="${TEAL}" stroke-width="2.4"/>
      <g stroke="${JADE}" stroke-width="2.4" fill="none"><path d="M36 43l-6 6 6 6M52 43l6 6-6 6M46 41l-4 16"/></g>
      <rect x="12" y="69" width="64" height="7" rx="3" fill="${PAPER}" fill-opacity=".22" stroke="${TEAL}" stroke-width="2"/>
      <g stroke="${PAPER}" stroke-width="2" fill="none">
        <path d="M18 86h12v8a3.5 3.5 0 0 1-7 0v-8z" fill="${PAPER}" fill-opacity=".15"/>
        <path d="M22 82c1-3-1-4 0-7M28 82c1-3-1-4 0-7"/>
      </g>
      <g fill="${JADE}" stroke="none" opacity=".7"><circle cx="72" cy="46" r="1.4"/><circle cx="76" cy="58" r="1.2"/><circle cx="16" cy="48" r="1.2"/></g>
    `,
  },
  {
    week: 43,
    theme: "意式风情区 · 秋",
    date: "津门秋色",
    bg: "#5a3a2a",
    art: `
      <circle cx="70" cy="24" r="8" fill="${GOLD}" stroke="${PAPER}" stroke-width="1.4"/>
      <g stroke="${PAPER}" stroke-width="2">
        <rect x="20" y="40" width="40" height="46" fill="${PAPER}" fill-opacity=".12"/>
        <path d="M20 40h40M16 44h48"/>
        <rect x="26" y="52" width="8" height="15" rx="4" fill="${SKY}" stroke="${PAPER}" stroke-width="1.6"/>
        <rect x="40" y="52" width="8" height="15" rx="4" fill="${SKY}" stroke="${PAPER}" stroke-width="1.6"/>
        <path d="M33 86V72a7 7 0 0 1 14 0v14" fill="${VERM}" stroke="${PAPER}" stroke-width="1.8"/>
      </g>
      <path d="M66 78V46" stroke="${PAPER}" stroke-width="2.4"/>
      <path d="M60 46h12l-3-8h-6z" fill="${GOLD}" stroke="${PAPER}" stroke-width="1.8"/>
      <g fill="${GOLD}" stroke="${PAPER}" stroke-width="1.2">
        <path d="M18 32c3-4 8-4 10 0-3 4-8 4-10 0z"/>
        <path d="M72 58c3-4 8-4 10 0-3 4-8 4-10 0z" fill="${FIRE}"/>
        <path d="M62 64c3-4 8-4 10 0-3 4-8 4-10 0z"/>
      </g>
      <path d="M16 90c8-3 16-3 24 0s14 3 20 0" fill="none" stroke="${PAPER}" stroke-width="1.8" opacity=".7"/>
    `,
  },
  {
    week: 44,
    theme: "立冬 · 饺子",
    date: "11月7日 立冬",
    bg: "#4a3323",
    art: `
      <ellipse cx="44" cy="78" rx="28" ry="7" fill="${PAPER}" fill-opacity=".25" stroke="${PAPER}" stroke-width="2"/>
      <g fill="${GOLD}" stroke="${PAPER}" stroke-width="2">
        <path d="M22 62c0-8 7-13 12-9 5-4 12 1 12 9 0 6-5 9-12 9s-12-3-12-9z"/>
        <path d="M42 54c0-8 7-13 12-9 5-4 12 1 12 9 0 6-5 9-12 9s-12-3-12-9z"/>
        <path d="M32 72c0-7 6-11 10-8 4-3 10 1 10 8 0 5-4 8-10 8s-10-3-10-8z" transform="translate(-4 -2)"/>
      </g>
      <g fill="none" stroke="${BRASS}" stroke-width="1.4">
        <path d="M28 57l2-4M33 55l1-4M52 49l2-4M57 47l1-4M37 67l2-4M42 65l1-4"/>
      </g>
      <g stroke="${PAPER}" stroke-width="2" fill="none">
        <path d="M30 32c2-3-2-5 0-8M44 26c2-3-2-5 0-8M58 32c2-3-2-5 0-8"/>
      </g>
      <rect x="18" y="82" width="10" height="6" rx="2" fill="${SKY}" stroke="${PAPER}" stroke-width="1.4"/>
      <g fill="${PAPER}" stroke="none"><circle cx="72" cy="34" r="1.3"/><circle cx="22" cy="22" r="1.2"/><circle cx="66" cy="20" r="1.1"/></g>
    `,
  },
  {
    week: 45,
    theme: "双十一 · 拆快递",
    date: "11月11日 双十一",
    bg: "#8f2f23",
    art: `
      <rect x="20" y="54" width="34" height="26" rx="2" fill="${BRASS}" stroke="${PAPER}" stroke-width="2"/>
      <rect x="34" y="54" width="6" height="26" fill="${GOLD}" stroke="none"/>
      <rect x="44" y="34" width="30" height="28" rx="2" fill="${FIRE}" stroke="${PAPER}" stroke-width="2"/>
      <rect x="56" y="34" width="6" height="28" fill="${GOLD}" stroke="none"/>
      <rect x="44" y="46" width="30" height="5" fill="${GOLD}" stroke="${PAPER}" stroke-width="1.2"/>
      <path d="M26 44l4-8M32 44l6-10M38 44l4-8" stroke="${PAPER}" stroke-width="2" fill="none"/>
      <path d="M66 20l1.8 4.6 4.8.4-3.6 3 .9 4.8-3.9-2.6-3.9 2.6.9-4.8-3.6-3 4.8-.4z" fill="${GOLD}" stroke="none"/>
      <g fill="${GOLD}" stroke="none"><circle cx="22" cy="34" r="2"/><circle cx="72" cy="70" r="2"/></g>
      <g fill="${JADE}" stroke="none"><circle cx="30" cy="24" r="1.6"/><circle cx="76" cy="24" r="1.4"/></g>
      <g stroke="${PAPER}" stroke-width="1.8" fill="none"><path d="M16 24l4-4M78 46l4-4M18 72l3 3"/></g>
    `,
  },
  {
    week: 46,
    theme: "初冬 · 糖炒栗子",
    date: "津门冬日",
    bg: "#4a2c1a",
    art: `
      <path d="M30 44h36l-4 44H34z" fill="${PAPER}" stroke="${PAPER}" stroke-width="2"/>
      <path d="M30 44l4-8h28l4 8z" fill="${GOLD}" stroke="${PAPER}" stroke-width="2"/>
      <g fill="${BRASS}" stroke="${PAPER}" stroke-width="1.8">
        <ellipse cx="40" cy="58" rx="7" ry="6"/><ellipse cx="56" cy="60" rx="7" ry="6"/><ellipse cx="48" cy="72" rx="8" ry="6"/>
      </g>
      <g fill="${PAPER}" stroke="none" opacity=".75"><ellipse cx="38" cy="56" rx="2.4" ry="1.6"/><ellipse cx="54" cy="58" rx="2.4" ry="1.6"/><ellipse cx="46" cy="70" rx="2.6" ry="1.8"/></g>
      <path d="M40 40c2-3-2-5 0-8M48 40c2-3-2-5 0-8M56 40c2-3-2-5 0-8" fill="none" stroke="${PAPER}" stroke-width="2"/>
      <path d="M62 32c6-2 10-6 12-10 0 6-4 10-12 10z" fill="${FIRE}" stroke="${PAPER}" stroke-width="1.4"/>
      <g fill="none" stroke="${PAPER}" stroke-width="1.8" opacity=".7"><path d="M18 70c4-4 8-4 12 0"/></g>
    `,
  },
  {
    week: 47,
    theme: "小雪 · 海河红嘴鸥",
    date: "11月22日 小雪",
    bg: "#24496b",
    art: `
      <circle cx="68" cy="28" r="8" fill="${PAPER}" stroke="none" opacity=".9"/>
      <g fill="none" stroke="${PAPER}" stroke-width="2.6" stroke-linecap="round">
        <path d="M20 44c6-6 12-6 16 0 4-6 10-6 16 0"/>
        <path d="M42 30c4-4 8-4 11 0 3-4 7-4 11 0" stroke-width="2.2"/>
        <path d="M54 52c4-4 8-4 11 0 3-4 7-4 11 0" stroke-width="2.2"/>
      </g>
      <g stroke="${VERM}" stroke-width="2"><path d="M38 44l3 2M62 30l2 1"/></g>
      <path d="M14 76c10-5 20-5 30 0s20 5 26 0" fill="none" stroke="${JADE}" stroke-width="2.2"/>
      <path d="M20 86c8-4 16-4 24 0s14 4 20 0" fill="none" stroke="${JADE}" stroke-width="2" opacity=".7"/>
      <g fill="${PAPER}" stroke="none"><circle cx="20" cy="24" r="1.5"/><circle cx="30" cy="20" r="1.2"/><circle cx="78" cy="48" r="1.4"/><circle cx="16" cy="62" r="1.2"/></g>
    `,
  },
  {
    week: 48,
    theme: "津门老味 · 狗不理包子",
    date: "津门味道",
    bg: "#2f4f33",
    art: `
      <ellipse cx="48" cy="74" rx="30" ry="8" fill="${BRASS}" stroke="${PAPER}" stroke-width="2.2"/>
      <path d="M20 64h56l-4 10H24z" fill="${GOLD}" stroke="${PAPER}" stroke-width="2"/>
      <g fill="${PAPER}" stroke="${PAPER}" stroke-width="2">
        <circle cx="34" cy="50" r="9"/><circle cx="50" cy="44" r="10"/><circle cx="64" cy="52" r="7.5"/>
      </g>
      <g fill="none" stroke="${BRASS}" stroke-width="1.4">
        <path d="M34 43v6M34 44l-3-3M34 44l3-3M50 36v7M50 37l-3-3M50 37l3-3M64 46v5"/>
      </g>
      <g stroke="${PAPER}" stroke-width="2" fill="none"><path d="M32 30c2-3-2-5 0-8M48 24c2-3-2-5 0-8M62 32c2-3-2-5 0-8"/></g>
      <path d="M16 86c8-4 16-4 24 0" fill="none" stroke="${PAPER}" stroke-width="1.8" opacity=".7"/>
    `,
  },
  {
    week: 49,
    theme: "大雪 · 鼓楼雪景",
    date: "12月7日 大雪",
    bg: "#1f2c4f",
    art: `
      <g fill="${PAPER}" stroke="none"><circle cx="20" cy="26" r="1.6"/><circle cx="32" cy="20" r="1.3"/><circle cx="76" cy="24" r="1.6"/><circle cx="70" cy="40" r="1.2"/><circle cx="16" cy="48" r="1.2"/></g>
      <g stroke="${PAPER}" stroke-width="1.4" fill="none"><path d="M26 36v-4M26 34h-3M26 34h3M62 34v-3M62 32.5h-3M62 32.5h3"/></g>
      <g stroke="${PAPER}" stroke-width="2">
        <path d="M20 42c8 1 14-1 20-9h16c6 8 12 10 20 9-3 5-6 7-10 8H30c-4-1-7-3-10-8z" fill="${VERM}"/>
        <path d="M24 50h48v8H24z" fill="${FIRE}"/>
        <path d="M28 58h40v26H28z" fill="${PAPER}" fill-opacity=".14"/>
        <path d="M22 86h52"/>
      </g>
      <path d="M20 42c8 1 14-1 20-9h16c6 8 12 10 20 9" fill="none" stroke="${SKY}" stroke-width="2.4"/>
      <rect x="42" y="66" width="12" height="18" rx="5" fill="${VERM}" stroke="${GOLD}" stroke-width="1.6"/>
      <g fill="${FIRE}" stroke="${GOLD}" stroke-width="1.2"><ellipse cx="26" cy="66" rx="4.4" ry="5.6"/><ellipse cx="70" cy="66" rx="4.4" ry="5.6"/></g>
      <path d="M26 72v6M70 72v6" stroke="${GOLD}" stroke-width="1.8"/>
    `,
  },
  {
    week: 50,
    theme: "津门老味 · 十八街麻花",
    date: "津门味道",
    bg: "#5a3418",
    art: `
      <g fill="none" stroke-linecap="round">
        <path d="M32 26c12 10-12 20 0 30s-12 20 0 30" stroke="${BRASS}" stroke-width="11"/>
        <path d="M42 26c12 10-12 20 0 30s-12 20 0 30" stroke="${GOLD}" stroke-width="9"/>
        <path d="M52 26c12 10-12 20 0 30s-12 20 0 30" stroke="${FIRE}" stroke-width="7"/>
      </g>
      <g fill="${PAPER}" stroke="none">
        <circle cx="36" cy="38" r="1.4"/><circle cx="48" cy="46" r="1.4"/><circle cx="40" cy="58" r="1.4"/><circle cx="54" cy="66" r="1.4"/><circle cx="44" cy="78" r="1.3"/><circle cx="56" cy="36" r="1.2"/>
      </g>
      <path d="M70 24l1.6 4 4 .5-3 2.6.8 4-3.4-2.1-3.4 2.1.8-4-3-2.6 4-.5z" fill="${GOLD}" stroke="none"/>
      <g fill="${GOLD}" stroke="none"><circle cx="22" cy="30" r="1.3"/><circle cx="24" cy="62" r="1.2"/><circle cx="68" cy="70" r="1.3"/></g>
    `,
  },
  {
    week: 51,
    theme: "天津建卫 623 年 · 津门故里",
    date: "12月23日 天津建卫纪念",
    bg: "#6e2a22",
    art: `
      <g fill="none" stroke="${GOLD}" stroke-width="1.8" opacity=".85"><path d="M16 24c5-5 10-5 15 0s10 5 15 0"/><path d="M58 26c4-4 8-4 12 0s8 4 10 0"/></g>
      <path d="M20 72h56v18H20z" fill="${BRASS}" stroke="${PAPER}" stroke-width="2"/>
      <path d="M40 90V76a8 8 0 0 1 16 0v14" fill="${INK}" stroke="${PAPER}" stroke-width="2"/>
      <path d="M26 72V58h44v14" fill="${PAPER}" fill-opacity=".14" stroke="${PAPER}" stroke-width="2"/>
      <path d="M20 58c8 1 14-1 20-9h16c6 8 12 10 20 9-3 5-6 7-10 8H30c-4-1-7-3-10-8z" fill="${VERM}" stroke="${PAPER}" stroke-width="2"/>
      <path d="M48 42V30" stroke="${GOLD}" stroke-width="2.4"/>
      <path d="M48 30l10 4-10 4z" fill="${GOLD}" stroke="${PAPER}" stroke-width="1.4"/>
      <rect x="34" y="60" width="28" height="10" rx="1.5" fill="${GOLD}" stroke="${PAPER}" stroke-width="1.6"/>
      <text x="48" y="68" text-anchor="middle" font-family="'Songti SC', Georgia, serif" font-size="8" font-weight="700" fill="${CRIMSON}" stroke="none">津门</text>
      <g fill="${GOLD}" stroke="none"><circle cx="24" cy="32" r="1.5"/><circle cx="72" cy="34" r="1.3"/><circle cx="20" cy="48" r="1.2"/></g>
    `,
  },
  {
    week: 52,
    theme: "跨年 · 世纪钟",
    date: "12月31日 跨年夜",
    bg: "#101b38",
    art: `
      <circle cx="48" cy="46" r="26" fill="${PAPER}" stroke="${GOLD}" stroke-width="3"/>
      <circle cx="48" cy="46" r="21" fill="none" stroke="${BRASS}" stroke-width="1.6"/>
      <g stroke="${BRASS}" stroke-width="2" fill="none"><path d="M48 24v4M48 64v4M24 46h4M68 46h4M31 30l3 3M65 30l-3 3M31 62l3-3M65 62l-3-3"/></g>
      <path d="M48 46V28M48 46l-10 8" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M48 46l12-14" stroke="${VERM}" stroke-width="1.8" stroke-linecap="round"/>
      <circle cx="48" cy="46" r="3" fill="${VERM}" stroke="${INK}" stroke-width="1.2"/>
      <g stroke="${GOLD}" stroke-width="2" fill="none" opacity=".9"><path d="M14 26l4-4M82 28l-4-4M16 66l4 4M80 64l-4 4"/></g>
      <g fill="${GOLD}" stroke="none"><circle cx="20" cy="18" r="1.6"/><circle cx="76" cy="16" r="1.6"/><circle cx="18" cy="42" r="1.2"/><circle cx="82" cy="46" r="1.2"/></g>
      <text x="40" y="92" text-anchor="middle" font-family="'JetBrains Mono', Consolas, monospace" font-size="7" font-weight="700" fill="${GOLD}" stroke="none">2028</text>
    `,
  },
];
