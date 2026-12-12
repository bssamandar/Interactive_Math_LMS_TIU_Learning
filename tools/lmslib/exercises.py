"""Answer keys and mathematical validation for exercises and assessment items.

Every key that can be derived from mathematics is RECOMPUTED here from the item
definition (formula, variables, bit strings ...). An authored key is accepted only if it
agrees with the engine; otherwise a validation error is produced. This is the
"dasturiy validatsiya" step of the pipeline.
"""
from __future__ import annotations

from typing import Dict, List, Tuple

from . import logic as L
from . import predlogic as P
from . import numexpr as NX
from . import sets as ST
from . import funcs as FN
from . import algos as AL
from . import growth as GR
from . import modarith as MA
from . import ntheory as NT
from . import recursion as RC
from . import relations as RL
from . import graphs as GH

# mod*/nt*/rc*/rl* check kinds: the same shapes, dispatched to modarith (module 11), ntheory (module 12),
# recursion (module 13), relations (module 14) or graphs (module 15)
_RUN = {"mod": MA.run, "nt": NT.run, "rc": RC.run, "rl": RL.run, "gr": GH.run}

TV = {"T": True, "F": False, True: True, False: False, 1: True, 0: False, "1": True, "0": False}


def _env(d: Dict) -> Dict[str, bool]:
    return {k: TV[v] if not isinstance(v, bool) else v for k, v in d.items()}


def _ops(node: L.Node) -> set:
    out = set()

    def walk(n):
        if n.op not in ("var", "const"):
            out.add(n.op)
        for c in n.args:
            walk(c)

    walk(node)
    return out


