// Reads [{algo, ...inputs}] JSON on stdin, prints what lms/js/algos.js computes.
const A = require('../lms/js/algos.js');
let buf = '';
process.stdin.on('data', (d) => (buf += d)).on('end', () => {
  const out = JSON.parse(buf).map((it) => {
    try {
      if (it.algo === 'greedy_fails') return A.greedyFails(it.coins, it.upto);
      return A.run(it.algo, it);
    } catch (e) { return { error: e instanceof A.AlgoError ? 'error' : String(e) }; }
  });
  process.stdout.write(JSON.stringify(out));
});
