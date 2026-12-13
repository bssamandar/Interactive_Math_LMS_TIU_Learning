// The answer stored in an item's own key, in the form Grading.grade expects.
// Used to self-check imported tests and by tests/js_grading_runner.js.
const G = require('../../lms/js/grading.js');

function correctValue(ex, dialect) {
  const k = ex.key || {};
  switch (ex.type) {
    case 'mcq': case 'multi': return k.correct;
    case 'true_false': case 'assignment_value': return k.answer;
    case 'list_input': return k.answer.join(', ');
    case 'classify': return k.answers;
    case 'order_steps': return k.order;
    case 'parenthesize': return k.structure;
    case 'truth_table': { const c = []; k.rows.forEach((_, i) => k.columns.forEach((col) => c.push(col.values[i]))); return c; }
    case 'equivalence_chain': return k.steps.slice(1, -1).length ? k.steps.slice(1, -1) : [k.steps[k.steps.length - 1]];
    case 'tree_input': case 'wff_input': return k.example;
    case 'formula_input': return k.dialect === 'predicate' ? (k.example || ex.answer) : k.answer;
    case 'factor_input': return k.answer || ex.answer;
    case 'assignment': {
      const free = ex.variables.filter((v) => !(v in (k.fixed || {})));
      for (let m = 0; m < 1 << free.length; m++) {
        const env = {}; free.forEach((v, i) => { env[v] = !!(m >> i & 1); });
        if (G.grade(ex, env, dialect || ex._dialect).ok) return env;
      }
      return {};
    }
    case 'project': return '';
    default: return String(k.answer);
  }
}

module.exports = { correctValue };
