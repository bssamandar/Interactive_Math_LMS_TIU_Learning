"""Parse a Beamer slide deck (.tex) into a slides manifest.

What is extracted for every frame
* frame number in the VIDEO build (\\videotrue) and in the STUDENT build (\\videofalse);
  section-divider frames produced by \\AtBeginSection are counted, as Beamer does;
* title, section, video_only flag (frame inside \\ifvideo ... \\fi);
* number of overlay steps (max n in \\onslide<n->, \\alt<n->, \\only<n>, \\uncover<n->, \\pause);
* boxes used (TA'RIF 1.2, MISOL 3, DIQQAT, ESLATMA, ...) with their labels and plain text;
* table captions ("1.1.4-jadval"), control codes (NAZORAT KODI), plain text of the frame.

The extraction is purely syntactic. Nothing is rewritten or translated: text is the
author's own wording with LaTeX markup removed; mathematics is kept as $...$.
"""
from __future__ import annotations

import re
from typing import Dict, List, Optional

BOX_NAMES = {
    "tarif": "TA'RIF", "teorema": "TEOREMA", "lemmabox": "XULOSA", "misol": "MISOL",
    "keys": "AMALIY KEYS", "hujum": "AQLIY HUJUM", "eslatma": "ESLATMA", "videoblok": "FAQAT VIDEODA",
    "xato": "DIQQAT", "yechimblok": "YECHIM", "inter": "INTERAKTIV", "goya": "ODDIY TILDA",
}

_OVERLAY_RX = re.compile(r"\\(?:onslide|alt|only|uncover|visible|invisible|item)\s*<\s*(\d+)")
_COMMENT_RX = re.compile(r"(?<!\\)%.*")


def strip_comments(tex: str) -> str:
    return "\n".join(_COMMENT_RX.sub("", line) for line in tex.splitlines())


def _balanced(s: str, i: int, open_ch="{", close_ch="}") -> int:
    """Index just after the group that starts at s[i] == open_ch."""
    assert s[i] == open_ch, (s[i:i + 20])
    depth = 0
    for j in range(i, len(s)):
        c = s[j]
        if c == "\\":
            continue
        if s[j] == open_ch and (j == 0 or s[j - 1] != "\\"):
            depth += 1
        elif s[j] == close_ch and (j == 0 or s[j - 1] != "\\"):
            depth -= 1
            if depth == 0:
                return j + 1
    raise ValueError("unbalanced group")


