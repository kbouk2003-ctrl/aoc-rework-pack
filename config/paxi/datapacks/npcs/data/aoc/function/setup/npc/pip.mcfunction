# Admin: stand where this NPC should be, run this once. Turn it afterwards in the editor if needed.
execute if score #npc_pip aoc_npc matches 1 run return run tellraw @s {"text":"Already placed. To replace: delete the old one (easy_npc delete), then scoreboard players reset #npc_pip aoc_npc","color":"red"}
easy_npc preset import data easy_npc:preset/humanoid_slim/aoc_pip.npc.snbt ~ ~ ~
setblock ~2 ~ ~ paraglider:goddess_statue
scoreboard players set #npc_pip aoc_npc 1
