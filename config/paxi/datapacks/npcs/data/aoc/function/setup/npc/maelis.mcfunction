# Admin: stand where this NPC should be, run this once. Turn it afterwards in the editor if needed.
execute if score #npc_maelis aoc_npc matches 1 run return run tellraw @s {"text":"Already placed. To replace: delete the old one (easy_npc delete), then scoreboard players reset #npc_maelis aoc_npc","color":"red"}
easy_npc preset import data easy_npc:preset/humanoid_slim/aoc_maelis.npc.snbt ~ ~ ~
execute store result storage aoc:npc maelis.x int 1 run data get entity @s Pos[0]
execute store result storage aoc:npc maelis.z int 1 run data get entity @s Pos[2]
scoreboard players set #npc_maelis aoc_npc 1
