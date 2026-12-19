# Quartermaster button, run as the player. "A day" = a Minecraft day. Counts only cogs in the inventory.
execute store result score @s aoc_day run time query day
execute if score @s aoc_day = @s aoc_bundle_day run return run tellraw @s {"text":"Quartermaster: Not today. Come back tomorrow.","color":"aqua"}
execute store result score @s aoc_coins run clear @s numismatics:cog 0
execute if score @s aoc_coins matches ..1 run return run tellraw @s {"text":"Quartermaster: Two cogs. Not one.","color":"aqua"}
clear @s numismatics:cog 2
# T2 rescue bundle: tier 2 materials at about 3x their crafting value (economy page). Later tiers: not built yet.
give @s create:brass_ingot 2
give @s irons_spellbooks:arcane_ingot 1
scoreboard players operation @s aoc_bundle_day = @s aoc_day
tellraw @s {"text":"Quartermaster: Counted. Don't come back hungry.","color":"aqua"}