def tex_to_text(tex: str) -> str:
    """Very small LaTeX -> plain text converter (keeps $math$)."""
    s = tex
    # keep inline math as is, protect it
    maths: List[str] = []

    def keep(m):
        maths.append(m.group(0))
        return f"\x00{len(maths) - 1}\x00"

    s = re.sub(r"\$\$.*?\$\$|\$[^$]*\$|\\\(.*?\\\)", keep, s, flags=re.S)
    s = re.sub(r"\\begin\{tikzpicture\}.*?\\end\{tikzpicture\}", " [rasm] ", s, flags=re.S)
    s = re.sub(r"\\begin\{circuitikz\}.*?\\end\{circuitikz\}", " [sxema] ", s, flags=re.S)
    s = re.sub(r"\\portret\{[^}]*\}\{[^}]*\}\{([^}]*)\}", r"[portret: \1]", s)
    s = re.sub(r"\\(?:onslide|alt|only|uncover|visible)\s*<[^>]*>", "", s)
    s = re.sub(r"\\begin\{(?:tabular|array)\}(\[[^\]]*\])?\{(?:[^{}]|\{[^{}]*\})*\}", "\n", s)
    s = re.sub(r"\\(?:begin|end)\{[a-zA-Z*]+\}(\[[^\]]*\])?(\{[^}]*\})?", "\n", s)
    s = re.sub(r"\\(?:Tv)\b", "T", s)
    s = re.sub(r"\\(?:Fv)\b", "F", s)
    s = s.replace("\\\\", "\n").replace("&", " | ")
    s = re.sub(r"\\item\b", "\n• ", s)
    s = re.sub(r"\\(?:hline|toprule|midrule|bottomrule|centering|small|scriptsize|footnotesize|tiny|normalsize|large|Large|huge|bfseries|itshape|vfill|hfill|noindent|par|newline|rowcolor\{[^}]*\})", " ", s)
    s = re.sub(r"\\(?:vspace|hspace)\*?\{[^}]*\}", " ", s)
    s = re.sub(r"\\(?:textcolor|color)\{[^}]*\}", "", s)
    s = re.sub(r"\\renewcommand\{[^}]*\}\{[^}]*\}", "", s)
    s = re.sub(r"\\nazoratkod\{([^}]*)\}", r"NAZORAT KODI: \1", s)
    for _ in range(4):
        s = re.sub(r"\\(?:textbf|emph|textit|texttt|kalit|underline|mbox|text|hl|hk|hm|boldsymbol|ensuremath)\{([^{}]*)\}", r"\1", s)
    s = re.sub(r"\\yechishtext", "Yechish.", s)
    s = re.sub(r"\\[a-zA-Z]+\*?", "", s)
    s = s.replace("{", "").replace("}", "").replace("~", " ")
    s = s.replace(",,", "„").replace("''", "”").replace("---", "—").replace("--", "–")
    s = re.sub(r"\x00(\d+)\x00", lambda m: maths[int(m.group(1))], s)
    s = re.sub(r"[ \t]+", " ", s)
    s = re.sub(r"\n\s*\n+", "\n", s)
    return "\n".join(line.strip() for line in s.splitlines() if line.strip())


def _clean_title(t: str) -> str:
    t = re.sub(r"\\hfill.*$", "", t)
    return tex_to_text(t).replace("\n", " ").strip()


def parse_slides(tex: str, module_id: str) -> Dict:
    body_start = tex.find("\\begin{document}")
    pre = tex[:body_start]
    has_section_frames = "\\AtBeginSection" in pre
    body = strip_comments(tex[body_start:])

    # walk lines, tracking \ifvideo ... \else ... \fi
    events = []  # (kind, payload, video_only)
    tok_rx = re.compile(r"\\ifvideo\b|\\else\b|\\fi\b|\\section\*?\{|\\begin\{frame\}|\\end\{frame\}")
    stack: List[str] = []
    pos = 0
    frame_start = None
    frame_video = False
    current_section = None
    section_counter = 0
    frames: List[Dict] = []
    video_no = 0
    student_no = 0

    def in_video_only() -> bool:
        return "video" in stack

    def in_student_only() -> bool:
        return "student" in stack

    while True:
        m = tok_rx.search(body, pos)
        if not m:
            break
        tok = m.group(0)
        if frame_start is not None and tok != "\\end{frame}":
            pos = m.end()
            continue
        if tok == "\\ifvideo":
            stack.append("video")
        elif tok == "\\else":
            if stack and stack[-1] == "video":
                stack[-1] = "student"
        elif tok == "\\fi":
            if stack:
                stack.pop()
        elif tok.startswith("\\section"):
            end = _balanced(body, m.end() - 1)
            title = _clean_title(body[m.end():end - 1])
            section_counter += 1
            current_section = {"number": section_counter, "title": title}
            if has_section_frames:
                video_no += 1
                student_no += 1
                frames.append({
                    "kind": "section_divider", "title": f"{section_counter}-QISM. {title}",
                    "video_frame": video_no, "student_frame": student_no, "video_only": False,
                    "section": current_section, "overlays": 1, "boxes": [], "tables": [],
                    "control_codes": [], "text": f"{section_counter}-QISM\n{title}", "tex_line": body[:m.start()].count("\n"),
                })
            pos = end
            continue
        elif tok == "\\begin{frame}":
            frame_start = m.start()
            frame_video = in_video_only()
            frame_student_only = in_student_only()
        elif tok == "\\end{frame}":
            raw = body[frame_start:m.end()]
            frames.append(_frame_record(raw, frame_video, frame_student_only, current_section,
                                        body[:frame_start].count("\n")))
            if frame_video:
                video_no += 1
                frames[-1]["video_frame"], frames[-1]["student_frame"] = video_no, None
            elif frame_student_only:
                student_no += 1
                frames[-1]["video_frame"], frames[-1]["student_frame"] = None, student_no
            else:
                video_no += 1
                student_no += 1
                frames[-1]["video_frame"], frames[-1]["student_frame"] = video_no, student_no
            frame_start = None
        pos = m.end()

    # ids (video numbering is the canonical one: the videos are recorded from it)
    for f in frames:
        vf = f["video_frame"]
        f["id"] = f"{module_id}-S{vf:02d}" if vf else f"{module_id}-SS{f['student_frame']:02d}"
    return {
        "frames": frames,
        "video_pages": sum(f["overlays"] for f in frames if f["video_frame"]),
        "student_pages": sum(f["overlays"] for f in frames if f["student_frame"]),
    }


