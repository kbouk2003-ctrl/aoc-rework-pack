execute store result score #now aoc_sk_spent run time query gametime
execute if score @s aoc_sk_t_table > #now aoc_sk_spent run return 0
scoreboard players operation @s aoc_sk_t_table = #now aoc_sk_spent
scoreboard players add @s aoc_sk_t_table 600
effect give @a[distance=..8] minecraft:regeneration 5 1 true
playsound minecraft:entity.player.burp player @a[distance=..8] ~ ~ ~ 0.4 1.2
