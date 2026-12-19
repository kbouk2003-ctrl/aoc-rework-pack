# Run as a stall NPC when someone talks to it. Resets every trade once per Minecraft day.
# The offers path is read from a preset, not proven on a live entity: test NPC-12.
execute store result score #day aoc_npc run time query day
execute if score @s aoc_restock = #day aoc_npc run return 0
data modify entity @s Offers.Recipes.Recipes[].uses set value 0
scoreboard players operation @s aoc_restock = #day aoc_npc
