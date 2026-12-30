// 見本カード。色 c・形 f・余白 s・文字 t・動き m のクラスを1つずつ足すと、ふつうの見本が雰囲気のある見本になる
let uid = 0;
const rnd = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const star = (x, y, r, rot, f, d) => { let p = ''; for (let i = 0; i < 10; i++) { const a = Math.PI * i / 5 - Math.PI / 2, q = i % 2 ? r * .45 : r; p += `${(q * Math.cos(a)).toFixed(1)},${(q * Math.sin(a)).toFixed(1)} `; } return `<g transform="translate(${x} ${y}) rotate(${rot})"><polygon class="mv" style="--d:${d}" points="${p}" fill="${f}"/></g>`; };
const leaf = (x, y, rot, s, f, d) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><g class="mv" style="--d:${d};--q:${(3.1 + d * .7).toFixed(1)}s"><path d="M0 0C-9-7-8-22 1-31C9-21 8-6 0 0Z" fill="${f}"/><path d="M0 0C.6-10 .2-18 .8-26" fill="none" stroke="var(--bg)" stroke-width=".8"/></g></g>`;

const MOTIF = {
  nigiyaka() {
    const r = rnd(41); let o = '';
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, b = a + Math.PI / 12; o += `<polygon points="50,60 ${(50 + 120 * Math.cos(a)).toFixed(1)},${(60 + 120 * Math.sin(a)).toFixed(1)} ${(50 + 120 * Math.cos(b)).toFixed(1)},${(60 + 120 * Math.sin(b)).toFixed(1)}" fill="var(--d2)"/>`; }
    const cs = ['var(--a)', 'var(--b)', 'var(--c)'];
    for (let i = 0; i < 9; i++) { const x = i * 12.5 - 3, y = 1 + 5 * Math.sin((i + .5) / 9 * Math.PI); o += `<polygon class="mv" style="--d:${i % 4}" points="${x},${y.toFixed(1)} ${x + 11},${y.toFixed(1)} ${x + 5.5},${(y + 13).toFixed(1)}" fill="${cs[i % 3]}"/>`; }
    let n = 0; while (n < 40) { const x = r() * 100, y = 18 + r() * 107; if (x > 9 && x < 91 && y > 27 && y < 104) continue; o += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="4.4" height="2.6" fill="${cs[n % 3]}" transform="rotate(${(r() * 180) | 0} ${x.toFixed(1)} ${y.toFixed(1)})"/>`; n++; }
    return o + star(11, 27, 8, -14, 'var(--b)', 0) + star(90, 31, 7, 18, 'var(--a)', 2) + star(11, 104, 11, 12, 'var(--a)', 1) + star(88, 107, 13, -16, 'var(--b)', 3) + star(33, 116, 6, 20, 'var(--c)', 2) + star(66, 117, 5, -8, 'var(--a)', 0);
  },
  ochitsuita: () => `<g class="mv"><rect x="0" y="112" width="100" height="13" fill="var(--c)"/><rect x="34" y="102" width="54" height="10" fill="var(--b)"/><rect x="41" y="93" width="42" height="9" fill="var(--a)"/><rect x="38" y="87" width="36" height="6" fill="var(--c)"/></g>`,
  kawaii: () => `<g fill="var(--c)"><circle cx="19" cy="22" r="4"/><circle cx="82" cy="17" r="3"/><circle cx="87" cy="58" r="4.4"/><circle cx="13" cy="62" r="2.6"/></g><g class="mv"><circle cx="38" cy="25" r="6" fill="var(--a)"/><circle cx="62" cy="25" r="6" fill="var(--a)"/><path d="M31 41C31 27 39 22 50 22S69 27 69 41S64 61 50 61S31 55 31 41Z" fill="var(--a)"/><circle cx="41" cy="46" r="2" fill="var(--fg)"/><circle cx="59" cy="46" r="2" fill="var(--fg)"/><path d="M47.4 49.5Q50 52.4 52.6 49.5" fill="none" stroke="var(--fg)" stroke-width="1.4" stroke-linecap="round"/><ellipse cx="37" cy="51" rx="3" ry="2" fill="var(--b)"/><ellipse cx="63" cy="51" rx="3" ry="2" fill="var(--b)"/></g>`,
  kakkoii: () => `<g class="mv"><polygon points="100,58 100,98 72,125 14,125" fill="var(--a)"/><polygon points="100,103 100,108 86,125 79,125" fill="var(--b)"/><polygon points="100,50 100,53 8,125 4,125" fill="var(--b)"/></g>`,
  yasashii: () => { const i = 'g' + (++uid); return `<defs><radialGradient id="${i}a"><stop offset="0" stop-color="var(--a)"/><stop offset=".45" stop-color="var(--a)" stop-opacity=".8"/><stop offset="1" stop-color="var(--a)" stop-opacity="0"/></radialGradient><radialGradient id="${i}b"><stop offset="0" stop-color="var(--b)"/><stop offset=".45" stop-color="var(--b)" stop-opacity=".8"/><stop offset="1" stop-color="var(--b)" stop-opacity="0"/></radialGradient></defs><circle class="mv" style="--d:0" cx="62" cy="32" r="46" fill="url(#${i}a)"/><circle class="mv" style="--d:1" cx="22" cy="58" r="34" fill="url(#${i}b)"/><circle class="mv" style="--d:2" cx="84" cy="112" r="38" fill="url(#${i}b)"/>`; },
  koukyuu: () => `<g fill="none" stroke="var(--a)" stroke-width=".6"><path class="mv" pathLength="1" d="M38 66V36a12 12 0 0124 0V66"/><path class="mv" pathLength="1" d="M35 66V36a15 15 0 0130 0V66"/><path class="mv" pathLength="1" d="M31 66V36a19 19 0 0138 0V66"/><path d="M26 66H74"/><path d="M50 24V34"/></g><circle cx="50" cy="36.6" r="2.6" fill="var(--a)"/>`,
  retro: () => `<g class="mv">${[[74, '--b'], [64, '--a'], [53, '--bg'], [46, '--c'], [35, '--a'], [25, '--bg'], [18, '--b'], [9, '--a']].map(([r, v]) => `<circle cx="100" cy="125" r="${r}" fill="var(${v})"/>`).join('')}</g>`,
  sukkiri: () => `<rect class="mv" x="10" y="12" width="26" height="26" fill="var(--a)"/><path d="M10 48H90" stroke="var(--b)" stroke-width=".7"/>`,
  kichinto: () => [0, 1].map((r) => [0, 1, 2].map((c) => `<rect class="mv" style="--d:${r * 3 + c}" x="${10 + c * 28}" y="${12 + r * 24}" width="24" height="20" fill="var(${r + c === 0 ? '--b' : '--a'})"/>`).join('')).join('') + `<path d="M10 62H90M10 114H90" stroke="var(--b)" stroke-width=".7"/>`,
  natural: () => `<path d="M104 70C84 58 66 40 30 26" fill="none" stroke="var(--b)" stroke-width="2" stroke-linecap="round"/>${leaf(88, 61, -24, 1.05, 'var(--a)', 0)}${leaf(78, 53, -128, .8, 'var(--c)', 1)}${leaf(69, 46, -10, .92, 'var(--c)', 2)}${leaf(58, 38.5, -118, 1, 'var(--a)', 3)}${leaf(48, 33.5, 2, .74, 'var(--a)', 1)}${leaf(31, 26.5, -66, .82, 'var(--c)', 2)}`,
  kinmirai: () => { let t = ''; for (let i = 0; i < 60; i++) t += `<path d="M50 ${i % 5 ? 21.5 : 19.5}V24.5" transform="rotate(${i * 6} 50 54)"/>`; return `<g fill="none" stroke="var(--a)" stroke-width=".55"><g class="mv">${t}</g><circle cx="50" cy="54" r="25"/><g class="mv" style="--r:-1"><path d="M50 36a18 18 0 0118 18M50 72a18 18 0 01-18-18" stroke="var(--b)" stroke-width="1.6"/></g><circle cx="50" cy="54" r="9"/><path d="M6 54H20M80 54H94M50 41V49M50 59V67M37 54H45M55 54H63"/></g>`; },
  wafuu: () => { const i = 'g' + (++uid); let w = ''; for (let y = 0; y < 7; y++) for (let x = -1; x < 9; x++) { const cx = x * 10 + (y % 2) * 5, cy = 92 + y * 5; w += `<g fill="var(--a)" stroke="var(--bg)" stroke-width=".55"><circle cx="${cx}" cy="${cy}" r="5"/><circle cx="${cx}" cy="${cy}" r="3.3"/><circle cx="${cx}" cy="${cy}" r="1.6"/></g>`; } return `<defs><clipPath id="${i}"><circle cx="28" cy="86" r="34"/></clipPath></defs><g class="mv"><circle cx="28" cy="86" r="34" fill="var(--a)"/><g clip-path="url(#${i})">${w}</g></g>`; },
  wakuwaku: () => `<g class="mv"><circle cx="22" cy="74" r="5" fill="var(--b)"/><circle cx="36" cy="60" r="8.5" fill="var(--b)"/><circle cx="66" cy="34" r="23" fill="var(--a)"/></g>`,
  hinyari: () => `<rect y="70" width="100" height="55" fill="var(--c)" opacity=".28"/><rect y="98" width="100" height="27" fill="var(--c)" opacity=".34"/><g class="mv"><circle cx="70" cy="40" r="17" fill="var(--a)" opacity=".5"/><circle cx="55" cy="50" r="10" fill="var(--b)" opacity=".55"/><circle cx="78" cy="65" r="4" fill="var(--b)" opacity=".7"/></g>`,
  pixel: () => { const m = ['..33333..', '.3111113.', '311111113', '313111313', '311111113', '311333113', '.3111113.', '..3.3.3..', '.33.3.33.']; let o = ''; m.forEach((l, y) => [...l].forEach((ch, x) => { if (ch !== '.') o += `<rect x="${50 + x * 5}" y="${67.4 + y * 5}" width="5.1" height="5.1" fill="var(${ch === '3' ? '--b' : '--c'})"/>`; })); return `<rect y="112.4" width="100" height="12.6" fill="var(--b)"/><g class="mv">${o}</g>`; },
};

