(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  // 部品のつけ外し
  $$('.try').forEach((t) => {
    const sp = $('.sp', t), p = $('p', t), first = p.innerHTML;
    t.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      const on = b.getAttribute('aria-pressed') !== 'true';
      b.setAttribute('aria-pressed', on); sp.classList.toggle(b.dataset.k, on);
      const off = $$('button[aria-pressed=false]', t).map((x) => x.dataset.n);
      p.innerHTML = !off.length ? first : off.length === 5 ? '全部外すと、<wbr>ふつうの見本に<wbr>もどります。' : `「${off.join('」「')}」を<wbr>外しています。<wbr>雰囲気は<wbr>残っていますか？`;
    });
  });
  // コピー
  $$('.copy').forEach((c) => {
    const b = $('button', c), pre = $('pre', c);
    b.addEventListener('click', async () => {
      const s = pre.textContent; let ok = true;
      try { await navigator.clipboard.writeText(s); } catch {
        const a = document.createElement('textarea'); a.value = s; a.style.cssText = 'position:fixed;opacity:0'; document.body.append(a); a.select();
        ok = document.execCommand('copy'); a.remove(); b.focus();
      }
      const t = $('span', b); t.textContent = ok ? 'コピーしました' : '長押しで選んでください';
      clearTimeout(b._t); b._t = setTimeout(() => (t.textContent = '依頼文をコピー'), 2400);
    });
  });
  // チェック（この端末にだけ残る）
  const cl = $('.cl');
  if (cl) {
    const bx = $$('input', cl), K = 'design-hint-check'; let st = [];
    try { st = JSON.parse(localStorage.getItem(K)) || []; } catch {}
    bx.forEach((b) => (b.checked = st.includes(b.id)));
    const up = () => {
      const on = bx.filter((b) => b.checked).map((b) => b.id), r = bx.length - on.length;
      $('#n').textContent = r ? `あと${r}個` : '全部、確かめました';
      try { localStorage.setItem(K, JSON.stringify(on)); } catch {}
    };
    cl.addEventListener('change', up); up();
    $('#reset').addEventListener('click', () => { bx.forEach((b) => (b.checked = false)); up(); });
  }
  // 比べる
  const cmp = $('#cmp');
  if (cmp) {
    const D = JSON.parse($('#data').textContent), A = $('#a'), B = $('#b'), q = new URLSearchParams(location.search);
    A.value = D.w[q.get('a')] ? q.get('a') : 'ochitsuita'; B.value = D.w[q.get('b')] ? q.get('b') : 'koukyuu';
    const draw = (e) => {
      if (A.value === B.value) { const o = e && e.target === B ? A : B; o.value = Object.keys(D.w).find((k) => k !== A.value); }
      const a = D.w[A.value], b = D.w[B.value];
      let p = D.p.find((x) => (x.a === A.value && x.b === B.value) || (x.a === B.value && x.b === A.value));
      const df = p && (p.a === A.value ? p.diff : [p.diff[1], p.diff[0]]);
      const gap = a.dial.map((v, i) => Math.abs(v - b.dial[i])), mx = Math.max(...gap);
      const top = gap.map((g, i) => i).filter((i) => gap[i] === mx).slice(0, 2);
      const col = (w, i) => `<div>${w.card}<div class="nm"><span class="mk ${i ? 'y' : ''}">${i ? 'B' : 'A'}</span>${w.n}</div><p><b>${w.aim}</b></p><p>${df ? df[i] : w.core}</p></div>`;
      cmp.innerHTML = `<div class="vs">${col(a, 0)}${col(b, 1)}</div>`
        + (p ? `<p class="lead"><b>似ているところ</b><br>${p.same}</p><div class="tip"><b>見分け方</b>${p.tip}</div>` : '')
        + `<h2 style="margin-top:48px">目盛りで<wbr>比べる</h2><p>いちばん<wbr>ちがうのは、<wbr>${top.map((i) => `<b>「${D.d[i][0]}」</b>`).join('と')}<wbr>です。<wbr>ここを<wbr>変えると、<wbr>もう片方の<wbr>雰囲気に<wbr>近づきます。</p><div class="dials">`
        + D.d.map((d, i) => { const s = a.dial[i] === b.dial[i] ? ' same' : ''; return `<div><b>${d[0]}${top.includes(i) ? '<em>差が大きい</em>' : ''}</b><div class="rail" role="img" aria-label="5段階で、${a.n}は${a.dial[i]}、${b.n}は${b.dial[i]}"><u class="${s}" style="left:${(a.dial[i] - 1) * 25}%">A</u><u class="y${s}" style="left:${(b.dial[i] - 1) * 25}%">B</u></div><div class="ends"><span>${d[1]}</span><span>${d[2]}</span></div></div>`; }).join('')
        + `</div><h2 style="margin-top:48px">部品ごとに<wbr>比べる</h2><div class="rows">`
        + D.k.map((k, i) => `<div><h3>${k}</h3><div>${[a, b].map((w, j) => `<p><span class="mk ${j ? 'y' : ''}">${j ? 'B' : 'A'}</span><b>${w.p[i][1]}</b><small>${w.p[i][2]}</small></p>`).join('')}</div></div>`).join('')
        + `</div><p class="back" style="text-align:left"><a href="kotoba/${A.value}.html">${a.n}の<wbr>作り方と<wbr>依頼文</a><br><a href="kotoba/${B.value}.html">${b.n}の<wbr>作り方と<wbr>依頼文</a></p>`;
      try { history.replaceState(null, '', `?a=${A.value}&b=${B.value}`); } catch {}
    };
    A.addEventListener('change', draw); B.addEventListener('change', draw); draw();
  }
})();