def build_key(ex: Dict, dialect: str = "logic") -> Tuple[Dict, List[str]]:
    """Return (key, errors) for one exercise / assessment item."""
    t = ex["type"]
    errs: List[str] = []
    key: Dict = {}
    try:
        if t == "truth_table":
            f = L.parse(ex["formula"], dialect)
            vs = ex.get("variables") or L.variables(f)
            tt = L.truth_table(f, vs, dialect, order=ex.get("row_order", "textbook"))
            cols = [{"label": c, "values": [L.tv(r["columns"][i]) for r in tt["rows"]]} for i, c in enumerate(tt["columns"])]
            for extra in ex.get("extra_columns", []):
                cols.insert(len(cols) - 1, {"label": L.to_str(extra, dialect=dialect), "values": [L.tv(v) for v in L.column(extra, vs, dialect)]})
            key = {"variables": vs, "rows": [[L.tv(r["env"][v]) for v in vs] for r in tt["rows"]], "columns": cols}
        elif t == "parenthesize":
            if not L.same_structure(ex["formula"], ex["answer"], dialect):
                errs.append(f"parenthesize: answer {ex['answer']!r} is not the precedence reading of {ex['formula']!r}")
            key = {"structure": L.to_str(ex["formula"], full_parens=True, dialect=dialect), "match": "structure"}
        elif t == "formula_input" and (ex.get("dialect") or dialect) == "predicate":
            key, errs = _pred_formula_key(ex)
        elif t == "formula_input":
            ans = L.parse(ex["answer"], dialect)
            allowed = set(ex.get("variables", []))
            if allowed and not set(L.variables(ans)) <= allowed:
                errs.append("formula_input: answer uses variables outside `variables`")
            vs0 = ex.get("variables") or L.variables(ans)
            dc = sorted(set(ex.get("dont_care", [])))
            care = [i for i in range(2 ** len(vs0)) if (2 ** len(vs0) - 1 - i) not in dc]   # textbook row index
            if isinstance(ex.get("formula"), str):
                ca, cf = L.column(ans, vs0, dialect), L.column(ex["formula"], vs0, dialect)
                if any(ca[i] != cf[i] for i in care):
                    errs.append(f"formula_input: answer {ex['answer']!r} is not equivalent to the given {ex['formula']!r}")
            if ex.get("minimal"):
                if not isinstance(ex.get("formula"), str):
                    errs.append("formula_input: minimal needs `formula`")
                else:
                    ms = L.minimal_sop(ex["formula"], vs0, dialect, dc)
                    if L.literal_count(ans) != ms["min_literals"]:
                        errs.append(f"formula_input: reference answer has {L.literal_count(ans)} literals, minimum is {ms['min_literals']} ({ms['expressions'][0]})")
                    ex = dict(ex, form="sop", max_literals=ms["min_literals"])
            if ex.get("circuit") and not L.equivalent(circuit_output(ex["circuit"], ex.get("circuit_output")), to_logic(ex["answer"], dialect)):
                errs.append(f"formula_input: answer {ex['answer']!r} is not what the circuit computes")
            forbid = set(ex.get("forbid_ops", []))
            if forbid & _ops(ans):
                errs.append(f"formula_input: reference answer uses forbidden operators {forbid & _ops(ans)}")
            if isinstance(ex.get("dual_of"), str) and not L.equivalent(L.dual(ex["dual_of"], dialect), ans, dialect):
                errs.append(f"formula_input: answer {ex['answer']!r} is not equivalent to the dual of {ex['dual_of']!r}")
            vs = ex.get("variables") or L.variables(ans)
            if ex.get("form"):
                prob = L.normal_form_problem(ans, vs, ex["form"], dialect)
                if prob:
                    errs.append(f"formula_input: reference answer is not of form {ex['form']}: {prob}")
            if ex.get("max_literals") is not None and L.literal_count(ans) > ex["max_literals"]:
                errs.append(f"formula_input: reference answer has more than max_literals={ex['max_literals']} literals")
            key = {"answer": L.to_str(ans, dialect=dialect), "match": ex.get("match", "equivalent"), "forbid_ops": sorted(forbid),
                   "column": [L.tv(v) for v in L.column(ans, vs, dialect)], "variables": vs}
            if ex.get("form"):
                key["form"] = ex["form"]
            if ex.get("max_literals") is not None:
                key["max_literals"] = ex["max_literals"]
            if dc:
                key["dont_care_rows"] = [2 ** len(vs) - 1 - m for m in dc]
        elif t == "bitwise":
            key = {"answer": L.bitwise(ex["x"], ex["y"], ex["op"])}
            if "answer" in ex and ex["answer"].replace(" ", "") != key["answer"].replace(" ", ""):
                errs.append(f"bitwise: authored answer {ex['answer']} != engine {key['answer']}")
        elif t == "assignment":
            fixed = _env(ex.get("fixed", {}))
            sols = [s for s in L.satisfying_assignments(ex["formulas"], dialect, ex["variables"])
                    if all(s[k] == v for k, v in fixed.items())]
            if not sols:
                errs.append("assignment: no assignment satisfies the formulas — the item is unsolvable")
            if ex.get("expect_unique") and len(sols) != 1:
                errs.append(f"assignment: expected a unique solution, engine found {len(sols)}")
            key = {"solutions": [{k: L.tv(v) for k, v in s.items()} for s in sols], "fixed": {k: L.tv(v) for k, v in fixed.items()}}
        elif t == "assignment_value":
            key = {"answer": L.tv(L.evaluate(ex["formula"], _env(ex["env"]), dialect))}
        elif t == "numeric":
            key = {"answer": ex["answer"]}
            chk = ex.get("check")
            if chk:
                n = L.parse(chk["formula"], dialect) if "formula" in chk else None
                if chk["kind"] == "rows":
                    val = 2 ** len(L.variables(n))
                elif chk["kind"] == "count_true":
                    val = sum(L.column(n, L.variables(n), dialect))
                elif chk["kind"] == "queens_solutions":
                    val = len(queens_solutions(int(chk["n"])))
                elif chk["kind"] == "queens_q2_clauses":
                    k = int(chk["n"]); val = k * k * (k - 1) // 2
                elif chk["kind"] == "value":
                    val = int(L.evaluate(n, _env(chk.get("env", {})), dialect))
                elif chk["kind"] == "bool_function_count":
                    val = 2 ** (2 ** int(chk["n"]))
                elif chk["kind"] == "minterm_count":
                    val = sum(L.column(n, chk.get("variables") or L.variables(n), dialect))
                elif chk["kind"] in ("prime_count", "essential_count", "min_literals", "min_terms"):
                    vs1 = chk.get("variables") or L.variables(n)
                    ms = L.minimal_sop(n, vs1, dialect, chk.get("dont_care", []))
                    val = {"prime_count": len(ms["primes"]), "essential_count": len(ms["essential"]),
                           "min_literals": ms["min_literals"], "min_terms": ms["min_terms"]}[chk["kind"]]
                elif chk["kind"] == "gate_count":
                    val = len(ex["circuit"]["gates"])
                elif chk["kind"] == "circuit_value":
                    val = int(L.evaluate(circuit_output(ex["circuit"], chk.get("output")), _env(chk["env"]), "logic"))
                elif chk["kind"] == "binary_sum":
                    val = int(bin(int(chk["x"], 2) + int(chk["y"], 2))[2:])
                elif chk["kind"] == "pred_counterexample":
                    # the authored answer must make the body false (and lie in the domain, if given)
                    ok = not P.value(chk["formula"], [], chk.get("defs"), {chk["var"]: ex["answer"]})
                    ok = ok and ("domain" not in chk or ex["answer"] in chk["domain"])
                    val = ex["answer"] if ok else f"not a counterexample of {chk['formula']}"
                elif chk["kind"] == "pred_count":
                    import itertools
                    vs_ = chk["var"] if isinstance(chk["var"], list) else [chk["var"]]
                    val = sum(1 for t in itertools.product(chk["domain"], repeat=len(vs_))
                              if P.value(chk["formula"], chk["domain"], chk.get("defs"), dict(zip(vs_, t))))
                elif chk["kind"] == "pred_value":
                    val = int(P.value(chk["formula"], chk["domain"], chk.get("defs")))
                elif chk["kind"] == "num_value":
                    v = NX.value(chk["expr"], chk.get("env"))
                    val = v if not isinstance(v, bool) else f"{chk['expr']} is a claim, not a number"
                elif chk["kind"] == "num_first_false":
                    val = NX.first_false(chk["claim"], chk.get("var", "n"), chk["from"], chk["to"])
                elif chk["kind"] == "num_least_base":
                    val = NX.least_base(chk["claim"], chk.get("var", "n"), chk["from"], chk["to"])
                elif chk["kind"] == "set_card":
                    v = ST.value(chk["expr"], chk.get("env"))
                    val = v if isinstance(v, int) and not isinstance(v, bool) else f"{chk['expr']} is not a number"
                elif chk["kind"] == "rec_term":
                    v = FN.term(chk["rule"], chk["init"], int(chk["k"]), int(chk.get("start", 0)))
                    val = v.numerator if v.denominator == 1 else f"a_{chk['k']} = {v} is not an integer"
                elif chk["kind"] == "fn_count":
                    # number of functions A → B with a property, by brute force over all |B|^|A| maps
                    import itertools
                    A_, B_ = chk["A"], chk["B"]
                    val = sum(1 for vs in itertools.product(B_, repeat=len(A_))
                              if FN.props(A_, B_, dict(zip(A_, vs)))[chk.get("prop", "function")])
                elif chk["kind"] == "algo":
                    # chk: algo (max|linear|binary|bubble|insertion|match|change|schedule), its inputs, field
                    if "list_range" in chk:          # the list 1, 2, …, N
                        chk = {**chk, "list": list(range(1, int(chk["list_range"]) + 1))}
                    v = AL.run(chk["algo"], chk)[chk["field"]]
                    val = v[int(chk["index"])] if "index" in chk else (len(v) if chk.get("len") else v)
                elif chk["kind"] in ("mod", "nt", "rc", "rl", "gr"):
                    # chk: fn (divmod|trunc|…, see modarith.run; to_base|modexp|gcd|…, see ntheory.run), its inputs, field
                    v = _RUN[chk["kind"]](chk["fn"], chk)[chk.get("field", "value")]
                    if isinstance(v, bool):
                        v = f"{chk['fn']} gives a truth value, not a number"
                    val = v[int(chk["index"])] if "index" in chk else (len(v) if chk.get("len") else v)
                elif chk["kind"] == "growth_min_power":
                    val = GR.min_power(chk["f"])
                elif chk["kind"] == "num_count_true":
                    val = sum(NX.holds_range(chk["claim"], chk.get("var", "n"), chk["from"], chk["to"]))
                elif chk["kind"] == "symmetric_count":
                    val = _count_functions(int(chk["n"]), chk["relation"])
                else:
                    val = None
                if val is not None and val != ex["answer"]:
                    errs.append(f"numeric: authored {ex['answer']} != engine {val}")
        elif t in ("mcq", "multi"):
            correct = [i for i, o in enumerate(ex["options"]) if o.get("correct")]
            if t == "mcq" and len(correct) != 1:
                errs.append(f"mcq must have exactly one correct option (has {len(correct)})")
            if t == "multi" and not correct:
                errs.append("multi must have at least one correct option")
            errs += _check_choice(ex, correct, dialect)
            key = {"correct": correct}
        elif t == "true_false":
            key = {"answer": bool(ex["answer"])}
            chk = ex.get("check")
            if chk and chk["kind"] == "pred_value":
                got = P.value(chk["formula"], chk["domain"], chk.get("defs"), chk.get("env"))
                if got != bool(ex["answer"]):
                    errs.append(f"true_false: engine says {got} for {chk['formula']} on {chk['domain']}")
            elif chk and chk["kind"] == "num_claim":
                got = _num_claim(chk["claim"], chk)
                if got != bool(ex["answer"]):
                    errs.append(f"true_false: engine says {got} for {chk['claim']}")
            elif chk and chk["kind"] == "set_claim":
                got = ST.value(chk["claim"], chk.get("env"))
                if got is not bool(ex["answer"]):
                    errs.append(f"true_false: engine says {ST.show(got)} for {chk['claim']}")
            elif chk and chk["kind"] == "fn_prop":
                got = FN.props(chk["A"], chk["B"], chk["map"])[chk["prop"]]
                if got != bool(ex["answer"]):
                    errs.append(f"true_false: engine says {chk['prop']} is {got}")
            elif chk and chk["kind"] == "growth":
                got = growth_claim(chk["f"], chk["g"], chk["rel"])
                if got != bool(ex["answer"]):
                    errs.append(f"true_false: engine says {chk['f']} {chk['rel']} {chk['g']} is {got}")
            elif chk and chk["kind"] == "witness":
                got = GR.witness_holds(chk["f"], chk["g"], chk["C"], chk["k"], chk.get("rel", "O"))["holds"]
                if got != bool(ex["answer"]):
                    errs.append(f"true_false: engine says witnesses C={chk['C']}, k={chk['k']} hold = {got}")
            elif chk and chk["kind"] == "algo_claim":
                got = AL.run(chk["algo"], chk)[chk["field"]] == chk["equals"]
                if got != bool(ex["answer"]):
                    errs.append(f"true_false: engine {chk['field']} = {AL.run(chk['algo'], chk)[chk['field']]}")
            elif chk and chk["kind"] in ("mod_claim", "nt_claim", "rc_claim", "rl_claim", "gr_claim"):
                v = _RUN[chk["kind"][:-6]](chk["fn"], chk)[chk.get("field", "value")]
                got = (v == chk["equals"]) if "equals" in chk else bool(v)
                if got != bool(ex["answer"]):
                    errs.append(f"true_false: engine {chk['fn']} {chk.get('field', 'value')} = {v}")
            elif chk and chk["kind"] == "set_identity":
                got = ST.identical(chk["a"], chk["b"])
                if got != bool(ex["answer"]):
                    errs.append(f"true_false: engine says identity {chk['a']} = {chk['b']} is {got}")
            elif chk and chk["kind"] == "pred_equivalent":
                got = P.equivalent(chk["a"], chk["b"])
                if got != bool(ex["answer"]):
                    errs.append(f"true_false: engine equivalence of {chk['a']} and {chk['b']} is {got}")
        elif t == "classify":
            cats = ex["categories"]
            for it in ex["items"]:
                if it["answer"] not in cats:
                    errs.append(f"classify: answer {it['answer']!r} not among categories")
            key = {"answers": [it["answer"] for it in ex["items"]]}
            chk = ex.get("check")
            if chk and chk["kind"] == "pred_values":
                # items carry `formula` (+ optional `domain`); categories are [true-label, false-label]
                for it in ex["items"]:
                    got = P.value(it["formula"], it.get("domain", chk.get("domain")), chk.get("defs"))
                    want = cats[0] if got else cats[1]
                    if it["answer"] != want:
                        errs.append(f"classify: engine says {want!r} for {it['formula']}")
            elif chk and chk["kind"] == "num_claims":
                for it in ex["items"]:
                    want = cats[0] if _num_claim(it["claim"], {**chk, **{k: it[k] for k in ("env", "var", "from", "to") if k in it}}) else cats[1]
                    if it["answer"] != want:
                        errs.append(f"classify: engine says {want!r} for {it['claim']}")
            elif chk and chk["kind"] in ("rc_items", "rl_items", "gr_items"):
                # items carry the inputs of chk.fn (recursion.run / relations.run; e.g. text for wff, R for props);
                # categories [true, false]
                for it in ex["items"]:
                    c = {**chk, **{k: v for k, v in it.items() if k not in ("text", "answer")}}
                    v = _RUN[chk["kind"][:-6]](chk["fn"], c)[chk.get("field", "value")]
                    got = (v == chk["equals"]) if "equals" in chk else bool(v)
                    want = cats[0] if got else cats[1]
                    if it["answer"] != want:
                        errs.append(f"classify: engine says {want!r} for {it.get('formula', it)}")
            elif chk and chk["kind"] == "set_claims":
                for it in ex["items"]:
                    got = ST.value(it["claim"], it.get("env", chk.get("env")))
                    want = cats[0] if got is True else cats[1]
                    if it["answer"] != want:
                        errs.append(f"classify: engine says {want!r} for {it['claim']}")
            elif chk and chk["kind"] == "fn_props":
                # items carry `prop` and optionally `fn` (a key of chk.fns, default "f"); categories [true, false]
                for it in ex["items"]:
                    fd = chk["fns"][it.get("fn", "f")]
                    want = cats[0] if FN.props(fd["A"], fd["B"], fd["map"])[it["prop"]] else cats[1]
                    if it["answer"] != want:
                        errs.append(f"classify: engine says {want!r} for {it.get('fn', 'f')} {it['prop']}")
            elif chk and chk["kind"] == "growth_items":
                # items carry f, g, rel; categories [true-label, false-label]
                for it in ex["items"]:
                    want = cats[0] if growth_claim(it["f"], it["g"], it.get("rel", chk.get("rel", "O"))) else cats[1]
                    if it["answer"] != want:
                        errs.append(f"classify: engine says {want!r} for {it['f']} vs {it['g']}")
            elif chk and chk["kind"] == "theta_items":
                # items carry f; chk.map: category → g; the answer is the category with f = Θ(g)
                for it in ex["items"]:
                    hits = [c for c in cats if GR.relation(it["f"], chk["map"][c]) == "Theta"]
                    if hits != [it["answer"]]:
                        errs.append(f"classify: engine puts {it['f']} in {hits}, keyed {it['answer']!r}")
            elif chk and chk["kind"] == "set_identity_pairs":
                for it in ex["items"]:
                    want = cats[0] if ST.identical(it["a"], it["b"]) else cats[1]
                    if it["answer"] != want:
                        errs.append(f"classify: engine says {want!r} for {it['a']} = {it['b']}")
            elif chk and chk["kind"] == "pred_equivalence_pairs":
                for it in ex["items"]:
                    want = cats[0] if P.equivalent(it["a"], it["b"]) else cats[1]
                    if it["answer"] != want:
                        errs.append(f"classify: engine says {want!r} for {it['a']} vs {it['b']}")
            elif chk and chk["kind"] == "pred_equivalent_items":
                for it in ex["items"]:
                    want = cats[0] if P.equivalent(it["formula"], chk["target"]) else cats[1]
                    if it["answer"] != want:
                        errs.append(f"classify: engine says {want!r} for {it['formula']} (≡ {chk['target']}?)")
            chk = ex.get("check")
            if chk and chk["kind"] == "formula_kind":
                # categories map to kinds via chk["map"], e.g. {tavtologiya: tautology, ...}
                for it in ex["items"]:
                    got = formula_kind(it["formula"], dialect)
                    if chk["map"][it["answer"]] != got:
                        errs.append(f"classify: {it['formula']!r} is a {got}, keyed {it['answer']!r}")
            if chk and chk["kind"] == "equivalence_pairs":
                for it in ex["items"]:
                    eq = L.equivalent(it["a"], it["b"], dialect)
                    if (it["answer"] == cats[0]) != eq:
                        errs.append(f"classify: {it['a']!r} vs {it['b']!r} equivalent={eq}, keyed {it['answer']!r}")
            if chk and chk["kind"] == "satisfiable_items":
                for it in ex["items"]:
                    sat = L.is_satisfiable([it["formula"]], dialect)
                    if (it["answer"] == cats[0]) != sat:
                        errs.append(f"classify: {it['formula']!r} satisfiable={sat}, keyed {it['answer']!r}")
            if chk and chk["kind"] == "form_items":
                for it in ex["items"]:
                    ok = L.normal_form_problem(it["formula"], chk["variables"], chk["form"], dialect) is None
                    if (it["answer"] == cats[0]) != ok:
                        errs.append(f"classify: {it['formula']!r} has form {chk['form']}={ok}, keyed {it['answer']!r}")
            if chk and chk["kind"] == "implication_rows":
                for it, row in zip(ex["items"], chk["rows"]):
                    v = L.evaluate(chk["formula"], dict(zip(["p", "q"], [TV[x] for x in row])), dialect)
                    if (it["answer"] == cats[0]) != v:
                        errs.append(f"classify: item {it['text']!r} disagrees with the truth table")
        elif t == "order_steps":
            key = {"order": list(range(len(ex["steps"])))}
            if all("expr" in s for s in ex["steps"]):      # proof steps written in words have no formula chain
                errs += check_chain([s["expr"] for s in ex["steps"]], dialect)
            elif all("growth" in s for s in ex["steps"]):  # functions from slowest to fastest growth
                fs = [s["growth"] for s in ex["steps"]]
                bad = [(a, b) for a, b in zip(fs, fs[1:]) if GR.relation(a, b) != "O"]
                if bad:
                    errs.append(f"order_steps: not strictly increasing growth at {bad[0]} ({GR.relation(*bad[0])})")
        elif t == "equivalence_chain":
            errs += check_chain([s["expr"] for s in ex["steps"]], dialect)
            key = {"steps": [s["expr"] for s in ex["steps"]]}
        elif t == "set_input":
            # the student types a set; it is evaluated in the browser by lms/js/sets.js and compared as a value
            env = ex.get("env") or {}
            want = ST.value(ex["answer"], env)
            chk = ex.get("check")
            if chk and chk["kind"] in ("set_value", "fn_image", "rl", "gr"):
                if chk["kind"] == "fn_image":
                    got = ST.value("{" + ", ".join(FN.image(chk["map"], chk.get("S"))) + "}")
                    chk = {**chk, "expr": f"f({chk.get('S', 'A')})"}
                elif chk["kind"] == "gr":
                    # a set of vertices / statements computed by graphs.run (e.g. ancestors, leaves, before)
                    r = GH.run(chk["fn"], chk)[chk.get("field", "value")]
                    got = ST.value(r)
                    chk = {**chk, "expr": f"{chk['fn']} → {r}"}
                elif chk["kind"] == "rl":
                    # a relation (or a partition: field classes/value of classes) computed by relations.run
                    r = RL.run(chk["fn"], chk)[chk.get("field", "value")]
                    got = ST.value("{" + r + "}" if chk["fn"] == "classes" or chk.get("field") == "classes" else r)
                    chk = {**chk, "expr": f"{chk['fn']} → {r}"}
                else:
                    got = ST.value(chk["expr"], chk.get("env", env))
                if got != want:
                    errs.append(f"set_input: authored {ST.show(want)} != engine {ST.show(got)} ({chk['expr']})")
            key = {"answer": ST.show(want), "env": env, "allow_expr": bool(ex.get("allow_expr", False))}
        elif t == "base_input":
            # a digit string in base ex.base; the engine (chk kind nt, a fn whose value is a digit string) must agree
            b = int(ex["base"])
            want = NT.clean(ex["answer"]).lstrip("0") or "0"
            NT.from_base(want, b)
            chk = ex.get("check")
            if chk:
                got = NT.run(chk["fn"], chk)[chk.get("field", "value")]
                if NT.clean(str(got)).lstrip("0") != want:
                    errs.append(f"base_input: authored {want} != engine {got}")
            key = {"answer": want, "base": b}
        elif t == "factor_input":
            # the canonical factorization of ex.n, typed as p^e·q·…; answer = engine text
            f = NT.factor(ex["n"])
            if "answer" in ex and ex["answer"].replace(" ", "").replace("*", "·") != f["text"]:
                errs.append(f"factor_input: authored {ex['answer']} != engine {f['text']}")
            key = {"n": int(ex["n"]), "factors": f["factors"], "answer": f["text"]}
        elif t == "list_input":
            # a list of integers typed as "1, 2, 3" (order matters); a check (kind rc|nt|mod) must agree
            want = [int(x) for x in ex["answer"]]
            chk = ex.get("check")
            if chk and chk["kind"] == "rec_seq":
                # terms a_from … a_to of a recurrence (rule in p = a(n−1), q = a(n−2), n; funcs.sequence)
                st = int(chk.get("start", 0))
                seq = FN.sequence(chk["rule"], chk["init"], st, int(chk["to"]) - st + 1)
                got = [int(x) if x.denominator == 1 else str(x) for x in seq[int(chk["from"]) - st:]]
                if got != want:
                    errs.append(f"list_input: authored {want} != engine {got}")
            elif chk:
                got = _RUN[chk["kind"]](chk["fn"], chk)[chk.get("field", "value")]
                if "slice" in chk:
                    got = got[int(chk["slice"][0]):int(chk["slice"][1])]
                if got != want:
                    errs.append(f"list_input: authored {want} != engine {got}")
            key = {"answer": want}
        elif t == "tree_input":
            # a full binary tree typed as "." / "(T1 T2)"; it must have the properties in ex.require
            # (n, h, leaves, internal); ex.example is an authored solution checked by the engine
            req = {k: int(v) for k, v in ex["require"].items()}
            if not req or set(req) - {"n", "h", "leaves", "internal"}:
                errs.append("tree_input: require uses n, h, leaves, internal")
            got = RC.tree(ex["example"])
            if any(got[k] != v for k, v in req.items()):
                errs.append(f"tree_input: example {ex['example']} gives {got}, required {req}")
            key = {"require": req, "example": ex["example"]}
        elif t == "wff_input":
            # a well-formed formula (kind prop|arith) with the properties in ex.require
            # (steps, depth, left, uses: symbols that must occur); ex.example is checked by the engine
            kind = ex.get("kind", "prop")
            req = dict(ex["require"])
            got = RC.wff(ex["example"], kind)
            if not got["wff"]:
                errs.append(f"wff_input: example {ex['example']} is not well formed: {got['error']}")
            for k, v in req.items():
                if k == "uses":
                    if any(u not in ex["example"] for u in v):
                        errs.append(f"wff_input: example lacks {v}")
                elif got.get(k) != v:
                    errs.append(f"wff_input: example {k} = {got.get(k)}, required {v}")
            key = {"require": req, "kind": kind, "example": ex["example"]}
        elif t == "control_code":
            key = {"answer": ex["answer"]}
        elif t == "project":
            key = {"manual": True}
        else:
            errs.append(f"unknown exercise type {t}")
    except (L.LogicSyntaxError, NX.NumError, ST.SetError, FN.FuncError, AL.AlgoError, GR.GrowthError, MA.ModError, NT.NTError, RC.RecError, RL.RelError, GH.GraphError, KeyError, ValueError) as e:
        errs.append(f"{t}: {e}")
    return key, errs


