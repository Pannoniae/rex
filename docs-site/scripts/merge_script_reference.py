#!/usr/bin/env python3
"""Merge the two generated script references (m2/ and rtw/) into one set of website pages.

usage: merge_script_reference.py <m2tw>/docs/scripting/generated <rex>/docs-site/src/content/docs/modders/Scripting/reference

Entries that both games share appear once. Anything that differs is marked REX only or M2EX only.
The output folder is replaced, so don't put hand-written pages in it."""
import json
import re
import shutil
import sys
from pathlib import Path

GAMES = (("rtw", "REX"), ("m2", "M2EX"))
SURFACES = {"lua": "Lua", "squirrel": "Squirrel"}
HEAD = "| Name | Type | Description |\n| --- | --- | --- |\n"
TRIGGER = re.compile(r"^Engine trigger event\..*$", re.S)


def parse(path):
    """title, kind, summary, {field: row}, {section: {entry: body}}"""
    text = path.read_text(encoding="utf-8").replace("\r\n", "\n")
    text = re.sub(r" - see idocs/[\w/.]+\.md", "", text)  # private files a reader can't open
    text = re.sub(r" \(\w+(?:/\w+)*\.h\)(?=\.)", "", text)  # engine files, the same
    parts = re.split(r"^## ", text, flags=re.M)
    head = parts[0]
    title = re.search(r"^# (.+)$", head, re.M).group(1).strip()
    kind = re.search(r"^\*.*? · (.+?)\*$", head, re.M).group(1)
    summary = re.split(r"^\[← index\].*$", head, flags=re.M)
    before = re.sub(r"^# .+$|^\*.*? · .+?\*$", "", summary[0], flags=re.M).strip()
    fields, sections = {}, {}
    for part in parts[1:]:
        name, _, body = part.partition("\n")
        name = name.strip()
        if name == "Fields":
            for row in body.splitlines():
                found = re.match(r"\| `([^`]+)` \|", row)
                if found:
                    fields[found.group(1)] = row
                elif row.strip() and not row.startswith(("| Name |", "| --- |")):
                    raise SystemExit(f"{path}: unexpected line in Fields: {row[:80]}")
        else:
            blocks = re.split(r"^### ", body, flags=re.M)
            if blocks[0].strip():
                raise SystemExit(f"{path}: unexpected text under {name}: {blocks[0][:80]}")
            entries = sections.setdefault(name, {})
            for block in blocks[1:]:
                entry, _, text_ = block.partition("\n")
                entries.setdefault(entry.strip(), []).append(text_.strip())
    return title, kind, before, fields, sections


def merged_keys(a, b):
    """keys of both in the order of the longer list, the others after their neighbour"""
    return sorted(set(a) | set(b), key=lambda k: (k.lower(), k))


def escape(text):
    # a bare <Type> in prose would be taken for HTML; code spans and code blocks are left alone
    out = []
    for i, chunk in enumerate(re.split(r"(```.*?```|`[^`\n]*`)", text, flags=re.S)):
        out.append(chunk if i % 2 else re.sub(r"<(?=[A-Za-z/!])", "&lt;", chunk))
    return "".join(out).replace("&lt;br />", "<br />")


