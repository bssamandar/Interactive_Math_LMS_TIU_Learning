"""Divisibility and modular arithmetic (module 11: division, congruences, Z_m).

Mirrored by lms/js/modarith.js (parity-tested in tests/test_modarith_parity.py), so a widget in the
browser and the build-time checker always compute the same values.

All inputs are integers.  The modulus / divisor d (or m) must be positive, as in the lecture
(a div d, a mod d are defined for d > 0; the remainder always satisfies 0 <= r < d).

  divmod_(a, d)            {q, r}: a = d*q + r, 0 <= r < d          (q = floor(a/d))
  trunc(a, d)              {q, r}: quotient rounded toward zero (the % of C, C++, Java, JavaScript)
  divides(a, b)            a | b  (a != 0)
  count_multiples(n, d)    how many of 1..n are divisible by d  (= floor(n/d), 0 for n < 1)
  congruent(a, b, m)       a = b (mod m)
  residue_class(a, m, lo, hi)  the members of [a]_m in lo..hi
  clock(start, delta, m)   (start + delta) mod m
  powmod(a, k, m)          a^k mod m (k >= 0)
  power_cycle(a, m)        a^1, a^2, ... mod m until a value repeats: {powers, pre, period}
  table(m, op)             the +_m or *_m table of Z_m (op "+" or "*")
  add_inverse(a, m)        (m - a) mod m
  mul_inverse(a, m)        x in Z_m with a*x = 1 (mod m), or None
  units(m), zero_divisors(m)
  solve_linear(a, b, m)    all x in Z_m with a*x = b (mod m)
  isbn10_check(d9)         the check digit x10 (10 is written X) of nine digits
  isbn10_valid(s)          sum i*x_i = 0 (mod 11) for a 10-character ISBN (X allowed last)
  weekday(start, days)     (start + days) mod 7, days numbered Du = 0, …, Ya = 6
"""
from typing import Dict, List, Optional

WEEKDAYS = ["dushanba", "seshanba", "chorshanba", "payshanba", "juma", "shanba", "yakshanba"]


class ModError(ValueError):
    pass


def _int(x, name="son") -> int:
    if isinstance(x, bool):
        raise ModError(f"{name} butun son bo'lishi kerak")
    if isinstance(x, int):
        return x
    if isinstance(x, float) and x.is_integer():
        return int(x)
    if isinstance(x, str):
        s = x.strip().replace("−", "-").replace(" ", "")
        try:
            return int(s)
        except ValueError:
            pass
    raise ModError(f"{name} butun son bo'lishi kerak: {x!r}")


def _pos(m, name="modul") -> int:
    m = _int(m, name)
    if m <= 0:
        raise ModError(f"{name} musbat butun son bo'lishi kerak")
    return m


def divmod_(a, d) -> Dict:
    a, d = _int(a), _pos(d, "bo'luvchi")
    q, r = a // d, a % d          # Python floors: exactly the lecture's div and mod for d > 0
    return {"q": q, "r": r}


def trunc(a, d) -> Dict:
    a, d = _int(a), _int(d, "bo'luvchi")
    if d == 0:
        raise ModError("nolga bo'lib bo'lmaydi")
    q = abs(a) // abs(d)
    if (a < 0) != (d < 0):
        q = -q
    return {"q": q, "r": a - d * q}


def divides(a, b) -> bool:
    a, b = _int(a), _int(b)
    if a == 0:
        raise ModError("a | b da a ≠ 0 bo'lishi kerak")
    return b % a == 0


def count_multiples(n, d) -> int:
    n, d = _int(n), _pos(d, "d")
    return n // d if n >= 1 else 0


def congruent(a, b, m) -> bool:
    return (_int(a) - _int(b)) % _pos(m) == 0


def residue_class(a, m, lo, hi) -> List[int]:
    a, m, lo, hi = _int(a), _pos(m), _int(lo), _int(hi)
    if hi - lo > 100000:
        raise ModError("oraliq juda katta")
    first = lo + ((a - lo) % m)
    return list(range(first, hi + 1, m))


def clock(start, delta, m) -> int:
    return (_int(start) + _int(delta)) % _pos(m)


def powmod(a, k, m) -> int:
    a, k, m = _int(a), _int(k, "daraja"), _pos(m)
    if k < 0:
        raise ModError("daraja manfiy bo'lmasligi kerak")
    return pow(a, k, m)


def power_cycle(a, m) -> Dict:
    """a^1, a^2, … mod m up to (not including) the first repeated value.
    pre = number of powers before the cycle, period = cycle length; a^k (k >= 1) is
    powers[k-1] for k <= pre, else powers[pre + (k - 1 - pre) % period]."""
    a, m = _int(a), _pos(m)
    if m > 100000:
        raise ModError("modul juda katta")
    seen, powers, x = {}, [], a % m
    while x not in seen:
        seen[x] = len(powers)
        powers.append(x)
        x = (x * a) % m
    pre = seen[x]
    return {"powers": powers, "pre": pre, "period": len(powers) - pre}


