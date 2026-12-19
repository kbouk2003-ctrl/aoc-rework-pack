# Run synchronously for one FTB reward. Preserve the world's existing notification setting.
execute store result storage aoc:quest_reward announce byte 1 run gamerule puffish_skills:announceNewPoints
execute if data storage aoc:quest_reward {announce:1b} run gamerule puffish_skills:announceNewPoints false
$puffish_skills points add @s aoc:$(tree) 1
execute if data storage aoc:quest_reward {announce:1b} run gamerule puffish_skills:announceNewPoints true
data remove storage aoc:quest_reward announce
