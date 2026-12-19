# Admin: stand where this NPC should be, run this once. Turn it afterwards in the editor if needed.
execute if score #npc_folk_cartwright aoc_npc matches 1 run return run tellraw @s {"text":"Already placed. To replace: delete the old one (easy_npc delete), then scoreboard players reset #npc_folk_cartwright aoc_npc","color":"red"}
easy_npc preset import data easy_npc:preset/humanoid/aoc_folk_cartwright.npc.snbt ~ ~ ~
scoreboard players set #npc_folk_cartwright aoc_npc 1
