# Arcane Creation (packwiz)

Minecraft 1.21.1 · NeoForge 21.1.268 · packwiz pack. Clients and the server sync from this repo on launch.

- Pack URL for packwiz-installer: `https://raw.githubusercontent.com/kbouk2003-ctrl/aoc-rework-pack/main/pack.toml`
- Client: Prism Launcher instance with pre-launch command
  `"$INST_JAVA" -jar packwiz-installer-bootstrap.jar https://raw.githubusercontent.com/kbouk2003-ctrl/aoc-rework-pack/main/pack.toml`
- Lite client for weak PCs: same command with `main/pack-lite.toml`. Fewer looks-only mods, still quest backgrounds, no shaders. Same server.
  Install: Prism > Add Instance > Import > `https://raw.githubusercontent.com/kbouk2003-ctrl/aoc-rework-pack/main/install/Arcane-Creation-Lite.zip`
- Barebones client for the weakest PCs: same command with `main/pack-barebones.toml`. Lite without its extra looks and small helper mods. Same server.
  Install: the same way with `https://raw.githubusercontent.com/kbouk2003-ctrl/aoc-rework-pack/main/install/Arcane-Creation-Barebones.zip`
- Server: `java -jar packwiz-installer-bootstrap.jar -g -s server <pack URL>` runs before the server starts (see run.bat).

Mods are downloaded from Modrinth/CurseForge. The pack's own jars (arcanecreation, summoner, freezefix, grillingfix, leanjei, leanfix) are hosted in `mods/`.