def circuit_expr(cfg: Dict, node: str) -> str:
    """Logic-dialect formula computed by a gate network at `node`."""
    if node in cfg["inputs"]:
        return node
    g = next(x for x in cfg["gates"] if x["id"] == node)
    ins = [circuit_expr(cfg, i) for i in g["in"]]
    if g["type"] == "NOT":
        return f"¬({ins[0]})"
    if g["type"] == "BUF":
        return ins[0]
    if g["type"] in ("NAND", "NOR"):      # k-input NAND/NOR = complement of the k-input AND/OR
        op = "∧" if g["type"] == "NAND" else "∨"
        return "¬(" + f" {op} ".join(f"({x})" for x in ins) + ")"
    op = {"AND": "∧", "OR": "∨", "XOR": "⊕"}[g["type"]]
    return "(" + f" {op} ".join(f"({x})" for x in ins) + ")"


def circuit_output(cfg: Dict, out: str = None) -> str:
    return circuit_expr(cfg, out or cfg.get("output") or cfg["outputs"][0]["id"])


def to_logic(f: str, dialect: str) -> str:
    return L.to_str(L.parse(f, dialect), dialect="logic")


def check_chain(exprs: List[str], dialect="logic") -> List[str]:
    errs = []
    for a, b in zip(exprs, exprs[1:]):
        if not L.equivalent(a, b, dialect):
            errs.append(f"chain step not equivalent: {a!r} ≢ {b!r}")
    return errs


