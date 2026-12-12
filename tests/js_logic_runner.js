// Reads [{f, dialect}] JSON on stdin, prints [{str, vars, col}] computed by lms/js/logic.js.
const L = require('../lms/js/logic.js');
let buf = '';
process.stdin.on('data', (d) => (buf += d)).on('end', () => {
  const out = JSON.parse(buf).map(({ f, dialect }) => {
    try {
      const vars = L.variables(f, dialect);
      const order = dialect === 'boolean' ? 'binary' : 'textbook';
      return { str: L.toStr(f, false, dialect), full: L.toStr(f, true, dialect), vars, col: L.column(f, vars, dialect, order).map((b) => (b ? 1 : 0)), lits: L.literalCount(f, dialect),
        dnf: dialect === 'boolean' ? L.normalFormProblem(f, vars, 'minterm_sum', dialect) === null : null,
        sop: dialect === 'boolean' ? L.normalFormProblem(f, vars, 'sop', dialect) === null : null,
        min: dialect === 'boolean' && vars.length >= 1 && vars.length <= 4 ? (({ primes, essential, covers }) => ({ primes, essential, covers }))(L.minimalSop(f, vars, dialect)) : null };
    } catch (e) { return { error: true }; }
  });
  process.stdout.write(JSON.stringify(out));
});