def power_from_cycle(a, k, m) -> int:
    k = _int(k, "daraja")
    if k == 0:
        return 1 % _pos(m)
    c = power_cycle(a, m)
    if k <= c["pre"]:
        return c["powers"][k - 1]
    return c["powers"][c["pre"] + (k - 1 - c["pre"]) % c["period"]]


def table(m, op) -> List[List[int]]:
    m = _pos(m)
    if m > 40:
        raise ModError("jadval uchun m ≤ 40")
    if op not in ("+", "*"):
        raise ModError("amal + yoki * bo'lishi kerak")
    return [[(i + j) % m if op == "+" else (i * j) % m for j in range(m)] for i in range(m)]


def add_inverse(a, m) -> int:
    m = _pos(m)
    return (-_int(a)) % m


def mul_inverse(a, m) -> Optional[int]:
    a, m = _int(a) % _pos(m), _pos(m)
    for x in range(m):
        if (a * x) % m == 1 % m:
            return x
    return None


def units(m) -> List[int]:
    m = _pos(m)
    return [a for a in range(m) if mul_inverse(a, m) is not None]


def zero_divisors(m) -> List[int]:
    m = _pos(m)
    return [a for a in range(1, m) if any((a * b) % m == 0 for b in range(1, m))]


def solve_linear(a, b, m) -> List[int]:
    a, b, m = _int(a), _int(b), _pos(m)
    if m > 100000:
        raise ModError("modul juda katta")
    return [x for x in range(m) if (a * x - b) % m == 0]


def _digits(s, n) -> List[int]:
    if isinstance(s, (list, tuple)):
        ds = [10 if str(c).upper() == "X" else _int(c, "raqam") for c in s]
    else:
        t = "".join(ch for ch in str(s) if ch.isdigit() or ch in "xX")
        ds = [10 if ch in "xX" else int(ch) for ch in t]
    if len(ds) != n:
        raise ModError(f"{n} ta raqam kerak (berilgan: {len(ds)})")
    if any(not 0 <= x <= 9 for x in ds[: n - 1 if n == 10 else n]) or (n == 10 and not 0 <= ds[9] <= 10):
        raise ModError("raqamlar 0…9 (oxirgisi X = 10 bo'lishi mumkin)")
    return ds


def isbn10_check(d9) -> int:
    ds = _digits(d9, 9)
    # sum_{i=1}^{10} i x_i = 0 (mod 11) and 10 = -1 (mod 11) give x10 = sum_{i=1}^{9} i x_i mod 11
    return sum((i + 1) * x for i, x in enumerate(ds)) % 11


def isbn10_sum(s) -> int:
    ds = _digits(s, 10)
    return sum((i + 1) * x for i, x in enumerate(ds))


def isbn10_valid(s) -> bool:
    return isbn10_sum(s) % 11 == 0


def weekday(start, days) -> int:
    return (_int(start) + _int(days)) % 7


def run(fn: str, chk: Dict):
    """Dispatch used by the exercise checker: returns a dict of named results."""
    g = chk.get
    if fn == "divmod":
        return divmod_(g("a"), g("d"))
    if fn == "trunc":
        return trunc(g("a"), g("d"))
    if fn == "divides":
        return {"value": divides(g("a"), g("b"))}
    if fn == "count_multiples":
        return {"value": count_multiples(g("n"), g("d"))}
    if fn == "congruent":
        return {"value": congruent(g("a"), g("b"), g("m"))}
    if fn == "residue_class":
        cls = residue_class(g("a"), g("m"), g("lo"), g("hi"))
        return {"members": cls, "count": len(cls)}
    if fn == "clock":
        return {"value": clock(g("start"), g("delta"), g("m"))}
    if fn == "powmod":
        return {"value": powmod(g("a"), g("k"), g("m"))}
    if fn == "power_cycle":
        return power_cycle(g("a"), g("m"))
    if fn == "table":
        t = table(g("m"), g("op"))
        return {"table": t, "value": t[_int(g("i", 0)) % len(t)][_int(g("j", 0)) % len(t)]}
    if fn == "add_inverse":
        return {"value": add_inverse(g("a"), g("m"))}
    if fn == "mul_inverse":
        return {"value": mul_inverse(g("a"), g("m"))}
    if fn == "units":
        u = units(g("m"))
        return {"members": u, "count": len(u)}
    if fn == "zero_divisors":
        z = zero_divisors(g("m"))
        return {"members": z, "count": len(z)}
    if fn == "solve_linear":
        s = solve_linear(g("a"), g("b"), g("m"))
        return {"members": s, "count": len(s)}
    if fn == "isbn10_check":
        return {"value": isbn10_check(g("digits"))}
    if fn == "isbn10_valid":
        return {"value": isbn10_valid(g("digits")), "sum": isbn10_sum(g("digits"))}
    if fn == "weekday":
        return {"value": weekday(g("start"), g("days"))}
    raise ModError(f"unknown function {fn}")
