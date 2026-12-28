/* Exercise widgets. Every exercise type that tools/lmslib/exercises.py can
 * validate has a renderer here. Checking reuses the build-time key, and for
 * formula answers the Logic engine (same grammar as the validator), so a
 * student's equivalent-but-differently-written answer is still accepted.
 *
 * Exercises.render(el, ex, {dialect, onResult(id, correct), renderMath(el)})
 * Server-graded exam: {exam: true, onAnswer(id, value, raw) -> Promise<{saved, msg?}|null>}
 */
(function (root) {
  'use strict';
  const L = root.Logic;
  const { h, formulaInput, insertAt, NO_FIX } = root.Components;

  const shuffle = (arr, seed) => {
    const a = arr.slice(); let s = seed || 7;
    for (let i = a.length - 1; i > 0; i--) { s = (s * 9301 + 49297) % 233280; const j = Math.floor((s / 233280) * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  const seedOf = (id) => [...id].reduce((a, c) => a + c.charCodeAt(0), 0);

  const G = root.Grading;
  // Each builder returns {el, value()}, optionally set(value) to show a saved answer again
  // (exam resumed after a reload) and mark(result) for practice
  // feedback; checking itself is Grading.grade (lms/js/grading.js), the same code
  // the server uses to grade the thematic control.
  const B = {};
  const textBox = (attrs, hint, keys) => {
    const inp = h('input', Object.assign({ type: 'text' }, NO_FIX, attrs));
    // signs that are missing or hard to find on a phone keyboard (shown on touch screens only)
    const row = keys ? h('div', { class: 'keys touch-keys' }, keys.map((k) => h('button', { type: 'button', class: 'key', 'aria-label': k === '−' ? 'minus' : k, onclick: () => insertAt(inp, k) }, k))) : null;
    return { el: h('div', {}, inp, row, hint ? h('div', { class: 'hint' }, hint) : null), value: () => inp.value, set: (v) => { inp.value = v == null ? '' : String(v); } };
  };

  B.mcq = B.multi = function (ex) {
    const multi = ex.type === 'multi';
    const name = 'q-' + ex.id;
    const inputs = ex.options.map((o, i) => h('input', { type: multi ? 'checkbox' : 'radio', name, value: i }));
    // display order is shuffled deterministically per exercise; values keep the original index
    const order = ex.shuffle === false ? ex.options.map((_, i) => i) : shuffle(ex.options.map((_, i) => i), seedOf(ex.id) + (ex.seed || 0));
    const el = h('div', { class: 'opts' }, order.map((i) => h('label', { class: 'opt' }, inputs[i], h('span', { class: 'md' }, ex.options[i].text))));
    return {
      el,
      value: () => inputs.filter((x) => x.checked).map((x) => +x.value),
      set: (v) => { const want = (Array.isArray(v) ? v : []).map(Number); inputs.forEach((x, i) => { x.checked = want.includes(i); }); },
      mark(r) { const want = (ex.key.correct || []); inputs.forEach((x, i) => x.parentElement.classList.toggle('should', r.ok && want.includes(i))); },
    };
  };

  B.true_false = function (ex) {
    const name = 'q-' + ex.id;
    const t = h('input', { type: 'radio', name, value: 'true' }), f = h('input', { type: 'radio', name, value: 'false' });
    return {
      el: h('div', { class: 'opts inline' }, h('label', { class: 'opt' }, t, ' To\'g\'ri'), h('label', { class: 'opt' }, f, ' Noto\'g\'ri')),
      value: () => (t.checked ? true : f.checked ? false : null),
      set: (v) => { t.checked = v === true; f.checked = v === false; },
    };
  };

  // the iPhone decimal keyboard has no minus sign: it is offered as a button
  B.numeric = () => textBox({ inputmode: 'decimal', class: 'short' }, null, ['−']);
  B.set_input = () => textBox({ class: 'formula', placeholder: '{1, 2, 3}' }, 'To‘plamni figurali qavsda yozing: {1, 2, 3}, bo‘sh to‘plam — ∅ yoki {}, juftlik — (1, a).', ['{', '}', ',', '(', ')', '∅']);
  B.control_code = () => textBox({ class: 'short' });
  B.bitwise = function (ex) {
    const inp = h('input', { type: 'text', ...NO_FIX, inputmode: 'numeric', class: 'mono', placeholder: ex.x.replace(/[01]/g, '_') });
    return { el: h('div', {}, h('pre', { class: 'bits' }, `  ${ex.x}\n${ex.op.padEnd(2)}${ex.y}`), inp), value: () => inp.value, set: (v) => { inp.value = v == null ? '' : String(v); } };
  };
  B.base_input = (ex) => textBox({ class: 'mono', placeholder: `(…)${subscript(ex.key.base)}` }, ex.key.base === 16 ? 'Raqamlar: 0–9, A–F. Bo‘sh joy qo‘yish mumkin.' : `Faqat 0 … ${ex.key.base - 1} raqamlari. Bo‘sh joy qo‘yish mumkin.`);
  function subscript(n) { return String(n).replace(/\d/g, (c) => '₀₁₂₃₄₅₆₇₈₉'[+c]); }
  B.list_input = () => textBox({ class: 'mono', placeholder: '1, 2, 3' }, 'Sonlarni tartib bilan vergul bilan ajratib yozing.');
  B.tree_input = () => textBox({ class: 'mono', placeholder: '((. .) .)' }, '„.” — bitta uch, (T₁ T₂) — ildiz va ikki qism-daraxt. Masalan: (. .) — 3 ta uch.', ['(', ')', '.']);
  B.wff_input = (ex) => textBox({ class: 'formula', placeholder: ex.key.kind === 'arith' ? '((x + 3) * y)' : '((p ∧ q) → r)' }, ex.key.kind === 'arith'
    ? 'Har bir amalni qavsga oling: (F + G). Amallar: + - * / ^ (↑).'
    : 'Har bir amalni qavsga oling: (¬E), (E ∧ F). Klaviaturada: ~ yoki ! (¬), & (∧), | (∨), -> (→), <-> (↔).', ex.key.kind === 'arith' ? ['(', ')', '+', '-', '*', '/', '^'] : ['¬', '∧', '∨', '→', '↔', '(', ')']);
  B.factor_input = () => textBox({ class: 'mono', placeholder: '2^3·5·7' }, 'Ko‘paytuvchilarni · yoki * bilan ajrating, darajani ^ bilan yozing: 2^3·5·7.', ['^', '·']);

  B.formula_input = B.parenthesize = function (ex, ctx) {
    let val = '';
    const fi = formulaInput('', (v) => { val = v; }, (ex.type === 'formula_input' && ex.key.dialect) || ctx.dialect);
    return { el: fi.el, value: () => val, set: (v) => { val = v == null ? '' : String(v); fi.input.value = val; } };
  };

  B.assignment_value = function (ex) {
    const name = 'q-' + ex.id;
    const btn = (v, label) => h('label', { class: 'opt' }, h('input', { type: 'radio', name, value: v }), ' ' + label);
    const el = h('div', { class: 'opts inline' }, btn('T', 'T (1)'), btn('F', 'F (0)'));
    return { el, value() { const c = el.querySelector('input:checked'); return c ? c.value : null; }, set(v) { el.querySelectorAll('input').forEach((x) => { x.checked = x.value === v; }); } };
  };

  B.assignment = function (ex, ctx) {
    const env = {};
    const fixed = ex.key.fixed || {};
    const row = h('div', { class: 'assign' });
    const btns = {};
    const show = (v) => { btns[v].textContent = env[v] === null ? `${v} = ?` : `${v} = ${ctx.dialect === 'boolean' ? (env[v] ? 1 : 0) : L.tv(env[v])}`; };
    ex.variables.forEach((v) => {
      if (v in fixed) { row.append(h('span', { class: 'var fixed' }, `${v} = ${fixed[v]}`)); return; }
      env[v] = null;
      const b = h('button', { type: 'button', class: 'var' }, `${v} = ?`);
      btns[v] = b;
      b.onclick = () => { env[v] = env[v] === null ? true : !env[v]; show(v); };
      row.append(b);
    });
    return { el: h('div', {}, row, h('div', { class: 'hint' }, 'Qiymatni almashtirish uchun bosing.')), value: () => Object.assign({}, env),
      set: (val) => { Object.keys(btns).forEach((v) => { env[v] = val && typeof val[v] === 'boolean' ? val[v] : null; show(v); }); } };
  };

  B.truth_table = function (ex, ctx) {
    const k = ex.key, bits = ctx.dialect === 'boolean';
    const table = h('table', { class: 'tt' });
    table.append(h('tr', {}, k.variables.map((v) => h('th', {}, v)), k.columns.map((c) => h('th', {}, c.label))));
    const cells = [];
    k.rows.forEach((r) => {
      const tr = h('tr', {}, r.map((x) => h('td', { class: 'given' }, bits ? (x === 'T' ? '1' : '0') : x)));
      k.columns.forEach(() => {
        const b = h('button', { type: 'button', class: 'cell' }, '·');
        b.dataset.v = '';
        b.onclick = () => { b.dataset.v = b.dataset.v === 'T' ? 'F' : 'T'; b.textContent = bits ? (b.dataset.v === 'T' ? '1' : '0') : b.dataset.v; b.classList.remove('bad'); };
        cells.push(b);
        tr.append(h('td', {}, b));
      });
      table.append(tr);
    });
    return {
      el: h('div', { class: 'scroll' }, table, h('div', { class: 'hint' }, 'Katakni bosib qiymatni tanlang.')),
      value: () => cells.map((b) => b.dataset.v),
      set: (v) => { cells.forEach((b, i) => { const x = Array.isArray(v) && (v[i] === 'T' || v[i] === 'F') ? v[i] : ''; b.dataset.v = x; b.textContent = x ? (bits ? (x === 'T' ? '1' : '0') : x) : '·'; }); },
      mark(r) { cells.forEach((b, i) => b.classList.toggle('bad', (r.wrong || []).includes(i))); },
    };
  };

  B.classify = function (ex) {
    const sels = ex.items.map(() => h('select', {}, h('option', { value: '' }, '—'), ex.categories.map((c) => h('option', { value: c }, c))));
    return {
      el: h('table', { class: 'classify' }, ex.items.map((it, i) => h('tr', {}, h('td', { class: 'md' }, it.text), h('td', {}, sels[i])))),
      value: () => sels.map((s) => s.value),
      set: (v) => { sels.forEach((s, i) => { s.value = Array.isArray(v) && ex.categories.includes(v[i]) ? v[i] : ''; }); },
      mark(r) { sels.forEach((s, i) => s.classList.toggle('bad', (r.wrong || []).includes(i))); },
    };
  };

  B.order_steps = function (ex) {
    const order = shuffle(ex.steps.map((_, i) => i), seedOf(ex.id) + (ex.seed || 0));
    const list = h('ol', { class: 'order' });
    const draw = () => {
      list.replaceChildren(...order.map((si, pos) => h('li', { 'data-si': si },
        h('span', { class: 'md' }, ex.steps[si].text || ('$' + (ex.steps[si].latex || ex.steps[si].expr) + '$')),
        h('span', { class: 'mv' },
          h('button', { type: 'button', disabled: pos === 0 ? 'disabled' : null, onclick: () => { [order[pos - 1], order[pos]] = [order[pos], order[pos - 1]]; draw(); } }, '↑'),
          h('button', { type: 'button', disabled: pos === order.length - 1 ? 'disabled' : null, onclick: () => { [order[pos + 1], order[pos]] = [order[pos], order[pos + 1]]; draw(); } }, '↓')))));
      if (root.renderMath) root.renderMath(list);
    };
    draw();
    return { el: list, value: () => order.slice(),
      set: (v) => { const n = ex.steps.length; if (Array.isArray(v) && v.length === n && new Set(v.map(Number)).size === n && v.every((x) => Number(x) >= 0 && Number(x) < n)) { order.splice(0, n, ...v.map(Number)); draw(); } } };
  };

  B.equivalence_chain = function (ex, ctx) {
    // Student writes intermediate steps; each consecutive pair must be equivalent and the last must be the target.
    const steps = ex.key.steps, start = steps[0], target = steps[steps.length - 1];
    const box = h('div', { class: 'chain' });
    const lines = [];
    const add = (v = '') => { const fi = formulaInput(v, () => {}, ctx.dialect); lines.push(fi.input); box.insertBefore(h('div', { class: 'chain-step' }, '≡ ', fi.el), addBtn); };
    const addBtn = h('button', { type: 'button', class: 'secondary', onclick: () => add() }, '+ qadam');
    box.append(h('div', { class: 'chain-step given' }, start), addBtn, h('div', { class: 'chain-step given' }, '≡ ' + target));
    add();
    return { el: box, value: () => lines.map((l) => l.value),
      set: (v) => { (Array.isArray(v) ? v : []).forEach((x, i) => { if (i < lines.length) lines[i].value = String(x); else add(String(x)); }); } };
  };

  B.project = function (ex) {
    const ta = h('textarea', { rows: 5, placeholder: 'Qoralama yoki havola (o\'qituvchi tekshiradi)' });
    return { el: h('div', { class: 'project' }, h('div', { class: 'hint' }, 'Baholash mezonlari:'), h('ul', {}, (ex.rubric || []).map((r) => h('li', {}, r))), ta), value: () => ta.value, set: (v) => { ta.value = v == null ? '' : String(v); } };
  };

  const LEVELS = { identify: 'Aniqlash', apply: 'Qo\'llash', solve: 'Yechish', error_analysis: 'Xatoni tahlil qilish', transfer: 'Ko\'chirish' };

  // what the student entered, for the proctoring report (values only, no key)
  function rawAnswer(card) {
    return [...card.querySelectorAll('input,select,textarea,button[data-v]')].map((x) => {
      if (x.tagName === 'BUTTON') return x.textContent;
      if (x.type === 'radio' || x.type === 'checkbox') return x.checked ? (x.closest('label') || x).textContent.trim() : null;
      return x.value;
    }).filter((v) => v !== null && v !== '');
  }

  function render(el, ex, ctx) {
    const builder = B[ex.type];
    const head = h('div', { class: 'ex-head' }, h('span', { class: 'badge lvl-' + ex.level }, LEVELS[ex.level] || ex.level), h('span', { class: 'ex-id' }, ex.id));
    const prompt = h('div', { class: 'md prompt' }, ex.prompt);
    const fig = ex.circuit && root.Components ? h('div', { class: 'diagram' }, root.Components.circuitDiagram(ex.circuit, null)) : null;
    if (!builder) { el.append(h('div', { class: 'card ex' }, head, prompt, h('div', { class: 'msg warn' }, `"${ex.type}" turi uchun vidjet yo'q.`))); return; }
    const w = builder(ex, ctx);
    const fb = h('div', { class: 'feedback' });
    const btn = h('button', { type: 'button' }, ctx.exam ? 'Javobni saqlash' : 'Tekshirish');
    // server-graded exam: the last value the server confirmed. Editing it afterwards shows
    // "not saved" until it is saved again (TECH-08).
    let savedSnap = null;
    const snap = () => { try { return JSON.stringify(w.value()); } catch (e) { return null; } };
    const showSaved = (msg) => {
      card.classList.add('saved'); card.classList.remove('dirty');
      fb.className = 'feedback info';
      fb.replaceChildren(h('div', {}, msg || 'Javob saqlandi. Testni topshirgunga qadar o\'zgartirishingiz mumkin.'));
      if (ctx.onDirty) ctx.onDirty(ex.id, false);
    };
    const checkDirty = () => {
      if (savedSnap === null) return;
      const dirty = snap() !== savedSnap;
      if (dirty === card.classList.contains('dirty')) return;
      card.classList.toggle('dirty', dirty); card.classList.toggle('saved', !dirty);
      if (dirty) { fb.className = 'feedback warn'; fb.replaceChildren(h('div', {}, 'Javob o\'zgardi, lekin hali saqlanmagan. “Javobni saqlash” ni bosing — aks holda avvalgi javob hisoblanadi.')); }
      else showSaved();
      if (ctx.onDirty) ctx.onDirty(ex.id, dirty);
    };
    btn.onclick = async () => {
      const value = w.value();
      if (ctx.exam && ctx.onAnswer) {
        // server-graded exam: the browser has no key, it only sends the answer
        btn.disabled = true;
        fb.className = 'feedback info'; fb.textContent = 'Saqlanmoqda…';
        const sent = JSON.stringify(value);
        try {
          const r = await ctx.onAnswer(ex.id, value, rawAnswer(card));
          if (!r) { fb.className = 'feedback warn'; fb.textContent = 'Avval javobni to\'liq kiriting.'; return; }
          if (r.saved === false) {
            // the server could not read the answer: it is NOT saved (an earlier saved answer stays)
            fb.className = 'feedback warn'; fb.replaceChildren(h('div', {}, 'Javob saqlanmadi: ' + (r.msg || 'yozuv formati noto\'g\'ri') + ' Tuzatib, qayta saqlang.'));
            if (savedSnap !== null) { card.classList.add('dirty'); card.classList.remove('saved'); }
            if (ctx.onDirty) ctx.onDirty(ex.id, true);
            return;
          }
          savedSnap = sent;
          showSaved();
          if (r.msg && /^Sintaksis/.test(r.msg)) fb.append(h('div', { class: 'detail' }, r.msg));
          checkDirty(); // edited while it was being sent
        } catch (e) { fb.className = 'feedback bad'; fb.textContent = 'Javob saqlanmadi: ' + e.message + '. Qayta bosing.'; }
        finally { btn.disabled = false; }
        return;
      }
      const r = G.grade(ex, value, ctx.dialect);
      if (!r) { fb.className = 'feedback warn'; fb.textContent = 'Avval javobni to\'liq kiriting.'; return; }
      if (ctx.exam && r.format) { fb.className = 'feedback warn'; fb.textContent = 'Javob saqlanmadi: ' + r.msg; return; }
      if (ctx.exam) {
        // exam mode: never reveal correctness; keep the raw answer for the teacher's report
        fb.className = 'feedback info';
        fb.replaceChildren(h('div', {}, 'Javob saqlandi. Testni topshirgunga qadar o\'zgartirishingiz mumkin.'));
        if (r.msg && /^Sintaksis/.test(r.msg)) fb.append(h('div', { class: 'detail' }, r.msg));
        card.classList.add('saved');
        if (ctx.onResult) ctx.onResult(ex.id, r.manual ? null : r.ok, rawAnswer(card));
        return;
      }
      if (w.mark) w.mark(r);
      fb.className = 'feedback ' + (r.manual ? 'info' : r.ok ? 'ok' : 'bad');
      fb.replaceChildren(h('div', { class: 'md' }, r.manual ? 'Loyiha o\'qituvchi tomonidan baholanadi.' : r.ok ? ex.feedback.correct : ex.feedback.incorrect));
      if (r.msg) fb.append(h('div', { class: 'detail' }, r.msg));
      if (ctx.renderMath) ctx.renderMath(fb);
      if (!r.manual && ctx.onResult) ctx.onResult(ex.id, r.ok);
    };
    const card = h('div', { class: 'card ex', id: ex.id }, head, prompt, fig, w.el, h('div', { class: 'actions' }, btn), fb);
    if (ctx.exam && ctx.onAnswer) {
      const later = () => setTimeout(checkDirty, 0); // after the widget's own handler has run
      ['input', 'change', 'click', 'keyup'].forEach((t) => card.addEventListener(t, later));
      if (ctx.initial !== undefined && w.set) {
        try { w.set(ctx.initial); } catch (e) { /* unexpected shape: leave the widget empty */ }
        savedSnap = snap();
        showSaved('Avval saqlangan javobingiz ko\'rsatilmoqda. Testni topshirgunga qadar o\'zgartirishingiz mumkin.');
      } else if (ctx.initial !== undefined) {
        fb.className = 'feedback info'; fb.textContent = 'Bu savolga avval saqlangan javob bor.'; card.classList.add('saved');
      }
    }
    el.append(card);
    if (ctx.renderMath) ctx.renderMath(card);
  }

  root.Exercises = { render, BUILDERS: B, LEVELS, rawAnswer };
})(typeof self !== 'undefined' ? self : this);
