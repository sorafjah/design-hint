// 使い方: npm i budoux qrcode && node src/build.mjs（フォントは src/fonts.py で作る）
import fs from 'fs'; import path from 'path'; import { createRequire } from 'module';
import { WORDS, PARTS, DIALS, PAIRS, EXTRA } from './words.mjs'; import { BASICS, CHECK } from './basics.mjs'; import { card, paletteCss, SWATCH } from './samples.mjs';
const req = createRequire(process.env.NM || import.meta.url); const { loadDefaultJapaneseParser } = req('budoux'), QR = req('qrcode');
const ROOT = path.resolve(import.meta.dirname, '..'), URL0 = 'https://sorafjah.github.io/design-hint/', V = Date.now().toString(36);
const P = loadDefaultJapaneseParser(), W = Object.fromEntries(WORDS.map((w) => [w.id, w]));
// 文節の切れ目にだけ <wbr> を入れる（CSS の keep-all と組で、言葉の途中の改行を防ぐ）
const KEEP = ['ずれにくく', '急がなく', '見えにくい', '見た目', '1か所', '立て札', '成り立つ', 'だいだい色', '組み合わせ', ...[1, 2, 3, 4, 5, 6, 7, 8].map((n) => n + 'つ目'), '明るい', 'ちがい', 'まちがい', 'まちがえ', '手がかり', '手がき', '思いうか', '思いどおり', 'にぎやか', 'ななめ', 'しつこく', 'でこぼこ', 'するどい', 'がかって', 'ちょうちん', 'たどたどしい', 'かたよ', '前のめり', '手のひら', 'ときどき', 'すばやく', 'はっきり'], HEAD = ['もよう', 'のびる', 'くすんだ', 'もどる', 'のせる', 'のせる', 'はねる', 'すきとおら', 'かたより', 'すばやく'];
const seg = (s) => {
  if (!/[ぁ-んァ-ヶ一-龠]/.test(s)) return s;
  const cut = new Set(); let n = 0; for (const x of P.parse(s)) { n += x.length; cut.add(n); } cut.delete(s.length);
  const each = (w, f) => { for (let i = s.indexOf(w); i >= 0; i = s.indexOf(w, i + 1)) f(i); };
  KEEP.concat(HEAD).forEach((w) => each(w, (i) => { for (let k = 1; k < w.length; k++) cut.delete(i + k); }));
  HEAD.forEach((w) => each(w, (i) => i && s[i - 1] !== '「' && cut.add(i)));
  const o = []; let a = 0; [...cut, s.length].sort((p, q) => p - q).forEach((c) => { if (c < s.length && /[、。」）！？]/.test(s[c])) return; o.push(s.slice(a, c)); a = c; });
  // 閉じかっこや数字のあとの1〜3文字だけが次の行に落ちないようにまとめる
  return o.map((x) => (/[」』）％〜]./.test(x) || /[0-9]/.test(x) || /[。、].{1,3}$/.test(x)) && x.length < 14 ? `<span class="nb">${x}</span>` : x).join('<wbr>');
};
const phrase = (h) => { let skip = 0; return h.split(/(<[^>]+>)/).map((x) => { if (x[0] === '<') { const m = x.match(/^<(\/?)(script|style|svg|title|option|button)\b/); if (m) skip += m[1] ? -1 : 1; return x; } return skip > 0 ? x : seg(x); }).join(''); };
const IC = { home: '<path d="M3 11.5L12 4l9 7.5M5.5 10v10h13V10M10 20v-6h4v6"/>', cmp: '<rect x="3" y="5" width="7.5" height="14" rx="1"/><rect x="13.5" y="5" width="7.5" height="14" rx="1"/><path d="M15.5 9h3.5M15.5 12h3.5"/>', make: '<path d="M5 19L15.5 8.500M13 6l5 5M4 20l1.200-4.500M18.500 3.500v4M16.500 5.500h4"/>', base: '<rect x="4" y="4" width="7" height="7"/><rect x="13" y="4" width="7" height="7"/><rect x="4" y="13" width="7" height="7"/><rect x="13" y="13" width="7" height="7"/>', chk: '<rect x="4" y="4" width="16" height="16" rx="1.500"/><path d="M8 12.500l3 3 5.500-7"/>',
  c: '<circle cx="9" cy="9.500" r="5"/><circle cx="15" cy="9.500" r="5"/><circle cx="12" cy="15" r="5"/>', f: '<rect x="3.500" y="9" width="11" height="11"/><circle cx="15" cy="9" r="5.500"/>', s: '<rect x="3.500" y="3.500" width="17" height="17" stroke-dasharray="2.600 2.600"/><rect x="9" y="9" width="6" height="6" fill="currentColor"/>', t: '<path d="M5 20L12 4l7 16M7.600 14h8.800"/>', m: '<path d="M3 17c4-12 8-12 10-4 1.500 5 4 4 7-3M20.500 14.500V9.500h-5"/>', ar: '<path d="M4 12h15M13 6l6 6-6 6"/>' };
