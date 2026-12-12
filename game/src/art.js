// Hand-drawn inline SVG figures: the night postman and everything that
// wants its letters back. Flat shapes, moonlit palette, no image files.

const wrap = (inner, label) =>
  `<svg viewBox="0 0 200 200" role="img" aria-label="${label}" class="figure">${inner}</svg>`;

export function playerArt() {
  return wrap(`
    <ellipse cx="100" cy="186" rx="52" ry="9" fill="#000" opacity=".35"/>
    <path d="M62 182 L74 96 Q100 82 126 96 L138 182 Q100 192 62 182Z" fill="#2e4a6b"/>
    <path d="M74 96 Q100 82 126 96 L130 140 Q100 150 70 140Z" fill="#3a5f87"/>
    <rect x="118" y="118" width="44" height="38" rx="6" fill="#8a5a33" transform="rotate(8 140 137)"/>
    <rect x="118" y="118" width="44" height="12" rx="6" fill="#a9713f" transform="rotate(8 140 137)"/>
    <rect x="128" y="104" width="26" height="18" rx="2" fill="#f3e5c3" transform="rotate(-14 141 113)"/>
    <path d="M80 100 L132 152" stroke="#c9a24b" stroke-width="7" stroke-linecap="round"/>
    <circle cx="100" cy="66" r="27" fill="#e8b98d"/>
    <path d="M68 62 Q100 30 132 62 L140 62 Q142 72 128 70 L72 70 Q58 72 60 62Z" fill="#243b57"/>
    <circle cx="100" cy="44" r="7" fill="#f5d67b"/>
    <path d="M84 88 Q100 98 116 88 L112 104 Q100 110 88 104Z" fill="#b8433a"/>
    <circle cx="90" cy="76" r="3.4" fill="#22303f"/><circle cx="110" cy="76" r="3.4" fill="#22303f"/>
    <path d="M92 85 Q100 90 108 85" stroke="#8a5a44" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M66 112 Q44 128 40 148" stroke="#2e4a6b" stroke-width="15" fill="none" stroke-linecap="round"/>
    <g><rect x="26" y="142" width="28" height="36" rx="5" fill="#31465e" stroke="#c9a24b" stroke-width="3"/>
    <circle cx="40" cy="160" r="10" fill="#ffd970"/><circle cx="40" cy="160" r="17" fill="#ffd970" opacity=".25"/>
    <path d="M32 142 Q40 130 48 142" stroke="#c9a24b" stroke-width="3" fill="none"/></g>
    <path d="M134 112 Q154 122 158 140" stroke="#2e4a6b" stroke-width="15" fill="none" stroke-linecap="round"/>
  `, 'The night postman with lantern and satchel');
}

