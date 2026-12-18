advancement revoke @s only aoc:skills/respec
puffish_skills skills reset @s aoc:engineering
puffish_skills skills reset @s aoc:arcane
puffish_skills skills reset @s aoc:naturalist
puffish_skills skills reset @s aoc:adventurer
scoreboard players set @s aoc_sk_spent 0
tellraw @s {"text":"Your skills are reset. You can spend your points again.","color":"light_purple"}