const ic = (k) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`;
const TABS = [['', 'ホーム', 'home'], ['kuraberu.html', '比べる', 'cmp'], ['tsukurikata.html', '作り方', 'make'], ['kihon/', '基本', 'base'], ['check.html', 'チェック', 'chk']];
const out = [];
function page(file, title, desc, body, tab) {
  const up = file.includes('/') ? '../' : './', url = URL0 + file.replace(/index\.html$/, ''), t = title ? `${title}｜デザインのヒント` : 'デザインのヒント';
  const isHome = file === 'index.html';
  const h = `<!DOCTYPE html>
<html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>${t}</title>
<meta name="description" content="${desc}"><link rel="canonical" href="${url}"><meta property="og:type" content="website"><meta property="og:title" content="${t}"><meta property="og:description" content="${desc}"><meta property="og:url" content="${url}"><meta property="og:image" content="${URL0}ogp.jpg"><meta name="twitter:card" content="summary_large_image"><meta name="theme-color" content="#ffffff">
<link rel="icon" href="${up}assets/icon.png"><link rel="apple-touch-icon" href="${up}assets/icon.png"><link rel="preload" href="${up}assets/fonts/UDP-400.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="${up}assets/style.css?${V}"></head><body>
<header class="top"><div class="w">${isHome ? '<span class="site">デザインのヒント</span>' : `<a class="home" href="${up}">${ic('home')}ホームにもどる</a>`}</div></header>
<nav class="tabs" aria-label="メニュー"><ul>${TABS.map(([h2, n, i]) => `<li><a href="${up}${h2}"${tab === i ? ' aria-current="page"' : ''}>${ic(i)}${n}</a></li>`).join('')}</ul></nav>
<main>${phrase(body)}</main>
<footer><div class="w">${phrase('デザインのヒント。見本の文字は、すべてダミーです。')}</div></footer><script src="${up}assets/site.js?${V}" defer></script></body></html>`;
  const f = path.join(ROOT, file); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, h); out.push(file);
}
const copy = (s, note) => `<div class="copy"><pre>${s}</pre><div><button class="bt" type="button"><span aria-live="polite">依頼文をコピー</span></button><small>${note}</small></div></div>`;
const NOTE = '（　）の中を自分の言葉に変えて、人やAIに送ります。';
const steps = (w, hasV) => `<ol class="steps">${PARTS.map((p, i) => `<li class="step">${card(w.id, 'cfstm'.slice(0, i + 1), { still: i < 4 })}<div><h3>${ic(p.k)}<span class="nb">${p.n}</span>${i ? '<small class="nb">を足す</small>' : '<small class="nb">をつける</small>'}</h3><dl><dt>場面で気づくこと</dt><dd>${w.p[i][0]}</dd><dt>見た目にすると</dt><dd class="k">${w.p[i][1]}</dd></dl></div><p class="why"><b>なぜ、そう感じる？</b>${w.p[i][2]}</p></li>`).join('')}</ol>`;
const ask = (w) => `（作りたいもの）を、「${w.scene}」のような、${w.adj}雰囲気にしてください。

ねらい：${w.aim}
色：${w.p[0][1]}（${SWATCH[w.id].map(([n, h]) => `${n} ${h}`).join('、')}）
形：${w.p[1][1]}
余白：${w.p[2][1]}
文字：${w.p[3][1]}
動き：${w.p[4][1]}（動かせないものなら、なしでよい）

