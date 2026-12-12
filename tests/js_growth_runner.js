// Reads [{op, ...}] JSON on stdin, prints what lms/js/growth.js computes.
const G = require('../lms/js/growth.js');
let buf = '';
process.stdin.on('data', (d) => (buf += d)).on('end', () => {
  const out = JSON.parse(buf).map((it) => {
    try {
      if (it.op === 'lval') return G.lval(it.f, it.x);
      if (it.op === 'witness') return G.witnessHolds(it.f, it.g, it.C, it.k, it.rel).holds;
      if (it.op === 'relation') return G.relation(it.f, it.g);
      if (it.op === 'min_power') return G.minPower(it.f);
      return 'bad op';
    } catch (e) { return { error: e instanceof G.GrowthError ? 'error' : String(e) }; }
  });
  process.stdout.write(JSON.stringify(out));
});
