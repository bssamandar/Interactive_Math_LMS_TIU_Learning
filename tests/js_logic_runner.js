// Reads [{f, dialect}] JSON on stdin, prints [{str, vars, col}] computed by lms/js/logic.js.
const L = require('../lms/js/logic.js');
let buf = '';
process.stdin.on('data', (d) => (buf += d)).on('end', () => {
  const out = JSON.parse(buf).map(({ f, dialect }) => {
    try {
      const vars = L.variables(f, dialect);
      const order = dialect === 'boolean' ? 'binary' : 'textbook';
      return { str: L.toStr(f, false, dialect), full: L.toStr(f, true, dialect), vars, col: L.column(f, vars, dialect, order).map((b) => (b ? 1 : 0)) };
    } catch (e) { return { error: true }; }
  });
  process.stdout.write(JSON.stringify(out));
});
