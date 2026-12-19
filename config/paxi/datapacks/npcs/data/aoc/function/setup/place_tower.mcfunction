# Admin, once per world: stand in the Eternal Starlight on fairly flat ground and run this.
execute unless dimension eternal_starlight:starlight run return run tellraw @s {"text":"Run this in the Eternal Starlight.","color":"red"}
execute if score #tower_set aoc_npc matches 1 run return run tellraw @s {"text":"Tower already placed. To place again: scoreboard players reset #tower_set aoc_npc","color":"red"}
# IDAS template is 79 x 164 x 79. Sink the foundation so the entry room meets the ground.
execute store result score #tower_y aoc_npc run data get entity @s Pos[1]
execute unless score #tower_y aoc_npc matches -44..176 run return run tellraw @s {"text":"The tower needs 20 blocks below you and 143 above. Pick a site between Y -44 and 176.","color":"red"}
execute store success score #tower_set aoc_npc run place template idas:archmages_tower/archmages_tower1 ~-39 ~-20 ~-39
execute unless score #tower_set aoc_npc matches 1 run return run tellraw @s {"text":"Tower placement failed. Wait for nearby chunks to load and try again.","color":"red"}
# Resolve all 27 template connectors to their authored final state (air). Only replace jigsaws.
fill ~-11 ~2 ~-10 ~10 ~24 ~10 minecraft:air replace minecraft:jigsaw
fill ~-8 ~34 ~-8 ~8 ~79 ~8 minecraft:air replace minecraft:jigsaw
fill ~-11 ~85 ~-9 ~12 ~85 ~9 minecraft:air replace minecraft:jigsaw
# Fill the Ars Nouveau gaps (Ars is not in the pack) with Spellbook decor and loot chests.
execute positioned ~-39 ~-20 ~-39 run function aoc:setup/tower_decor
execute store result score #tower_x aoc_npc run data get entity @s Pos[0]
execute store result score #tower_z aoc_npc run data get entity @s Pos[2]
tellraw @s {"text":"Tower placed. Corvane now gives these coordinates from T5. Climb to the top floor and run aoc:setup/npc/maelis there.","color":"green"}
