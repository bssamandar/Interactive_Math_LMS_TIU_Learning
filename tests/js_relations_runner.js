// Reads [{fn, ...inputs}] JSON on stdin, prints what lms/js/relations.js computes.
global.NumExpr = require('../lms/js/numexpr.js');
const R = require('../lms/js/relations.js');
let buf = '';
process.stdin.on('data', (d) => (buf += d)).on('end', () => {
  const out = JSON.parse(buf).map((it) => {
    try {
      return R.run(it.fn, it);
    } catch (e) { return { error: e instanceof R.RelError ? 'error' : String(e) }; }
  });
  process.stdout.write(JSON.stringify(out));
});