def _frame_record(raw: str, video_only: bool, student_only: bool, section, line: int) -> Dict:
    # options and title
    m = re.match(r"\\begin\{frame\}(\[[^\]]*\])?", raw)
    rest = raw[m.end():]
    opts = (m.group(1) or "").strip("[]")
    title = ""
    rest_l = rest.lstrip()
    if rest_l.startswith("{"):
        off = len(rest) - len(rest_l)
        end = _balanced(rest, off)
        title = _clean_title(rest[off + 1:end - 1])
        inner = rest[end:]
    else:
        ft = re.search(r"\\frametitle\{", rest)
        inner = rest
        if ft:
            end = _balanced(rest, ft.end() - 1)
            title = _clean_title(rest[ft.end():end - 1])
    inner = inner[: inner.rfind("\\end{frame}")]
    steps = [int(x) for x in _OVERLAY_RX.findall(inner)]
    pauses = len(re.findall(r"\\pause\b", inner))
    overlays = max([1] + steps) + pauses
    boxes = []
    for bm in re.finditer(r"\\begin\{(" + "|".join(BOX_NAMES) + r")\}(\[([^\]]*)\])?", inner):
        env = bm.group(1)
        label = (bm.group(3) or "").strip()
        endm = re.search(r"\\end\{" + env + r"\}", inner[bm.end():])
        content = inner[bm.end(): bm.end() + endm.start()] if endm else ""
        first_step = None
        before = inner[max(0, bm.start() - 40): bm.start()]
        sm = re.search(r"\\onslide\s*<\s*(\d+)-?\s*>\s*\{?\s*$", before)
        if sm:
            first_step = int(sm.group(1))
        boxes.append({
            "type": env, "heading": (BOX_NAMES[env] + (" " + tex_to_text(label) if label else "")).strip(),
            "label": tex_to_text(label) if label else None, "appears_at_step": first_step or 1,
            "text": tex_to_text(content),
        })
    tables = re.findall(r"(\d+\.\d+\.\d+)-jadval", inner)
    figures = re.findall(r"(\d+\.\d+\.\d+)-rasm", inner)
    codes = re.findall(r"\\nazoratkod\{([^}]*)\}", inner)
    title_has_video = "FAQAT VIDEO" in raw[:400]
    return {
        "kind": "frame", "title": title, "options": opts or None,
        "video_only": bool(video_only or title_has_video), "student_only": bool(student_only),
        "section": section, "overlays": overlays, "boxes": boxes,
        "tables": sorted(set(tables)), "figures": sorted(set(figures)), "control_codes": codes,
        "text": tex_to_text(inner), "tex_line": line + 1,
    }
