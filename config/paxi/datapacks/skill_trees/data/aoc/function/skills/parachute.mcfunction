execute store result score #now aoc_sk_spent run time query gametime
execute if score @s aoc_sk_t_chute > #now aoc_sk_spent run return 0
scoreboard players operation @s aoc_sk_t_chute = #now aoc_sk_spent
scoreboard players add @s aoc_sk_t_chute 3600
effect give @s minecraft:slow_falling 30 0 true
title @s actionbar {"text":"Parachute open","color":"#D9A343"}
playsound minecraft:item.armor.equip_elytra player @s ~ ~ ~ 1 0.8
