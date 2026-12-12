"""Algorithms of module 10, exactly as the lecture's pseudocode runs them (1-indexed positions).

Mirror: lms/js/algos.js (parity: tests/test_algos_parity.py). Every function returns plain JSON
data so that a widget trace and a build-time key can be compared item by item.

  max_trace(a)            1-Algoritm: max := a1; for i := 2..n: if max < a_i then max := a_i
  linear_search(x, a)     2-Algoritm
  binary_search(x, a)     3-Algoritm: while i < j: m := ⌊(i + j)/2⌋; x > a_m ? i := m + 1 : j := m
  bubble_sort(a)          4-Algoritm (all n − 1 passes, as in the pseudocode)
  insertion_sort(a)       5-Algoritm (linear search for the place from the left)
  string_match(t, p)      6-Algoritm (shifts s = 0..n − m)
  change(coins, n)        7-Algoritm (cashier, greedy) and optimal_change (fewest coins, by DP)
  schedule(talks, rule)   ochko'z rejalashtirish: earliest_end (8-Algoritm), earliest_start, shortest
"""
from __future__ import annotations

from itertools import combinations
from typing import Dict, List, Sequence


class AlgoError(ValueError):
    pass


def _nums(a: Sequence) -> List:
    if not isinstance(a, (list, tuple)) or not a:
        raise AlgoError("ro'yxat bo'sh bo'lmasin")
    return list(a)


def max_trace(a: Sequence) -> Dict:
    a = _nums(a)
    mx, trace, updates, comps = a[0], [a[0]], 0, 0
    for i in range(1, len(a)):
        comps += 1
        if mx < a[i]:
            mx = a[i]
            updates += 1
        trace.append(mx)
    return {"result": mx, "updates": updates, "comparisons": comps, "trace": trace}


def linear_search(x, a: Sequence) -> Dict:
    a = _nums(a)
    i, comps = 1, 0
    while i <= len(a):
        comps += 1
        if x == a[i - 1]:
            break
        i += 1
    return {"location": i if i <= len(a) else 0, "comparisons": comps}


def binary_search(x, a: Sequence) -> Dict:
    a = _nums(a)
    if any(a[k] >= a[k + 1] for k in range(len(a) - 1)):
        raise AlgoError("binar qidiruv uchun ro'yxat qat'iy o'sish tartibida bo'lsin")
    i, j, mids, steps = 1, len(a), [], []
    while i < j:
        m = (i + j) // 2
        mids.append(m)
        go_right = x > a[m - 1]
        steps.append({"i": i, "j": j, "m": m, "am": a[m - 1], "right": go_right})
        if go_right:
            i = m + 1
        else:
            j = m
    return {"location": i if x == a[i - 1] else 0, "mids": mids, "steps": steps, "comparisons": len(mids) + 1}


def inversions(a: Sequence) -> int:
    a = list(a)
    return sum(1 for p in range(len(a)) for q in range(p + 1, len(a)) if a[p] > a[q])


def bubble_sort(a: Sequence) -> Dict:
    a = _nums(a)
    n, comps, swaps, passes, swaps_per_pass = len(a), 0, 0, [], []
    for i in range(1, n):
        sw = 0
        for j in range(0, n - i):
            comps += 1
            if a[j] > a[j + 1]:
                a[j], a[j + 1] = a[j + 1], a[j]
                sw += 1
        swaps += sw
        swaps_per_pass.append(sw)
        passes.append(list(a))
    return {"result": a, "comparisons": comps, "swaps": swaps, "passes": passes, "swaps_per_pass": swaps_per_pass}


def insertion_sort(a: Sequence) -> Dict:
    a = _nums(a)
    steps, comps, places = [], 0, []
    for j in range(1, len(a)):
        i = 0
        while True:
            comps += 1
            if a[j] > a[i]:
                i += 1
            else:
                break
        m = a[j]
        for k in range(0, j - i):
            a[j - k] = a[j - k - 1]
        a[i] = m
        places.append(i + 1)
        steps.append(list(a))
    return {"result": a, "comparisons": comps, "steps": steps, "places": places}


def string_match(t: str, p: str) -> Dict:
    if not p or len(p) > len(t):
        raise AlgoError("andoza bo'sh bo'lmasin va matndan uzun bo'lmasin")
    n, m, shifts, comps, rows = len(t), len(p), [], 0, []
    for s in range(0, n - m + 1):
        j = 1
        while j <= m:
            comps += 1
            if t[s + j - 1] != p[j - 1]:
                break
            j += 1
        rows.append({"s": s, "matched": j - 1, "ok": j > m})
        if j > m:
            shifts.append(s)
    return {"shifts": shifts, "comparisons": comps, "rows": rows}


