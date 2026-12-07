#!/usr/bin/env python3
"""Builds src/data/assetIndex.json from research/assets.json (read-only).

Maps every original URL basename (percent-decoded) to the stored file in
public/assets/. The manifest de-duplicates byte-identical files, so several
original names can resolve to one stored file.
"""
import json
from pathlib import Path
from urllib.parse import unquote, urlparse

ROOT = Path(__file__).resolve().parents[1]
man = json.loads((ROOT / "research/assets.json").read_text(encoding="utf-8"))
index, clashes = {}, []
for a in man["assets"]:
    for u in a["urls"]:
        if u.startswith(("inline:", "embedded:")):
            continue
        base = unquote(urlparse(u).path.rsplit("/", 1)[-1])
        if base in index and index[base] != a["file"]:
            clashes.append((base, index[base], a["file"]))
        index[base] = a["file"]
    index[a["file"]] = a["file"]
# Files in public/assets that the research manifest does not list (downloaded in the frontend phase).
extras = sorted(f.name for f in (ROOT / "public/assets").iterdir() if f.is_file() and f.name not in index and not f.name.startswith("."))
for name in extras:
    index[name] = name
print("extras not in research manifest:", extras)
out = ROOT / "src/data/assetIndex.json"
out.write_text(json.dumps(dict(sorted(index.items())), indent=0, ensure_ascii=False), encoding="utf-8")
print(len(index), "names ->", len({v for v in index.values()}), "files; clashes:", clashes)