やりすぎ注意：${w.over}`;
const pairFor = (id) => { const o = W[id].pair; return PAIRS.find((p) => [p.a, p.b].includes(id) && [p.a, p.b].includes(o)); };

// ホーム
const qr = await QR.toString(URL0, { type: 'svg', margin: 0, errorCorrectionLevel: 'M', color: { dark: '#14241d', light: '#ffffff' } });
page('index.html', '', '「落ち着いた」「高級感」などの雰囲気を、自分で作ったり、人に頼んだりできるようになるページ。12の言葉ごとに、色・形・余白・文字・動きと、そう感じる理由を解説。依頼文つき。', `
<section class="hero"><div class="w"><div><h1>雰囲気は、5つの部品で作れる。</h1><p class="lead">「落ち着いた」や「高級感」は、センスだけで決まるものではありません。言葉を1つ選ぶと、どこをどう変えるか、なぜそう感じるかがわかります。そのまま使える依頼文もついています。</p><a class="bt" href="#kotoba">言葉を選ぶ</a></div>
<div class="make">${card('koukyuu', '', { label: 'ふつうの見本' })}<ul>${PARTS.map((p) => `<li>${ic(p.k)}${p.n}</li>`).join('')}</ul>${card('koukyuu', 'cfstm', { label: '高級感のある見本' })}<p>左の見本に5つの部品をつけると、右の「高級感」になります。余白を広くするために、説明の文は消しました。</p></div></div></section>
<section class="pale" id="kotoba"><div class="w"><h2>作りたい雰囲気は、どれに近い？</h2><p>選ぶと、作り方と理由のページが開きます。</p><ul class="words">${WORDS.map((w) => `<li><a href="kotoba/${w.id}.html">${card(w.id, 'cfst', { still: 1 })}<b>${w.n}</b><span class="a">${w.aim}</span></a></li>`).join('')}</ul></div></section>
<section><div class="w two"><div><h2>似た言葉で、迷ったら</h2><p>「落ち着いた」と「高級感」は、何がちがうのか。12の言葉から2つ選んで、並べて比べられます。</p><a class="bt o" href="kuraberu.html">2つの言葉を比べる</a></div><div><h2>12の言葉に、ないときは</h2><p>「わくわくする」「ひんやりした」など、ほかの言葉も同じ手順で作れます。4つの手順を、例といっしょに説明します。</p><a class="bt o" href="tsukurikata.html">自分の言葉で作る</a></div></div></section>
<section class="pale"><div class="w"><h2>どの雰囲気にも効く、8つの基本</h2><p>雰囲気の前に、まず伝わること。順番に読めます。</p><ol class="eight">${BASICS.map((b, i) => `<li><a href="kihon/${b.id}.html"><i>${i + 1}</i><b>${b.n}</b><span>${b.rule}</span></a></li>`).join('')}</ol></div></section>
<section><div class="w two"><div><h2>できあがったら、見直す</h2><p>読みやすさや色の見分けやすさなど、${CHECK.reduce((a, c) => a + c[1].length, 0)}個を順に確かめます。</p><a class="bt o" href="check.html">チェックリストを開く</a></div><div class="qr">${qr.replace('<svg', '<svg role="img" aria-label="このページのQRコード"')}<p><b>このページを、スマホで開く</b><br>カメラをQRコードに向けると、このホームが開きます。</p></div></div></section>`, 'home');

// 言葉
WORDS.forEach((w, i) => {
  const pr = pairFor(w.id), o = W[pr.a === w.id ? pr.b : pr.a], df = pr.a === w.id ? pr.diff : [pr.diff[1], pr.diff[0]], pv = WORDS[(i + 11) % 12], nx = WORDS[(i + 1) % 12];
  page(`kotoba/${w.id}.html`, `「${w.n}」の作り方`, `${w.adj}雰囲気は「${w.aim}」と作れます。色・形・余白・文字・動きをどう変えるか、なぜそう感じるかを解説。依頼文つき。`, `
