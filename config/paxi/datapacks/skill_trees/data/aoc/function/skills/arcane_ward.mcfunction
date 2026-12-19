execute store result score #now aoc_sk_spent run time query gametime
execute if score @s aoc_sk_t_ward > #now aoc_sk_spent run return 0
scoreboard players operation @s aoc_sk_t_ward = #now aoc_sk_spent
scoreboard players add @s aoc_sk_t_ward 3600
effect give @s minecraft:absorption 10 1 true
title @s actionbar {"text":"Arcane Ward","color":"#3F6FE0"}
playsound minecraft:block.amethyst_block.chime player @s ~ ~ ~ 1 0.7
