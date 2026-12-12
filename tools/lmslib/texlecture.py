"""Convert an edited lecture (.tex, book class) into lecture.md + a block index.

Nothing is rewritten: wording, numbering and notation are taken from the source.
Only presentation is changed (LaTeX -> Markdown with $math$), and every structural
block receives a stable id that the rest of the package points to:

    M01-L-1.1          section            ("1.1-§")
    M01-L-1.1.3        subsection
    M01-L-DEF-05       definitionbox 5    (Ta'rif 5)
    M01-L-EX-1.2-07    examplebox 7 of section 1.2 (examples restart per section)
    M01-L-TAB-1.1.7    table 1.1.7
    M01-L-FIG-1.2.2    figure 1.2.2
    M01-L-MSQ-3.1-12   exercise 12 of the "Mashqlar" list after section 3.1

Conversion uses pandoc (LaTeX reader -> GFM with $math$).  Pictures drawn with TikZ /
circuitikz are replaced by a reference to illustrations/<fig-id>.svg, and margin
"stickers" (\\marginlink) are recorded as metadata, because they have no target.
"""
from __future__ import annotations

import re
import subprocess
from typing import Dict, List, Tuple

from .texslides import _balanced, strip_comments


def _find_env(s: str, name: str, start: int = 0):
    b = s.find("\\begin{" + name + "}", start)
    if b < 0:
        return None
    e = s.find("\\end{" + name + "}", b)
    return b, e + len("\\end{" + name + "}")


def _replace_cmd(s: str, cmd: str, fn) -> str:
    """Replace \\cmd{arg} (balanced) by fn(arg)."""
    out, i = [], 0
    rx = re.compile(r"\\" + cmd + r"\s*\{")
    while True:
        m = rx.search(s, i)
        if not m:
            out.append(s[i:])
            return "".join(out)
        end = _balanced(s, m.end() - 1)
        out.append(s[i:m.start()])
        out.append(fn(s[m.end():end - 1]))
        i = end


def _expand_boxes(body: str) -> str:
    """Biography boxes keep their title and text (pandoc drops unknown macros and box options):
    \\biografiya{TITLE}{image}{TEXT} (lectures 7+) and \\begin{tcolorbox}[..., title={TITLE}] (lecture 6)."""
    out, i = [], 0
    rx = re.compile(r"\\biografiya\s*\{")
    while True:
        m = rx.search(body, i)
        if not m:
            out.append(body[i:])
            break
        e1 = _balanced(body, m.end() - 1)
        j = body.index("{", e1)
        e2 = _balanced(body, j)
        k = body.index("{", e2)
        e3 = _balanced(body, k)
        title, img, text = body[m.end():e1 - 1], body[j + 1:e2 - 1], body[k + 1:e3 - 1]
        out.append(body[i:m.start()])
        out.append(f"\n\n\\textbf{{{title}}}\n\n\\includegraphics{{{img}}}\n\n{text}\n\n")
        i = e3
    body = "".join(out)
    out, i = [], 0
    rx = re.compile(r"\\begin\{tcolorbox\}\[")
    while True:
        m = rx.search(body, i)
        if not m:
            out.append(body[i:])
            break
        depth, j = 0, m.end()
        while j < len(body):
            c = body[j]
            if c == "{":
                depth += 1
            elif c == "}":
                depth -= 1
            elif c == "]" and depth == 0:
                break
            j += 1
        opts = body[m.end():j]
        t = re.search(r"title\s*=\s*\{", opts)
        out.append(body[i:m.start()] + "\\begin{tcolorbox}")
        if t:
            te = _balanced(opts, t.end() - 1)
            title = re.sub(r"\\(?:sffamily|bfseries|small)\b\s*", "", opts[t.end():te - 1]).strip()
            out.append(f"\n\n\\textbf{{{title}}}\n\n")
        i = j + 1
    return "".join(out)


_INLINE_EX = re.compile(r"(?:\\noindent\s*)?\\textbf\{\\textcolor\{ocre\}\{(\d+)-MISOL\}\}\s*(?:\\quad)?")
_INLINE_DEF = re.compile(r"\\begin\{tcolorbox\}(?:\[[^\]]*\])?\s*\\textbf\{\\color\{ocre\}\s*(\d+)-TA'RIF\}\s*(?:\\quad)?(.*?)\\end\{tcolorbox\}", re.S)


