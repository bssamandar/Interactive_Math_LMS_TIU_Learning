// Reads [{f, domain?, defs?}] JSON on stdin, prints what lms/js/predlogic.js computes.
const P = require('../lms/js/predlogic.js');
let buf = '';
process.stdin.on('data', (d) => (buf += d)).on('end', () => {
  const out = JSON.parse(buf).map(({ f, domain, defs }) => {
    try {
      const r = { str: P.toStr(f), sig: P.signature(f), free: P.freeVars(f) };
      if (!r.free.length) r.fp = P.fingerprint(f);
      if (domain) r.val = P.value(f, domain, defs || {});
      return r;
    } catch (e) { return { error: e instanceof P.PredSyntaxError ? 'syntax' : String(e) }; }
  });
  process.stdout.write(JSON.stringify(out));
});
