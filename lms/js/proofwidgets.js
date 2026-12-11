/* Widgets for module 7 (proofs and mathematical induction). Values come from
 * lms/js/numexpr.js — the mirror of tools/lmslib/numexpr.py used by the build.
 *   conjecture-tester   checks a claim P(n) on a range of n: shows that many checks are not a proof
 *                       and that one counterexample refutes ∀n P(n)
 *   induction-lab       basis P(b), the step P(k) → P(k+1) and a row of dominoes
 *   pigeonhole          n objects in k boxes: the most even distribution and ⌈n/k⌉
 */
(function (root) {
  'use strict';
  const N = root.NumExpr;
  const C = root.Components;
  const { h } = C;
  const tvSpan = (b) => h('span', { class: b ? 'tv-t' : 'tv-f' }, b ? 'T' : 'F');
  const fmt = (v) => (typeof v === 'boolean' ? (v ? 'T' : 'F') : String(N.show(v)));
  const numInput = (v, w = 5) => h('input', { type: 'number', class: 'short', value: String(v), style: `width:${w}em` });
  const textInput = (v) => h('input', { class: 'formula', value: v || '', spellcheck: 'false' });
  const presetsBar = (list, apply) => h('div', { class: 'presets' }, (list || []).map((p) => h('button', { type: 'button', class: 'chip', onclick: () => apply(p) }, p.label)));
  const MAXN = 200;

  function rangeOf(a, b) {
    const lo = Math.trunc(Number(a.value)), hi = Math.trunc(Number(b.value));
    if (!Number.isFinite(lo) || !Number.isFinite(hi) || hi < lo) throw new Error('oraliq noto‘g‘ri: boshi oxiridan katta bo‘lmasin');
    if (hi - lo + 1 > MAXN) throw new Error(`ko‘pi bilan ${MAXN} ta qiymat`);
    return [lo, hi];
  }
  function onlyVar(node, v) {
    const extra = N.freeVars(node).filter((x) => x !== v);
    if (extra.length) throw new Error(`${extra.join(', ')} o‘zgaruvchisi ortiqcha: ifoda faqat ${v} ga bog‘liq bo‘lsin`);
  }

  // ------------------------------------------------------------ conjecture-tester
  function conjectureTester(el, cfg) {
    const v = cfg.var || 'n';
    const claim = textInput(cfg.claim), show = textInput(cfg.show);
    const lo = numInput(cfg.from ?? 0), hi = numInput(cfg.to ?? 20);
    const msg = h('div', { class: 'msg' }), out = h('div', { class: 'qlab' });
    [claim, show, lo, hi].forEach((x) => x.addEventListener('input', () => draw()));
    const apply = (p) => { claim.value = p.claim; show.value = p.show || ''; lo.value = p.from ?? 0; hi.value = p.to ?? 20; draw(); };
    el.append(presetsBar(cfg.presets, apply),
      h('label', { class: 'lbl' }, `Tasdiq P(${v}):`), claim,
      h('label', { class: 'lbl' }, `Ko‘rsatiladigan qiymat (ixtiyoriy):`), show,
      h('div', { class: 'lbl' }, `${v} = `, lo, ' … ', hi), msg, out);
    function draw() {
      msg.textContent = ''; out.replaceChildren();
      let a, b, cn, sn = null;
      try {
        [a, b] = rangeOf(lo, hi);
        cn = N.parse(claim.value); onlyVar(cn, v);
        if (show.value.trim()) { sn = N.parse(show.value); onlyVar(sn, v); }
      } catch (e) { msg.textContent = e.message; return; }
      const rows = [];
      try {
        for (let n = a; n <= b; n++) {
          const r = N.evaluate(cn, { [v]: n });
          if (typeof r !== 'boolean') throw new Error('tasdiq rost/yolg‘on bo‘lishi kerak (masalan, prime(…), =, <, |)');
          rows.push({ n, ok: r, val: sn ? fmt(N.evaluate(sn, { [v]: n })) : null });
        }
      } catch (e) { msg.textContent = e.message; return; }
      const bad = rows.filter((r) => !r.ok);
      out.append(h('div', { class: 'seqgrid' }, rows.map((r) => h('div', { class: 'seqcell ' + (r.ok ? 'cell-t' : 'cell-f') + (bad[0] === r ? ' first' : '') },
        h('div', { class: 'k' }, `${v}=${r.n}`), r.val !== null ? h('div', { class: 'v' }, r.val) : null, tvSpan(r.ok)))));
      out.append(bad.length
        ? h('div', { class: 'verdict bad' }, `Kontrmisol: ${v} = ${bad[0].n}${bad[0].val !== null ? ` (${bad[0].val})` : ''} — ∀${v} P(${v}) yolg‘on. Rad etish uchun bitta kontrmisol yetarli.`)
        : h('div', { class: 'verdict ok' }, `${rows.length} ta qiymatning barchasida rost. Lekin bu isbot emas: tekshirilmagan ${v} da yolg‘on bo‘lishi mumkin.`));
    }
    draw();
  }

  // ------------------------------------------------------------ induction-lab
  function inductionLab(el, cfg) {
    const v = cfg.var || 'n';
    const claim = textInput(cfg.claim), lhs = textInput(cfg.lhs), rhs = textInput(cfg.rhs);
    const base = numInput(cfg.base ?? 1, 4), lo = numInput(cfg.from ?? 0, 4), hi = numInput(cfg.to ?? 12, 4);
    const msg = h('div', { class: 'msg' }), out = h('div', { class: 'qlab' });
    [claim, lhs, rhs, base, lo, hi].forEach((x) => x.addEventListener('input', () => draw()));
    const apply = (p) => {
      claim.value = p.claim; lhs.value = p.lhs || ''; rhs.value = p.rhs || '';
      base.value = p.base ?? 1; lo.value = p.from ?? 0; hi.value = p.to ?? 12; draw();
    };
    el.append(presetsBar(cfg.presets, apply),
      h('label', { class: 'lbl' }, `P(${v}):`), claim,
      h('div', { class: 'lbl' }, 'Chap tomon: ', lhs, ' O‘ng tomon: ', rhs),
      h('div', { class: 'lbl' }, `Induksiya asosi b = `, base, `   ko‘rsatilgan oraliq ${v} = `, lo, ' … ', hi), msg, out);
    function draw() {
      msg.textContent = ''; out.replaceChildren();
      let a, b, cn, ln = null, rn = null, bb;
      try {
        [a, b] = rangeOf(lo, hi);
        if (b - a > 40) throw new Error('oraliq ko‘pi bilan 41 ta qiymat');
        cn = N.parse(claim.value); onlyVar(cn, v);
        if (lhs.value.trim()) { ln = N.parse(lhs.value); onlyVar(ln, v); }
        if (rhs.value.trim()) { rn = N.parse(rhs.value); onlyVar(rn, v); }
        bb = Math.trunc(Number(base.value));
        if (!Number.isFinite(bb) || bb < a || bb > b) throw new Error(`asos b ko‘rsatilgan oraliq ichida bo‘lsin (${a} … ${b})`);
      } catch (e) { msg.textContent = e.message; return; }
      let P;
      const cell = (node, n) => { try { return fmt(N.evaluate(node, { [v]: n })); } catch (e) { return '—'; } };
      try {
        P = [];
        for (let n = a; n <= b; n++) {
          const r = N.evaluate(cn, { [v]: n });
          if (typeof r !== 'boolean') throw new Error('P(n) rost/yolg‘on bo‘lishi kerak');
          P.push(r);
        }
      } catch (e) { msg.textContent = e.message; return; }
      const at = (n) => P[n - a];
      const step = (k) => !at(k) || at(k + 1);
      const ns = []; for (let n = a; n <= b; n++) ns.push(n);
      // dominoes fall from the base while each step holds
      const fallen = new Set();
      if (at(bb)) { fallen.add(bb); for (let k = bb; k < b && step(k); k++) fallen.add(k + 1); }
      const firstBreak = ns.find((k) => k >= bb && k < b && !step(k));
      out.append(h('table', { class: 'tt induct' },
        h('tr', {}, h('th', {}, v), ns.map((n) => h('th', { class: n === bb ? 'basecol' : '' }, String(n)))),
        ln ? h('tr', {}, h('th', {}, 'chap'), ns.map((n) => h('td', {}, cell(ln, n)))) : null,
        rn ? h('tr', {}, h('th', {}, 'o‘ng'), ns.map((n) => h('td', {}, cell(rn, n)))) : null,
        h('tr', {}, h('th', {}, `P(${v})`), ns.map((n) => h('td', { class: at(n) ? 'cell-t' : 'cell-f' }, tvSpan(at(n))))),
        h('tr', {}, h('th', {}, `P(${v})→P(${v}+1)`), ns.map((n) => (n < b ? h('td', { class: step(n) ? 'cell-t' : 'cell-f' }, tvSpan(step(n))) : h('td', {}, ''))))));
      out.append(h('div', { class: 'dominoes', 'aria-label': 'dominolar' }, ns.map((n) => h('div', {
        class: 'domino' + (fallen.has(n) ? ' down' : '') + (n === bb ? ' base' : ''), title: `${v} = ${n}`,
      }, String(n)))));
      const lines = [h('div', { class: 'qline' }, h('b', {}, `Asos P(${bb})`), ' = ', tvSpan(at(bb)),
        h('span', { class: 'hint' }, at(bb) ? ' — birinchi domino yiqiladi.' : ' — asos yolg‘on: birorta domino ham yiqilmaydi (qadam „ishlasa” ham).'))];
      lines.push(h('div', { class: 'qline' }, h('b', {}, `Qadam P(k)→P(k+1), k = ${bb} … ${b - 1}`), ' : ',
        firstBreak === undefined ? h('span', { class: 'tv-t' }, 'oraliqda hammasi T') : h('span', { class: 'tv-f' }, `k = ${firstBreak} da buziladi`)));
      lines.push(h('div', { class: 'hint' }, 'Jadval faqat chekli oraliqni ko‘rsatadi. Isbotda induktiv qadam ixtiyoriy k ≥ b uchun umumiy ko‘rinishda (algebraik) ko‘rsatiladi.'));
      out.append(...lines);
    }
    draw();
  }

  // ------------------------------------------------------------ pigeonhole
  function pigeonhole(el, cfg) {
    const nIn = numInput(cfg.n ?? 22), kIn = numInput(cfg.k ?? 7);
    let item = cfg.item || 'buyum', box = cfg.box || 'quti', labels = cfg.boxes || null;
    const msg = h('div', { class: 'msg' }), out = h('div', { class: 'qlab' });
    [nIn, kIn].forEach((x) => x.addEventListener('input', () => { labels = null; draw(); }));
    const apply = (p) => { nIn.value = p.n; kIn.value = p.k; item = p.item || item; box = p.box || box; labels = p.boxes || null; draw(); };
    el.append(presetsBar(cfg.presets, apply), h('div', { class: 'lbl' }, 'n = ', nIn, ' ta obyekt,  k = ', kIn, ' ta quti'), msg, out);
    function draw() {
      msg.textContent = ''; out.replaceChildren();
      const n = Math.trunc(Number(nIn.value)), k = Math.trunc(Number(kIn.value));
      if (!(n >= 1 && k >= 1)) { msg.textContent = 'n va k musbat butun son bo‘lsin'; return; }
      if (k > 400 || n > 100000) { msg.textContent = 'k ≤ 400, n ≤ 100000'; return; }
      const m = Math.ceil(n / k), r = n % k, q = Math.floor(n / k);
      const counts = Array.from({ length: k }, (_, i) => q + (i < r ? 1 : 0));
      const lab = (i) => (labels && labels[i]) || String(i + 1);
      if (k <= 40) {
        out.append(h('div', { class: 'boxes' }, counts.map((c, i) => h('div', { class: 'phbox' + (c === m ? ' max' : '') },
          h('div', { class: 'cnt' }, String(c)), h('div', { class: 'lab' }, lab(i))))));
      }
      out.append(
        h('div', { class: 'qline' }, `Eng tekis taqsimotda ham eng to‘la ${box}da ${m} ta ${item} bor.`),
        h('div', { class: 'qline' }, 'Qarama-qarshilik: har bir ', box, 'ga ko‘pi bilan ', String(m - 1), ` ta ${item} tushsin desak, jami ≤ ${k}·${m - 1} = ${k * (m - 1)} < ${n} — ziddiyat.`),
        h('div', { class: 'verdict ok' }, `Demak, kamida ⌈${n}/${k}⌉ = ${m} ta ${item} bitta ${box}ga tushadi.`));
    }
    draw();
  }

  Object.assign(C.REGISTRY, { 'conjecture-tester': conjectureTester, 'induction-lab': inductionLab, pigeonhole });
})(typeof self !== 'undefined' ? self : this);
