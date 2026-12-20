import React from 'react';

export const KANJI_N5_MNEMONIC_ARTS: Record<string, React.ReactNode> = {
  one: (
    <>
      <rect x="25" y="54" width="110" height="12" rx="6" fill="#c84b31" />
      <circle cx="80" cy="30" r="14" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
      <text x="80" y="35" textAnchor="middle" fontSize="14" fontWeight="800" fill="#b45309">1</text>
    </>
  ),
  two: (
    <>
      <rect x="40" y="38" width="80" height="10" rx="5" fill="#1e3a5f" />
      <rect x="24" y="72" width="112" height="12" rx="6" fill="#c84b31" />
    </>
  ),
  three: (
    <>
      <rect x="34" y="26" width="92" height="10" rx="5" fill="#1e3a5f" />
      <rect x="46" y="55" width="68" height="10" rx="5" fill="#d97706" />
      <rect x="22" y="84" width="116" height="11" rx="5.5" fill="#c84b31" />
    </>
  ),
  four: (
    <>
      <rect x="34" y="22" width="92" height="76" rx="10" fill="#fef9ec" stroke="#1e3a5f" strokeWidth="6" />
      <path d="M68 25 C68 52 55 62 46 66" fill="none" stroke="#c84b31" strokeWidth="6" strokeLinecap="round" />
      <path d="M92 25 L92 56 Q92 64 102 64 L112 64" fill="none" stroke="#c84b31" strokeWidth="6" strokeLinecap="round" />
    </>
  ),
  five: (
    <>
      <rect x="32" y="22" width="96" height="8" rx="4" fill="#1e3a5f" />
      <rect x="24" y="90" width="112" height="9" rx="4.5" fill="#1e3a5f" />
      <path d="M74 28 L64 90 M46 56 L104 56 L98 90" fill="none" stroke="#c84b31" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  six: (
    <>
      <circle cx="80" cy="24" r="7" fill="#c84b31" />
      <path d="M32 48 L128 48" stroke="#1e3a5f" strokeWidth="8" strokeLinecap="round" />
      <path d="M60 66 L40 96 M100 66 L120 96" stroke="#d97706" strokeWidth="8" strokeLinecap="round" />
    </>
  ),
  seven: (
    <>
      <path d="M30 56 L126 42" stroke="#1e3a5f" strokeWidth="8" strokeLinecap="round" />
      <path d="M72 20 L72 86 Q72 98 90 98 L118 98" fill="none" stroke="#c84b31" strokeWidth="8" strokeLinecap="round" />
    </>
  ),
  eight: (
    <>
      <path d="M66 28 Q54 74 28 96" fill="none" stroke="#1e3a5f" strokeWidth="9" strokeLinecap="round" />
      <path d="M94 28 Q106 74 132 96" fill="none" stroke="#c84b31" strokeWidth="9" strokeLinecap="round" />
      <path d="M22 102 L80 42 L138 102 Z" fill="#1e3a5f" opacity="0.08" />
    </>
  ),
  nine: (
    <>
      <path d="M72 20 Q68 72 34 98" fill="none" stroke="#1e3a5f" strokeWidth="8" strokeLinecap="round" />
      <path d="M36 48 L96 44 Q102 88 118 92 L130 92" fill="none" stroke="#c84b31" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  ten: (
    <>
      <circle cx="80" cy="60" r="42" fill="#eff6ff" />
      <path d="M34 60 L126 60" stroke="#1e3a5f" strokeWidth="9" strokeLinecap="round" />
      <path d="M80 18 L80 102" stroke="#c84b31" strokeWidth="9" strokeLinecap="round" />
    </>
  ),
  hundred: (
    <>
      <rect x="28" y="16" width="104" height="88" rx="12" fill="#fff" stroke="#1e3a5f" strokeWidth="4" />
      <rect x="38" y="24" width="84" height="8" rx="4" fill="#c84b31" />
      <text x="80" y="78" textAnchor="middle" fontSize="34" fontWeight="800" fill="#1e3a5f">100</text>
    </>
  ),
  thousand: (
    <>
      <path d="M108 20 Q80 30 46 34" fill="none" stroke="#c84b31" strokeWidth="7" strokeLinecap="round" />
      <path d="M30 58 L130 58" stroke="#1e3a5f" strokeWidth="7" strokeLinecap="round" />
      <path d="M80 30 L80 102" stroke="#1e3a5f" strokeWidth="7" strokeLinecap="round" />
      <text x="122" y="96" textAnchor="middle" fontSize="16" fontWeight="800" fill="#d97706">1000</text>
    </>
  ),
  tenthousand: (
    <>
      <rect x="18" y="26" width="124" height="68" rx="10" fill="#fef3c7" stroke="#d97706" strokeWidth="4" />
      <circle cx="80" cy="60" r="22" fill="#fff" stroke="#c84b31" strokeWidth="3" />
      <text x="80" y="66" textAnchor="middle" fontSize="16" fontWeight="800" fill="#c84b31">1万¥</text>
    </>
  ),
  yen: (
    <>
      <circle cx="80" cy="60" r="42" fill="#fde68a" stroke="#b45309" strokeWidth="5" />
      <circle cx="80" cy="60" r="32" fill="none" stroke="#d97706" strokeWidth="2" strokeDasharray="4 3" />
      <text x="80" y="72" textAnchor="middle" fontSize="36" fontWeight="800" fill="#92400e">¥</text>
    </>
  ),
  sun: (
    <>
      <circle cx="80" cy="60" r="28" fill="#fb923c" stroke="#c84b31" strokeWidth="4" />
      <g stroke="#f59e0b" strokeWidth="4" strokeLinecap="round">
        <line x1="80" y1="14" x2="80" y2="24" />
        <line x1="80" y1="96" x2="80" y2="106" />
        <line x1="34" y1="60" x2="44" y2="60" />
        <line x1="116" y1="60" x2="126" y2="60" />
        <line x1="47" y1="27" x2="54" y2="34" />
        <line x1="106" y1="86" x2="113" y2="93" />
        <line x1="113" y1="27" x2="106" y2="34" />
        <line x1="54" y1="86" x2="47" y2="93" />
      </g>
    </>
  ),
  moon: (
    <>
      <rect x="14" y="12" width="132" height="96" rx="14" fill="#1e3a5f" />
      <path d="M92 26 A34 34 0 1 0 92 94 A24 24 0 1 1 92 26 Z" fill="#fde047" />
      <circle cx="116" cy="36" r="3" fill="#fff" />
      <circle cx="126" cy="62" r="2" fill="#fff" />
      <circle cx="40" cy="34" r="2.5" fill="#fff" />
    </>
  ),
  fire: (
    <>
      <path d="M80 16 C98 42 114 54 106 82 C100 98 88 104 80 104 C62 104 50 92 52 72 C54 54 68 42 80 16 Z" fill="#ef4444" />
      <path d="M80 46 C90 62 96 74 90 88 C86 96 74 96 70 88 C64 76 72 62 80 46 Z" fill="#facc15" />
      <circle cx="42" cy="52" r="5" fill="#f97316" />
      <circle cx="118" cy="50" r="5" fill="#f97316" />
    </>
  ),
  water: (
    <>
      <path d="M80 16 C80 16 44 58 44 78 A36 36 0 0 0 116 78 C116 58 80 16 80 16 Z" fill="#38bdf8" stroke="#0284c7" strokeWidth="4" />
      <path d="M64 78 A16 16 0 0 0 80 94" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  tree: (
    <>
      <rect x="73" y="54" width="14" height="48" rx="4" fill="#92400e" />
      <circle cx="80" cy="44" r="28" fill="#22c55e" />
      <circle cx="58" cy="52" r="18" fill="#16a34a" />
      <circle cx="102" cy="52" r="18" fill="#16a34a" />
      <path d="M46 104 Q80 96 114 104" fill="none" stroke="#92400e" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  gold: (
    <>
      <path d="M26 52 L80 18 L134 52" fill="none" stroke="#1e3a5f" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <polygon points="48,96 58,68 102,68 112,96" fill="#facc15" stroke="#b45309" strokeWidth="4" />
      <line x1="80" y1="42" x2="80" y2="62" stroke="#f59e0b" strokeWidth="4" />
    </>
  ),
  earth: (
    <>
      <rect x="18" y="84" width="124" height="16" rx="6" fill="#a16207" />
      <path d="M80 84 L80 42" stroke="#16a34a" strokeWidth="6" strokeLinecap="round" />
      <path d="M80 54 Q58 38 56 54 Q66 64 80 54 Z" fill="#22c55e" />
      <path d="M80 46 Q102 30 104 46 Q94 56 80 46 Z" fill="#4ade80" />
    </>
  ),
  year: (
    <>
      <rect x="30" y="22" width="100" height="80" rx="10" fill="#fff" stroke="#1e3a5f" strokeWidth="4" />
      <rect x="30" y="22" width="100" height="24" rx="8" fill="#c84b31" />
      <text x="80" y="82" textAnchor="middle" fontSize="26" fontWeight="800" fill="#1e3a5f">365</text>
      <circle cx="52" cy="20" r="4" fill="#fff" />
      <circle cx="108" cy="20" r="4" fill="#fff" />
    </>
  ),
  time: (
    <>
      <circle cx="80" cy="60" r="40" fill="#fff" stroke="#1e3a5f" strokeWidth="5" />
      <line x1="80" y1="60" x2="80" y2="34" stroke="#1e3a5f" strokeWidth="5" strokeLinecap="round" />
      <line x1="80" y1="60" x2="102" y2="68" stroke="#c84b31" strokeWidth="4" strokeLinecap="round" />
      <circle cx="80" cy="60" r="4" fill="#c84b31" />
    </>
  ),
  minute: (
    <>
      <circle cx="80" cy="62" r="36" fill="#fde68a" stroke="#d97706" strokeWidth="4" />
      <line x1="80" y1="18" x2="80" y2="104" stroke="#c84b31" strokeWidth="4" strokeDasharray="6 4" />
      <path d="M80 62 L114 48" stroke="#1e3a5f" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  half: (
    <>
      <circle cx="80" cy="60" r="38" fill="#e2e8f0" stroke="#1e3a5f" strokeWidth="4" />
      <path d="M80 22 A38 38 0 0 0 80 98 Z" fill="#c84b31" />
      <line x1="80" y1="14" x2="80" y2="106" stroke="#1e3a5f" strokeWidth="4" />
    </>
  ),
  now: (
    <>
      <path d="M28 52 L80 20 L132 52" fill="none" stroke="#1e3a5f" strokeWidth="6" strokeLinecap="round" />
      <circle cx="80" cy="74" r="24" fill="#fef3c7" stroke="#c84b31" strokeWidth="4" />
      <text x="80" y="80" textAnchor="middle" fontSize="14" fontWeight="800" fill="#c84b31">NOW</text>
    </>
  ),
  every: (
    <>
      <path d="M40 60 A40 40 0 1 1 56 92" fill="none" stroke="#1e3a5f" strokeWidth="7" strokeLinecap="round" />
      <polygon points="34,74 42,50 56,64" fill="#c84b31" />
      <text x="80" y="66" textAnchor="middle" fontSize="18" fontWeight="800" fill="#1e3a5f">24/7</text>
    </>
  ),
  up: (
    <>
      <line x1="26" y1="92" x2="134" y2="92" stroke="#1e3a5f" strokeWidth="6" strokeLinecap="round" />
      <path d="M80 84 L80 26 M58 48 L80 24 L102 48" fill="none" stroke="#c84b31" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  down: (
    <>
      <line x1="26" y1="28" x2="134" y2="28" stroke="#1e3a5f" strokeWidth="6" strokeLinecap="round" />
      <path d="M80 36 L80 94 M58 72 L80 96 L102 72" fill="none" stroke="#c84b31" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  middle: (
    <>
      <rect x="30" y="34" width="100" height="52" rx="8" fill="#eff6ff" stroke="#1e3a5f" strokeWidth="5" />
      <line x1="80" y1="14" x2="80" y2="106" stroke="#c84b31" strokeWidth="7" strokeLinecap="round" />
      <circle cx="80" cy="60" r="8" fill="#c84b31" />
    </>
  ),
  outside: (
    <>
      <rect x="24" y="24" width="66" height="72" rx="8" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="4" strokeDasharray="5 4" />
      <path d="M82 60 L134 60 M118 44 L136 60 L118 76" fill="none" stroke="#c84b31" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  left: (
    <>
      <path d="M126 60 L34 60 M56 36 L30 60 L56 84" fill="none" stroke="#c84b31" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="92" y="46" width="24" height="28" rx="4" fill="#1e3a5f" opacity="0.2" />
    </>
  ),
  right: (
    <>
      <path d="M34 60 L126 60 M104 36 L130 60 L104 84" fill="none" stroke="#1e3a5f" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="52" cy="60" r="12" fill="#c84b31" opacity="0.25" />
    </>
  ),
  front: (
    <>
      <rect x="26" y="48" width="44" height="44" rx="8" fill="#cbd5e1" />
      <circle cx="110" cy="66" r="22" fill="#c84b31" />
      <path d="M74 70 L84 70" stroke="#1e3a5f" strokeWidth="5" strokeLinecap="round" />
    </>
  ),
  back: (
    <>
      <circle cx="52" cy="66" r="22" fill="#1e3a5f" />
      <rect x="88" y="48" width="44" height="44" rx="8" fill="#cbd5e1" stroke="#64748b" strokeWidth="3" />
      <path d="M76 70 L84 70" stroke="#c84b31" strokeWidth="5" strokeLinecap="round" />
    </>
  ),
  east: (
    <>
      <circle cx="80" cy="54" r="24" fill="#fb923c" />
      <rect x="74" y="54" width="12" height="50" fill="#78350f" />
      <path d="M40 76 L80 34 L120 76 Z" fill="#16a34a" opacity="0.82" />
    </>
  ),
  west: (
    <>
      <rect x="16" y="16" width="128" height="88" rx="12" fill="#ffedd5" />
      <path d="M16 74 L144 74" stroke="#c84b31" strokeWidth="4" />
      <path d="M52 74 A28 28 0 0 1 108 74 Z" fill="#ea580c" />
      <path d="M48 42 Q56 34 64 42 M96 38 Q104 30 112 38" fill="none" stroke="#1e3a5f" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  south: (
    <>
      <circle cx="80" cy="60" r="38" fill="#fff" stroke="#1e3a5f" strokeWidth="4" />
      <polygon points="80,92 70,60 90,60" fill="#c84b31" />
      <polygon points="80,28 70,60 90,60" fill="#cbd5e1" />
      <text x="80" y="112" textAnchor="middle" fontSize="13" fontWeight="800" fill="#c84b31">NAM (S)</text>
    </>
  ),
  north: (
    <>
      <circle cx="80" cy="60" r="38" fill="#fff" stroke="#1e3a5f" strokeWidth="4" />
      <polygon points="80,28 70,60 90,60" fill="#1e3a5f" />
      <polygon points="80,92 70,60 90,60" fill="#cbd5e1" />
      <text x="80" y="18" textAnchor="middle" fontSize="13" fontWeight="800" fill="#1e3a5f">BẮC (N)</text>
    </>
  ),
  person: (
    <>
      <circle cx="80" cy="28" r="13" fill="#1e3a5f" />
      <path d="M80 42 L60 98 M80 56 L104 98" stroke="#c84b31" strokeWidth="9" strokeLinecap="round" />
    </>
  ),
  child: (
    <>
      <circle cx="80" cy="30" r="15" fill="#fed7aa" stroke="#c84b31" strokeWidth="3" />
      <path d="M42 58 L118 58" stroke="#c84b31" strokeWidth="7" strokeLinecap="round" />
      <path d="M80 46 L80 96 Q80 104 68 100" fill="none" stroke="#1e3a5f" strokeWidth="8" strokeLinecap="round" />
    </>
  ),
  woman: (
    <>
      <circle cx="80" cy="26" r="12" fill="#f472b6" />
      <path d="M80 40 L58 88 L108 92 Z" fill="#fbcfe8" stroke="#db2777" strokeWidth="4" strokeLinejoin="round" />
      <line x1="42" y1="62" x2="118" y2="62" stroke="#db2777" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  man: (
    <>
      <rect x="48" y="18" width="64" height="40" rx="6" fill="#dcfce7" stroke="#15803d" strokeWidth="4" />
      <line x1="80" y1="18" x2="80" y2="58" stroke="#15803d" strokeWidth="3" />
      <line x1="48" y1="38" x2="112" y2="38" stroke="#15803d" strokeWidth="3" />
      <path d="M56 76 L104 76 L96 102 M80 64 L64 102" fill="none" stroke="#1e3a5f" strokeWidth="6" strokeLinecap="round" />
    </>
  ),
  father: (
    <>
      <circle cx="80" cy="40" r="20" fill="#fed7aa" stroke="#1e3a5f" strokeWidth="3" />
      <path d="M58 50 Q80 62 102 50" fill="none" stroke="#1e3a5f" strokeWidth="5" strokeLinecap="round" />
      <path d="M52 72 L108 102 M108 72 L52 102" stroke="#c84b31" strokeWidth="6" strokeLinecap="round" />
    </>
  ),
  mother: (
    <>
      <rect x="44" y="24" width="72" height="72" rx="18" fill="#ffe4e6" stroke="#e11d48" strokeWidth="5" />
      <circle cx="80" cy="46" r="6" fill="#e11d48" />
      <circle cx="80" cy="74" r="6" fill="#e11d48" />
      <line x1="28" y1="60" x2="132" y2="60" stroke="#e11d48" strokeWidth="5" strokeLinecap="round" />
    </>
  ),
  friend: (
    <>
      <circle cx="56" cy="36" r="13" fill="#1e3a5f" />
      <circle cx="104" cy="36" r="13" fill="#c84b31" />
      <path d="M40 94 Q56 62 80 72 Q104 62 120 94" fill="none" stroke="#d97706" strokeWidth="8" strokeLinecap="round" />
    </>
  ),
  ahead: (
    <>
      <path d="M36 96 L80 24 L124 96" fill="none" stroke="#e2e8f0" strokeWidth="8" strokeLinecap="round" />
      <circle cx="80" cy="30" r="12" fill="#c84b31" />
      <path d="M80 48 L80 86 M64 64 L80 48 L96 64" fill="none" stroke="#1e3a5f" strokeWidth="6" strokeLinecap="round" />
    </>
  ),
  life: (
    <>
      <line x1="24" y1="96" x2="136" y2="96" stroke="#92400e" strokeWidth="6" strokeLinecap="round" />
      <path d="M80 96 L80 30" stroke="#16a34a" strokeWidth="6" strokeLinecap="round" />
      <path d="M80 54 Q52 38 50 56 Q64 68 80 54 Z" fill="#22c55e" />
      <path d="M80 40 Q108 24 110 42 Q96 54 80 40 Z" fill="#4ade80" />
    </>
  ),
  eye: (
    <>
      <path d="M20 60 Q80 18 140 60 Q80 102 20 60 Z" fill="#fff" stroke="#1e3a5f" strokeWidth="5" />
      <circle cx="80" cy="60" r="18" fill="#1e3a5f" />
      <circle cx="86" cy="54" r="5" fill="#fff" />
    </>
  ),
  mouth: (
    <>
      <rect x="34" y="28" width="92" height="64" rx="18" fill="#ffe4e6" stroke="#c84b31" strokeWidth="6" />
      <path d="M54 68 Q80 84 106 68" fill="none" stroke="#c84b31" strokeWidth="5" strokeLinecap="round" />
    </>
  ),
  hand: (
    <>
      <path d="M56 102 L56 46 Q56 38 64 38 L64 60 L68 26 Q68 18 76 18 L76 58 L82 22 Q82 14 90 14 L90 58 L96 30 Q96 24 104 24 L104 72 Q104 102 80 102 Z" fill="#fed7aa" stroke="#c84b31" strokeWidth="4" strokeLinejoin="round" />
    </>
  ),
  foot: (
    <>
      <circle cx="72" cy="30" r="14" fill="#dbeafe" stroke="#1e3a5f" strokeWidth="4" />
      <path d="M72 44 L72 86 L46 98 M72 68 L112 96" fill="none" stroke="#c84b31" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  mountain: (
    <>
      <polygon points="18,98 54,44 90,98" fill="#94a3b8" />
      <polygon points="74,98 112,48 144,98" fill="#64748b" />
      <polygon points="44,98 80,20 116,98" fill="#1e3a5f" />
      <polygon points="69,44 80,20 91,44 80,38" fill="#fff" />
    </>
  ),
  river: (
    <>
      <path d="M44 18 Q36 60 28 102" fill="none" stroke="#38bdf8" strokeWidth="9" strokeLinecap="round" />
      <path d="M80 18 Q76 60 72 102" fill="none" stroke="#0284c7" strokeWidth="9" strokeLinecap="round" />
      <path d="M116 18 Q116 60 116 102" fill="none" stroke="#0369a1" strokeWidth="9" strokeLinecap="round" />
    </>
  ),
  ricefield: (
    <>
      <rect x="28" y="20" width="104" height="80" rx="8" fill="#bbf7d0" stroke="#15803d" strokeWidth="5" />
      <line x1="80" y1="20" x2="80" y2="100" stroke="#15803d" strokeWidth="5" />
      <line x1="28" y1="60" x2="132" y2="60" stroke="#15803d" strokeWidth="5" />
    </>
  ),
  sky: (
    <>
      <rect x="14" y="14" width="132" height="92" rx="14" fill="#bae6fd" />
      <circle cx="56" cy="54" r="16" fill="#fff" />
      <circle cx="76" cy="48" r="20" fill="#fff" />
      <circle cx="98" cy="56" r="15" fill="#fff" />
      <rect x="52" y="54" width="50" height="16" fill="#fff" />
    </>
  ),
  rain: (
    <>
      <path d="M44 48 Q44 26 66 26 Q80 14 96 26 Q116 26 116 48 Z" fill="#94a3b8" />
      <g stroke="#0284c7" strokeWidth="5" strokeLinecap="round">
        <line x1="54" y1="62" x2="48" y2="80" />
        <line x1="74" y1="66" x2="68" y2="88" />
        <line x1="94" y1="62" x2="88" y2="80" />
        <line x1="110" y1="68" x2="104" y2="90" />
      </g>
    </>
  ),
  heaven: (
    <>
      <line x1="24" y1="24" x2="136" y2="24" stroke="#38bdf8" strokeWidth="7" strokeLinecap="round" />
      <line x1="36" y1="48" x2="124" y2="48" stroke="#1e3a5f" strokeWidth="6" strokeLinecap="round" />
      <path d="M80 28 L50 100 M80 52 L112 100" stroke="#c84b31" strokeWidth="7" strokeLinecap="round" />
    </>
  ),
  spirit: (
    <>
      <path d="M48 92 Q48 76 80 76 Q112 76 112 92 Z" fill="#1e3a5f" />
      <path d="M58 68 Q48 52 58 36 Q68 24 58 14" fill="none" stroke="#f59e0b" strokeWidth="5" strokeLinecap="round" />
      <path d="M80 68 Q70 52 80 36 Q90 24 80 14" fill="none" stroke="#c84b31" strokeWidth="5" strokeLinecap="round" />
      <path d="M102 68 Q92 52 102 36 Q112 24 102 14" fill="none" stroke="#f59e0b" strokeWidth="5" strokeLinecap="round" />
    </>
  ),
  flower: (
    <>
      <line x1="80" y1="64" x2="80" y2="106" stroke="#16a34a" strokeWidth="6" strokeLinecap="round" />
      <circle cx="80" cy="36" r="14" fill="#f472b6" />
      <circle cx="98" cy="50" r="14" fill="#f472b6" />
      <circle cx="90" cy="70" r="14" fill="#f472b6" />
      <circle cx="70" cy="70" r="14" fill="#f472b6" />
      <circle cx="62" cy="50" r="14" fill="#f472b6" />
      <circle cx="80" cy="54" r="11" fill="#fde047" />
    </>
  ),
  big: (
    <>
      <circle cx="80" cy="24" r="12" fill="#1e3a5f" />
      <line x1="22" y1="50" x2="138" y2="50" stroke="#c84b31" strokeWidth="8" strokeLinecap="round" />
      <path d="M80 38 L44 102 M80 54 L116 102" stroke="#1e3a5f" strokeWidth="8" strokeLinecap="round" />
    </>
  ),
  small: (
    <>
      <circle cx="44" cy="64" r="8" fill="#94a3b8" />
      <circle cx="80" cy="60" r="11" fill="#c84b31" />
      <circle cx="116" cy="64" r="8" fill="#94a3b8" />
    </>
  ),
  tall: (
    <>
      <polygon points="80,14 44,38 116,38" fill="#c84b31" />
      <rect x="54" y="38" width="52" height="26" fill="#fef3c7" stroke="#1e3a5f" strokeWidth="4" />
      <rect x="44" y="64" width="72" height="40" fill="#fff" stroke="#1e3a5f" strokeWidth="4" />
      <rect x="68" y="76" width="24" height="28" fill="#1e3a5f" />
    </>
  ),
  cheap: (
    <>
      <path d="M28 48 L80 18 L132 48" fill="none" stroke="#1e3a5f" strokeWidth="6" strokeLinecap="round" />
      <circle cx="80" cy="66" r="24" fill="#dcfce7" stroke="#16a34a" strokeWidth="4" />
      <text x="80" y="72" textAnchor="middle" fontSize="16" fontWeight="800" fill="#15803d">AN</text>
    </>
  ),
  new: (
    <>
      <polygon points="80,16 90,46 122,46 96,64 106,96 80,76 54,96 64,64 38,46 70,46" fill="#facc15" stroke="#d97706" strokeWidth="4" strokeLinejoin="round" />
    </>
  ),
  old: (
    <>
      <rect x="36" y="24" width="88" height="72" rx="10" fill="#fef3c7" stroke="#92400e" strokeWidth="4" />
      <path d="M56 44 L104 44 M80 32 L80 58" stroke="#92400e" strokeWidth="5" strokeLinecap="round" />
      <rect x="62" y="66" width="36" height="20" rx="4" fill="none" stroke="#92400e" strokeWidth="4" />
    </>
  ),
  long: (
    <>
      <rect x="18" y="48" width="124" height="24" rx="6" fill="#fde68a" stroke="#b45309" strokeWidth="4" />
      <g stroke="#b45309" strokeWidth="3">
        <line x1="36" y1="48" x2="36" y2="58" />
        <line x1="56" y1="48" x2="56" y2="62" />
        <line x1="76" y1="48" x2="76" y2="58" />
        <line x1="96" y1="48" x2="96" y2="62" />
        <line x1="116" y1="48" x2="116" y2="58" />
      </g>
    </>
  ),
  many: (
    <>
      <circle cx="48" cy="40" r="14" fill="#c84b31" />
      <circle cx="80" cy="40" r="14" fill="#1e3a5f" />
      <circle cx="112" cy="40" r="14" fill="#d97706" />
      <circle cx="64" cy="74" r="14" fill="#16a34a" />
      <circle cx="96" cy="74" r="14" fill="#0284c7" />
    </>
  ),
  few: (
    <>
      <circle cx="80" cy="60" r="14" fill="#c84b31" />
      <circle cx="46" cy="60" r="10" fill="#e2e8f0" stroke="#94a3b8" strokeDasharray="3 3" />
      <circle cx="114" cy="60" r="10" fill="#e2e8f0" stroke="#94a3b8" strokeDasharray="3 3" />
    </>
  ),
  white: (
    <>
      <rect x="24" y="20" width="112" height="80" rx="14" fill="#f1f5f9" />
      <circle cx="80" cy="60" r="28" fill="#ffffff" stroke="#cbd5e1" strokeWidth="4" />
      <path d="M80 20 L80 28 M120 60 L112 60 M40 60 L48 60" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  go: (
    <>
      <line x1="20" y1="60" x2="140" y2="60" stroke="#cbd5e1" strokeWidth="18" />
      <line x1="80" y1="14" x2="80" y2="106" stroke="#cbd5e1" strokeWidth="18" />
      <path d="M40 60 L116 60 M98 44 L118 60 L98 76" fill="none" stroke="#c84b31" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  come: (
    <>
      <circle cx="118" cy="60" r="16" fill="#dbeafe" stroke="#1e3a5f" strokeWidth="4" />
      <path d="M100 60 L34 60 M54 44 L32 60 L54 76" fill="none" stroke="#c84b31" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  see: (
    <>
      <path d="M28 48 Q80 16 132 48 Q80 80 28 48 Z" fill="#fff" stroke="#1e3a5f" strokeWidth="4" />
      <circle cx="80" cy="48" r="12" fill="#1e3a5f" />
      <path d="M68 78 L58 104 M92 78 L104 104" stroke="#c84b31" strokeWidth="6" strokeLinecap="round" />
    </>
  ),
  hear: (
    <>
      <rect x="26" y="18" width="108" height="84" rx="8" fill="#f8fafc" stroke="#1e3a5f" strokeWidth="5" />
      <line x1="80" y1="18" x2="80" y2="38" stroke="#1e3a5f" strokeWidth="4" />
      <path d="M74 44 C94 44 96 68 84 78 C78 84 74 90 74 90" fill="none" stroke="#c84b31" strokeWidth="7" strokeLinecap="round" />
    </>
  ),
  eat: (
    <>
      <path d="M36 62 A44 38 0 0 0 124 62 Z" fill="#1e3a5f" />
      <path d="M44 60 Q80 34 116 60 Z" fill="#fff" stroke="#cbd5e1" strokeWidth="2" />
      <line x1="94" y1="22" x2="132" y2="54" stroke="#c84b31" strokeWidth="5" strokeLinecap="round" />
      <line x1="104" y1="18" x2="136" y2="46" stroke="#d97706" strokeWidth="5" strokeLinecap="round" />
    </>
  ),
  drink: (
    <>
      <path d="M50 28 L110 28 L100 96 L60 96 Z" fill="#bae6fd" stroke="#0284c7" strokeWidth="4" strokeLinejoin="round" />
      <path d="M55 54 L105 54 L100 96 L60 96 Z" fill="#38bdf8" />
      <line x1="96" y1="14" x2="82" y2="66" stroke="#c84b31" strokeWidth="5" strokeLinecap="round" />
    </>
  ),
  read: (
    <>
      <path d="M24 30 Q52 24 80 36 L80 96 Q52 84 24 90 Z" fill="#fff" stroke="#1e3a5f" strokeWidth="4" />
      <path d="M136 30 Q108 24 80 36 L80 96 Q108 84 136 90 Z" fill="#fef9ec" stroke="#1e3a5f" strokeWidth="4" />
      <line x1="36" y1="48" x2="68" y2="52" stroke="#c84b31" strokeWidth="3" />
      <line x1="36" y1="62" x2="68" y2="66" stroke="#94a3b8" strokeWidth="3" />
    </>
  ),
  write: (
    <>
      <rect x="34" y="24" width="76" height="76" rx="8" fill="#fff" stroke="#cbd5e1" strokeWidth="4" />
      <line x1="48" y1="46" x2="94" y2="46" stroke="#94a3b8" strokeWidth="3" />
      <line x1="48" y1="62" x2="84" y2="62" stroke="#94a3b8" strokeWidth="3" />
      <path d="M126 22 L84 68 L76 82 L90 74 L132 28 Z" fill="#c84b31" />
    </>
  ),
  speak: (
    <>
      <rect x="22" y="22" width="78" height="48" rx="14" fill="#dbeafe" stroke="#1e3a5f" strokeWidth="4" />
      <polygon points="40,70 32,88 56,70" fill="#dbeafe" stroke="#1e3a5f" strokeWidth="3" />
      <rect x="66" y="48" width="72" height="44" rx="14" fill="#ffe4e6" stroke="#c84b31" strokeWidth="4" />
    </>
  ),
  buy: (
    <>
      <path d="M36 46 L124 46 L114 94 L46 94 Z" fill="#fef3c7" stroke="#d97706" strokeWidth="4" strokeLinejoin="round" />
      <path d="M58 46 Q80 14 102 46" fill="none" stroke="#1e3a5f" strokeWidth="5" />
      <circle cx="80" cy="70" r="12" fill="#c84b31" />
      <text x="80" y="75" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">¥</text>
    </>
  ),
  rest: (
    <>
      <rect x="98" y="48" width="12" height="52" fill="#92400e" />
      <circle cx="104" cy="40" r="24" fill="#22c55e" />
      <circle cx="56" cy="64" r="11" fill="#1e3a5f" />
      <path d="M56 76 L64 98 M58 84 L82 96" stroke="#c84b31" strokeWidth="7" strokeLinecap="round" />
    </>
  ),
  study: (
    <>
      <path d="M24 44 L80 20 L136 44 L80 68 Z" fill="#1e3a5f" />
      <path d="M46 56 L46 84 Q80 100 114 84 L114 56" fill="#dbeafe" stroke="#1e3a5f" strokeWidth="4" />
      <line x1="126" y1="48" x2="126" y2="82" stroke="#c84b31" strokeWidth="4" />
    </>
  ),
  school: (
    <>
      <polygon points="80,18 28,48 132,48" fill="#c84b31" />
      <rect x="36" y="48" width="88" height="52" fill="#fff" stroke="#1e3a5f" strokeWidth="4" />
      <circle cx="80" cy="36" r="7" fill="#fef08a" />
      <rect x="70" y="74" width="20" height="26" fill="#1e3a5f" />
    </>
  ),
  language: (
    <>
      <circle cx="56" cy="56" r="28" fill="#dbeafe" stroke="#1e3a5f" strokeWidth="4" />
      <text x="56" y="64" textAnchor="middle" fontSize="22" fontWeight="800" fill="#1e3a5f">あ</text>
      <circle cx="104" cy="64" r="28" fill="#ffe4e6" stroke="#c84b31" strokeWidth="4" />
      <text x="104" y="72" textAnchor="middle" fontSize="22" fontWeight="800" fill="#c84b31">A</text>
    </>
  ),
  book: (
    <>
      <rect x="34" y="20" width="92" height="80" rx="8" fill="#1e3a5f" />
      <rect x="44" y="28" width="72" height="64" rx="4" fill="#fff" />
      <line x1="80" y1="28" x2="80" y2="92" stroke="#cbd5e1" strokeWidth="3" />
      <line x1="52" y1="74" x2="108" y2="74" stroke="#c84b31" strokeWidth="5" strokeLinecap="round" />
    </>
  ),
};

export function KanjiMnemonicIllustration({ art, kanji }: { art: string; kanji: string }) {
  return (
    <svg viewBox="0 0 160 120" className="w-full h-full" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={`Minh họa tượng hình chữ ${kanji}`}>
      {KANJI_N5_MNEMONIC_ARTS[art] ?? (
        <text x="80" y="78" textAnchor="middle" fontSize="56" fontWeight="700" fill="#1e3a5f">
          {kanji}
        </text>
      )}
    </svg>
  );
}
