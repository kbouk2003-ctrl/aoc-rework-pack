# Quartermaster button, run as the player. Max 2 per player, ever. Counts only crowns in the inventory.
execute if score @s aoc_stab matches 2.. run return run tellraw @s {"text":"Quartermaster: Two is the limit. Even for you.","color":"aqua"}
execute store result score @s aoc_coins run clear @s numismatics:crown 0
execute if score @s aoc_coins matches ..2 run return run tellraw @s {"text":"Quartermaster: Three crowns. Counted.","color":"aqua"}
clear @s numismatics:crown 3
give @s createcraftedbeginning:chunk_stabilizer 1
scoreboard players add @s aoc_stab 1
