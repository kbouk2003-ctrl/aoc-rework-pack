# Deceive path: the finale quest's command reward runs this. She leaves the tower top for good.
# Her chunk may not be loaded, so load it, delete her 2 seconds later, then unload it. Untested (easy_npc delete).
execute if score #maelis_gone aoc_npc matches 1 run return 0
scoreboard players set #maelis_gone aoc_npc 1
function aoc:npc/maelis_load with storage aoc:npc maelis
schedule function aoc:npc/maelis_delete 40t
