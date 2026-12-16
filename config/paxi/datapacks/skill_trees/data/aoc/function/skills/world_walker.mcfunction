execute store result score #now aoc_sk_spent run time query gametime
execute if score @s aoc_sk_t_world > #now aoc_sk_spent run return 0
scoreboard players operation @s aoc_sk_t_world = #now aoc_sk_spent
scoreboard players add @s aoc_sk_t_world 6000
effect give @s minecraft:speed 60 0 true
effect give @s minecraft:resistance 60 0 false
effect give @s minecraft:night_vision 60 0 false
title @s actionbar {"text":"World Walker","color":"#ea5a48"}
