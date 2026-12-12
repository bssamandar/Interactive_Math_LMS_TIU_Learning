"""Integer representations, binary arithmetic, primes and gcd (module 12).

Mirrored by lms/js/ntheory.js (parity-tested in tests/test_ntheory_parity.py), so a widget in the
browser and the build-time checker always compute the same values.

Digit strings use 0-9 and A-Z (base 2 … 36); spaces, thin spaces and "_" are ignored, letters may be
lower case.  All integers must stay below 2^53 (the browser's exact range), except modexp, which works
with exact big integers on both sides.

  to_base(n, b)          {digits, steps: [{q, r}]}      n >= 0, the lecture's algorithm 1 (repeated div/mod)
  from_base(s, b)        the value of (s)_b
  convert(s, b_from, b_to)   digit string in the other base
  groups(s, k)           a bit string cut into blocks of k bits from the right (left block zero-padded)
  add_base(x, y, b) / mul_base(x, y, b)     sum / product of two digit strings, written in base b
  bin_add(x, y)          {sum, carries, steps: [{j, a, b, c_in, s, c_out}]}   algorithm 2
  bin_mul(x, y)          {product, partials: [c_j], shifts}                    algorithm 3
  modexp(b, n, m)        {value, bits, steps: [{i, a, x, power}], mults}       algorithm 5
  is_prime(n)            n > 1 with no divisor in 2 … sqrt(n)
  trial(n)               {prime, limit, tried: [primes p <= sqrt n tried in order], divisor}
  factor(n)              {factors: [[p, e], …], text "2^3·11·23", omega, big_omega}
  sieve(n)               {primes, rounds: [{p, crossed: […]}]}   crossing starts at p^2, stops when p^2 > n
  prime_pi(n)            number of primes <= n
  gcd(a, b), lcm(a, b)
  euclid(a, b)           {value, rows: [{x, y, q, r}], divisions}   x = y q + r, the lecture's table
  bezout(a, b)           {value, s, t, rows: [{j, r, q, s, t}]}      extended Euclid: s a + t b = gcd
  pairwise_coprime(xs)
  phi(n)                 Euler's phi
  goldbach(n)            {pairs: [[p, q], …] with p <= q, count}
  mersenne(p)            {value: 2^p - 1, prime}
  poly41(n)              {value: n^2 - n + 41, prime}
  bits(n)                number of binary digits of n >= 1
"""
import re
from typing import Dict, List

DIG = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ"
LIMIT = 2 ** 53


class NTError(ValueError):
    pass


def _int(x, name="son") -> int:
    if isinstance(x, bool):
        raise NTError(f"{name} butun son bo'lishi kerak")
    if isinstance(x, int):
        v = x
    elif isinstance(x, float) and x.is_integer():
        v = int(x)
    elif isinstance(x, str) and re.fullmatch(r"[+-]?\d+", x.strip().replace("−", "-").replace(" ", "")):
        v = int(x.strip().replace("−", "-").replace(" ", ""))
    else:
        raise NTError(f"{name} butun son bo'lishi kerak: {x!r}")
    if abs(v) >= LIMIT:
        raise NTError(f"{name} juda katta")
    return v


def _nonneg(x, name="son") -> int:
    v = _int(x, name)
    if v < 0:
        raise NTError(f"{name} manfiy bo'lmasligi kerak")
    return v


def _pos(x, name="son") -> int:
    v = _int(x, name)
    if v <= 0:
        raise NTError(f"{name} musbat bo'lishi kerak")
    return v


def _base(b) -> int:
    b = _int(b, "asos")
    if not 2 <= b <= 36:
        raise NTError("asos 2 … 36 oralig'ida bo'lishi kerak")
    return b


def clean(s) -> str:
    s = str(s).upper()
    for ch in "   _\t":
        s = s.replace(ch, "")
    return s


def from_base(s, b) -> int:
    b = _base(b)
    s = clean(s)
    if not s:
        raise NTError("raqamlar yo'q")
    v = 0
    for ch in s:
        d = DIG.find(ch)
        if d < 0 or d >= b:
            raise NTError(f"{ch!r} — {b} asosli raqam emas")
        v = v * b + d
        if v >= LIMIT:
            raise NTError("son juda katta")
    return v