const ART = {
  moth: `
    <ellipse cx="100" cy="184" rx="46" ry="8" fill="#000" opacity=".35"/>
    <path d="M96 84 Q30 30 22 78 Q18 122 92 116Z" fill="#7d6aa8"/>
    <path d="M104 84 Q170 30 178 78 Q182 122 108 116Z" fill="#8d7ab8"/>
    <circle cx="56" cy="82" r="13" fill="#e8d9a0"/><circle cx="144" cy="82" r="13" fill="#e8d9a0"/>
    <ellipse cx="100" cy="118" rx="24" ry="46" fill="#5b4a7d"/>
    <circle cx="100" cy="66" r="22" fill="#6d5a94"/>
    <circle cx="91" cy="64" r="5" fill="#ffd970"/><circle cx="109" cy="64" r="5" fill="#ffd970"/>
    <path d="M88 48 Q70 24 52 22 M112 48 Q130 24 148 22" stroke="#cbb8e8" stroke-width="4" fill="none" stroke-linecap="round"/>
    <rect x="82" y="120" width="36" height="24" rx="3" fill="#f3e5c3" transform="rotate(-8 100 132)"/>`,
  gargoyle: `
    <ellipse cx="100" cy="186" rx="54" ry="9" fill="#000" opacity=".4"/>
    <path d="M58 96 Q14 66 24 26 Q58 40 74 76Z" fill="#4c5a68"/>
    <path d="M142 96 Q186 66 176 26 Q142 40 126 76Z" fill="#556676"/>
    <path d="M64 184 L74 96 Q100 84 126 96 L136 184Z" fill="#66788a"/>
    <circle cx="100" cy="70" r="30" fill="#75879a"/>
    <path d="M74 52 L62 26 L88 42 M126 52 L138 26 L112 42" fill="#556676"/>
    <circle cx="88" cy="68" r="5" fill="#ffb84d"/><circle cx="112" cy="68" r="5" fill="#ffb84d"/>
    <path d="M84 88 Q100 98 116 88 L110 100 L104 92 L98 100 L92 92Z" fill="#39434e"/>
    <path d="M70 120 Q46 138 42 162 M130 120 Q154 138 158 162" stroke="#66788a" stroke-width="17" fill="none" stroke-linecap="round"/>
    <path d="M34 166 l-6 12 M46 168 l0 13 M58 166 l6 12 M142 166 l-6 12 M154 168 l0 13 M166 166 l6 12" stroke="#d8e2ea" stroke-width="4" stroke-linecap="round"/>`,
  cat: `
    <ellipse cx="100" cy="184" rx="52" ry="8" fill="#000" opacity=".35"/>
    <path d="M148 150 Q188 140 184 96 Q182 70 162 66" stroke="#33302e" stroke-width="14" fill="none" stroke-linecap="round"/>
    <ellipse cx="100" cy="142" rx="54" ry="40" fill="#3d3a37"/>
    <circle cx="100" cy="86" r="38" fill="#45413d"/>
    <path d="M70 62 L62 28 L92 48 M130 62 L138 28 L108 48" fill="#45413d"/>
    <path d="M72 56 L68 38 L84 48 M128 56 L132 38 L116 48" fill="#c98a8a"/>
    <ellipse cx="85" cy="84" rx="6" ry="9" fill="#a8e063"/><ellipse cx="115" cy="84" rx="6" ry="9" fill="#a8e063"/>
    <path d="M95 98 L105 98 L100 105Z" fill="#c98a8a"/>
    <path d="M60 96 L30 90 M62 104 L34 106 M140 96 L170 90 M138 104 L166 106" stroke="#cfc8bd" stroke-width="2.5" stroke-linecap="round"/>
    <rect x="72" y="128" width="56" height="36" rx="4" fill="#f3e5c3" transform="rotate(-4 100 146)"/>
    <path d="M72 132 L100 150 L128 132" stroke="#b8433a" stroke-width="3" fill="none"/>`,
  owl: `
    <ellipse cx="100" cy="184" rx="44" ry="8" fill="#000" opacity=".35"/>
    <path d="M62 84 Q34 130 56 168 L78 150 Q66 112 74 88Z" fill="#6b4a2f"/>
    <path d="M138 84 Q166 130 144 168 L122 150 Q134 112 126 88Z" fill="#755233"/>
    <ellipse cx="100" cy="118" rx="46" ry="62" fill="#8a6238"/>
    <ellipse cx="100" cy="134" rx="30" ry="40" fill="#c9a876"/>
    <path d="M64 52 L58 26 L86 42 M136 52 L142 26 L114 42" fill="#6b4a2f"/>
    <circle cx="82" cy="72" r="17" fill="#f3e5c3"/><circle cx="118" cy="72" r="17" fill="#f3e5c3"/>
    <circle cx="82" cy="72" r="8" fill="#22303f"/><circle cx="118" cy="72" r="8" fill="#22303f"/>
    <path d="M92 88 L108 88 L100 102Z" fill="#e8a33d"/>
    <rect x="76" y="150" width="48" height="30" rx="3" fill="#f3e5c3" transform="rotate(5 100 165)"/>`,
  postbox: `
    <ellipse cx="100" cy="188" rx="50" ry="8" fill="#000" opacity=".4"/>
    <rect x="56" y="52" width="88" height="132" rx="18" fill="#a33327"/>
    <path d="M56 74 Q100 40 144 74 L144 88 Q100 62 56 88Z" fill="#8c2b20"/>
    <rect x="68" y="86" width="64" height="16" rx="8" fill="#2b2b30"/>
    <path d="M76 94 L88 88 L96 96 L106 88 L114 96 L124 90" stroke="#f3e5c3" stroke-width="4" fill="none"/>
    <circle cx="82" cy="64" r="6" fill="#ffd970"/><circle cx="118" cy="64" r="6" fill="#ffd970"/>
    <rect x="78" y="122" width="44" height="30" rx="3" fill="#f3e5c3" transform="rotate(-6 100 137)"/>
    <path d="M56 120 Q28 132 26 156 M144 120 Q172 132 174 156" stroke="#8c2b20" stroke-width="15" fill="none" stroke-linecap="round"/>
    <rect x="70" y="178" width="18" height="12" fill="#5e1d16"/><rect x="112" y="178" width="18" height="12" fill="#5e1d16"/>`,
  wraith: `
    <ellipse cx="100" cy="186" rx="44" ry="8" fill="#000" opacity=".4"/>
    <path d="M58 184 Q52 96 74 58 Q100 34 126 58 Q148 96 142 184 L126 166 L112 184 L100 164 L88 184 L74 166Z" fill="#4a4e57"/>
    <circle cx="100" cy="74" r="28" fill="#5d626e"/>
    <ellipse cx="88" cy="72" rx="6" ry="10" fill="#ffb84d"/><ellipse cx="112" cy="72" rx="6" ry="10" fill="#ffb84d"/>
    <ellipse cx="100" cy="94" rx="8" ry="12" fill="#23262c"/>
    <path d="M62 116 Q36 128 30 152 M138 116 Q164 128 170 152" stroke="#4a4e57" stroke-width="14" fill="none" stroke-linecap="round"/>
    <circle cx="52" cy="52" r="7" fill="#8d939e" opacity=".7"/><circle cx="150" cy="40" r="9" fill="#8d939e" opacity=".5"/>
    <circle cx="160" cy="78" r="6" fill="#e8763a"/><circle cx="40" cy="92" r="5" fill="#e8763a"/>`,
  knight: `
    <ellipse cx="100" cy="188" rx="52" ry="9" fill="#000" opacity=".4"/>
    <path d="M66 184 L72 100 Q100 88 128 100 L134 184Z" fill="#7d8ca3"/>
    <path d="M72 100 Q100 88 128 100 L130 132 Q100 142 70 132Z" fill="#93a5bf"/>
    <rect x="80" y="34" width="40" height="52" rx="16" fill="#aebdd2"/>
    <rect x="86" y="58" width="28" height="7" rx="3" fill="#22303f"/>
    <path d="M100 34 Q118 8 142 16 Q124 30 112 42Z" fill="#b8433a"/>
    <circle cx="100" cy="122" r="17" fill="#f3e5c3"/><path d="M88 122 L112 122 M100 110 L100 134" stroke="#b8433a" stroke-width="4"/>
    <path d="M40 96 L78 86 L78 150 Q58 168 40 150Z" fill="#5d718e" stroke="#c9a24b" stroke-width="4"/>
    <path d="M132 104 L168 62" stroke="#d8e2ea" stroke-width="8" stroke-linecap="round"/>
    <path d="M158 78 L176 70" stroke="#c9a24b" stroke-width="6" stroke-linecap="round"/>`,
  collector: `
    <ellipse cx="100" cy="188" rx="50" ry="9" fill="#000" opacity=".4"/>
    <path d="M62 186 L72 92 Q100 80 128 92 L138 186Z" fill="#3c2f4a"/>
    <path d="M84 92 L100 150 L116 92 L104 86 L96 86Z" fill="#f3e5c3"/>
    <circle cx="100" cy="60" r="26" fill="#d9c8a8"/>
    <rect x="62" y="40" width="76" height="10" rx="5" fill="#2c2138"/>
    <rect x="76" y="4" width="48" height="40" rx="4" fill="#352a45"/>
    <circle cx="89" cy="60" r="4" fill="#22303f"/><circle cx="111" cy="60" r="4" fill="#22303f"/>
    <path d="M88 76 Q100 70 112 76" stroke="#8a5a44" stroke-width="3" fill="none"/>
    <rect x="126" y="116" width="52" height="42" rx="5" fill="#6b4a2f"/>
    <rect x="126" y="116" width="52" height="12" fill="#8a6238"/>
    <rect x="34" y="104" width="34" height="24" rx="3" fill="#f3e5c3" transform="rotate(-12 51 116)"/>
    <rect x="40" y="92" width="34" height="24" rx="3" fill="#e8d9b0" transform="rotate(8 57 104)"/>`,
  postmaster: `
    <ellipse cx="100" cy="190" rx="62" ry="9" fill="#000" opacity=".45"/>
    <path d="M48 188 Q54 100 76 66 Q100 48 124 66 Q146 100 152 188 L132 170 L116 188 L100 166 L84 188 L68 170Z" fill="#274b52"/>
    <path d="M70 96 Q100 80 130 96 L136 150 Q100 164 64 150Z" fill="#31606a"/>
    <circle cx="100" cy="58" r="30" fill="#9db8a4"/>
    <path d="M64 50 Q100 22 136 50 L144 52 Q146 62 132 60 L68 60 Q54 62 56 52Z" fill="#1d383f"/>
    <circle cx="100" cy="34" r="8" fill="#7fd4c1"/>
    <ellipse cx="87" cy="58" rx="6" ry="9" fill="#b8ffe9"/><ellipse cx="113" cy="58" rx="6" ry="9" fill="#b8ffe9"/>
    <path d="M82 80 Q100 92 118 80" stroke="#274b52" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M60 112 Q30 126 24 156 M140 112 Q170 126 176 156" stroke="#274b52" stroke-width="17" fill="none" stroke-linecap="round"/>
    <rect x="72" y="118" width="56" height="38" rx="4" fill="#d8e8d2" transform="rotate(-5 100 137)"/>
    <path d="M72 122 L100 142 L128 122" stroke="#31606a" stroke-width="4" fill="none"/>
    <circle cx="44" cy="70" r="6" fill="#7fd4c1" opacity=".8"/><circle cx="158" cy="52" r="8" fill="#7fd4c1" opacity=".6"/>
    <circle cx="166" cy="96" r="5" fill="#7fd4c1" opacity=".7"/>`,
};

export function enemyArt(kind, name) {
  return wrap(ART[kind] || ART.moth, name || kind);
}
