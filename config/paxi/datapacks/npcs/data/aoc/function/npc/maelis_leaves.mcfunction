# Deceive path: the finale quest's command reward runs this. She leaves the tower top for good.
# Her chunk may not be loaded, so load it, delete her, then unload it.
execute if score #maelis_gone aoc_npc matches 1 run return 0
function aoc:npc/maelis_load with storage aoc:npc maelis
scoreboard players set #maelis_try aoc_npc 0
schedule function aoc:npc/maelis_delete 40t