def _coins(coins: Sequence[int]) -> List[int]:
    c = [int(x) for x in coins]
    if not c or any(x <= 0 for x in c) or len(set(c)) != len(c):
        raise AlgoError("tanga nominallari har xil musbat butun sonlar bo'lsin")
    return sorted(c, reverse=True)


def change(coins: Sequence[int], n: int) -> Dict:
    c, n0 = _coins(coins), int(n)
    d, rest = [], n0
    for ci in c:
        k = rest // ci
        d.append(k)
        rest -= k * ci
    return {"coins": c, "counts": d, "total": sum(d), "rest": rest, "paid": n0 - rest}


def optimal_change(coins: Sequence[int], n: int) -> Dict:
    """Fewest coins for exactly n (None if impossible), by dynamic programming."""
    c, n = _coins(coins), int(n)
    best = [0] + [None] * n
    how = [None] * (n + 1)
    for v in range(1, n + 1):
        for ci in c:
            if ci <= v and best[v - ci] is not None and (best[v] is None or best[v - ci] + 1 < best[v]):
                best[v], how[v] = best[v - ci] + 1, ci
    if best[n] is None:
        return {"coins": c, "counts": None, "total": None}
    counts = {ci: 0 for ci in c}
    v = n
    while v:
        counts[how[v]] += 1
        v -= how[v]
    return {"coins": c, "counts": [counts[ci] for ci in c], "total": best[n]}


def greedy_fails(coins: Sequence[int], upto: int) -> List[int]:
    """Amounts 1..upto where the cashier's algorithm uses more coins than necessary (or fails)."""
    out = []
    for v in range(1, int(upto) + 1):
        g, o = change(coins, v), optimal_change(coins, v)
        if o["total"] is not None and (g["rest"] or g["total"] > o["total"]):
            out.append(v)
    return out


RULES = ("earliest_end", "earliest_start", "shortest")


def _talks(talks):
    out = []
    for t in talks:
        s, e = float(t["s"]), float(t["e"])
        if e <= s:
            raise AlgoError(f"{t.get('name')}: tugash vaqti boshlanishdan keyin bo'lsin")
        out.append({"name": str(t["name"]), "s": s, "e": e})
    return out


def schedule(talks, rule: str = "earliest_end") -> List[str]:
    """Greedy: repeatedly take, by `rule`, a talk compatible with the chosen ones (touching ends allowed)."""
    if rule not in RULES:
        raise AlgoError(f"noma'lum mezon: {rule}")
    ts = _talks(talks)
    key = {"earliest_end": lambda t: (t["e"], t["s"]), "earliest_start": lambda t: (t["s"], t["e"]),
           "shortest": lambda t: (t["e"] - t["s"], t["s"])}[rule]
    chosen = []
    for t in sorted(ts, key=key):
        if all(t["e"] <= u["s"] or u["e"] <= t["s"] for u in chosen):
            chosen.append(t)
    return [t["name"] for t in sorted(chosen, key=lambda t: t["s"])]


def max_compatible(talks) -> int:
    ts = _talks(talks)
    for r in range(len(ts), 0, -1):
        for sub in combinations(ts, r):
            if all(a["e"] <= b["s"] or b["e"] <= a["s"] for a, b in combinations(sub, 2)):
                return r
    return 0


def run(algo: str, chk: Dict) -> Dict:
    """Dispatch used by the exercise checks: chk carries the inputs of `algo`."""
    if algo == "max":
        return max_trace(chk["list"])
    if algo == "linear":
        return linear_search(chk["x"], chk["list"])
    if algo == "binary":
        return binary_search(chk["x"], chk["list"])
    if algo == "bubble":
        r = bubble_sort(chk["list"])
        return {**r, "inversions": inversions(chk["list"])}
    if algo == "insertion":
        return insertion_sort(chk["list"])
    if algo == "match":
        return string_match(chk["text"], chk["pattern"])
    if algo == "change":
        g, o = change(chk["coins"], chk["n"]), optimal_change(chk["coins"], chk["n"])
        return {**g, "optimal": o["total"]}
    if algo == "schedule":
        ch = schedule(chk["talks"], chk.get("rule", "earliest_end"))
        return {"chosen": ch, "count": len(ch), "optimal": max_compatible(chk["talks"])}
    raise AlgoError(f"noma'lum algoritm: {algo}")