def _check_choice(ex: Dict, correct: List[int], dialect) -> List[str]:
    chk = ex.get("check")
    if not chk:
        return []
    errs = []
    k = chk["kind"]
    if k == "pred_true_options":
        truth = [i for i, o in enumerate(ex["options"]) if P.value(o["formula"], o.get("domain", chk.get("domain")), o.get("defs", chk.get("defs")))]
        if truth != correct:
            errs.append(f"pred_true_options: engine says {truth}, keyed {correct}")
    elif k == "pred_domain_equiv_options":
        truth = [i for i, o in enumerate(ex["options"]) if P.equivalent_on(o["formula"], chk["target"], chk["domain"])]
        if truth != correct:
            errs.append(f"pred_domain_equiv_options: engine says {truth} (≡ {chk['target']} on {chk['domain']}), keyed {correct}")
    elif k == "num_identity_options":
        truth = [i for i, o in enumerate(ex["options"]) if NX.identical(o["expr"], chk["target"], chk.get("vars"))]
        if truth != correct:
            errs.append(f"num_identity_options: engine says {truth} (= {chk['target']}), keyed {correct}")
    elif k == "rec_closed_options":
        truth = [i for i, o in enumerate(ex["options"]) if FN.closed_matches(chk["rule"], chk["init"], o["closed"], int(chk.get("start", 0)))]
        if truth != correct:
            errs.append(f"rec_closed_options: engine says {truth}, keyed {correct}")
    elif k == "fn_prop_options":
        # options carry `props`: exactly the properties claimed (subset of injective/surjective/bijective),
        # or the single entry "not_function"
        pr = FN.props(chk["A"], chk["B"], chk["map"])
        actual = {"not_function"} if not pr["function"] else {n for n in ("injective", "surjective", "bijective") if pr[n]}
        truth = [i for i, o in enumerate(ex["options"]) if set(o["props"]) == actual]
        if truth != correct:
            errs.append(f"fn_prop_options: engine says {truth} ({sorted(actual)}), keyed {correct}")
    elif k == "algo_options":
        # options carry `value` (number or list); keyed = those equal to the engine's field
        got = AL.run(chk["algo"], chk)[chk["field"]]
        if "index" in chk:
            got = got[int(chk["index"])]
        truth = [i for i, o in enumerate(ex["options"]) if o.get("value") == got]
        if truth != correct:
            errs.append(f"algo_options: engine {chk['field']} = {got}, keyed {correct}")
    elif k in ("mod_options", "nt_options", "rc_options", "rl_options", "gr_options"):
        # options carry `value` (number, list or bool); keyed = those equal to the engine's field.
        # With chk.per_option, each option carries its own inputs (merged over chk) and `value`.
        def _mget(c):
            v = _RUN[k[:-8]](c["fn"], c)[c.get("field", "value")]
            return v[int(c["index"])] if "index" in c else v
        if chk.get("per_option"):
            truth = [i for i, o in enumerate(ex["options"])
                     if _mget({**chk, **{x: y for x, y in o.items() if x not in ("text", "correct", "value")}}) == o.get("value", True)]
        else:
            got = _mget(chk)
            # an option with `member` is right when it belongs to the engine's list (e.g. units of Z_m)
            truth = [i for i, o in enumerate(ex["options"]) if (o["member"] in got if "member" in o else o.get("value") == got)]
        if truth != correct:
            errs.append(f"{k}: engine says {truth}, keyed {correct}")
    elif k == "greedy_counterexample_options":
        # options carry `n`; keyed = amounts where the cashier's algorithm is not optimal for chk.coins
        fails = set(AL.greedy_fails(chk["coins"], max(o["n"] for o in ex["options"])))
        truth = [i for i, o in enumerate(ex["options"]) if o["n"] in fails]
        if truth != correct:
            errs.append(f"greedy_counterexample_options: engine says {truth}, keyed {correct}")
    elif k == "growth_true_options":
        # options carry f, g, rel ∈ {O, Omega, Theta, notO}; keyed = the true claims
        truth = [i for i, o in enumerate(ex["options"]) if growth_claim(o["f"], o["g"], o["rel"])]
        if truth != correct:
            errs.append(f"growth_true_options: engine says {truth}, keyed {correct}")
    elif k == "witness_options":
        # options carry C and k; keyed = the pairs that are witnesses of chk.f = O(chk.g) (or Omega)
        truth = [i for i, o in enumerate(ex["options"]) if GR.witness_holds(chk["f"], chk["g"], o["C"], o["k"], chk.get("rel", "O"))["holds"]]
        if truth != correct:
            errs.append(f"witness_options: engine says {truth}, keyed {correct}")
    elif k == "set_identity_options":
        truth = [i for i, o in enumerate(ex["options"]) if ST.identical(o["expr"], chk["target"])]
        if truth != correct:
            errs.append(f"set_identity_options: engine says {truth} (= {chk['target']}), keyed {correct}")
    elif k == "set_value_options":
        # options carry `set` (a literal); correct = those equal to the value of chk.expr
        want = ST.value(chk["expr"], chk.get("env"))
        truth = [i for i, o in enumerate(ex["options"]) if ST.value(o["set"], chk.get("env")) == want]
        if truth != correct:
            errs.append(f"set_value_options: engine says {truth} (= {ST.show(want)}), keyed {correct}")
    elif k == "set_true_options":
        truth = [i for i, o in enumerate(ex["options"]) if ST.value(o["claim"], o.get("env", chk.get("env"))) is True]
        if truth != correct:
            errs.append(f"set_true_options: engine says {truth}, keyed {correct}")
    elif k == "num_true_options":
        truth = [i for i, o in enumerate(ex["options"]) if _num_claim(o["claim"], {**chk, **{x: o[x] for x in ("env", "var", "from", "to") if x in o}})]
        if truth != correct:
            errs.append(f"num_true_options: engine says {truth}, keyed {correct}")
    elif k == "pred_equiv_options":
        truth = [i for i, o in enumerate(ex["options"]) if P.equivalent(o["formula"], chk["target"])]
        if truth != correct:
            errs.append(f"pred_equiv_options: engine says {truth} (≡ {chk['target']}), keyed {correct}")
    elif k == "values":
        env = _env(chk["env"])
        got = [L.tv(L.evaluate(f, env, dialect)) for f in chk["formulas"]]
        if got != chk["expect"]:
            errs.append(f"check values: engine {got} != expected {chk['expect']}")
    elif k == "equivalent":
        if L.equivalent(chk["a"], chk["b"], dialect) != chk.get("expect", True):
            errs.append("check equivalent failed")
    elif k == "equivalent_options":
        truth = [i for i, o in enumerate(ex["options"]) if L.equivalent(o["formula"], chk["target"], dialect)]
        if truth != correct:
            errs.append(f"equivalent_options: engine says correct={truth}, authored={correct}")
    elif k == "satisfiable":
        sat = L.is_satisfiable(chk["formulas"], dialect)
        if sat != chk["expect"]:
            errs.append(f"satisfiable: engine={sat}, expected={chk['expect']}")
        opt_says_sat = ex["options"][correct[0]]["text"].lower().startswith(("ha", "yes"))
        if correct and opt_says_sat != sat:
            errs.append("satisfiable: keyed option contradicts the engine")
    elif k == "exactly_one_true":
        winners = []
        for label, var in chk["cases"].items():
            env = {v: (v == var) for v in chk["cases"].values()}
            n_true = sum(L.evaluate(s, env, dialect) for s in chk["statements"])
            if n_true == 1:
                winners.append(label)
        if winners != [chk["expect"]]:
            errs.append(f"exactly_one_true: engine winners {winners}")
        keyed = [ex["options"][i]["text"] for i in correct]
        if keyed != winners:
            errs.append(f"exactly_one_true: keyed {keyed} != engine {winners}")
    elif k == "knights":
        sols = knights_solutions(chk["statements"], chk["people"], dialect)
        exp = {k2: TV[v] for k2, v in chk["expect"].items()}
        if sols != [exp]:
            errs.append(f"knights: engine solutions {sols} != expected {exp}")
    elif k == "counterexample_options":
        truth = [i for i, o in enumerate(ex["options"])
                 if L.evaluate(chk["a"], _env(o["env"]), dialect) != L.evaluate(chk["b"], _env(o["env"]), dialect)]
        if truth != correct:
            errs.append(f"counterexample_options: engine says {truth}, keyed {correct}")
    elif k == "formula_kind":
        got = formula_kind(chk["formula"], dialect)
        keyed = [ex["options"][i].get("kind") for i in correct]
        if keyed != [got]:
            errs.append(f"formula_kind: engine says {got}, keyed option kind {keyed}")
    elif k == "values_only":
        pass
    elif k == "value_options":
        # each option carries `value`; the keyed option must be the engine value of chk.formula
        got = int(L.evaluate(chk["formula"], _env(chk.get("env", {})), dialect))
        truth = [i for i, o in enumerate(ex["options"]) if o.get("value") == got]
        if truth != correct:
            errs.append(f"value_options: engine value {got}, keyed {correct}")
    elif k == "dual_options":
        target = L.dual(chk["of"], dialect)
        truth = [i for i, o in enumerate(ex["options"]) if L.same_structure(o["formula"], target, dialect)]
        if truth != correct:
            errs.append(f"dual_options: engine says {truth} (dual {L.to_str(target, dialect=dialect)}), keyed {correct}")
    elif k == "true_rows_options":
        # options carry `row` (bit string over chk.variables); keyed = rows where the function is 1
        vs = chk["variables"]
        truth = [i for i, o in enumerate(ex["options"])
                 if L.evaluate(chk["formula"], {v: b == "1" for v, b in zip(vs, o["row"])}, dialect)]
        if truth != correct:
            errs.append(f"true_rows_options: engine says {truth}, keyed {correct}")
    elif k in ("prime_options", "essential_options"):
        # options carry a product `formula`; keyed = those that are prime (essential) implicants of chk.formula
        vs = chk["variables"]
        ms = L.minimal_sop(chk["formula"], vs, dialect, chk.get("dont_care", []))
        pool = ms["primes"] if k == "prime_options" else ms["essential"]
        terms = {L.to_str(L.parse(L.pattern_term(p, vs), dialect), dialect=dialect) for p in pool}
        def norm_term(f):
            lits = sorted((L.literal(x) for x in L.flatten(L.parse(f, dialect), "and")), key=lambda l: vs.index(l[0]))
            return L.to_str(L.parse("".join(v + ("" if pos else "'") for v, pos in lits) or "1", dialect), dialect=dialect)
        truth = [i for i, o in enumerate(ex["options"]) if norm_term(o["formula"]) in terms]
        if truth != correct:
            errs.append(f"{k}: engine says {truth} ({sorted(terms)}), keyed {correct}")
    elif k == "minimal_options":
        vs = chk["variables"]
        ms = L.minimal_sop(chk["formula"], vs, dialect, chk.get("dont_care", []))
        care = [m for m in range(2 ** len(vs)) if m not in set(chk.get("dont_care", []))]
        def is_min(f):
            on = set(L.ones_index(f, vs, dialect)); target = set(ms["ones"])
            return (all((m in on) == (m in target) for m in care) and L.normal_form_problem(f, vs, "sop", dialect) is None
                    and L.literal_count(f, dialect) == ms["min_literals"])
        truth = [i for i, o in enumerate(ex["options"]) if is_min(o["formula"])]
        if truth != correct:
            errs.append(f"minimal_options: engine says {truth} (min {ms['expressions']}), keyed {correct}")
    elif k == "translation_options":
        # Bool equation chk.bool = chk.rhs  ->  options carry logic-dialect `logic` and `rhs`
        src = L.parse(chk["bool"], "boolean")
        rhs = L.parse(chk["rhs"], "boolean")
        truth = [i for i, o in enumerate(ex["options"])
                 if L.parse(o["logic"], "logic") == src and L.parse(o["rhs"], "logic") == rhs]
        if truth != correct:
            errs.append(f"translation_options: engine says {truth}, keyed {correct}")
        if not L.equivalent(src, rhs, "boolean"):
            errs.append("translation_options: the Boolean equation itself is false")
    return errs


