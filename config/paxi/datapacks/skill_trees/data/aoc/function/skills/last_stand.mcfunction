execute store result score #now aoc_sk_spent run time query gametime
execute if score @s aoc_sk_t_stand > #now aoc_sk_spent run return 0
scoreboard players operation @s aoc_sk_t_stand = #now aoc_sk_spent
scoreboard players add @s aoc_sk_t_stand 2400
effect give @s minecraft:resistance 8 0 false
title @s actionbar {"text":"Last Stand","color":"#ea5a48"}
playsound minecraft:item.shield.block player @s ~ ~ ~ 0.7 0.7
