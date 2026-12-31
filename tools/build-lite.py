"""Builds the two light packs from the full index:
  Lite:       pack-lite.toml, index-lite.toml and lite/
  Barebones:  pack-barebones.toml, index-barebones.toml and barebones/

Run from the repo root AFTER `packwiz refresh`:   py -I tools/build-lite.py
Each is the full pack minus the files below, plus replacements. Both keep every mod the server needs,
so their players join the same server.
Mods only in lite: lite/mods/*.pw.toml (Cirrus, and the NeoForge build of Continuity, which needs no Connector or Fabric API).
Barebones leaves out more mods (DROP_MORE) and has its own files in barebones/. It shares the still quest
pictures and the map settings in lite/.
"""
import glob, hashlib, json, os, re, sys, tomllib
from concurrent.futures import ThreadPoolExecutor
from PIL import Image

# Mods left out, by the start of the file name in mods/. Join-tested: a full server refuses clients without
# watut, waves, bookshelf, justenoughbreeding, visualworkbench or jade, so those must stay.
# forgified-fabric-api stays too: without it the old copy inside TxniLib loads, and joining a single-player world fails.
DROP_MODS = """
voxy roxy iris-neoforge iris-bonk irissearch colorwheel euphoriapatcher
continuity cit-resewn connector-2
entity-model-features entity-texture-features emf-compat touch-n-motion skinlayers3d
sound-physics lambdynamiclights sable-dynamic-lights outlinestuff
fancymenu drippyloadingscreen melody
boatiview cutthrough do-a-barrel-roll highlighter iceberg
enchdesc prickle serverbrowser epherolib cute-cats kaleidoscope-texture-expansion ponder-for-kaleidoscope-cookery
simplerpc craterlib jadeaddons sablejade pickupnotifier
justenoughprofessions justenoughresources
betterbiomeblend rolling-tones better-compatability-checker
""".split()
# Left out of barebones as well.
DROP_MORE = """
controlling searchables betterthirdperson chat-heads appleskin pretty-rain swinging-lanterns particular-reforged
punchy
""".split()
DROP_MORE_DIRS = ("config/punchy/", "config/punchy_moves/")
# Resource packs that stay. The rest only changes looks or adds languages. Stay True needs a Continuity build.
KEEP_PACKS = {"AOC Resources.zip", "createadvancementplague.zip", "Create_Addons_Fix_v1.zip", "Create_FTBQuests.zip",
              "guiretextures-1.11.zip", "Create_UI_1.21.zip", "Stay_True_1.21.zip",
              "rainbows-foliage.pw.toml",  # needs the Polytone mod; on by default in lite, off in barebones
              "fluid-foolish.pw.toml"}  # Fluid & Foolish holds every animation Punchy Moves plays
DROP_DIRS = ("shaderpacks/", "fancymenu_data/", "config/fancymenu/", "config/drippyloadingscreen/", "config/continuity.json")
LITE_PACKS = {"Stay_True_1.21.zip", "fluid-foolish.pw.toml"}  # not in barebones
TEX = "kubejs/assets/kubejs/textures/block/"
UNUSED = {"ac_deeper_dark", "ac_ae2"}  # animated pictures that no quest page uses
Image.MAX_IMAGE_PIXELS = None

def sha(p): return hashlib.sha256(open(p, "rb").read()).hexdigest()

def still(meta):
    name = os.path.basename(meta)[:-len(".png.mcmeta")]
    if name in UNUSED: return
    a = json.load(open(meta, encoding="utf8"))["animation"]
    im = Image.open(meta[:-len(".mcmeta")])
    out = f"lite/{TEX}{name}.png"
    frame = im.crop((0, 0, a["width"], a["height"]))
    if os.path.exists(out):
        old = Image.open(out)
        if old.size == frame.size and old.convert("RGBA").tobytes() == frame.convert("RGBA").tobytes(): return
    os.makedirs(os.path.dirname(out), exist_ok=True)
    frame.save(out, optimize=True)

metas = glob.glob(TEX + "*.png.mcmeta")
with ThreadPoolExecutor(8) as p: list(p.map(still, metas))
animated = {TEX + os.path.basename(m)[:-len(".mcmeta")] for m in metas}

files = tomllib.load(open("index.toml", "rb"))["files"]
q = lambda s: json.dumps(s, ensure_ascii=False)

def tree(d):
    return {os.path.relpath(p, d).replace("\\", "/"): p.replace("\\", "/")
            for p in glob.glob(d + "/**/*", recursive=True) if os.path.isfile(p)}

def build(key, title, drop, keep, extra, dirs=DROP_DIRS):
    used, dropped, out = set(), [], []
    for f in files:
        n = f["file"]
        if n.startswith("mods/"):
            hit = [d for d in drop if n[5:].startswith(d)]
            if hit: used.update(hit); dropped.append(n[5:]); continue
        if n.startswith(dirs): continue
        if n.startswith("resourcepacks/") and n[14:] not in keep: continue
        if n in animated or (n.endswith(".mcmeta") and n[:-7] in animated): continue
        if n in extra: continue
        out.append(f)
    for dest, src in extra.items():
        e = {"file": src, "alias": dest, "hash": sha(src)}
        if src.endswith(".pw.toml"): e.update(alias="mods/" + tomllib.load(open(src, "rb"))["filename"], metafile=True)
        out.append(e)
    miss = [d for d in drop if d not in used]
    if miss: sys.exit(f"{key}: no mod file matches: {miss}")
    index = f"index-{key}.toml"
    with open(index, "w", encoding="utf8", newline="\n") as o:
        o.write('hash-format = "sha256"\n')
        for f in sorted(out, key=lambda f: f.get("alias", f["file"])):
            o.write("\n[[files]]\n")
            for k in ("file", "alias", "hash", "metafile"):
                if k in f: o.write(f"{k} = {'true' if f[k] is True else q(f[k])}\n")
    pack = open("pack.toml", encoding="utf8").read()
    pack = re.sub(r'(?m)^name = ".*"', f'name = "{title}"', pack)
    pack = pack.replace('file = "index.toml"', f'file = "{index}"')
    pack = re.sub(r'(?m)^hash = ".*"', f'hash = "{sha(index)}"', pack)
    open(f"pack-{key}.toml", "w", encoding="utf8", newline="\n").write(pack)
    print(f"{title}: {len(dropped)} mods left out; {len(animated)} animated pictures replaced; {len(out)} files of {len(files)}")

lite = tree("lite")
shared = {d: s for d, s in lite.items() if d.startswith(TEX) or d == "config/embersatlas/client.json"}
build("lite", "Arcane Creation Lite", DROP_MODS, KEEP_PACKS, lite)
build("barebones", "Arcane Creation Barebones", DROP_MODS + DROP_MORE, KEEP_PACKS - LITE_PACKS, shared | tree("barebones"),
      DROP_DIRS + DROP_MORE_DIRS)