<section class="whead"><div class="w"><div><h1>${w.n}</h1><p class="aim">${w.aim}</p><p class="lead">${w.core}</p></div>
<div class="try">${card(w.id, 'cfstm', { label: `${w.adj}雰囲気の見本` })}<div class="sw" role="group" aria-label="部品のつけ外し">${PARTS.map((p) => `<button type="button" data-k="${p.k}" data-n="${p.n}" aria-pressed="true">${ic(p.k)}${p.n}</button>`).join('')}</div><p>部品を押して外すと、何が効いているかがわかります。</p></div></div></section>
<section class="pale"><div class="w"><h2>なぜ、${w.n}と感じるのか</h2><p>「${w.scene}」を思いうかべて、気づくことを1つずつ見た目にします。</p>
<div class="sp0">${card(w.id, '', { still: 1 })}<p>ここから始めます。まだ何の雰囲気もない、ふつうの見本です。</p></div>${steps(w)}</div></section>
<section><div class="w"><h2>「${o.n}」と、どうちがう？</h2><p>${pr.same}ちがうのは、ねらいです。</p><div class="vs"><figure>${card(w.id, 'cfst', { still: 1 })}<figcaption>${w.n}</figcaption></figure><figure>${card(o.id, 'cfst', { still: 1 })}<figcaption>${o.n}</figcaption></figure><p>${df[0]}</p><p>${df[1]}</p></div><div class="tip"><b>見分け方</b>${pr.tip}</div><p class="chips"><a href="../kuraberu.html?a=${w.id}&amp;b=${o.id}">もっとくわしく比べる</a></p></div></section>
<section class="pale"><div class="w"><h2>場面を変えても、同じ考え方で作れる</h2><p>${w.v.say}</p><div class="other"><div class="two2"><figure>${card(w.id, 'cfst', { still: 1 })}<figcaption>${w.scene}</figcaption></figure><figure>${card(w.id, 'cfst', { v: 1, still: 1 })}<figcaption>${w.v.scene}</figcaption></figure></div><dl class="kv"><dt>変えたもの</dt><dd>${w.v.chg}</dd><dt>変えなかったもの</dt><dd>${w.v.keep}</dd><dt>やりすぎると</dt><dd>${w.over}</dd></dl></div></div></section>
<section><div class="w"><h2>頼むときは、こう書く</h2><p>「${w.adj}感じで」だけでは、人によって思いうかべるものがちがいます。場面と5つの部品を足すと、ずれにくくなります。</p><ul class="chips">${SWATCH[w.id].map(([n, h]) => `<li><i style="background:${h}"></i><span>${n}<br>${h}</span></li>`).join('')}</ul>${copy(ask(w), NOTE)}</div></section>
<section class="pale"><div class="w"><nav class="pn" aria-label="ほかの言葉"><a href="${pv.id}.html"><small>前の言葉</small>${pv.n}</a><a href="${nx.id}.html"><small>次の言葉</small>${nx.n}</a></nav><p class="back"><a href="../#kotoba">12の言葉の一覧にもどる</a></p></div></section>`, '');
});

// 比べる
const data = { d: DIALS, k: PARTS.map((p) => ic(p.k) + p.n), p: PAIRS.map((p) => ({ ...p, same: seg(p.same), diff: p.diff.map(seg), tip: seg(p.tip) })), w: Object.fromEntries(WORDS.map((w) => [w.id, { n: w.n, aim: seg(w.aim), core: seg(w.core), dial: w.dial, p: w.p.map((r) => r.map(seg)), card: card(w.id, 'cfstm', { label: `${w.adj}雰囲気の見本` }) }])) };
const sel = (id, l) => `<label for="${id}">${l}<select id="${id}">${WORDS.map((w) => `<option value="${w.id}">${w.n}</option>`).join('')}</select></label>`;
page('kuraberu.html', '2つの言葉を比べる', '「落ち着いた」と「高級感」は何がちがう？ 12の雰囲気の言葉から2つを選び、色・形・余白・文字・動きのちがいと理由を並べて比べられます。', `
<section class="bhead"><div class="w"><h1>2つの言葉を比べる</h1><p class="lead">似ている言葉は、並べるとちがいが見えます。比べたい言葉を、上の2つの箱から選んでください。</p><div class="pick">${sel('a', 'Aの言葉')}${sel('b', 'Bの言葉')}</div><div id="cmp"><noscript>この機能にはJavaScriptが必要です。</noscript></div></div></section>
<section class="pale"><div class="w"><h2>まちがえやすい組み合わせ</h2><ul class="pairs">${PAIRS.map((p) => `<li><a href="?a=${p.a}&amp;b=${p.b}">${W[p.a].n}と${W[p.b].n}</a></li>`).join('')}</ul></div></section><script type="application/json" id="data">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`.replace('上の2つの箱', '下の2つの箱'), 'cmp');

// 作り方
const [ex, ex2] = EXTRA;
const askEx = (e, cols) => `（作りたいもの）を、「${e.scene}」のような、${e.n}雰囲気にしてください。

