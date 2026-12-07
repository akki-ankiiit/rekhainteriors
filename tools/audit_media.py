"""List public/assets files that nothing in src/ references. Writes research/media-audit.json."""
import json, os, re, glob
A = "public/assets"
files = sorted(os.listdir(A))
text = ""
for f in glob.glob("src/**/*", recursive=True) + ["index.html"]:
    if os.path.isfile(f) and not f.endswith("assetIndex.json") and f.endswith((".jsx", ".js", ".css", ".json", ".html")):
        text += open(f, errors="ignore").read()
index = json.load(open("src/data/assetIndex.json"))
refd_names = set(re.findall(r"[\w%. \-]+\.(?:webp|jpg|jpeg|png|svg|mp4|webm|json|woff2|af|pdf|ttf|gif)", text))
used = set()
def mark(name):
    name = name.replace("%20", " ")
    used.add(index.get(name, name))
    used.add(name)
for n in refd_names: mark(n.strip())
# srcset variants of any referenced stem
stems = {os.path.splitext(u)[0] for u in list(used)}
for f in files:
    stem = re.sub(r"-p-\d+$", "", os.path.splitext(f)[0])
    if stem in stems and f.endswith(".webp"): used.add(f)
unused = [f for f in files if f not in used]
size = lambda fs: sum(os.path.getsize(f"{A}/{f}") for f in fs)
by_ext = {}
for f in unused: by_ext.setdefault(f.rsplit(".", 1)[-1], []).append(f)
out = {"total_files": len(files), "total_mb": round(size(files)/1e6, 1), "unused_files": len(unused), "unused_mb": round(size(unused)/1e6, 1),
       "unused_by_ext": {k: {"n": len(v), "mb": round(size(v)/1e6, 1)} for k, v in by_ext.items()}, "unused": unused}
json.dump(out, open("research/media-audit.json", "w"), indent=1)
print({k: v for k, v in out.items() if k != "unused"})
print([f for f in unused if not f.endswith((".jpg", ".png"))][:60])
