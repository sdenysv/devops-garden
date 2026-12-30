"""mkdocs hooks: append generated sections at build time (nothing is written to the notes).

- capability landing pages (docs/<capability>/index.md) get their notes listed, grouped by type
- every note gets a "Referenced by" list (backlinks)
"""
import os, sys, pathlib

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent / "scripts"))
import garden

TYPE_ORDER = [("concept", "Concepts"), ("practice", "Practices"), ("howto", "How-tos"),
              ("reference", "Reference"), ("decision", "Decisions"),
              ("source", "Sources"), ("glossary", "Glossary")]
_state = {}

def on_pre_build(config):
    _state["notes"] = garden.real_notes()
    _state["incoming"] = garden.incoming()

def _rel(target, page_src):
    return os.path.relpath(target, os.path.dirname(page_src)).replace(os.sep, "/")

def _note_path(stem):
    return _state["notes"][stem][0].relative_to(garden.DOCS).as_posix()

def on_page_markdown(markdown, page, config, files):
    src = page.file.src_uri
    notes = _state["notes"]

    # capability landing page
    cap = src[:-len("/index.md")] if src.endswith("/index.md") else None
    if cap in garden.CAPS:
        mine = [(s, fm) for s,(p,fm,t) in notes.items() if fm.get("capability") == cap]
        out = []
        for typ, label in TYPE_ORDER:
            items = sorted((fm.get("title", s), s, fm["maturity"]) for s,fm in mine if fm["type"] == typ)
            if not items: continue
            out += [f"### {label}", ""]
            out += [f"- [{title}]({_rel(_note_path(s), src)}) ({mat})" for title, s, mat in items]
            out.append("")
        if out:
            markdown += "\n\n## Notes\n\n" + "\n".join(out)
        return markdown

    # backlinks on notes
    stem = pathlib.PurePosixPath(src).stem
    if stem in notes and _note_path(stem) == src:
        refs = _state["incoming"].get(stem, [])
        if refs:
            lines = [f"- [{notes[s][1].get('title', s)}]({_rel(_note_path(s), src)}) ({notes[s][1]['type']})"
                     for s in refs]
            markdown += "\n\n## Referenced by\n\n" + "\n".join(lines) + "\n"
    return markdown