def to_base(n, b) -> Dict:
    n, b = _nonneg(n), _base(b)
    if n == 0:
        return {"digits": "0", "steps": []}
    steps, q, out = [], n, []
    while q != 0:
        steps.append({"q": q // b, "r": q % b})
        out.append(DIG[q % b])
        q //= b
    return {"digits": "".join(reversed(out)), "steps": steps}


def convert(s, b_from, b_to) -> str:
    return to_base(from_base(s, b_from), b_to)["digits"]


def groups(s, k) -> List[str]:
    s, k = clean(s), _pos(k, "blok")
    if not s or any(ch not in "01" for ch in s):
        raise NTError("bitlar satri 0 va 1 dan iborat bo'lishi kerak")
    pad = (-len(s)) % k
    s = "0" * pad + s
    return [s[i:i + k] for i in range(0, len(s), k)]


def add_base(x, y, b) -> str:
    return to_base(from_base(x, b) + from_base(y, b), b)["digits"]


def mul_base(x, y, b) -> str:
    p = from_base(x, b) * from_base(y, b)
    if p >= LIMIT:
        raise NTError("ko'paytma juda katta")
    return to_base(p, b)["digits"]


def _bits(s) -> str:
    s = clean(s)
    if not s or any(ch not in "01" for ch in s):
        raise NTError("ikkilik son 0 va 1 dan iborat bo'lishi kerak")
    if len(s) > 48:
        raise NTError("ko'pi bilan 48 bit")
    return s


def bin_add(x, y) -> Dict:
    x, y = _bits(x), _bits(y)
    n = max(len(x), len(y))
    x, y = x.zfill(n), y.zfill(n)
    c, steps, s = 0, [], []
    for j in range(n):
        a, bb = int(x[n - 1 - j]), int(y[n - 1 - j])
        d = (a + bb + c) // 2
        sj = a + bb + c - 2 * d
        steps.append({"j": j, "a": a, "b": bb, "c_in": c, "s": sj, "c_out": d})
        s.append(str(sj))
        c = d
    s.append(str(c))
    total = "".join(reversed(s)).lstrip("0") or "0"
    return {"sum": total, "carries": sum(st["c_out"] for st in steps), "steps": steps}


def bin_mul(x, y) -> Dict:
    x, y = _bits(x), _bits(y)
    partials, shifts = [], 0
    for j in range(len(y)):
        if y[len(y) - 1 - j] == "1":
            partials.append((x + "0" * j).lstrip("0") or "0")
            shifts += j
        else:
            partials.append("0")
    p = 0
    for c in partials:
        p += int(c, 2)
    if p >= LIMIT:
        raise NTError("ko'paytma juda katta")
    return {"product": bin(p)[2:], "partials": partials, "shifts": shifts}


def modexp(b, n, m) -> Dict:
    b, n, m = _int(b, "asos"), _nonneg(n, "daraja"), _pos(m, "modul")
    bits = bin(n)[2:] if n else "0"
    x, power, steps, mults = 1 % m, b % m, [], 0
    for i, a in enumerate(reversed(bits)):
        if a == "1":
            x = (x * power) % m
            mults += 1
        steps.append({"i": i, "a": int(a), "x": x, "power": power})
        power = (power * power) % m
        mults += 1
    return {"value": x, "bits": bits, "steps": steps, "mults": mults}


def is_prime(n) -> bool:
    n = _int(n)
    if n < 2:
        return False
    if n % 2 == 0:
        return n == 2
    d = 3
    while d * d <= n:
        if n % d == 0:
            return False
        d += 2
    return True


def _isqrt(n: int) -> int:
    r = int(n ** 0.5)
    while r * r > n:
        r -= 1
    while (r + 1) * (r + 1) <= n:
        r += 1
    return r


def trial(n) -> Dict:
    n = _int(n)
    if n < 2:
        raise NTError("n > 1 bo'lishi kerak")
    if n > 10 ** 12:
        raise NTError("n juda katta (≤ 10^12)")
    lim = _isqrt(n)
    tried, divisor = [], None
    for p in range(2, lim + 1):
        if is_prime(p):
            tried.append(p)
            if n % p == 0:
                divisor = p
                break
    return {"prime": divisor is None, "limit": lim, "tried": tried, "divisor": divisor}


def factor(n) -> Dict:
    n = _int(n)
    if n < 2:
        raise NTError("n > 1 bo'lishi kerak")
    if n > 10 ** 12:
        raise NTError("n juda katta (≤ 10^12)")
    out, m, p = [], n, 2
    while p * p <= m:
        e = 0
        while m % p == 0:
            m //= p
            e += 1
        if e:
            out.append([p, e])
        p += 1 if p == 2 else 2
    if m > 1:
        out.append([m, 1])
    text = "·".join(f"{p}^{e}" if e > 1 else str(p) for p, e in out)
    return {"factors": out, "text": text, "omega": len(out), "big_omega": sum(e for _, e in out)}


def sieve(n) -> Dict:
    n = _int(n)
    if not 2 <= n <= 10000:
        raise NTError("n: 2 … 10000")
    alive = [True] * (n + 1)
    alive[0] = alive[1] = False
    rounds, p = [], 2
    while p * p <= n:
        if alive[p]:
            crossed = [k for k in range(p * p, n + 1, p) if alive[k]]
            for k in crossed:
                alive[k] = False
            rounds.append({"p": p, "crossed": crossed})
        p += 1
    return {"primes": [k for k in range(n + 1) if alive[k]], "rounds": rounds}


def prime_pi(n) -> int:
    n = _int(n)
    return 0 if n < 2 else len(sieve(n)["primes"])


def gcd(a, b) -> int:
    a, b = abs(_int(a)), abs(_int(b))
    if a == 0 and b == 0:
        raise NTError("gcd(0, 0) aniqlanmagan")
    while b:
        a, b = b, a % b
    return a


def lcm(a, b) -> int:
    a, b = _pos(a, "a"), _pos(b, "b")
    v = a // gcd(a, b) * b
    if v >= LIMIT:
        raise NTError("son juda katta")
    return v


def euclid(a, b) -> Dict:
    """The lecture's table: start with x = max, y = min (MISOL 16 divides 662 by 414)."""
    a, b = _nonneg(a, "a"), _nonneg(b, "b")
    if a == 0 and b == 0:
        raise NTError("gcd(0, 0) aniqlanmagan")
    x, y = max(a, b), min(a, b)
    rows = []
    while y != 0:
        rows.append({"x": x, "y": y, "q": x // y, "r": x % y})
        x, y = y, x % y
    return {"value": x, "rows": rows, "divisions": len(rows)}


def bezout(a, b) -> Dict:
    """Extended Euclid in the lecture's order (a first, then b): s_0 = 1, s_1 = 0, t_0 = 0, t_1 = 1,
    s_j = s_{j-2} - q_{j-1} s_{j-1}; the result satisfies s a + t b = gcd(a, b)."""
    a, b = _nonneg(a, "a"), _nonneg(b, "b")
    if a == 0 and b == 0:
        raise NTError("gcd(0, 0) aniqlanmagan")
    r = [a, b]
    s, t, q = [1, 0], [0, 1], []
    while r[-1] != 0:
        q.append(r[-2] // r[-1])
        r.append(r[-2] % r[-1])
        s.append(s[-2] - q[-1] * s[-1])
        t.append(t[-2] - q[-1] * t[-1])
    n = len(r) - 2                      # r[n] is the last non-zero remainder
    rows = [{"j": j, "r": r[j], "q": q[j] if j < len(q) else None, "s": s[j], "t": t[j]} for j in range(n + 1)]
    return {"value": r[n], "s": s[n], "t": t[n], "rows": rows}


def pairwise_coprime(xs) -> bool:
    xs = [_int(x) for x in xs]
    return all(gcd(xs[i], xs[j]) == 1 for i in range(len(xs)) for j in range(i + 1, len(xs)))


def phi(n) -> int:
    n = _pos(n, "n")
    if n == 1:
        return 1
    v = n
    for p, _ in factor(n)["factors"]:
        v = v // p * (p - 1)
    return v


def goldbach(n) -> Dict:
    n = _int(n)
    if n < 4 or n % 2 or n > 100000:
        raise NTError("n: 4 … 100000 oralig'idagi juft son")
    pairs = [[p, n - p] for p in range(2, n // 2 + 1) if is_prime(p) and is_prime(n - p)]
    return {"pairs": pairs, "count": len(pairs)}


def mersenne(p) -> Dict:
    p = _int(p)
    if not 1 <= p <= 52:
        raise NTError("p: 1 … 52")
    v = 2 ** p - 1
    return {"value": v, "prime": is_prime(v) if v < 10 ** 12 else None}


def poly41(n) -> Dict:
    n = _int(n)
    v = n * n - n + 41
    return {"value": v, "prime": is_prime(v)}


def bits(n) -> int:
    return len(to_base(_pos(n, "n"), 2)["digits"])


def run(fn: str, chk: Dict):
    """Dispatch used by the exercise checker: returns a dict of named results."""
    g = chk.get
    if fn == "to_base":
        r = to_base(g("n"), g("b"))
        return {"value": r["digits"], "steps": len(r["steps"]), "digits": len(r["digits"])}
    if fn == "from_base":
        return {"value": from_base(g("s"), g("b"))}
    if fn == "convert":
        return {"value": convert(g("s"), g("from"), g("to"))}
    if fn == "add_base":
        return {"value": add_base(g("x"), g("y"), g("b"))}
    if fn == "mul_base":
        return {"value": mul_base(g("x"), g("y"), g("b"))}
    if fn == "bin_add":
        r = bin_add(g("x"), g("y"))
        return {"value": r["sum"], "carries": r["carries"], "c_out": [st["c_out"] for st in r["steps"]]}
    if fn == "bin_mul":
        r = bin_mul(g("x"), g("y"))
        return {"value": r["product"], "shifts": r["shifts"], "partials": r["partials"]}
    if fn == "modexp":
        r = modexp(g("b"), g("n"), g("m"))
        return {"value": r["value"], "bits": r["bits"], "mults": r["mults"],
                "x": [st["x"] for st in r["steps"]], "power": [st["power"] for st in r["steps"]]}
    if fn == "is_prime":
        return {"value": is_prime(g("n"))}
    if fn == "trial":
        r = trial(g("n"))
        return {"value": r["prime"], "limit": r["limit"], "divisor": r["divisor"], "tried": len(r["tried"]),
                "max_tried": r["tried"][-1] if r["tried"] else None}
    if fn == "factor":
        r = factor(g("n"))
        return {"value": r["text"], "omega": r["omega"], "big_omega": r["big_omega"],
                "primes": [p for p, _ in r["factors"]], "largest": r["factors"][-1][0]}
    if fn == "sieve":
        r = sieve(g("n"))
        return {"members": r["primes"], "count": len(r["primes"]), "rounds": len(r["rounds"]),
                "last_p": r["rounds"][-1]["p"] if r["rounds"] else None}
    if fn == "prime_pi":
        return {"value": prime_pi(g("n"))}
    if fn == "gcd":
        return {"value": gcd(g("a"), g("b"))}
    if fn == "lcm":
        return {"value": lcm(g("a"), g("b"))}
    if fn == "euclid":
        r = euclid(g("a"), g("b"))
        return {"value": r["value"], "divisions": r["divisions"], "q": [x["q"] for x in r["rows"]],
                "r": [x["r"] for x in r["rows"]]}
    if fn == "bezout":
        r = bezout(g("a"), g("b"))
        return {"value": r["value"], "s": r["s"], "t": r["t"]}
    if fn == "pairwise_coprime":
        return {"value": pairwise_coprime(g("xs"))}
    if fn == "phi":
        return {"value": phi(g("n"))}
    if fn == "goldbach":
        r = goldbach(g("n"))
        return {"value": r["count"], "count": r["count"], "pairs": r["pairs"]}
    if fn == "mersenne":
        return mersenne(g("p"))
    if fn == "poly41":
        return poly41(g("n"))
    if fn == "bits":
        return {"value": bits(g("n"))}
    raise NTError(f"unknown function {fn}")
