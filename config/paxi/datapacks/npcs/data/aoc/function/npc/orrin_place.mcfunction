# Tries again every 2 seconds, up to 30 times, until the marked chunk is loaded and Orrin stands there.
execute if score #npc_orrin aoc_npc matches 1 run return 0
function aoc:npc/orrin_spawn with storage aoc:npc orrin
execute if score #npc_orrin aoc_npc matches 1 run return 1
scoreboard players add #orrin_try aoc_npc 1
execute if score #orrin_try aoc_npc matches ..30 run schedule function aoc:npc/orrin_place 40t