ねらい：${e.aim}
${PARTS.map((p, i) => `${p.n}：${e.p[i][1]}`).join('\n')}`;
const HINT = ['暗い、白い、夕方、くすんだ', '角、丸い、細い、ざらざら', '広い、ぎっしり、かたよる', '小声、かけ声、早口、ていねい', '止まる、はねる、ただよう'];
const TO = ['地の色、主役の色、差し色', '角の丸さ、線の太さ、もよう', '空ける広さ、よせる向き', '書体、太さ、大きさ、字の間', '速さ、間、くり返すかどうか'];
page('tsukurikata.html', '自分の言葉で作る', '「わくわくする」「ひんやりした」など、どんな雰囲気の言葉でも作れる4つの手順。場面で気づくことを、色・形・余白・文字・動きに置きかえます。', `
<section class="bhead"><div class="w"><h1>自分の言葉で作る</h1><p class="lead">言葉から、いきなり色や形を考えるのは大変です。あいだに「場面」をはさむと、だれでも手がかりを見つけられます。</p></div></section>
<section class="pale"><div class="w"><h2>場面で気づくことは、部品に置きかわる</h2><p>その場所に立ったつもりで、左の5つを探します。右の部品に、そのまま対応します。</p><ul class="map">${PARTS.map((p, i) => `<li><span>${p.from}<small>${HINT[i]}</small></span><span class="ar">${ic('ar')}</span><b>${ic(p.k)}${p.n}</b></li>`).join('')}</ul></div></section>
<section><div class="w"><h2>4つの手順</h2><p>「${ex.n}」を例に、作ってみます。</p><ol class="how">
<li><h3>場面を、1つに決める</h3><p>いつ、どこかまで決めます。「わくわくするもの」では広すぎて、色が決まりません。</p><div class="eg"><p class="t">例</p><p><b>${ex.scene}</b></p></div></li>
<li><h3>気づくことを、5つ書き出す</h3><p>うまい言葉でなくて大丈夫です。見えるもの、聞こえるものを、そのまま書きます。</p><div class="eg"><p class="t">例</p><ul>${PARTS.map((p, i) => `<li>${ic(p.k)}<span>${ex.p[i][0]}</span></li>`).join('')}</ul></div></li>
<li><h3>見た目に、置きかえる</h3><p>場面の物をそのまま絵にしなくても、特徴だけを移せば雰囲気は伝わります。</p><div class="eg"><p class="t">例</p><ul>${PARTS.map((p, i) => `<li>${ic(p.k)}<span><b>${ex.p[i][1]}</b></span></li>`).join('')}</ul></div></li>
<li><h3>「なぜ、そう感じる？」と確かめる</h3><p>理由を言えない部品は、まだ好みで選んでいます。理由が言えれば、ほかの人にも伝わります。</p><div class="eg"><p class="t">例</p><ul>${PARTS.map((p, i) => `<li>${ic(p.k)}<span>${ex.p[i][2]}</span></li>`).join('')}</ul></div></li></ol>
<h2 style="margin-top:56px">できあがり</h2><div class="res">${card(ex.id, 'cfstm', { label: `${ex.n}雰囲気の見本` })}<p><b>ねらいを1文にすると</b><br>${ex.aim}。<br>この1文があると、迷ったときに「ねらいに合うか」で選べます。</p></div>${copy(askEx(ex), NOTE)}</div></section>
<section class="pale"><div class="w"><h2>練習：「${ex2.n}」なら？</h2><p>場面は「${ex2.scene}」。色、形、余白、文字、動きを、頭の中で1つずつ決めてから、下を開いてください。答えは1つではありません。</p><details><summary>1つの答えを見る</summary><div><div class="res">${card(ex2.id, 'cfstm', { label: `${ex2.n}雰囲気の見本` })}<p><b>ねらい</b><br>${ex2.aim}</p></div><ul class="eg">${PARTS.map((p, i) => `<li>${ic(p.k)}<span><b>${ex2.p[i][1]}</b><small>${ex2.p[i][0]}。${ex2.p[i][2]}</small></span></li>`).join('')}</ul></div></details></div></section>
<section><div class="w"><h2>どんな言葉にも使える、依頼文の型</h2><p>5つ全部をうめなくてもかまいません。場面とねらいがあるだけで、伝わり方が変わります。</p>${copy(`（作りたいもの）を、「（場面）」のような、（雰囲気の言葉）雰囲気にしてください。

見る人：（だれが、どこで見るか）
いちばん伝えたいこと：（　　）
ねらい：（どう感じてほしいか）
色：（　　）
形：（　　）
余白：（　　）
文字：（　　）
動き：（　　）

さけたいこと：（　　）`, NOTE)}</div></section>`, 'make');

// 基本
const dm = (s, l) => `<svg class="dm" viewBox="0 0 100 112" ${l ? `role="img" aria-label="${l}"` : 'aria-hidden="true"'} font-family="UDP">${s}</svg>`;
page('kihon/index.html', 'デザインの8つの基本', '配色、配置、余白、文字、視線の流れ、優先順位、色と形の印象、統一と変化。デザインの基本8つを、整える前とあとの見本で1つずつ解説。', `
<section class="bhead"><div class="w"><h1>8つの基本</h1><p class="lead">どんな雰囲気でも、読みにくければ伝わりません。1つ3分ほどで読めます。順番に読むのがおすすめですが、気になるものからでもかまいません。</p><a class="bt" style="margin-top:22px" href="haishoku.html">1つ目から読む</a><ol class="bl">${BASICS.map((b, i) => `<li><a href="${b.id}.html">${dm(b.good)}<b>${i + 1}. ${b.n}</b><span>${b.rule}</span></a></li>`).join('')}</ol></div></section>`, 'base');
BASICS.forEach((b, i) => {
  const pv = BASICS[i - 1], nx = BASICS[i + 1];
  page(`kihon/${b.id}.html`, `${b.n}：${b.rule}`, `${b.lead}整える前とあとの見本で、何をなぜ変えたのかを解説します。`, `
