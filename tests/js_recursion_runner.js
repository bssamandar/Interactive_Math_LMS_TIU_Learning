// Reads [{fn, ...inputs}] JSON on stdin, prints what lms/js/recursion.js computes.
global.NumExpr = require('../lms/js/numexpr.js');
const R = require('../lms/js/recursion.js');
let buf = '';
process.stdin.on('data', (d) => (buf += d)).on('end', () => {
  const out = JSON.parse(buf).map((it) => {
    try {
      if (it.fn === 'merge_full') return R.merge(it.a, it.b);
      if (it.fn === 'mergesort_full') return R.mergesort(it.list);
      if (it.fn === 'wff_full') return R.wff(it.text, it.kind);
      if (it.fn === 'bsearch_full') return R.bsearch(it.x, it.list);
      return R.run(it.fn, it);
    } catch (e) { return { error: e instanceof R.RecError ? 'error' : String(e) }; }
  });
  process.stdout.write(JSON.stringify(out));
});