def _inline_boxes(body: str) -> str:
    """Some lectures (M12) mark examples and definitions inline instead of with examplebox /
    definitionbox:  \\noindent \\textbf{\\textcolor{ocre}{3-MISOL}} \\quad … $\\blacktriangleleft$  and a
    tcolorbox that starts with \\textbf{\\color{ocre} 2-TA'RIF}.  Rewrite them to the box environments
    so they get ids like every other module.  An example ends after the first ◀ (blank line after it),
    or at the next example / subsection / box if no ◀ comes first."""
    body = _INLINE_DEF.sub(lambda m: "\\begin{definitionbox}{" + m.group(1) + "}" + m.group(2) + "\\end{definitionbox}", body)
    out, pos = [], 0
    starts = list(_INLINE_EX.finditer(body))
    for i, m in enumerate(starts):
        nxt = starts[i + 1].start() if i + 1 < len(starts) else len(body)
        stop = min([x for x in (nxt, *(body.find(t, m.end()) for t in ("\\subsection", "\\section", "\\begin{tcolorbox}", "\\begin{definitionbox}"))) if x >= 0])
        tri = body.find("blacktriangleleft", m.end())
        if 0 <= tri < stop:
            blank = re.compile(r"\n[ \t]*\n").search(body, tri)
            end = min(blank.start() if blank else len(body), stop)
        else:
            end = stop
        out.append(body[pos:m.start()])
        out.append("\\begin{examplebox}{" + m.group(1) + "}\n" + body[m.end():end].rstrip() + "\n\\end{examplebox}\n")
        pos = end
    out.append(body[pos:])
    return "".join(out)


def _source_tables(body: str) -> str:
    """Tables pandoc would drop or leave uncaptioned (lecture 12+):
    \\resizebox{..}{..}{ <tabular> } is unwrapped (pandoc discards the whole box), and a first row
    \\multicolumn{n}{..}{\\textbf{\\textcolor{ocre}{N-JADVAL}} CAPTION} becomes the table's \\caption."""
    out, i = [], 0
    rx = re.compile(r"\\resizebox\s*\{[^{}]*\}\s*\{[^{}]*\}\s*\{")
    while True:
        m = rx.search(body, i)
        if not m:
            out.append(body[i:])
            break
        end = _balanced(body, m.end() - 1)
        inner = body[m.end():end - 1]
        if "\\begin{tabular" in inner:
            out.append(body[i:m.start()] + inner)
        else:
            out.append(body[i:end])
        i = end
    body = "".join(out)

    def _cap(t):
        mc = re.search(r"\\multicolumn\{\d+\}\{[^{}]*\}\{\s*\\textbf\{\\textcolor\{ocre\}\{\d+-JADVAL\}\}", t)
        if not mc:
            return t
        # the third argument of \multicolumn
        a1 = t.index("{", mc.start()); a2 = t.index("{", _balanced(t, a1)); a3 = t.index("{", _balanced(t, a2))
        e3 = _balanced(t, a3)
        cap = re.sub(r"^\s*\\textbf\{\\textcolor\{ocre\}\{\d+-JADVAL\}\}\s*", "", t[a3 + 1:e3 - 1]).strip()
        bm = re.fullmatch(r"\\textbf\{(.*)\}", cap, re.S)
        if bm:
            cap = bm.group(1).strip()
        row_end = re.match(r"\s*\\\\\s*(\\hline)?", t[e3:])
        t = t[:mc.start()] + t[e3 + row_end.end():]
        head = re.match(r"\\begin\{table\}(\[[^\]]*\])?", t)
        return t[:head.end()] + "\n\\caption{" + cap + "}\n" + t[head.end():]

    return re.sub(r"\\begin\{table\}.*?\\end\{table\}", lambda m: _cap(m.group(0)), body, flags=re.S)