def knights_solutions(statements: Dict[str, str], people: Dict[str, str], dialect="logic") -> List[Dict[str, bool]]:
    """People are knights (var = T) or knaves (var = F); speaker is a knight ⇔ statement true."""
    vs = sorted(people.values())
    out = []
    for env in L.assignments(vs):
        if all(env[people[sp]] == L.evaluate(st, env, dialect) for sp, st in statements.items()):
            out.append(env)
    return out


def _count_functions(n: int, relation: str) -> int:
    """Number of n-ary Boolean functions with a symmetry property (brute force over all 2^(2^n))."""
    import itertools as it
    pts = list(it.product([0, 1], repeat=n))
    idx = {p: i for i, p in enumerate(pts)}
    cnt = 0
    for vals in it.product([0, 1], repeat=len(pts)):
        if relation == "self_complement_args":      # F(x̄, ȳ, z̄) = F(x, y, z)
            ok = all(vals[idx[tuple(1 - b for b in p)]] == vals[i] for i, p in enumerate(pts))
        else:
            raise ValueError(relation)
        cnt += ok
    return cnt


def formula_kind(f, dialect="logic") -> str:
    if L.is_tautology(f, dialect):
        return "tautology"
    if L.is_contradiction(f, dialect):
        return "contradiction"
    return "contingency"


