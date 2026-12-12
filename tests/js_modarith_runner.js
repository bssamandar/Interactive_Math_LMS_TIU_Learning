// Reads [{fn, ...inputs}] JSON on stdin, prints what lms/js/modarith.js computes.
const M = require('../lms/js/modarith.js');
let buf = '';
process.stdin.on('data', (d) => (buf += d)).on('end', () => {
  const out = JSON.parse(buf).map((it) => {
    try {
      if (it.fn === 'power_from_cycle') return { value: M.powerFromCycle(it.a, it.k, it.m) };
      return M.run(it.fn, it);
    } catch (e) { return { error: e instanceof M.ModError ? 'error' : String(e) }; }
  });
  process.stdout.write(JSON.stringify(out));
});