def convert_lecture(tex: str, module_id: str) -> Tuple[str, Dict]:
    body = tex[tex.find("\\begin{document}") + len("\\begin{document}"): tex.rfind("\\end{document}")]
    body = strip_comments(body)
    body = _expand_boxes(body)
    body = _inline_boxes(body)
    body = _source_tables(body)
    # enumerate start=N (enumitem) is ignored by pandoc; \setcounter{enumi} is honoured
    body = re.sub(r"\\begin\{enumerate\}\[([^\]]*?)\bstart=(\d+)([^\]]*)\]",
                  lambda m: "\\begin{enumerate}\n\\setcounter{enumi}{%d}" % (int(m.group(2)) - 1), body)
    # bibliography: \cite{k} -> [n] in \bibitem order, and the list as a numbered "Adabiyotlar" block
    keys = re.findall(r"\\bibitem(?:\[[^\]]*\])?\{([^}]*)\}", body)
    if keys:
        num = {k: i + 1 for i, k in enumerate(keys)}
        body = re.sub(r"\\cite\{([^}]*)\}", lambda m: "[" + ", ".join(str(num.get(k.strip(), k.strip())) for k in m.group(1).split(",")) + "]", body)
        def _bib(m):
            items = re.split(r"\\bibitem(?:\[[^\]]*\])?\{[^}]*\}", m.group(1))[1:]
            return "\n\n\\subsubsection*{Adabiyotlar}\n\\begin{enumerate}\n" + "".join("\\item " + it.strip() + "\n" for it in items) + "\\end{enumerate}\n"
        body = re.sub(r"\\begin\{thebibliography\}\{[^}]*\}(.*?)\\end\{thebibliography\}", _bib, body, flags=re.S)
    index: Dict[str, List[Dict]] = {"sections": [], "definitions": [], "examples": [], "tables": [],
                                    "figures": [], "margin_links": [], "exercises": [], "images_missing": []}

    # ---- counters, walk structural commands in order --------------------------------
    chapter = 0
    m = re.search(r"\\setcounter\{chapter\}\{(\d+)\}", body)
    tokens = re.compile(
        r"\\setcounter\{(?:chapter|section)\}\{(\d+)\}|\\chapter\*?(?:\[[^\]]*\])?\{|\\section(\*?)\{|\\subsection(\*?)\{|"
        r"\\begin\{definitionbox\}\{([^}]*)\}|\\begin\{examplebox\}\{([^}]*)\}|"
        r"\\captionof\{(table|figure)\}|\\caption(\*?)(?=\{)|\\marginlink\{|\\includegraphics(\[[^\]]*\])?\{([^}]*)\}|"
        r"\\begin\{(tikzpicture|circuitikz)\}|\\begin\{definition\}")
    sec = sub = 0
    tab = fig = 0
    # definitionbox numbers restart in every section in some lectures (M08: 1–9, then 1–7):
    # then every definition id carries its section, e.g. M08-L-DEF-8.2-03
    _dnums = re.findall(r"\\begin\{definitionbox\}\{([^}]*)\}", body)
    def_by_section = len(_dnums) != len(set(_dnums))
    plain_def = 0          # \begin{definition} (theorem-style, numbered per chapter: "3.1", "3.2")
    in_exercises = None
    out: List[str] = []
    pos = 0
    pending_fig_ids: List[str] = []
    labels: Dict[str, str] = {}

    def label(*parts):
        nums = ([str(chapter)] if chapter else []) + [str(p) for p in parts]
        return ".".join(nums)

    while True:
        mt = tokens.search(body, pos)
        if not mt:
            out.append(body[pos:])
            break
        out.append(body[pos:mt.start()])
        g = mt.group(0)
        if g.startswith("\\setcounter"):
            if g.startswith("\\setcounter{section}"):
                sec = int(mt.group(1))       # e.g. \setcounter{section}{2} -> next \section is 3.3
            else:
                chapter = int(mt.group(1))
            pos = mt.end()
            continue
        if g.startswith("\\chapter"):
            end = _balanced(body, mt.end() - 1)
            chapter += 1
            title = re.sub(r"\s*\\\\\s*|\s+", " ", body[mt.end():end - 1]).strip()   # a forced line break in the title must not split the heading
            out.append(f"\n\n@@H1 {chapter}-BOB. {title} CHANCHOR{module_id}-L-CH{chapter}@@\n\n")
            pos = end
            continue
        if g.startswith("\\section"):
            end = _balanced(body, mt.end() - 1)
            title = body[mt.end():end - 1]
            if mt.group(2) == "*":           # \section*{Mashqlar}
                in_exercises = label(sec)
                sid = f"{module_id}-L-MSQ-{in_exercises}"
                index["sections"].append({"id": sid, "label": f"{in_exercises} mashqlar", "title": _plain(title), "level": 2})
                out.append(f"\n\n@@H2 {sid}::{title} ({in_exercises}-§)@@\n\n")
            else:
                sec += 1
                sub = 0
                tab = fig = 0
                in_exercises = None
                sid = f"{module_id}-L-{label(sec)}"
                index["sections"].append({"id": sid, "label": f"{label(sec)}-§", "title": _plain(title), "level": 2})
                out.append(f"\n\n@@H2 {sid}::{label(sec)}-§. {title}@@\n\n")
            pos = end
            continue
        if g.startswith("\\subsection"):
            end = _balanced(body, mt.end() - 1)
            title = body[mt.end():end - 1]
            sub += 1
            sid = f"{module_id}-L-{label(sec, sub)}"
            index["sections"].append({"id": sid, "label": label(sec, sub), "title": _plain(title), "level": 3})
            out.append(f"\n\n@@H3 {sid}::{label(sec, sub)} {title}@@\n\n")
            pos = end
            continue
        if g == "\\begin{definition}":
            plain_def += 1
            n = f"{chapter}.{plain_def}" if chapter else str(plain_def)
            did = f"{module_id}-L-DEF-{plain_def:02d}"
            close = body.find("\\end{definition}", mt.end())
            index["definitions"].append({"id": did, "number": n, "section": label(sec), "subsection": label(sec, sub) if sub else None,
                                         "text": _plain(body[mt.end():close])})
            out.append(f"\n\n@@DEF {did}::{n}@@\n\n")
            pos = mt.end()
            continue
        if g.startswith("\\begin{definitionbox}"):
            n = mt.group(4)
            did = f"{module_id}-L-DEF-{int(n):02d}" if n.isdigit() else f"{module_id}-L-DEF-{n}"
            if def_by_section:
                did = f"{module_id}-L-DEF-{label(sec)}-{int(n):02d}" if n.isdigit() else f"{module_id}-L-DEF-{label(sec)}-{n}"
            close = body.find("\\end{definitionbox}", mt.end())
            index["definitions"].append({"id": did, "number": n, "section": label(sec), "subsection": label(sec, sub) if sub else None,
                                         "text": _plain(body[mt.end():close])})
            out.append(f"\n\n@@DEF {did}::{n}@@\n\n")
            pos = mt.end()
            continue
        if g.startswith("\\begin{examplebox}"):
            n = mt.group(5)
            eid = f"{module_id}-L-EX-{label(sec)}-{int(n):02d}" if n.isdigit() else f"{module_id}-L-EX-{label(sec)}-{n}"
            close = body.find("\\end{examplebox}", mt.end())
            index["examples"].append({"id": eid, "number": n, "section": label(sec), "subsection": label(sec, sub) if sub else None,
                                      "text": _plain(body[mt.end():close])})
            out.append(f"\n\n@@EX {eid}::{n}@@\n\n")
            pos = mt.end()
            continue
        if g.startswith("\\caption"):
            if g.startswith("\\captionof"):
                kind = mt.group(6)
            else:
                if mt.group(7) == "*":           # \caption* = photo credit line, dropped
                    end = _balanced(body, mt.end())
                    pos = end
                    continue
                bf, bt = body.rfind("\\begin{figure", 0, mt.start()), body.rfind("\\begin{table", 0, mt.start())
                kind = "figure" if bf > bt else "table"
            cstart = body.index("{", mt.end())
            end = _balanced(body, cstart)
            cap = body[cstart + 1:end - 1]
            if kind == "table":
                tab += 1
                num = label(sec, tab)
                tid = f"{module_id}-L-TAB-{num}"
                index["tables"].append({"id": tid, "number": num, "caption": _plain(cap)})
                out.append(f"\n\n@@CAP {tid}::Jadval {num}: {cap}@@\n\n")
                lm = re.match(r"\s*\\label\{([^}]*)\}", body[end:])
                if lm:
                    labels[lm.group(1)] = num
            else:
                fig += 1
                num = label(sec, fig)
                fid = f"{module_id}-L-FIG-{num}"
                index["figures"].append({"id": fid, "number": num, "caption": _plain(cap),
                                         "illustration": f"illustrations/{fid}.svg"})
                out.append(f"\n\n@@CAP {fid}::Rasm {num}: {cap}@@\n\n")
            lm = re.match(r"\s*\\label\{([^}]*)\}", body[end:])
            if lm:
                labels[lm.group(1)] = num
            pos = end
            continue
        if g.startswith("\\marginlink"):
            end = _balanced(body, mt.end() - 1)
            index["margin_links"].append({"text": _plain(body[mt.end():end - 1]), "section": label(sec, sub) if sub else label(sec),
                                          "target": None})
            pos = end
            continue
        if g.startswith("\\includegraphics"):
            index["images_missing"].append(mt.group(9))
            pos = mt.end()
            continue
        if g.startswith("\\begin{tikzpicture}") or g.startswith("\\begin{circuitikz}"):
            env = mt.group(10)
            end = body.find("\\end{" + env + "}", mt.end()) + len("\\end{" + env + "}")
            out.append("\n\n@@PIC@@\n\n")
            pos = end
            continue

    s = "".join(out)
    # exercises: "Mashqlar" lists keep their own enumerate numbering
    s = s.replace("\\qed", " ∎").replace("\\end{definitionbox}", "\n\n@@ENDBOX@@\n\n").replace("\\end{examplebox}", "\n\n@@ENDBOX@@\n\n").replace("\\end{definition}", "\n\n@@ENDBOX@@\n\n")
    s = re.sub(r"\\begin\{wrapfigure\}(\[[^\]]*\])?\{[^}]*\}\{[^}]*\}", "", s).replace("\\end{wrapfigure}", "")
    s = re.sub(r"\\noindent\{\\fontsize\{[^}]*\}\{[^}]*\}\\selectfont\\color\{[^}]*\}\s*([A-Za-z])\}", r"\1", s)
    s = re.sub(r"\\textcolor\{[^}]*\}", "", s)
    s = re.sub(r"\\(?:color)\{[^}]*\}", "", s)
    s = _replace_cmd(s, "marginpar", lambda a: "\n\n@@NOTEBEGIN@@ " + a + " @@NOTEEND@@\n\n")
    s = re.sub(r"\\(?:footnotesize|scriptsize|small|sffamily|vspace\*?\{[^}]*\}|hspace\*?\{[^}]*\}|centering|noindent|clearpage|newpage)", "", s)
    s = re.sub(r"\\label\{[^}]*\}", "", s)
    s = re.sub(r"\\ref\{([^}]*)\}", lambda m_: labels.get(m_.group(1), "??" + m_.group(1)), s)
    s = s.replace("\\cellcolor", "\\relax")
    # a text-mode \quad after a bold run-in heading: pandoc swallows the next token ("\quad 6-mavzu" -> "-mavzu")
    s = re.sub(r"(\\textbf\{(?:[^{}]|\{[^{}]*\})*\})\s*\\q?quad\s*", r"\1 ", s)
    # a text-mode \quad / \qquad in a math-free center block also swallows the next token
    # ("10 \qquad 12 13" -> "10 13"); "\qquad{}" does not
    s = re.sub(r"\\begin\{center\}[^$]*?\\end\{center\}",
               lambda m_: re.sub(r"\\(q?quad)(?![A-Za-z{])", r"\\\1{}", m_.group(0)), s)
    # a display row that starts with "[": "\\begin{align*}[0]_4" / "\\\\ [1]" read as an optional argument
    # (pandoc drops "[0]"); "{}" in front keeps it
    s = re.sub(r"(\\begin\{(?:align|aligned|gather|eqnarray)\*?\})(\s*)\[", r"\1\2{}[", s)
    md = _pandoc(s)
    md = _post(md, index)
    _number_exercises(md, index, module_id)
    return md, index


