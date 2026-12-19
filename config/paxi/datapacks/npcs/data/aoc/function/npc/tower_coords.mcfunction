# Corvane's "Where is she?" button (from T5, when the Starlight opens), run as the player.
execute unless score #tower_set aoc_npc matches 1 run return run tellraw @s {"text":"Corvane: She hasn't said where. Ask me later.","color":"light_purple"}
tellraw @s [{"text":"Corvane: Her tower stands in the Starlight, near ","color":"light_purple"},{"score":{"name":"#tower_x","objective":"aoc_npc"}},{"text":" "},{"score":{"name":"#tower_z","objective":"aoc_npc"}},{"text":". Go through the rings, then walk. She doesn't like visitors who skip the walk."}]