// 色：[ふつう, 別の場面]。順に 地 文字 a b c ボタン ボタン文字 (d2)
export const PAL = {
  nigiyaka: [['#FFD400', '#B30D16', '#D3141C', '#0A4FB3', '#FFFFFF', '#0A4FB3', '#FFFFFF', '#FFE566'], ['#FFB3D1', '#5B1A78', '#7A2BA0', '#00A7B5', '#FFF27A', '#5B1A78', '#FFFFFF', '#FFC9DF']],
  ochitsuita: [['#D9DBD6', '#333D40', '#8E9A98', '#6F8085', '#A5AEAB', '#56666B', '#FFFFFF'], ['#3A2C24', '#EADCCB', '#7A5F4C', '#665041', '#554236', '#8A6B52', '#FFFFFF']],
  kawaii: [['#FFE3EC', '#7A2748', '#FFFFFF', '#FF9DBB', '#BFEBDD', '#FF9DBB', '#5C1833'], ['#DDF1FA', '#5A4020', '#FFE27A', '#FFB45E', '#FFFFFF', '#FFE27A', '#5A4020']],
  kakkoii: [['#121212', '#FFFFFF', '#D8141C', '#FFFFFF', '#FFFFFF', '#FFFFFF', '#121212'], ['#FFFFFF', '#0E1420', '#0B4FD6', '#0E1420', '#0E1420', '#0E1420', '#FFFFFF']],
  yasashii: [['#FFF4E6', '#5A3F34', '#FBCB9F', '#D3E3BE', '#FBCB9F', '#8A5A3E', '#FFFFFF'], ['#EFF4FC', '#3E4666', '#B9CFF3', '#DCCFEF', '#B9CFF3', '#5A6595', '#FFFFFF']],
  koukyuu: [['#35101F', '#F4EADD', '#D6B47A', '#D6B47A', '#D6B47A', '#D6B47A', '#35101F'], ['#F7F7F5', '#1C1C1C', '#1C1C1C', '#1C1C1C', '#1C1C1C', '#1C1C1C', '#FFFFFF']],
  retro: [['#F4E3BE', '#54291A', '#D85F27', '#54291A', '#2B7672', '#2B7672', '#FFFFFF'], ['#C5D48A', '#1E3A1E', '#6E8F3A', '#1E3A1E', '#6E8F3A', '#1E3A1E', '#C5D48A']],
  sukkiri: [['#FFFFFF', '#22292E', '#1168BD', '#C3CBD1', '#C3CBD1', '#1168BD', '#FFFFFF'], ['#F1F3F2', '#22292E', '#2E7D4F', '#C2CAC6', '#C2CAC6', '#2E7D4F', '#FFFFFF']],
  kichinto: [['#163A6B', '#FFFFFF', '#8FA7C9', '#FFFFFF', '#8FA7C9', '#FFFFFF', '#163A6B'], ['#FFFFFF', '#143B33', '#B9D8CD', '#1C7A63', '#B9D8CD', '#1C7A63', '#FFFFFF']],
  natural: [['#E8DEC9', '#3B3124', '#5C6E3C', '#8A6240', '#8B9860', '#5C6E3C', '#FFFFFF'], ['#ECE7DD', '#33404A', '#4F7489', '#9A9086', '#9FB4BE', '#4F7489', '#FFFFFF']],
  kinmirai: [['#0A1030', '#EAF6FF', '#5CE1FF', '#A07BFF', '#5CE1FF', '#5CE1FF', '#0A1030'], ['#EDF2F8', '#1B2A4A', '#3E63C9', '#A04FD0', '#3E63C9', '#1B2A4A', '#FFFFFF']],
  wafuu: [['#F6F2E8', '#1F2C44', '#21457A', '#C5382E', '#C5382E', '#C5382E', '#FFFFFF'], ['#262A2B', '#F1EBDC', '#EBDDA6', '#7E9A5A', '#7E9A5A', '#7E9A5A', '#14180F']],
  wakuwaku: [['#1D2C6B', '#FFFFFF', '#FFD23F', '#5C74D6', '#5C74D6', '#FFD23F', '#1D2C6B']],
  hinyari: [['#DDF3F3', '#0F4A5A', '#7CC7D6', '#FFFFFF', '#2F8FA6', '#0F6A80', '#FFFFFF']],
};
// 依頼文と色見本に出す色
export const SWATCH = {
  nigiyaka: [['地の黄色', '#FFD400'], ['赤', '#D3141C'], ['青', '#0A4FB3']], ochitsuita: [['地のグレー', '#D9DBD6'], ['青みのグレー', '#6F8085'], ['文字', '#333D40']],
  kawaii: [['地のピンク', '#FFE3EC'], ['こいピンク', '#FF9DBB'], ['うすい緑', '#BFEBDD'], ['文字', '#7A2748']], kakkoii: [['黒', '#121212'], ['白', '#FFFFFF'], ['赤', '#D8141C']],
  yasashii: [['地のクリーム', '#FFF4E6'], ['うすいだいだい', '#FBCB9F'], ['うすい緑', '#D3E3BE'], ['文字', '#5A3F34']], koukyuu: [['地の深い赤', '#35101F'], ['うすい金', '#D6B47A'], ['文字', '#F4EADD']],
  retro: [['黄ばんだ白', '#F4E3BE'], ['だいだい', '#D85F27'], ['青緑', '#2B7672'], ['こげ茶', '#54291A']], sukkiri: [['白', '#FFFFFF'], ['青', '#1168BD'], ['文字', '#22292E']],
  kichinto: [['紺', '#163A6B'], ['青みのグレー', '#8FA7C9'], ['白', '#FFFFFF']], natural: [['麻の色', '#E8DEC9'], ['葉の緑', '#5C6E3C'], ['木の茶色', '#8A6240'], ['文字', '#3B3124']],
  kinmirai: [['黒に近い紺', '#0A1030'], ['水色', '#5CE1FF'], ['むらさき', '#A07BFF']], wafuu: [['和紙の白', '#F6F2E8'], ['藍色', '#21457A'], ['朱色', '#C5382E']],
};