def _table_ref(index, n):
    # \ref{T7} -> number of the 7th table met so far in the module (labels T1..Tn are sequential in sources)
    tabs = index["tables"]
    return tabs[n - 1]["number"] if 0 < n <= len(tabs) else f"T{n}"


def _plain(tex: str) -> str:
    from .texslides import tex_to_text
    return tex_to_text(tex).replace("\n", " ").strip()


def _pandoc(s: str) -> str:
    doc = "\\documentclass{article}\n\\begin{document}\n" + s + "\n\\end{document}\n"
    r = subprocess.run(["pandoc", "-f", "latex", "-t", "gfm+tex_math_dollars", "--wrap=none"],
                       input=doc, capture_output=True, text=True)
    if r.returncode != 0:
        raise RuntimeError("pandoc failed: " + r.stderr[:2000])
    return r.stdout


def _post(md: str, index) -> str:
    def h(level, m):
        ident, title = m.group(1).split("::", 1)
        return f'\n{"#" * level} {title.strip()} <a id="{ident}"></a>\n'

    md = re.sub(r"@@H1 (.*?)@@", lambda m: "\n# " + re.sub(r"\s*CHANCHOR(\S+)", lambda a: f' <a id="{a.group(1)}"></a>', m.group(1).strip()) + "\n", md)
    # pandoc renders \subsubsection as "###"; our numbered H3 carry anchors, so demote the bare ones to H4
    md = re.sub(r"^### (?!.*<a id=)(.*)$", r"#### \1", md, flags=re.M)
    # pandoc writes display math as $$…$$, so every \[ \] outside math is a literal bracket it
    # escaped; the LMS renderer would otherwise take \[…\] for display math
    md = "".join(part if part.startswith("$") else part.replace("\\[", "[").replace("\\]", "]")
                 for part in re.split(r"(\$\$[\s\S]*?\$\$|\$[^$]*\$)", md))
    md = re.sub(r"@@H2 (.*?)@@", lambda m: h(2, m), md)
    md = re.sub(r"@@H3 (.*?)@@", lambda m: h(3, m), md)
    md = re.sub(r"@@DEF (.*?)::(.*?)@@", lambda m: f'\n<a id="{m.group(1)}"></a>\n> **Ta\'rif {m.group(2)}.**', md)
    md = re.sub(r"@@EX (.*?)::(.*?)@@", lambda m: f'\n<a id="{m.group(1)}"></a>\n**MISOL {m.group(2)}**\n', md)
    md = re.sub(r"@@CAP (.*?)::(.*?)@@", lambda m: f'\n<a id="{m.group(1)}"></a>\n*{m.group(2).strip()}*\n', md)
    md = md.replace("@@ENDBOX@@", "\n---\n")
    md = re.sub(r"@@NOTEBEGIN@@\s*(.*?)\s*@@NOTEEND@@", lambda m: "> *Hoshiya:* " + m.group(1), md, flags=re.S)
    md = re.sub(r"^(>\s*)?</?div[^>]*>\s*$", lambda m: (m.group(1) or "").rstrip(), md, flags=re.M)
    figs = iter(index["figures"])
    md = re.sub(r"@@PIC@@", lambda m: "\n*[Chizma: `illustrations/` papkasidagi SVG — pastdagi rasm sarlavhasiga qarang]*\n", md)
    md = re.sub(r"\n{3,}", "\n\n", md)
    # definitions: put the definition body into the quote block
    lines, out, quoting = md.split("\n"), [], False
    for ln in lines:
        if ln.startswith("> **Ta'rif"):
            quoting = True
            out.append(ln)
            continue
        if quoting:
            if ln.strip() == "---":
                quoting = False
                out.append("")
                continue
            out.append("> " + ln if ln.strip() else ">")
            continue
        out.append(ln)
    return "\n".join(out).strip() + "\n"


def _number_exercises(md: str, index, module_id):
    """Index the numbered items of every 'Mashqlar' section (exercise ids)."""
    for sec in index["sections"]:
        if "-L-MSQ-" not in sec["id"]:
            continue
        start = md.find(f'<a id="{sec["id"]}"></a>')
        nxt = re.search(r"\n#{1,2} ", md[start + 10:])
        chunk = md[start: start + 10 + nxt.start()] if nxt else md[start:]
        for m in re.finditer(r"^(\d+)\.\s+(.*)$", chunk, re.M):
            n = int(m.group(1))
            index["exercises"].append({"id": f"{sec['id']}-{n:02d}", "number": n, "section": sec["label"].split()[0],
                                       "text": m.group(2)[:500]})
