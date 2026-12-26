# Tries again every 2 seconds, up to 30 times, until her chunk is loaded and she is gone.
execute in eternal_starlight:starlight store result score #maelis_gone aoc_npc run easy_npc delete @e[type=easy_npc:humanoid_slim,name="Maelis"]
execute if score #maelis_gone aoc_npc matches 1.. run scoreboard players set #maelis_gone aoc_npc 1
execute if score #maelis_gone aoc_npc matches 1 run return run function aoc:npc/maelis_unload with storage aoc:npc maelis
scoreboard players add #maelis_try aoc_npc 1
execute if score #maelis_try aoc_npc matches ..30 run return run schedule function aoc:npc/maelis_delete 40t
function aoc:npc/maelis_unload with storage aoc:npc maelis
