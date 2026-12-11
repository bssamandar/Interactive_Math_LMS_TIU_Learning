// Reads [{f, env?, ident?, vars?}] JSON on stdin, prints what lms/js/sets.js computes.
const S = require('../lms/js/sets.js');
let buf = '';
process.stdin.on('data', (d) => (buf += d)).on('end', () => {
  const out = JSON.parse(buf).map(({ f, env, ident, vars }) => {
    try {
      if (ident) return { ident: S.identical(f, ident) };
      const r = { val: S.show(S.value(f, env || {})) };
      if (vars) r.regions = S.regions(f, vars);
      return r;
    } catch (e) { return { error: e instanceof S.SetError ? 'error' : String(e) }; }
  });
  process.stdout.write(JSON.stringify(out));
});
