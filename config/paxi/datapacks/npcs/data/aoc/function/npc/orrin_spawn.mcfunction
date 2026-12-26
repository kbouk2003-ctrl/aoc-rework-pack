$execute in minecraft:overworld positioned $(x) $(y) $(z) unless loaded ~ ~ ~ run return 0
$execute in minecraft:overworld positioned $(x) $(y) $(z) store result score #npc_orrin aoc_npc run easy_npc preset import data easy_npc:preset/humanoid/aoc_orrin.npc.snbt ~ ~ ~
$execute if score #npc_orrin aoc_npc matches 1 in minecraft:overworld positioned $(x) $(y) $(z) run forceload remove ~ ~
