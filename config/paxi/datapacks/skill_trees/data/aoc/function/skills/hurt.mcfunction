advancement revoke @s only aoc:skills/hurt
execute unless entity @s[tag=aoc_sk_arcane_arcane_ward] unless entity @s[tag=aoc_sk_adventurer_last_stand] run return 0
execute store result score @s aoc_sk_hp run data get entity @s Health 10
execute unless score @s aoc_sk_hp matches 1..100 run return 0
execute if entity @s[tag=aoc_sk_arcane_arcane_ward] run function aoc:skills/arcane_ward
execute if entity @s[tag=aoc_sk_adventurer_last_stand] run function aoc:skills/last_stand