def page(surface, name, found, slugs):
    both = len(found) == 2
    only = None if both else found[0][0]
    data = {game: parsed for game, parsed in found}
    first = found[-1][1]  # M2EX's wording leads: its reference is the longer one
    title, kind = first[0], first[1]
    out, differs = [], []
    if only:
        out.append(f"**{only} only.**")
    summaries = {p[2] for p in data.values()}
    summary = [first[2]] if len(summaries) == 1 else [f"**{g}:** {p[2]}" for g, p in found]
    out += [s for s in summary if s]
    if len(summaries) > 1:
        differs.append("the description")

    fields = {g: p[3] for g, p in found}
    names = merged_keys(*(list(fields.values()) + [{}])[:2])
    if names:
        rows = []
        for field in names:
            have = [(g, fields[g][field]) for g, _ in found if field in fields[g]]
            if len({r for _, r in have}) == 1:
                row = have[0][1]
                if both and len(have) == 1:
                    differs.append(field)
                    row = row.replace(f"| `{field}` |", f"| `{field}` ({have[0][0]} only) |", 1)
                rows.append(row)
            else:
                differs.append(field)
                rows += [r.replace(f"| `{field}` |", f"| `{field}` ({g}) |", 1) for g, r in have]
        # the access goes under the type, so the description has room
        rows = [re.sub(r"^(\| [^|]+ \| [^|]+?) \| ([^|]+) \|", r"\1<br />\2 |", row, count=1) for row in rows]
        out.append("## Fields\n\n" + HEAD + "\n".join(rows))

    order = list(dict.fromkeys(s for _, p in found for s in p[4]))
    for section in order:
        entries = {g: p[4].get(section, {}) for g, p in found}
        blocks, names = [], merged_keys(*(list(entries.values()) + [{}])[:2])
        trigger = {}
        for entry in names:
            have = [(g, entries[g][entry]) for g, _ in found if entry in entries[g]]
            if section == "Events" and all(len(t) == 1 and TRIGGER.match(t[0]) for _, t in have):
                trigger[entry] = have
                if both and len(have) == 1:
                    differs.append(entry)
                continue
            if len({tuple(t) for _, t in have}) == 1:
                note = f"**{have[0][0]} only.**\n\n" if both and len(have) == 1 else ""
                if note:
                    differs.append(entry)
                body = note + "\n\n".join(have[0][1])
            else:
                differs.append(entry)
                body = "\n\n".join(f"**{g}:**\n\n" + "\n\n".join(t) for g, t in have)
            blocks.append(f"### {entry}\n\n{body}")
        if blocks:
            out.append(f"## {section}\n\n" + "\n\n".join(blocks))
        if trigger:
            texts = dict.fromkeys(t[0] for have in trigger.values() for _, t in have)
            table = [f"| `{e}` | {' and '.join(g for g, _ in have)} |" for e, have in trigger.items()]
            out.append("## Trigger events\n\n" + "\n\n".join(texts) + "\n\n| Event | Game |\n| --- | --- |\n" + "\n".join(table))

    text = escape("\n\n".join(out))

    def link(match):
        target = match.group(1)
        folder, _, leaf = target.rpartition("/")
        key = (folder.replace("../", "") or surface, leaf)
        if key not in slugs:
            raise SystemExit(f"{surface}/{name}: link to unknown page {target}")
        return f"](../../{slugs[key]}/{match.group(2) or ''})"

    text = re.sub(r"\]\(((?:\.\./)?(?:lua/|squirrel/)?[\w.]+)\.md(#[\w-]+)?\)", link, text)
    description = re.sub(r"\s+", " ", re.sub(r"[`*]", "", first[2]))
    description = re.split(r"(?<=[.!?]) ", description)[0][:160] if description else f"{title} in the {SURFACES[surface]} script API."
    front = ["---", f"title: {json.dumps(title)}", f"description: {json.dumps(description, ensure_ascii=False)}",
             f"slug: {'modders/scripting/reference/' + slugs[(surface, name)]}", "titleCaseHeadings: false", "---", ""]
    return "\n".join(front) + "\n" + text.rstrip() + "\n", kind, description, only, differs


def main():
    source, target = Path(sys.argv[1]), Path(sys.argv[2])
    pages = {}
    for port, game in GAMES:
        for surface in SURFACES:
            for path in sorted((source / port / surface).glob("*.md")):
                pages.setdefault((surface, path.stem), []).append((game, parse(path)))
    slugs = {}
    for surface, name in pages:
        slug = f"{surface}/{name.lower().replace('.', '-').strip('_')}"
        while slug in slugs.values():
            slug += "-type"
        slugs[(surface, name)] = slug
    if target.name != "reference":
        raise SystemExit("the output folder must be called 'reference', because it gets replaced")
    if target.exists():
        shutil.rmtree(target)
    index = {surface: [] for surface in SURFACES}
    report = []
    for (surface, name), found in sorted(pages.items(), key=lambda p: (p[0][0], p[0][1].lower())):
        text, kind, description, only, differs = page(surface, name, found, slugs)
        out = target / (slugs[(surface, name)] + ".md")
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(text, encoding="utf-8", newline="\n")
        games = only or ("both, with differences" if differs else "both")
        index[surface].append(f"| [{name}](./{slugs[(surface, name)]}/) | {kind} | {games} | {escape(description).replace('|', chr(92) + '|')} |")
        if only or differs:
            report.append(f"{surface}/{name}: {only + ' only' if only else 'differs in ' + ', '.join(differs[:12]) + (' ...' if len(differs) > 12 else '')}")
    body = ["---", "title: Script reference", "description: Every function, type and event scripts can use in REX and M2EX.",
            "slug: modders/scripting/reference", "sidebar:", "  order: 0", "titleCaseHeadings: false", "---", "",
            "**REX and M2EX.** This is everything a script can use, in one list for both games. These pages are made from the "
            "games themselves, so don't edit them by hand.", "",
            "Entries without a note work in both games. Anything else says **REX only** or **M2EX only**.", "",
            "There are two script languages. Squirrel is the games' own. Lua uses the same names as EOP, so existing EOP scripts "
            "keep working.", "",
            "An object such as a character or army reads as `null` (Squirrel) or `nil` (Lua) once it's gone. Check `.valid` before "
            "you use one you kept.", ""]
    for surface in ("squirrel", "lua"):
        body += [f"## {SURFACES[surface]}", "", "| Page | Kind | Games | What it is |", "| --- | --- | --- | --- |", *index[surface], ""]
    (target / "index.md").write_text("\n".join(body), encoding="utf-8", newline="\n")
    print(f"{len(pages)} pages, {len(report)} with differences")
    print("\n".join(report))


main()