def queens_solutions(n: int) -> List[tuple]:
    from itertools import permutations
    return [c for c in permutations(range(1, n + 1))
            if all(abs(c[i] - c[j]) != j - i for i in range(n) for j in range(i + 1, n))]


def _pred_formula_key(ex: Dict) -> Tuple[Dict, List[str]]:
    """formula_input in predicate logic: the browser compares fingerprints over the
    signature of the reference answer (see lmslib/predlogic.py)."""
    errs: List[str] = []
    ans = P.parse(ex["answer"])
    sig = P.signature(ans)
    if isinstance(ex.get("formula"), str):
        sig = P.merge_sig(sig, P.signature(ex["formula"]))
        if not P.equivalent(ans, ex["formula"]):
            errs.append(f"formula_input: answer {ex['answer']!r} is not equivalent to {ex['formula']!r}")
    if P.free_vars(ans):
        errs.append(f"formula_input: answer has free variables {P.free_vars(ans)}")
    forbid = set(ex.get("forbid_ops", []))
    if forbid & P.ops(ans):
        errs.append(f"formula_input: reference answer uses forbidden {sorted(forbid & P.ops(ans))}")
    if ex.get("form") == "neg_atoms" and not P.neg_atoms(ans):
        errs.append("formula_input: reference answer has ¬ before a quantifier or bracket")
    key = {"dialect": "predicate", "answer": P.to_str(ans), "match": "equivalent", "sig": sig,
           "fingerprint": P.fingerprint(ans, sig), "forbid_ops": sorted(forbid)}
    if ex.get("form"):
        key["form"] = ex["form"]
    if ex.get("same_quantifiers", not sig["preds"]):
        # pure arithmetic sentences that are true on every tested domain have equal fingerprints
        # (e.g. ∀x (x² ≥ 0) and T), so the quantifier make-up must match as well
        key["quantifiers"] = P.quantifiers(ans)
    return key, errs


def _num_claim(claim: str, chk: Dict) -> bool:
    """A numexpr claim: at a point (`env`) or for every `var` in [`from`, `to`]."""
    if "var" in chk and "from" in chk:
        return all(NX.holds_range(claim, chk["var"], chk["from"], chk["to"], chk.get("env")))
    v = NX.evaluate(claim, chk.get("env"))
    if not isinstance(v, bool):
        raise NX.NumError(f"{claim} is not a claim")
    return v


def growth_claim(f: str, g: str, rel: str) -> bool:
    """f = O(g) / Ω(g) / Θ(g), or "notO": f is not O(g) — decided numerically by tools/lmslib/growth.py."""
    if rel == "O":
        return GR.is_big_o(f, g)
    if rel == "notO":
        return not GR.is_big_o(f, g)
    if rel == "Omega":
        return GR.is_big_o(g, f)
    if rel == "Theta":
        return GR.is_big_o(f, g) and GR.is_big_o(g, f)
    raise ValueError(f"unknown growth relation {rel}")
