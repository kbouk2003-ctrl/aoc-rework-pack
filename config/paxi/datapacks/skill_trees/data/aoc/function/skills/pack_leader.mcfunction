execute store result score #now aoc_sk_spent run time query gametime
execute if score @s aoc_sk_t_pack > #now aoc_sk_spent run return 0
scoreboard players operation @s aoc_sk_t_pack = #now aoc_sk_spent
scoreboard players add @s aoc_sk_t_pack 100
tag @s add aoc_sk_me
scoreboard players set #pets aoc_sk_spent 6
execute as @e[type=!minecraft:player,distance=..16,sort=nearest] if function aoc:skills/is_mine run function aoc:skills/pack_buff
tag @s remove aoc_sk_me