<section class="bhead"><div class="w"><div class="prog" aria-hidden="true">${BASICS.map((_, j) => `<i${j <= i ? ' class="on"' : ''}></i>`).join('')}<span>8つのうち${i + 1}つ目</span></div><h1>${b.n}</h1><p class="rule">${b.rule}</p><p class="lead">${b.lead}</p>
<div class="ba"><figure><figcaption>整える前</figcaption>${dm(b.bad, `${b.n}を整える前の見本`)}</figure><figure><figcaption>整えたあと</figcaption>${dm(b.good, `${b.n}を整えたあとの見本`)}</figure>${/c2185b|f7dfe8/.test(b.good) ? '<p>ピンクの点線は、説明のための補助線です。</p>' : ''}</div></div></section>
<section class="pale"><div class="w"><h2>何を変えたか、なぜ変えたか</h2><ul class="pts">${b.pts.map(([a, y]) => `<li><h3>${a}</h3><p>${y}</p></li>`).join('')}</ul></div></section>
<section><div class="w"><h2>雰囲気に合わせて、加減する</h2><ul class="use">${b.use.map(([n, id, t]) => `<li><a href="../kotoba/${id}.html">${n}</a><br>${t}。</li>`).join('')}</ul><h2 style="margin-top:56px">頼むときは、こう書く</h2>${copy(b.ask, b.ask.includes('（　') ? NOTE : 'そのまま、人やAIに送れます。')}</div></section>
<section class="pale"><div class="w"><nav class="pn" aria-label="前後の基本">${pv ? `<a href="${pv.id}.html"><small>前へ</small>${pv.n}</a>` : '<a href="./"><small>もどる</small>8つの一覧</a>'}${nx ? `<a class="f" href="${nx.id}.html"><small>次へ</small>${nx.n}</a>` : '<a class="f" href="../check.html"><small>次へ</small>見直しのチェック</a>'}</nav><p class="back"><a href="./">8つの基本の一覧</a></p></div></section>`, 'base');
});

// チェック
const bar = (cs, pat) => `<svg class="dm" viewBox="0 0 100 70" aria-hidden="true" font-family="UDP">${[[14, 44, '中止'], [42, 30, '延期'], [70, 52, '開催']].map(([x, h, t], i) => `<rect x="${x}" y="${58 - h}" width="17" height="${h}" fill="${cs[i]}"/>${pat ? `<text x="${x + 8.5}" y="66.5" font-size="6.4" text-anchor="middle" font-weight="700" fill="#14241d">${t}</text>` : ''}`).join('')}<path d="M8 58H94" stroke="#14241d"/></svg>`;
page('check.html', '見直しのチェックリスト', '作ったものを見せる前の見直しリスト。伝わるか、読みやすいか、色が見分けやすいか、雰囲気が合っているかを、確かめ方つきで順に確認できます。', `
<section class="bhead"><div class="w"><h1>見直しのチェック</h1><p class="lead">人に見せる前に、上から順に確かめます。印は、この端末にだけ残ります。</p><div class="cl">${CHECK.map(([g, l], i) => `<div><h2>${g}</h2><ul>${l.map(([t, h, b], j) => `<li><input type="checkbox" id="c${i}${j}"><label for="c${i}${j}">${t}</label><p>${h}<a href="kihon/${b}.html">基本「${BASICS.find((x) => x.id === b).n}」</a></p></li>`).join('')}</ul></div>`).join('')}</div><div class="cnt"><span id="n" aria-live="polite"></span><button type="button" id="reset">印を全部消す</button></div></div></section>
<section class="pale"><div class="w"><h2>色だけに頼ると、こうなる</h2><p>同じグラフを、白黒にして比べました。明るさの近い色は、白黒にすると区別がつきません。赤と緑のちがいが見えにくい人もいます。</p><div class="seef"><figure>${bar(['#d0453a', '#8f7a1e', '#2f8a4a'])}<figcaption>色だけで分けた</figcaption></figure><figure>${bar(['#747474', '#777777', '#717171'])}<figcaption>白黒にすると、どれも同じ</figcaption></figure><figure>${bar(['#8c1d18', '#e0a526', '#9fd3b4'], 1)}<figcaption>明るさを変えて、文字も添えた</figcaption></figure><figure>${bar(['#3c3c3c', '#ababab', '#c4c4c4'], 1)}<figcaption>白黒でも、文字でわかる</figcaption></figure></div></div></section>`, 'chk');

// CSS・JS
const FF = [['UDP', 400], ['UDP', 700], ['Dela', 400], ['Mincho', 400], ['Mincho', 700], ['Mochiy', 400], ['Kaku', 300], ['Kaku', 400], ['Kaku', 700], ['Kaku', 900], ['Maru', 500], ['Maru', 700], ['Decol', 700], ['Klee', 600]];
fs.writeFileSync(path.join(ROOT, 'assets/style.css'), FF.map(([f, w]) => `@font-face{font-family:${f};font-weight:${w};font-display:swap;src:url(fonts/${f}-${w}.woff2?${V}) format("woff2")}`).join('\n') + '\n' + ['site.css', 'sample.css'].map((f) => fs.readFileSync(path.join(import.meta.dirname, f), 'utf8')).join('\n') + '\n' + paletteCss());
fs.copyFileSync(path.join(import.meta.dirname, 'site.js'), path.join(ROOT, 'assets/site.js'));
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${out.map((f) => `<url><loc>${URL0}${f.replace(/index\.html$/, '')}</loc></url>`).join('')}</urlset>`);
fs.writeFileSync(path.join(ROOT, '.nojekyll'), '');
console.log(out.length, 'pages');
