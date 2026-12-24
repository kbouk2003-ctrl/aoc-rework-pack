# Admin: stand where Orrin's workshop is (Overworld) and run this any time before the ending. Run again to move the mark.
execute unless dimension minecraft:overworld run return run tellraw @s {"text":"Run this in the Overworld.","color":"red"}
data modify storage aoc:npc orrin.x set from entity @s Pos[0]
data modify storage aoc:npc orrin.y set from entity @s Pos[1]
data modify storage aoc:npc orrin.z set from entity @s Pos[2]
scoreboard players set #orrin_set aoc_npc 1
tellraw @s {"text":"Marked. Orrin appears here after the quest Orrin Comes Home.","color":"green"}
# The quest was already finished without a mark: bring him now.
execute if score #orrin_due aoc_npc matches 1 run function aoc:npc/orrin_home
