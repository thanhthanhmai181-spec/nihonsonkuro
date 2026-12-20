import React from 'react';

export const KANJI_N4_MNEMONIC_ARTS: Record<string, React.ReactNode> = {
  sun: (<><circle cx="80" cy="60" r="28" fill="#fb923c" stroke="#c84b31" strokeWidth="4"/><g stroke="#f59e0b" strokeWidth="4" strokeLinecap="round"><line x1="80" y1="14" x2="80" y2="24"/><line x1="80" y1="96" x2="80" y2="106"/><line x1="34" y1="60" x2="44" y2="60"/><line x1="116" y1="60" x2="126" y2="60"/><line x1="47" y1="27" x2="54" y2="34"/><line x1="106" y1="86" x2="113" y2="93"/><line x1="113" y1="27" x2="106" y2="34"/><line x1="54" y1="86" x2="47" y2="93"/></g></>),
  moon: (<><rect x="14" y="12" width="132" height="96" rx="14" fill="#1e3a5f"/><path d="M92 26 A34 34 0 1 0 92 94 A24 24 0 1 1 92 26 Z" fill="#fde047"/><circle cx="116" cy="36" r="3" fill="#fff"/><circle cx="126" cy="62" r="2" fill="#fff"/><circle cx="40" cy="34" r="2.5" fill="#fff"/></>),
  front: (<><rect x="26" y="48" width="44" height="44" rx="8" fill="#cbd5e1"/><circle cx="110" cy="66" r="22" fill="#c84b31"/><path d="M74 70 L84 70" stroke="#1e3a5f" strokeWidth="5" strokeLinecap="round"/></>),
  back: (<><circle cx="52" cy="66" r="22" fill="#1e3a5f"/><rect x="88" y="48" width="44" height="44" rx="8" fill="#cbd5e1" stroke="#64748b" strokeWidth="3"/><path d="M76 70 L84 70" stroke="#c84b31" strokeWidth="5" strokeLinecap="round"/></>),
  check: (<><circle cx="80" cy="60" r="38" fill="#dcfce7" stroke="#16a34a" strokeWidth="5"/><path d="M58 60 L73 75 L104 44" fill="none" stroke="#15803d" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/></>),
  time: (<><circle cx="80" cy="60" r="40" fill="#fff" stroke="#1e3a5f" strokeWidth="5"/><line x1="80" y1="60" x2="80" y2="34" stroke="#1e3a5f" strokeWidth="5" strokeLinecap="round"/><line x1="80" y1="60" x2="102" y2="68" stroke="#c84b31" strokeWidth="4" strokeLinecap="round"/><circle cx="80" cy="60" r="4" fill="#c84b31"/></>),
  every: (<><path d="M40 60 A40 40 0 1 1 56 92" fill="none" stroke="#1e3a5f" strokeWidth="7" strokeLinecap="round"/><polygon points="34,74 42,50 56,64" fill="#c84b31"/><text x="80" y="66" textAnchor="middle" fontSize="18" fontWeight="800" fill="#1e3a5f">24/7</text></>),
  year: (<><rect x="30" y="22" width="100" height="80" rx="10" fill="#fff" stroke="#1e3a5f" strokeWidth="4"/><rect x="30" y="22" width="100" height="24" rx="8" fill="#c84b31"/><text x="80" y="82" textAnchor="middle" fontSize="24" fontWeight="800" fill="#1e3a5f">7 ngày</text></>),
  home: (<><polygon points="80,18 24,56 136,56" fill="#c84b31"/><rect x="38" y="56" width="84" height="46" fill="#fff" stroke="#1e3a5f" strokeWidth="4"/><rect x="68" y="72" width="24" height="30" fill="#1e3a5f"/></>),
  friend: (<><circle cx="56" cy="36" r="13" fill="#1e3a5f"/><circle cx="104" cy="36" r="13" fill="#c84b31"/><path d="M40 94 Q56 62 80 72 Q104 62 120 94" fill="none" stroke="#d97706" strokeWidth="8" strokeLinecap="round"/></>),
  person: (<><circle cx="80" cy="28" r="13" fill="#1e3a5f"/><path d="M80 42 L60 98 M80 56 L104 98" stroke="#c84b31" strokeWidth="9" strokeLinecap="round"/></>),
  child: (<><circle cx="80" cy="30" r="15" fill="#fed7aa" stroke="#c84b31" strokeWidth="3"/><path d="M42 58 L118 58" stroke="#c84b31" strokeWidth="7" strokeLinecap="round"/><path d="M80 46 L80 96 Q80 104 68 100" fill="none" stroke="#1e3a5f" strokeWidth="8" strokeLinecap="round"/></>),
  woman: (<><circle cx="80" cy="26" r="12" fill="#f472b6"/><path d="M80 40 L58 88 L108 92 Z" fill="#fbcfe8" stroke="#db2777" strokeWidth="4" strokeLinejoin="round"/><line x1="42" y1="62" x2="118" y2="62" stroke="#db2777" strokeWidth="4" strokeLinecap="round"/></>),
  man: (<><circle cx="80" cy="26" r="13" fill="#1e3a5f"/><rect x="58" y="42" width="44" height="40" rx="10" fill="#dbeafe" stroke="#1e3a5f" strokeWidth="4"/><line x1="70" y1="82" x2="66" y2="104" stroke="#1e3a5f" strokeWidth="7" strokeLinecap="round"/><line x1="90" y1="82" x2="94" y2="104" stroke="#1e3a5f" strokeWidth="7" strokeLinecap="round"/></>),
  crown: (<><polygon points="30,86 30,42 56,64 80,28 104,64 130,42 130,86" fill="#facc15" stroke="#b45309" strokeWidth="4" strokeLinejoin="round"/><rect x="30" y="86" width="100" height="12" rx="4" fill="#c84b31"/></>),
  star: (<><polygon points="80,16 92,46 124,46 98,64 108,96 80,76 52,96 62,64 36,46 68,46" fill="#facc15" stroke="#d97706" strokeWidth="4" strokeLinejoin="round"/></>),
  color_red: (<><circle cx="80" cy="60" r="38" fill="#ef4444" stroke="#991b1b" strokeWidth="4"/><circle cx="68" cy="48" r="10" fill="#fca5a5" opacity="0.5"/></>),
  color_blue: (<><circle cx="80" cy="60" r="38" fill="#2563eb" stroke="#1e3a8a" strokeWidth="4"/><circle cx="68" cy="48" r="10" fill="#93c5fd" opacity="0.5"/></>),
  white: (<><rect x="24" y="20" width="112" height="80" rx="14" fill="#f1f5f9"/><circle cx="80" cy="60" r="28" fill="#ffffff" stroke="#cbd5e1" strokeWidth="4"/></>),
  color_black: (<><circle cx="80" cy="60" r="38" fill="#1f2937" stroke="#0f172a" strokeWidth="4"/><circle cx="68" cy="48" r="9" fill="#64748b" opacity="0.45"/></>),
  color_yellow: (<><circle cx="80" cy="60" r="38" fill="#facc15" stroke="#ca8a04" strokeWidth="4"/><circle cx="68" cy="48" r="10" fill="#fef08a" opacity="0.7"/></>),
  color_green: (<><circle cx="80" cy="60" r="38" fill="#22c55e" stroke="#15803d" strokeWidth="4"/><circle cx="68" cy="48" r="10" fill="#86efac" opacity="0.5"/></>),
  palette: (<><ellipse cx="80" cy="62" rx="48" ry="34" fill="#fef3c7" stroke="#b45309" strokeWidth="4"/><circle cx="56" cy="52" r="8" fill="#ef4444"/><circle cx="78" cy="42" r="8" fill="#2563eb"/><circle cx="102" cy="52" r="8" fill="#22c55e"/><circle cx="96" cy="74" r="8" fill="#facc15"/><circle cx="60" cy="74" r="7" fill="#fff" stroke="#b45309" strokeWidth="2"/></>),
  gold: (<><polygon points="44,90 56,56 104,56 116,90" fill="#facc15" stroke="#b45309" strokeWidth="4"/><polygon points="58,56 68,32 92,32 102,56" fill="#fde047" stroke="#b45309" strokeWidth="3"/></>),
  circle: (<><circle cx="80" cy="60" r="38" fill="#fff7ed" stroke="#c84b31" strokeWidth="7"/></>),
  gem: (<><polygon points="80,18 118,50 80,102 42,50" fill="#38bdf8" stroke="#0369a1" strokeWidth="4" strokeLinejoin="round"/><polygon points="80,18 98,50 80,102 62,50" fill="#7dd3fc" opacity="0.7"/></>),
  flower: (<><line x1="80" y1="64" x2="80" y2="106" stroke="#16a34a" strokeWidth="6" strokeLinecap="round"/><circle cx="80" cy="36" r="14" fill="#f472b6"/><circle cx="98" cy="50" r="14" fill="#f472b6"/><circle cx="90" cy="70" r="14" fill="#f472b6"/><circle cx="70" cy="70" r="14" fill="#f472b6"/><circle cx="62" cy="50" r="14" fill="#f472b6"/><circle cx="80" cy="54" r="11" fill="#fde047"/></>),
  autumn: (<><path d="M80 18 L92 48 L120 42 L98 66 L112 88 L84 78 L80 104 L76 78 L48 88 L62 66 L40 42 L68 48 Z" fill="#ea580c" stroke="#9a3412" strokeWidth="3" strokeLinejoin="round"/></>),
  snow: (<><g stroke="#0284c7" strokeWidth="5" strokeLinecap="round"><line x1="80" y1="18" x2="80" y2="102"/><line x1="42" y1="40" x2="118" y2="80"/><line x1="118" y1="40" x2="42" y2="80"/></g><circle cx="80" cy="60" r="10" fill="#bae6fd" stroke="#0284c7" strokeWidth="3"/></>),
  sky: (<><rect x="14" y="14" width="132" height="92" rx="14" fill="#bae6fd"/><circle cx="56" cy="54" r="16" fill="#fff"/><circle cx="76" cy="48" r="20" fill="#fff"/><circle cx="98" cy="56" r="15" fill="#fff"/><rect x="52" y="54" width="50" height="16" fill="#fff"/></>),
  wind: (<><path d="M24 44 L96 44 Q114 44 114 32 Q114 22 100 22" fill="none" stroke="#0284c7" strokeWidth="6" strokeLinecap="round"/><path d="M18 64 L122 64 Q138 64 138 52" fill="none" stroke="#1e3a5f" strokeWidth="6" strokeLinecap="round"/><path d="M34 84 L96 84 Q112 84 112 96" fill="none" stroke="#38bdf8" strokeWidth="6" strokeLinecap="round"/></>),
  stage: (<><rect x="22" y="74" width="116" height="24" rx="6" fill="#1e3a5f"/><rect x="38" y="34" width="84" height="40" rx="6" fill="#fef3c7" stroke="#d97706" strokeWidth="4"/></>),
  cloud: (<><path d="M40 80 Q32 54 58 50 Q68 28 92 34 Q116 32 122 54 Q138 62 126 80 Z" fill="#e2e8f0" stroke="#64748b" strokeWidth="4" strokeLinejoin="round"/></>),
  earth: (<><rect x="18" y="84" width="124" height="16" rx="6" fill="#a16207"/><path d="M80 84 L80 42" stroke="#16a34a" strokeWidth="6" strokeLinecap="round"/><path d="M80 54 Q58 38 56 54 Q66 64 80 54 Z" fill="#22c55e"/><path d="M80 46 Q102 30 104 46 Q94 56 80 46 Z" fill="#4ade80"/></>),
  mountain: (<><polygon points="18,98 54,44 90,98" fill="#94a3b8"/><polygon points="74,98 112,48 144,98" fill="#64748b"/><polygon points="44,98 80,20 116,98" fill="#1e3a5f"/><polygon points="69,44 80,20 91,44 80,38" fill="#fff"/></>),
  fire: (<><path d="M80 16 C98 42 114 54 106 82 C100 98 88 104 80 104 C62 104 50 92 52 72 C54 54 68 42 80 16 Z" fill="#ef4444"/><path d="M80 46 C90 62 96 74 90 88 C86 96 74 96 70 88 C64 76 72 62 80 46 Z" fill="#facc15"/></>),
  tree: (<><rect x="73" y="54" width="14" height="48" rx="4" fill="#92400e"/><circle cx="80" cy="44" r="28" fill="#22c55e"/><circle cx="58" cy="52" r="18" fill="#16a34a"/><circle cx="102" cy="52" r="18" fill="#16a34a"/></>),
  water: (<><path d="M80 16 C80 16 44 58 44 78 A36 36 0 0 0 116 78 C116 58 80 16 80 16 Z" fill="#38bdf8" stroke="#0284c7" strokeWidth="4"/><path d="M64 78 A16 16 0 0 0 80 94" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round"/></>),
  bug: (<><ellipse cx="80" cy="64" rx="22" ry="28" fill="#ef4444" stroke="#1e3a5f" strokeWidth="4"/><circle cx="80" cy="34" r="12" fill="#1e3a5f"/><line x1="80" y1="36" x2="80" y2="92" stroke="#1e3a5f" strokeWidth="3"/><circle cx="70" cy="56" r="4" fill="#1e3a5f"/><circle cx="90" cy="56" r="4" fill="#1e3a5f"/><circle cx="72" cy="74" r="4" fill="#1e3a5f"/><circle cx="88" cy="74" r="4" fill="#1e3a5f"/></>),
  wing: (<><path d="M76 86 Q28 74 28 32 Q62 34 76 62 Z" fill="#bae6fd" stroke="#0284c7" strokeWidth="4"/><path d="M84 86 Q132 74 132 32 Q98 34 84 62 Z" fill="#e0f2fe" stroke="#0284c7" strokeWidth="4"/></>),
  horse: (<><rect x="44" y="48" width="62" height="32" rx="12" fill="#a16207"/><path d="M96 52 L116 26 L128 36 L112 62 Z" fill="#a16207"/><line x1="54" y1="78" x2="50" y2="104" stroke="#78350f" strokeWidth="7" strokeLinecap="round"/><line x1="94" y1="78" x2="98" y2="104" stroke="#78350f" strokeWidth="7" strokeLinecap="round"/></>),
  speak: (<><rect x="22" y="22" width="78" height="48" rx="14" fill="#dbeafe" stroke="#1e3a5f" strokeWidth="4"/><polygon points="40,70 32,88 56,70" fill="#dbeafe" stroke="#1e3a5f" strokeWidth="3"/><rect x="66" y="48" width="72" height="44" rx="14" fill="#ffe4e6" stroke="#c84b31" strokeWidth="4"/></>),
  thread: (<><rect x="52" y="28" width="56" height="64" rx="8" fill="#fca5a5" stroke="#c84b31" strokeWidth="4"/><rect x="44" y="20" width="72" height="12" rx="4" fill="#92400e"/><rect x="44" y="88" width="72" height="12" rx="4" fill="#92400e"/><line x1="54" y1="46" x2="106" y2="46" stroke="#c84b31" strokeWidth="3"/><line x1="54" y1="62" x2="106" y2="62" stroke="#c84b31" strokeWidth="3"/><line x1="54" y1="76" x2="106" y2="76" stroke="#c84b31" strokeWidth="3"/></>),
  cloth: (<><path d="M52 24 L80 34 L108 24 L132 46 L116 62 L106 54 L106 98 L54 98 L54 54 L44 62 L28 46 Z" fill="#dbeafe" stroke="#1e3a5f" strokeWidth="4" strokeLinejoin="round"/></>),
  eat: (<><path d="M36 62 A44 38 0 0 0 124 62 Z" fill="#1e3a5f"/><path d="M44 60 Q80 34 116 60 Z" fill="#fff" stroke="#cbd5e1" strokeWidth="2"/><line x1="94" y1="22" x2="132" y2="54" stroke="#c84b31" strokeWidth="5" strokeLinecap="round"/></>),
  drink: (<><path d="M50 28 L110 28 L100 96 L60 96 Z" fill="#bae6fd" stroke="#0284c7" strokeWidth="4" strokeLinejoin="round"/><path d="M55 54 L105 54 L100 96 L60 96 Z" fill="#38bdf8"/></>),
  pin: (<><path d="M80 102 C80 102 44 68 44 46 A36 36 0 1 1 116 46 C116 68 80 102 80 102 Z" fill="#c84b31"/><circle cx="80" cy="46" r="14" fill="#fff"/></>),
  city: (<><rect x="26" y="46" width="32" height="56" fill="#64748b"/><rect x="64" y="22" width="36" height="80" fill="#1e3a5f"/><rect x="106" y="54" width="28" height="48" fill="#c84b31"/><rect x="74" y="34" width="8" height="8" fill="#fde047"/><rect x="86" y="34" width="8" height="8" fill="#fde047"/><rect x="74" y="50" width="8" height="8" fill="#fde047"/><rect x="86" y="50" width="8" height="8" fill="#fde047"/></>),
  road: (<><polygon points="56,18 104,18 134,104 26,104" fill="#64748b"/><line x1="80" y1="24" x2="80" y2="98" stroke="#fde047" strokeWidth="5" strokeDasharray="10 8"/></>),
  number: (<><rect x="30" y="22" width="100" height="76" rx="12" fill="#eff6ff" stroke="#1e3a5f" strokeWidth="4"/><text x="80" y="72" textAnchor="middle" fontSize="34" fontWeight="800" fill="#c84b31">#123</text></>),
  globe: (<><circle cx="80" cy="60" r="40" fill="#bae6fd" stroke="#1e3a5f" strokeWidth="4"/><ellipse cx="80" cy="60" rx="18" ry="40" fill="none" stroke="#1e3a5f" strokeWidth="3"/><line x1="40" y1="60" x2="120" y2="60" stroke="#1e3a5f" strokeWidth="3"/></>),
  write: (<><rect x="34" y="24" width="76" height="76" rx="8" fill="#fff" stroke="#cbd5e1" strokeWidth="4"/><line x1="48" y1="46" x2="94" y2="46" stroke="#94a3b8" strokeWidth="3"/><line x1="48" y1="62" x2="84" y2="62" stroke="#94a3b8" strokeWidth="3"/><path d="M126 22 L84 68 L76 82 L90 74 L132 28 Z" fill="#c84b31"/></>),
  shop: (<><rect x="28" y="48" width="104" height="54" fill="#fff" stroke="#1e3a5f" strokeWidth="4"/><polygon points="22,48 34,24 126,24 138,48" fill="#c84b31"/><rect x="44" y="64" width="30" height="24" fill="#bae6fd"/><rect x="86" y="64" width="28" height="38" fill="#1e3a5f"/></>),
  buy: (<><path d="M36 46 L124 46 L114 94 L46 94 Z" fill="#fef3c7" stroke="#d97706" strokeWidth="4" strokeLinejoin="round"/><path d="M58 46 Q80 14 102 46" fill="none" stroke="#1e3a5f" strokeWidth="5"/><circle cx="80" cy="70" r="12" fill="#c84b31"/><text x="80" y="75" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">¥</text></>),
  medical: (<><rect x="32" y="24" width="96" height="72" rx="14" fill="#fff" stroke="#ef4444" strokeWidth="4"/><rect x="70" y="38" width="20" height="44" rx="4" fill="#ef4444"/><rect x="58" y="50" width="44" height="20" rx="4" fill="#ef4444"/></>),
  stop: (<><polygon points="56,18 104,18 130,44 130,76 104,102 56,102 30,76 30,44" fill="#ef4444" stroke="#991b1b" strokeWidth="4"/><text x="80" y="67" textAnchor="middle" fontSize="22" fontWeight="800" fill="#fff">STOP</text></>),
  fast: (<><polygon points="88,16 42,66 78,66 68,104 118,52 82,52" fill="#facc15" stroke="#d97706" strokeWidth="4" strokeLinejoin="round"/></>),
  train: (<><rect x="42" y="20" width="76" height="68" rx="14" fill="#1e3a5f"/><rect x="52" y="30" width="56" height="26" rx="6" fill="#bae6fd"/><circle cx="58" cy="72" r="6" fill="#fde047"/><circle cx="102" cy="72" r="6" fill="#fde047"/><line x1="48" y1="98" x2="112" y2="98" stroke="#c84b31" strokeWidth="6" strokeLinecap="round"/></>),
  ship: (<><polygon points="24,68 136,68 118,96 42,96" fill="#1e3a5f"/><polygon points="80,20 80,64 116,64" fill="#c84b31"/><polygon points="74,28 74,64 44,64" fill="#fde047"/></>),
  school: (<><polygon points="80,18 28,48 132,48" fill="#c84b31"/><rect x="36" y="48" width="88" height="52" fill="#fff" stroke="#1e3a5f" strokeWidth="4"/><circle cx="80" cy="36" r="7" fill="#fef08a"/><rect x="70" y="74" width="20" height="26" fill="#1e3a5f"/></>),
  tool: (<><path d="M52 24 L108 24 L108 42 L88 42 L88 96 L72 96 L72 42 L52 42 Z" fill="#1e3a5f" stroke="#0f172a" strokeWidth="3" strokeLinejoin="round"/></>),
  camera: (<><rect x="26" y="34" width="108" height="64" rx="12" fill="#1e3a5f"/><rect x="54" y="22" width="32" height="14" rx="4" fill="#1e3a5f"/><circle cx="80" cy="66" r="20" fill="#bae6fd" stroke="#fff" strokeWidth="4"/></>),
  study: (<><path d="M24 44 L80 20 L136 44 L80 68 Z" fill="#1e3a5f"/><path d="M46 56 L46 84 Q80 100 114 84 L114 56" fill="#dbeafe" stroke="#1e3a5f" strokeWidth="4"/><line x1="126" y1="48" x2="126" y2="82" stroke="#c84b31" strokeWidth="4"/></>),
  strong: (<><path d="M36 86 Q36 48 70 48 L96 48 Q116 48 116 68 Q116 86 96 86 Z" fill="#fed7aa" stroke="#c84b31" strokeWidth="5"/><circle cx="62" cy="40" r="14" fill="#c84b31"/></>),
  book: (<><rect x="34" y="20" width="92" height="80" rx="8" fill="#1e3a5f"/><rect x="44" y="28" width="72" height="64" rx="4" fill="#fff"/><line x1="80" y1="28" x2="80" y2="92" stroke="#cbd5e1" strokeWidth="3"/><line x1="52" y1="74" x2="108" y2="74" stroke="#c84b31" strokeWidth="5" strokeLinecap="round"/></>),
  think: (<><circle cx="80" cy="48" r="26" fill="#fef3c7" stroke="#d97706" strokeWidth="4"/><circle cx="52" cy="86" r="8" fill="#fde68a" stroke="#d97706" strokeWidth="3"/><circle cx="38" cy="100" r="5" fill="#fde68a" stroke="#d97706" strokeWidth="2"/><text x="80" y="56" textAnchor="middle" fontSize="24" fontWeight="800" fill="#b45309">?</text></>),
  language: (<><circle cx="56" cy="56" r="28" fill="#dbeafe" stroke="#1e3a5f" strokeWidth="4"/><text x="56" y="64" textAnchor="middle" fontSize="22" fontWeight="800" fill="#1e3a5f">あ</text><circle cx="104" cy="64" r="28" fill="#ffe4e6" stroke="#c84b31" strokeWidth="4"/><text x="104" y="72" textAnchor="middle" fontSize="22" fontWeight="800" fill="#c84b31">A</text></>),
  music: (<><circle cx="56" cy="84" r="14" fill="#c84b31"/><circle cx="104" cy="76" r="14" fill="#1e3a5f"/><path d="M70 84 L70 30 L118 22 L118 76" fill="none" stroke="#1e3a5f" strokeWidth="6" strokeLinejoin="round"/></>),
  hand: (<><path d="M56 102 L56 46 Q56 38 64 38 L64 60 L68 26 Q68 18 76 18 L76 58 L82 22 Q82 14 90 14 L90 58 L96 30 Q96 24 104 24 L104 72 Q104 102 80 102 Z" fill="#fed7aa" stroke="#c84b31" strokeWidth="4" strokeLinejoin="round"/></>),
  down: (<><line x1="26" y1="28" x2="134" y2="28" stroke="#1e3a5f" strokeWidth="6" strokeLinecap="round"/><path d="M80 36 L80 94 M58 72 L80 96 L102 72" fill="none" stroke="#c84b31" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/></>),
  door_open: (<><rect x="44" y="20" width="72" height="82" fill="#dbeafe" stroke="#1e3a5f" strokeWidth="4"/><polygon points="44,20 76,30 76,94 44,102" fill="#c84b31"/></>),
  door_close: (<><rect x="44" y="20" width="72" height="82" fill="#1e3a5f" stroke="#0f172a" strokeWidth="4"/><circle cx="102" cy="62" r="5" fill="#fde047"/></>),
  foot: (<><circle cx="72" cy="30" r="14" fill="#dbeafe" stroke="#1e3a5f" strokeWidth="4"/><path d="M72 44 L72 86 L46 98 M72 68 L112 96" fill="none" stroke="#c84b31" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/></>),
  heavy: (<><path d="M46 46 L114 46 L124 96 L36 96 Z" fill="#1e3a5f"/><path d="M62 46 Q80 20 98 46" fill="none" stroke="#1e3a5f" strokeWidth="7"/><text x="80" y="78" textAnchor="middle" fontSize="18" fontWeight="800" fill="#fde047">KG</text></>),
  big: (<><circle cx="80" cy="24" r="12" fill="#1e3a5f"/><line x1="22" y1="50" x2="138" y2="50" stroke="#c84b31" strokeWidth="8" strokeLinecap="round"/><path d="M80 38 L44 102 M80 54 L116 102" stroke="#1e3a5f" strokeWidth="8" strokeLinecap="round"/></>),
  small: (<><circle cx="44" cy="64" r="8" fill="#94a3b8"/><circle cx="80" cy="60" r="11" fill="#c84b31"/><circle cx="116" cy="64" r="8" fill="#94a3b8"/></>),
  heart: (<><path d="M80 96 C46 72 32 54 32 38 C32 24 44 18 56 18 C66 18 74 24 80 32 C86 24 94 18 104 18 C116 18 128 24 128 38 C128 54 114 72 80 96 Z" fill="#ef4444" stroke="#b91c1c" strokeWidth="3"/></>),
};

export function KanjiN4MnemonicIllustration({ art, kanji }: { art: string; kanji: string }) {
  return (
    <svg
      viewBox="0 0 160 120"
      className="w-full h-full"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={`Minh họa gợi nhớ chữ ${kanji}`}
    >
      {KANJI_N4_MNEMONIC_ARTS[art] ?? (
        <text x="80" y="78" textAnchor="middle" fontSize="56" fontWeight="700" fill="#1e3a5f">
          {kanji}
        </text>
      )}
    </svg>
  );
}