export function card(id, on = 'cfstm', { v = 0, still = 0, label = '' } = {}) {
  const mo = id === 'retro' && v ? 'pixel' : id;
  const cls = ['sp', ...on].join(' ') + (v ? ' v' : '') + (still ? ' still' : '');
  return `<div class="${cls}" data-m="${id}"${mo === 'pixel' ? ' data-px' : ''} ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}><div class="in"><div class="art"><svg class="ph" viewBox="0 0 84 40"><path d="M26 32L38 17L48 27L54 20L64 32Z" fill="var(--c)"/><circle cx="57" cy="12" r="3.6" fill="var(--c)"/></svg><svg class="mo" viewBox="0 0 100 125">${MOTIF[mo]()}</svg></div><div class="tx"><div class="h"><span>サンプル</span><span>見出し</span></div><div class="l">ここに説明の<br>文章が入ります。</div><div class="d">日付が入ります</div><div class="b">ボタン</div></div></div></div>`;
}

const pv = (p) => { const [bg, fg, a, b, c, btn, btf, d2] = p; return `--bg:${bg};--fg:${fg};--a:${a};--b:${b};--c:${c};--btn:${btn};--btf:${btf};--d2:${d2 || bg}`; };
export function paletteCss() {
  return Object.entries(PAL).map(([k, [x, y]]) => `.sp.c[data-m=${k}]{${pv(x)}}` + (y ? `.sp.c.v[data-m=${k}]{${pv(y)}}` : '')).join('\n');
}
