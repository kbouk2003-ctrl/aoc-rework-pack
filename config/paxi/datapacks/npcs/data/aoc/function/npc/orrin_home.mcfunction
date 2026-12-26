# The quest "Orrin Comes Home" runs this as a command reward. Places Orrin once, at the marked spot.
execute if score #npc_orrin aoc_npc matches 1 run return 0
scoreboard players set #orrin_due aoc_npc 1
execute unless score #orrin_set aoc_npc matches 1 run return run tellraw @a {"text":"Orrin is on his way. An admin still has to mark his workshop: /function aoc:setup/mark_orrin","color":"gold"}
function aoc:npc/orrin_load with storage aoc:npc orrin
scoreboard players set #orrin_try aoc_npc 0
schedule function aoc:npc/orrin_place 40t
