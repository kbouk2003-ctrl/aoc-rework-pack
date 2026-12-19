# Admin, once per world: stand where the camp center should be (Overworld spawn) and run this.
execute if score #camp aoc_npc matches 1 run return run tellraw @s {"text":"Camp already placed. To place again: scoreboard players reset #camp aoc_npc","color":"red"}
execute store success score #camp aoc_npc run place structure terralith:fortified_village ~ ~ ~
execute store success score #camp_near aoc_npc if score #camp aoc_npc matches 1
execute if score #camp aoc_npc matches 1 run function aoc:setup/clear_castle_loot
# 1 in 4 village starts is empty in Terralith's data, so try one spot further on.
execute unless score #camp aoc_npc matches 1 store success score #camp aoc_npc positioned ~64 ~ ~ run place structure terralith:fortified_village ~ ~ ~
execute unless score #camp aoc_npc matches 1 run return run tellraw @s {"text":"No village placed. Move a bit and run it again.","color":"red"}
execute unless score #camp_near aoc_npc matches 1 positioned ~64 ~ ~ run function aoc:setup/clear_castle_loot
tellraw @s {"text":"Village placed. Walk to the castle gate, run setworldspawn there, then place the NPCs with the aoc:setup/npc/... functions.","color":"green"}
