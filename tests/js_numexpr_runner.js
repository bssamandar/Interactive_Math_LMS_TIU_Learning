// Reads [{f, env?}] JSON on stdin, prints what lms/js/numexpr.js computes.
const N = require('../lms/js/numexpr.js');
let buf = '';
process.stdin.on('data', (d) => (buf += d)).on('end', () => {
  const out = JSON.parse(buf).map(({ f, env }) => {
    try {
      const r = { free: N.freeVars(f) };
      if (env) r.val = N.value(f, env);
      return r;
    } catch (e) { return { error: e instanceof N.NumError ? 'error' : String(e) }; }
  });
  process.stdout.write(JSON.stringify(out));
});
