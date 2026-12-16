function aoc:skills/count
$execute if score @s aoc_sk_spent matches 29.. run puffish_skills skills lock @s $(c) $(s)
execute if score @s aoc_sk_spent matches 29.. run tellraw @s {"text":"You can spend 28 skill points in total. Drink a Potion of Second Thoughts to choose again.","color":"red"}
execute if score @s aoc_sk_spent matches 29.. run function aoc:skills/count
