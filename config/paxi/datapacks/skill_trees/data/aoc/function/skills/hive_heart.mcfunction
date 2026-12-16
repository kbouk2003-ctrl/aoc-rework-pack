execute store result score #now aoc_sk_spent run time query gametime
execute if score @s aoc_sk_t_honey > #now aoc_sk_spent run return 0
scoreboard players operation @s aoc_sk_t_honey = #now aoc_sk_spent
scoreboard players add @s aoc_sk_t_honey 600
effect give @s minecraft:regeneration 6 1 true
