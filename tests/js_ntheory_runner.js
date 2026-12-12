// Reads [{fn, ...inputs}] JSON on stdin, prints what lms/js/ntheory.js computes.
const N = require('../lms/js/ntheory.js');
let buf = '';
process.stdin.on('data', (d) => (buf += d)).on('end', () => {
  const out = JSON.parse(buf).map((it) => {
    try {
      if (it.fn === 'groups') return { value: N.groups(it.s, it.k) };
      if (it.fn === 'sieve_full') return N.sieve(it.n);
      if (it.fn === 'bezout_full') return N.bezout(it.a, it.b);
      if (it.fn === 'modexp_full') return N.modexp(it.b, it.n, it.m);
      if (it.fn === 'bin_add_full') return N.binAdd(it.x, it.y);
      return N.run(it.fn, it);
    } catch (e) { return { error: e instanceof N.NTError ? 'error' : String(e) }; }
  });
  process.stdout.write(JSON.stringify(out));
});
