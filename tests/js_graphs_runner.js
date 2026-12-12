// Reads [{fn, ...inputs}] JSON on stdin, prints what lms/js/graphs.js computes.
const R = require('../lms/js/graphs.js');
let buf = '';
process.stdin.on('data', (d) => (buf += d)).on('end', () => {
  const out = JSON.parse(buf).map((it) => {
    try {
      return R.run(it.fn, it);
    } catch (e) { return { error: e instanceof R.GraphError ? 'error' : String(e) }; }
  });
  process.stdout.write(JSON.stringify(out));
});
