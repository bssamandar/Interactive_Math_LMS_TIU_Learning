/* Interactive components for predicate logic (module 6). They use the same engine
 * (lms/js/predlogic.js) as the exercise checker; the build validates every preset
 * with the Python mirror (tools/lmslib/predlogic.py).
 *   quantifier-lab        P(x) over a finite domain: ∀ as ∧, ∃ as ∨, ∃!, counterexample / witness
 *   nested-quantifiers    P(x, y) grid with the six two-quantifier statements
 *   predicate-world       individuals × unary predicates (check boxes) + formulas evaluated live
 *   negation-stepper      pushes ¬ inward step by step (De Morgan for quantifiers and connectives)
 */
(function (root) {
  'use strict';
  const P = root.PredLogic;
  const C = root.Components;
  const { h, formulaInput } = C;
  const tvSpan = (b) => h('span', { class: b ? 'tv-t' : 'tv-f' }, b ? 'T' : 'F');
  const fmt = (v) => String(v);

  function parseDomain(text) {
    const vals = text.split(/[,;\s]+/).filter(Boolean).map(Number);
    if (!vals.length || vals.some((v) => !Number.isFinite(v))) throw new Error('soha: vergul bilan ajratilgan sonlar kiriting');
    if (vals.length > 12) throw new Error('soha ko‘pi bilan 12 ta elementdan iborat bo‘lsin');
    return [...new Set(vals)];
  }
  function presetsBar(list, apply) {
    return h('div', { class: 'presets' }, (list || []).map((p) => h('button', { type: 'button', class: 'chip', onclick: () => apply(p) }, p.label || p.def || p)));
  }

  // ------------------------------------------------------------ quantifier-lab
  function quantifierLab(el, cfg) {
    const v = cfg.var || 'x';
    const dom = h('input', { class: 'formula', value: (cfg.domain || [1, 2, 3, 4]).join(', '), spellcheck: 'false' });
    const fi = formulaInput(cfg.def || '', () => draw(), 'predicate');
    const msg = h('div', { class: 'msg' }), out = h('div', { class: 'qlab' });
    dom.addEventListener('input', () => draw());
    const apply = (p) => { fi.input.value = p.def; dom.value = p.domain.join(', '); draw(); };
    el.append(presetsBar(cfg.presets, apply),
      h('label', { class: 'lbl' }, 'Soha: '), dom,
      h('label', { class: 'lbl' }, `P(${v}) := `), fi.el, msg, out);
    function draw() {
      msg.textContent = ''; out.replaceChildren();
      let D, node;
      try { D = parseDomain(dom.value); node = P.parse(fi.input.value); } catch (e) { msg.textContent = e.message; return; }
      const fv = P.freeVars(node).filter((x) => x !== v);
      if (fv.length) { msg.textContent = `${fv.join(', ')} o‘zgaruvchisi ortiqcha: P faqat ${v} ga bog‘liq bo‘lsin.`; return; }
      let vals;
      try { vals = D.map((d) => P.evaluate(node, D, {}, { [v]: d })); } catch (e) { msg.textContent = e.message; return; }
      const nT = vals.filter(Boolean).length;
      const pv = (d) => `P(${fmt(d)})`;
      out.append(h('table', { class: 'tt' },
        h('tr', {}, h('th', {}, v), D.map((d) => h('th', {}, fmt(d)))),
        h('tr', {}, h('th', {}, `P(${v})`), vals.map((b) => h('td', { class: b ? 'cell-t' : 'cell-f' }, tvSpan(b))))));
      const ce = D.filter((d, i) => !vals[i]), wit = D.filter((d, i) => vals[i]);
      out.append(
        h('div', { class: 'qline' }, h('b', {}, `∀${v} P(${v})`), ` ≡ ${D.map(pv).join(' ∧ ')} = `, tvSpan(nT === D.length),
          h('span', { class: 'hint' }, nT === D.length ? ' — barcha elementlarda rost.' : ` — kontrmisol: ${v} = ${fmt(ce[0])} (bittasi yetarli).`)),
        h('div', { class: 'qline' }, h('b', {}, `∃${v} P(${v})`), ` ≡ ${D.map(pv).join(' ∨ ')} = `, tvSpan(nT > 0),
          h('span', { class: 'hint' }, nT > 0 ? ` — guvoh: ${v} = ${fmt(wit[0])}.` : ' — birorta ham element mos kelmaydi.')),
        h('div', { class: 'qline' }, h('b', {}, `∃!${v} P(${v})`), ' = ', tvSpan(nT === 1),
          h('span', { class: 'hint' }, ` — P rost bo‘lgan elementlar soni: ${nT}.`)));
    }
    draw();
  }

  // ------------------------------------------------------------ nested-quantifiers
  function nestedQuantifiers(el, cfg) {
    const dom = h('input', { class: 'formula', value: (cfg.domain || [-2, -1, 0, 1, 2]).join(', '), spellcheck: 'false' });
    const fi = formulaInput(cfg.def || 'x + y = 0', () => draw(), 'predicate');
    const msg = h('div', { class: 'msg' }), out = h('div', { class: 'qlab' });
    dom.addEventListener('input', () => draw());
    const apply = (p) => { fi.input.value = p.def; dom.value = p.domain.join(', '); draw(); };
    el.append(presetsBar(cfg.presets, apply), h('label', { class: 'lbl' }, 'Soha (x va y uchun): '), dom,
      h('label', { class: 'lbl' }, 'P(x, y) := '), fi.el, msg, out);
    function draw() {
      msg.textContent = ''; out.replaceChildren();
      let D, node;
      try { D = parseDomain(dom.value); node = P.parse(fi.input.value); } catch (e) { msg.textContent = e.message; return; }
      const fv = P.freeVars(node).filter((x) => x !== 'x' && x !== 'y');
      if (fv.length) { msg.textContent = `${fv.join(', ')} o‘zgaruvchisi ortiqcha: P faqat x va y ga bog‘liq bo‘lsin.`; return; }
      let G;
      try { G = D.map((x) => D.map((y) => P.evaluate(node, D, {}, { x, y }))); } catch (e) { msg.textContent = e.message; return; }
      const rowAll = G.map((r) => r.every(Boolean)), rowEx = G.map((r) => r.some(Boolean));
      const colAll = D.map((_, j) => G.every((r) => r[j])), colEx = D.map((_, j) => G.some((r) => r[j]));
      out.append(h('table', { class: 'tt grid2' },
        h('tr', {}, h('th', {}, 'x \\ y'), D.map((d) => h('th', {}, fmt(d))), h('th', { class: 'agg' }, '∀y'), h('th', { class: 'agg' }, '∃y')),
        G.map((r, i) => h('tr', {}, h('th', {}, fmt(D[i])), r.map((b) => h('td', { class: b ? 'cell-t' : 'cell-f' }, tvSpan(b))),
          h('td', { class: 'agg' }, tvSpan(rowAll[i])), h('td', { class: 'agg' }, tvSpan(rowEx[i])))),
        h('tr', {}, h('th', { class: 'agg' }, '∀x'), colAll.map((b) => h('td', { class: 'agg' }, tvSpan(b))), h('td'), h('td')),
        h('tr', {}, h('th', { class: 'agg' }, '∃x'), colEx.map((b) => h('td', { class: 'agg' }, tvSpan(b))), h('td'), h('td'))));
      const st = [
        ['∀x∀y P(x, y)', rowAll.every(Boolean), 'barcha kataklar T'],
        ['∀x∃y P(x, y)', rowEx.every(Boolean), 'har bir qatorda kamida bitta T (y x ga bog‘liq bo‘lishi mumkin)'],
        ['∃x∀y P(x, y)', rowAll.some(Boolean), 'butunlay T bo‘lgan qator bor'],
        ['∃x∃y P(x, y)', rowEx.some(Boolean), 'kamida bitta katak T'],
        ['∀y∃x P(x, y)', colEx.every(Boolean), 'har bir ustunda kamida bitta T'],
        ['∃y∀x P(x, y)', colAll.some(Boolean), 'butunlay T bo‘lgan ustun bor'],
      ];
      out.append(h('div', { class: 'qstats' }, st.map(([f, b, why]) => h('div', { class: 'qline' }, h('b', {}, f), ' = ', tvSpan(b), h('span', { class: 'hint' }, ` — rost ⇔ ${why}.`)))));
    }
    draw();
  }

  // ------------------------------------------------------------ predicate-world
  function predicateWorld(el, cfg) {
    const people = cfg.individuals, preds = cfg.predicates;
    const tab = {};
    preds.forEach((p) => { tab[p.name] = new Set((cfg.initial || {})[p.name] || []); });
    const grid = h('div', { class: 'world' }), out = h('div', { class: 'qstats' });
    const fi = formulaInput('', () => draw(), 'predicate');
    const msg = h('div', { class: 'msg' });
    el.append(grid, h('div', { class: 'hint' }, 'Katakchani bosib predikat qiymatini o‘zgartiring; formulalar qiymati darhol qayta hisoblanadi.'), out,
      h('label', { class: 'lbl' }, 'O‘z formulangiz: '), fi.el, msg);
    function structure() {
      const D = people.map((_, i) => i);
      const pr = {};
      preds.forEach((p) => { pr[p.name] = (i) => tab[p.name].has(i); });
      return [D, pr];
    }
    function evalStr(f) {
      const [D, pr] = structure();
      const n = P.parse(f);
      const fv = P.freeVars(n);
      if (fv.length) throw new Error(`${fv.join(', ')} kvantor bilan bog‘lanmagan`);
      const unknown = Object.keys(P.signature(n).preds).filter((k) => !preds.some((p) => p.name === k));
      if (unknown.length) throw new Error(`${unknown.join(', ')} predikati bu dunyoda yo‘q`);
      return P.evaluate(n, D, pr);
    }
    function draw() {
      grid.replaceChildren(h('table', { class: 'tt' },
        h('tr', {}, h('th', {}, ''), preds.map((p) => h('th', { title: p.label }, `${p.name}(x)`))),
        people.map((name, i) => h('tr', {}, h('th', {}, name), preds.map((p) => {
          const b = tab[p.name].has(i);
          return h('td', { class: b ? 'cell-t' : 'cell-f' }, h('button', { type: 'button', class: 'bit b' + (b ? 1 : 0),
            onclick: () => { if (b) tab[p.name].delete(i); else tab[p.name].add(i); draw(); } }, b ? 'T' : 'F'));
        }))),
        h('tr', {}, h('th', {}, ''), preds.map((p) => h('td', { class: 'hint' }, p.label)))));
      out.replaceChildren(...(cfg.formulas || []).map((f) => {
        let r; try { r = tvSpan(evalStr(f.formula || f)); } catch (e) { r = h('span', { class: 'msg' }, e.message); }
        return h('div', { class: 'qline' }, h('b', {}, P.toStr(f.formula || f)), ' = ', r, f.label ? h('span', { class: 'hint' }, ` — ${f.label}`) : null);
      }));
      msg.replaceChildren();
      if (fi.input.value.trim()) {
        try { msg.append('Qiymati: ', tvSpan(evalStr(fi.input.value))); } catch (e) { msg.textContent = e.message; }
      }
    }
    draw();
  }

  // ------------------------------------------------------------ negation-stepper
  const FLIP = { '=': '≠', '≠': '=', '<': '≥', '≥': '<', '>': '≤', '≤': '>' };
  function negStep(n) {
    // first (pre-order) ¬ that can be moved inward
    if (n[0] === 'not') {
      const c = n[1];
      switch (c[0]) {
        case 'not': return [c[1], 'ikki karra inkor: ¬¬φ ≡ φ'];
        case 'all': return [['ex', c[1], ['not', c[2]]], 'De Morgan (kvantor): ¬∀x φ ≡ ∃x ¬φ'];
        case 'ex': return [['all', c[1], ['not', c[2]]], 'De Morgan (kvantor): ¬∃x φ ≡ ∀x ¬φ'];
        case 'and': return [['or', ['not', c[1]], ['not', c[2]]], 'De Morgan: ¬(φ ∧ ψ) ≡ ¬φ ∨ ¬ψ'];
        case 'or': return [['and', ['not', c[1]], ['not', c[2]]], 'De Morgan: ¬(φ ∨ ψ) ≡ ¬φ ∧ ¬ψ'];
        case 'imp': return [['and', c[1], ['not', c[2]]], 'implikatsiya inkori: ¬(φ → ψ) ≡ φ ∧ ¬ψ'];
        case 'iff': return [['iff', c[1], ['not', c[2]]], 'ekvivalensiya inkori: ¬(φ ↔ ψ) ≡ φ ↔ ¬ψ'];
        case 'xor': return [['iff', c[1], c[2]], '¬(φ ⊕ ψ) ≡ φ ↔ ψ'];
        case 'rel': return [['rel', FLIP[c[1]], c[2], c[3]], `taqqoslash inkori: ¬(a ${c[1]} b) ≡ a ${FLIP[c[1]]} b`];
        default: return null;
      }
    }
    const kids = n[0] === 'all' || n[0] === 'ex' || n[0] === 'ex1' ? [2] : ['and', 'or', 'xor', 'imp', 'iff'].includes(n[0]) ? [1, 2] : [];
    for (const k of kids) {
      const r = negStep(n[k]);
      if (r) { const m = n.slice(); m[k] = r[0]; return [m, r[1]]; }
    }
    return null;
  }
  function negationStepper(el, cfg) {
    const fi = formulaInput(cfg.initial || '', () => {}, 'predicate');
    const go = h('button', { type: 'button' }, 'Inkorni ichkariga kiritish');
    const msg = h('div', { class: 'msg' }), out = h('ol', { class: 'negsteps' });
    el.append(presetsBar(cfg.presets, (p) => { fi.input.value = p; run(); }), fi.el, h('div', { class: 'actions' }, go), msg, out);
    go.onclick = run;
    function run() {
      msg.textContent = ''; out.replaceChildren();
      let n;
      try { n = P.parse(fi.input.value); } catch (e) { msg.textContent = 'Sintaksis xatosi: ' + e.message; return; }
      out.append(h('li', {}, h('span', { class: 'mono' }, P.toStr(n)), h('span', { class: 'hint' }, ' — berilgan ifoda')));
      for (let i = 0; i < 30; i++) {
        const r = negStep(n);
        if (!r) break;
        n = r[0];
        out.append(h('li', {}, h('span', { class: 'mono' }, P.toStr(n)), h('span', { class: 'hint' }, ` — ${r[1]}`)));
      }
      out.append(h('div', { class: 'verdict good' }, 'Natija: inkor faqat predikatlar oldida (yoki umuman yo‘q).'));
    }
    if (cfg.initial) run();
  }

  Object.assign(C.REGISTRY, {
    'quantifier-lab': quantifierLab, 'nested-quantifiers': nestedQuantifiers,
    'predicate-world': predicateWorld, 'negation-stepper': negationStepper,
  });
  root.PredWidgets = { negStep };
})(typeof self !== 'undefined' ? self : this);
