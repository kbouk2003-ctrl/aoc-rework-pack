// Armor pass (Kole's armor brief, Dec 20). ONE table for the armor sets this pass touches:
//   sets:  key -> look number in the brief, name, core, tier, weight, the pieces per slot (alternatives count as the same
//          piece, so a render variant or a shared robe never doubles a bonus), the set perk and its text.
//          perk = [attribute, amount, operation, condition]; it applies only while every listed slot is worn and the
//          condition ('' = always) holds. Written by drafts/armor-pass/armor_sets_plan.py: edit the plan, then run it.
//   stats: item -> [armor, toughness] for one piece. It replaces the mod's own armor and toughness (startup, so the
//          tooltip and the armor bar match). Fantasy Armor is not here: its two config files carry its stats.
// Server: server_scripts/armor_sets.js gives the perks. Client: client_scripts/armor_sets.js shows them in tooltips.
// drafts/armor-pass/armor_pass.py reads this table (JSON between the two markers) for the before/after matrix.
global.AOC_ARMOR = /*TABLE*/{
 "sets": {
  "hedge_witch": {"look": "131", "name": "Hedge Witch", "core": "Arcane", "spec": "Witch", "tier": 1, "weight": "light", "slots": {"feet": ["hexerei:witch_boots"], "chest": ["hexerei:witch_chestplate"], "head": ["hexerei:witch_helmet"]}, "perk": [["irons_spellbooks:mana_regen", 0.02, "add_multiplied_base", ""]], "text": "+2% mana regeneration", "cost": "hat: wool, leather, sage (T1, no cauldron); robe and boots unchanged", "status": "implemented, not booted"},
  "sporekeeper": {"look": "132", "name": "Sporekeeper", "core": "Naturalist", "spec": "Mycologist", "tier": 2, "weight": "light", "slots": {"feet": ["hexerei:witch_boots"], "chest": ["hexerei:witch_chestplate"], "head": ["hexerei:mushroom_witch_hat"]}, "perk": [["irons_spellbooks:nature_spell_power", 0.03, "add_multiplied_base", ""]], "text": "+3% nature spell power", "cost": "mixing cauldron: hat + red and brown mushrooms + sage + 1 T2 tech or magic", "status": "implemented, not booted"},
  "sepulchral_keeper": {"look": "093", "name": "Sepulchral Keeper", "core": "Arcane", "spec": "Necromancer", "tier": 2, "weight": "light", "slots": {"feet": ["fantasy_armor:grave_sentinel_boots"], "legs": ["fantasy_armor:grave_sentinel_leggings"], "chest": ["fantasy_armor:grave_sentinel_chestplate"], "head": ["fantasy_armor:grave_sentinel_helmet"]}, "perk": [["irons_spellbooks:blood_spell_power", 0.03, "add_multiplied_base", ""]], "text": "+3% blood spell power (brief: undead summon defense; no summon perk, Summoning stays untouched)", "cost": "bone, lily of the valley, Moon Crystal, T2 magic (Arcane Ingot)", "status": "implemented, not booted"},
  "suntrail_tracker": {"look": "096", "name": "Suntrail Tracker", "core": "Naturalist", "spec": "Ranger", "tier": 3, "weight": "medium", "slots": {"feet": ["fantasy_armor:gilded_hunt_boots"], "legs": ["fantasy_armor:gilded_hunt_leggings"], "chest": ["fantasy_armor:gilded_hunt_chestplate"], "head": ["fantasy_armor:gilded_hunt_helmet"]}, "perk": [["apothic_attributes:draw_speed", 0.04, "add_multiplied_base", "still"]], "text": "+4% draw speed while standing still", "cost": "leather, raw gold, skyjade chest focus, T3 found/any", "status": "implemented, not booted"},
  "marsh_pathfinder": {"look": "097", "name": "Marsh Pathfinder", "core": "Naturalist", "spec": "Explorer", "tier": 3, "weight": "medium", "slots": {"feet": ["fantasy_armor:forgotten_trace_boots"], "legs": ["fantasy_armor:forgotten_trace_leggings"], "chest": ["fantasy_armor:forgotten_trace_chestplate"], "head": ["fantasy_armor:forgotten_trace_helmet"]}, "perk": [["minecraft:generic.water_movement_efficiency", 0.04, "add_value", ""]], "text": "+0.04 water movement efficiency (no breath change; T3 cap 4%)", "cost": "leather, kelp, prismarine crystals chest focus, T3 found/any", "status": "implemented, not booted"},
  "siege_harness": {"look": "099", "name": "Siege Harness", "core": "Tech", "spec": "Artillerist", "tier": 4, "weight": "medium", "slots": {"feet": ["fantasy_armor:flesh_of_the_feaster_boots"], "legs": ["fantasy_armor:flesh_of_the_feaster_leggings"], "chest": ["fantasy_armor:flesh_of_the_feaster_chestplate"], "head": ["fantasy_armor:flesh_of_the_feaster_helmet"]}, "perk": [["minecraft:generic.knockback_resistance", 0.05, "add_value", ""]], "text": "+0.05 knockback resistance (brief: heavy-gun recoil control)", "cost": "steel, slime, iron block, T4 tech", "status": "implemented, not booted"},
  "foundry_operator": {"look": "101", "name": "Foundry Operator", "core": "Tech", "spec": "Engineer", "tier": 4, "weight": "medium", "slots": {"feet": ["fantasy_armor:eclipse_soldier_boots"], "legs": ["fantasy_armor:eclipse_soldier_leggings"], "chest": ["fantasy_armor:eclipse_soldier_chestplate"], "head": ["fantasy_armor:eclipse_soldier_helmet"]}, "perk": [["apothic_attributes:mining_speed", 0.05, "add_multiplied_base", ""]], "text": "+5% mining speed (tool handling)", "cost": "brass, precision mechanism, T4 tech", "status": "implemented, not booted"},
  "steamwright_boiler": {"look": "107", "name": "Steamwright Boiler", "core": "Tech", "spec": "Engineer", "tier": 4, "weight": "medium", "slots": {"feet": ["fantasy_armor:crucible_knight_boots"], "legs": ["fantasy_armor:crucible_knight_leggings"], "chest": ["fantasy_armor:crucible_knight_chestplate"], "head": ["fantasy_armor:crucible_knight_helmet"]}, "perk": [["minecraft:generic.burning_time", -0.05, "add_multiplied_base", ""]], "text": "-5% burning time (heat utility; Regeneration removed)", "cost": "steel, blaze powder, fluid tank, T4 tech", "status": "implemented, not booted"},
  "clockwork_castellan": {"look": "108", "name": "Clockwork Castellan", "core": "Tech", "spec": "Tinkerer", "tier": 4, "weight": "medium", "slots": {"feet": ["fantasy_armor:chess_board_knight_boots"], "legs": ["fantasy_armor:chess_board_knight_leggings"], "chest": ["fantasy_armor:chess_board_knight_chestplate"], "head": ["fantasy_armor:chess_board_knight_helmet"]}, "perk": [["apothic_attributes:cooldown_reduction", 0.05, "add_value", ""]], "text": "+5% item cooldown reduction (gadgets)", "cost": "diamond, honeycomb, precision mechanism chest focus, T4 tech", "status": "implemented, not booted"},
  "hunters_longcoat": {"look": "110", "name": "Hunter's Longcoat", "core": "Tech", "spec": "Gunslinger", "tier": 5, "weight": "medium", "slots": {"feet": ["fantasy_armor:lady_maria_boots"], "legs": ["fantasy_armor:lady_maria_leggings"], "chest": ["fantasy_armor:lady_maria_chestplate"], "head": ["fantasy_armor:lady_maria_helmet"]}, "perk": [["apothic_attributes:draw_speed", 0.06, "add_multiplied_base", ""]], "text": "+6% draw speed (brief: faster first reload after evasion)", "cost": "leather, feather, T5 tech", "status": "implemented, not booted"},
  "roseguard": {"look": "111", "name": "Roseguard", "core": "Adventurer", "spec": "Duelist", "tier": 4, "weight": "medium", "slots": {"feet": ["fantasy_armor:malenia_boots"], "legs": ["fantasy_armor:malenia_leggings"], "chest": ["fantasy_armor:malenia_chestplate"], "head": ["fantasy_armor:malenia_helmet"]}, "perk": [["minecraft:generic.attack_speed", 0.05, "add_multiplied_base", ""]], "text": "+5% attack speed (brief: riposte window)", "cost": "diamond, rose bush, ghast tear chest focus, T4 any", "status": "implemented, not booted"},
  "roadside_blade": {"look": "115", "name": "Roadside Blade", "core": "Adventurer", "spec": "Samurai", "tier": 2, "weight": "medium", "slots": {"feet": ["fantasy_armor:ronin_boots"], "legs": ["fantasy_armor:ronin_leggings"], "chest": ["fantasy_armor:ronin_chestplate"], "head": ["fantasy_armor:ronin_helmet"]}, "perk": [["minecraft:generic.attack_speed", 0.03, "add_multiplied_base", ""]], "text": "+3% attack speed (no sprint bonus)", "cost": "iron, sugar cane, canvas chest focus, T2 any", "status": "implemented, not booted"},
  "dawn_reactor": {"look": "117", "name": "Dawn Reactor", "core": "Tech", "spec": "Artificer", "tier": 5, "weight": "medium", "slots": {"feet": ["fantasy_armor:spark_of_dawn_boots"], "legs": ["fantasy_armor:spark_of_dawn_leggings"], "chest": ["fantasy_armor:spark_of_dawn_chestplate"], "head": ["fantasy_armor:spark_of_dawn_helmet"]}, "perk": [["apothic_attributes:mining_speed", 0.07, "add_multiplied_base", ""]], "text": "+7% mining speed (powered tools, not weapon damage)", "cost": "brass, amethyst, T5 tech or tech + magic", "status": "implemented, not booted"},
  "dragonslayer": {"look": "102", "name": "Dragonslayer", "core": "Adventurer", "spec": "Dragon Hunter", "tier": 4, "weight": "heavy", "slots": {"feet": ["fantasy_armor:dragonslayer_boots"], "legs": ["fantasy_armor:dragonslayer_leggings"], "chest": ["fantasy_armor:dragonslayer_chestplate"], "head": ["fantasy_armor:dragonslayer_helmet"]}, "perk": [["irons_spellbooks:fire_magic_resist", 0.05, "add_multiplied_base", ""]], "text": "+5% fire magic resistance (was Strength)", "cost": "unchanged", "status": "implemented, not booted (conflict fix)"},
  "dead_gladiator": {"look": "103", "name": "Dead Gladiator", "core": "Adventurer", "spec": "Berserker", "tier": 4, "weight": "heavy", "slots": {"feet": ["fantasy_armor:dead_gladiator_boots"], "legs": ["fantasy_armor:dead_gladiator_leggings"], "chest": ["fantasy_armor:dead_gladiator_chestplate"], "head": ["fantasy_armor:dead_gladiator_helmet"]}, "perk": [["minecraft:generic.attack_speed", 0.05, "add_multiplied_base", ""]], "text": "+5% attack speed (was Regeneration)", "cost": "unchanged", "status": "implemented, not booted (conflict fix)"},
  "dawncrest": {"look": "104", "name": "Dawncrest", "core": "Adventurer", "spec": "Paladin", "tier": 4, "weight": "heavy", "slots": {"feet": ["fantasy_armor:dawncrest_boots"], "legs": ["fantasy_armor:dawncrest_leggings"], "chest": ["fantasy_armor:dawncrest_chestplate"], "head": ["fantasy_armor:dawncrest_helmet"]}, "perk": [["apothic_attributes:healing_received", 0.05, "add_multiplied_base", ""]], "text": "+5% healing received (was Regeneration)", "cost": "unchanged", "status": "implemented, not booted (conflict fix)"},
  "dark_cover": {"look": "106", "name": "Dark Cover", "core": "Adventurer", "spec": "Dread Knight", "tier": 4, "weight": "heavy", "slots": {"feet": ["fantasy_armor:dark_cover_boots"], "legs": ["fantasy_armor:dark_cover_leggings"], "chest": ["fantasy_armor:dark_cover_chestplate"], "head": ["fantasy_armor:dark_cover_helmet"]}, "perk": [["irons_spellbooks:spell_resist", 0.05, "add_multiplied_base", ""]], "text": "+5% spell resistance (was Strength)", "cost": "unchanged", "status": "implemented, not booted (conflict fix)"},
  "ornstein": {"look": "113", "name": "Ornstein", "core": "Adventurer", "spec": "Dragon Hunter", "tier": 5, "weight": "heavy", "slots": {"feet": ["fantasy_armor:ornstein_boots"], "legs": ["fantasy_armor:ornstein_leggings"], "chest": ["fantasy_armor:ornstein_chestplate"], "head": ["fantasy_armor:ornstein_helmet"]}, "perk": [["irons_spellbooks:fire_magic_resist", 0.07, "add_multiplied_base", ""]], "text": "+7% fire magic resistance (was Resistance)", "cost": "unchanged", "status": "implemented, not booted (conflict fix)"},
  "redeemer": {"look": "114", "name": "Redeemer", "core": "Adventurer", "spec": "Paladin", "tier": 5, "weight": "heavy", "slots": {"feet": ["fantasy_armor:redeemer_boots"], "legs": ["fantasy_armor:redeemer_leggings"], "chest": ["fantasy_armor:redeemer_chestplate"], "head": ["fantasy_armor:redeemer_helmet"]}, "perk": [["apothic_attributes:healing_received", 0.07, "add_multiplied_base", ""]], "text": "+7% healing received (was Strength)", "cost": "unchanged", "status": "implemented, not booted (conflict fix)"},
  "golden_execution": {"look": "095", "name": "Golden Execution", "core": "Adventurer", "spec": "Berserker", "tier": 6, "weight": "heavy", "slots": {"feet": ["fantasy_armor:golden_execution_boots"], "legs": ["fantasy_armor:golden_execution_leggings"], "chest": ["fantasy_armor:golden_execution_chestplate"], "head": ["fantasy_armor:golden_execution_helmet"]}, "perk": [["minecraft:generic.attack_speed", 0.08, "add_multiplied_base", ""]], "text": "+8% attack speed (was Strength)", "cost": "unchanged", "status": "implemented, not booted (conflict fix)"},
  "gloam_rider": {"look": "138", "name": "Gloam Rider", "core": "Adventurer", "spec": "Dread Knight", "tier": 2, "weight": "heavy", "slots": {"feet": ["soulscraft_tarnished_legacy:night_rider_boots"], "legs": ["soulscraft_tarnished_legacy:night_rider_leggings"], "chest": ["soulscraft_tarnished_legacy:night_rider_chestplate"], "head": ["soulscraft_tarnished_legacy:night_rider_helmet"]}, "perk": [["minecraft:generic.knockback_resistance", 0.15, "add_value", ""], ["minecraft:generic.movement_speed", 0.02, "add_multiplied_base", ""]], "text": "+0.15 knockback resistance, +2% speed (brief: 3% mounted speed after a clean hit)", "cost": "iron, insignia, black wool; chest: phantom membrane, T2 found/any", "status": "implemented, not booted"},
  "veilknife": {"look": "139", "name": "Veilknife", "core": "Arcane", "spec": "Voidwalker", "tier": 4, "weight": "medium", "slots": {"feet": ["soulscraft_tarnished_legacy:black_knife_boots"], "legs": ["soulscraft_tarnished_legacy:black_knife_leggings"], "chest": ["soulscraft_tarnished_legacy:black_knife_chestplate"], "head": ["soulscraft_tarnished_legacy:black_knife_helmet"]}, "perk": [["minecraft:player.sneaking_speed", 0.05, "add_multiplied_base", ""]], "text": "+5% sneaking speed (brief: 1 s concealment on the first crouching strike)", "cost": "leather, Black Knife Print, obsidian; chest: echo shard, T4 found/any", "status": "implemented, not booted"},
  "frostfang_warden": {"look": "140", "name": "Frostfang Warden", "core": "Naturalist", "spec": "Beast Knight", "tier": 4, "weight": "heavy", "slots": {"feet": ["soulscraft_tarnished_legacy:blaidd_boots"], "legs": ["soulscraft_tarnished_legacy:blaidd_leggings"], "chest": ["soulscraft_tarnished_legacy:blaidd_chestplate"], "head": ["soulscraft_tarnished_legacy:blaidd_helmet"]}, "perk": [["minecraft:generic.knockback_resistance", 0.25, "add_value", ""], ["irons_spellbooks:ice_magic_resist", 0.05, "add_multiplied_base", ""]], "text": "+0.25 knockback resistance, +5% ice magic resistance (brief: guards a tamed ally)", "cost": "iron, Royal Wolf Shard, leather; chest: froststeel, T4 found/any", "status": "implemented, not booted"},
  "reedblade_wanderer": {"look": "141", "name": "Reedblade Wanderer", "core": "Adventurer", "spec": "Samurai", "tier": 2, "weight": "medium", "slots": {"feet": ["soulscraft_tarnished_legacy:ronin_boots"], "legs": ["soulscraft_tarnished_legacy:ronin_leggings"], "chest": ["soulscraft_tarnished_legacy:ronin_chestplate"], "head": ["soulscraft_tarnished_legacy:ronin_helmet"]}, "perk": [["minecraft:generic.movement_speed", 0.02, "add_multiplied_base", ""]], "text": "+2% speed (brief: 3% for 3 s after a timed hit)", "cost": "iron, Soul in a Bottle, bamboo; chest: T2 found/any", "status": "implemented, not booted"},
  "canopy_sentinel": {"look": "142", "name": "Canopy Sentinel", "core": "Naturalist", "spec": "Druid", "tier": 3, "weight": "light", "slots": {"feet": ["soulscraft_tarnished_legacy:tree_sentinel_boots"], "legs": ["soulscraft_tarnished_legacy:tree_sentinel_leggings"], "chest": ["soulscraft_tarnished_legacy:tree_sentinel_chestplate"], "head": ["soulscraft_tarnished_legacy:tree_sentinel_helmet"]}, "perk": [["minecraft:generic.knockback_resistance", 0.04, "add_value", "natural_guard"]], "text": "+0.04 knockback resistance while blocking on natural ground", "cost": "gold, Erdtree Crest, vine; chest: skyjade, T3 found/any", "status": "implemented, not booted"},
  "steamwright_bulwark": {"look": "143", "name": "Steamwright Bulwark", "core": "Tech", "spec": "Vanguard", "tier": 4, "weight": "heavy", "slots": {"feet": ["soulscraft_tarnished_legacy:crucible_knight_boots"], "legs": ["soulscraft_tarnished_legacy:crucible_knight_leggings"], "chest": ["soulscraft_tarnished_legacy:crucible_knight_chestplate"], "head": ["soulscraft_tarnished_legacy:crucible_knight_helmet"]}, "perk": [["minecraft:generic.knockback_resistance", 0.2, "add_value", ""], ["minecraft:generic.knockback_resistance", 0.05, "add_value", "blocking"], ["minecraft:generic.movement_speed", -0.03, "add_multiplied_base", ""]], "text": "+0.20 knockback resistance, +0.05 more while blocking, -3% speed", "cost": "unchanged: steel, brass, Forgotten Ingot, T4 tech", "status": "implemented, not booted"},
  "briarhart_strider": {"look": "144", "name": "Briarhart Strider", "core": "Naturalist", "spec": "Beast Knight", "tier": 4, "weight": "heavy", "slots": {"feet": ["soulscraft_tarnished_legacy:crucible_knight_variant_boots"], "legs": ["soulscraft_tarnished_legacy:crucible_knight_variant_leggings"], "chest": ["soulscraft_tarnished_legacy:crucible_knight_variant_chestplate"], "head": ["soulscraft_tarnished_legacy:crucible_knight_variant_helmet"]}, "perk": [["minecraft:generic.knockback_resistance", 0.25, "add_value", ""], ["minecraft:generic.movement_speed", 0.05, "add_multiplied_base", "on_leaves"]], "text": "+0.25 knockback resistance, +5% speed on leaves or moss", "cost": "leather, Forgotten Ingot, tree bark; chest: T4 found/any", "status": "implemented, not booted"},
  "scarlet_petal": {"look": "145", "name": "Scarlet Petal", "core": "Adventurer", "spec": "Duelist", "tier": 5, "weight": "medium", "slots": {"feet": ["soulscraft_tarnished_legacy:malenia_boots"], "legs": ["soulscraft_tarnished_legacy:malenia_leggings"], "chest": ["soulscraft_tarnished_legacy:malenia_chestplate"], "head": ["soulscraft_tarnished_legacy:malenia_helmet"]}, "perk": [["minecraft:generic.attack_speed", 0.06, "add_multiplied_base", ""]], "text": "+6% attack speed (brief: 6% for 3 s after a dodge or parry)", "cost": "gold, Unalloyed Needle, string; chest: utherium, T5 found/any (was T4)", "status": "implemented, not booted"},
  "oath_of_ash": {"look": "146", "name": "Oath of Ash", "core": "Adventurer", "spec": "Dread Knight", "tier": 6, "weight": "heavy", "slots": {"feet": ["soulscraft_tarnished_legacy:maliketh_boots"], "legs": ["soulscraft_tarnished_legacy:maliketh_leggings"], "chest": ["soulscraft_tarnished_legacy:maliketh_chestplate"], "head": ["soulscraft_tarnished_legacy:maliketh_helmet"]}, "perk": [["minecraft:generic.knockback_resistance", 0.4, "add_value", ""], ["apothic_attributes:crit_damage", 0.08, "add_value", ""]], "text": "+0.40 knockback resistance, +8% crit damage (brief: +8% on a charged hit below 25% health)", "cost": "unchanged: netherite scrap, Destined Death Fragment, soul crystal, T6 found/any", "status": "implemented, not booted"},
  "gravity_sovereign": {"look": "147", "name": "Gravity Sovereign", "core": "Adventurer", "spec": "Juggernaut", "tier": 6, "weight": "heavy", "slots": {"feet": ["soulscraft_tarnished_legacy:radahn_boots"], "legs": ["soulscraft_tarnished_legacy:radahn_leggings"], "chest": ["soulscraft_tarnished_legacy:radahn_chestplate"], "head": ["soulscraft_tarnished_legacy:radahn_helmet"]}, "perk": [["minecraft:generic.knockback_resistance", 0.35, "add_value", ""], ["minecraft:generic.knockback_resistance", 0.05, "add_value", "grounded"]], "text": "+0.35 knockback resistance, +0.05 more on the ground", "cost": "gold, Fallingstar Remnant, shulker shell; chest: T6 found/any (was T5)", "status": "implemented, not booted"},
  "crimson_antler_oracle": {"look": "017", "name": "Crimson Antler Oracle", "core": "Arcane", "spec": "Blood Magic", "tier": 6, "weight": "medium", "slots": {"head": ["discerning_the_eldritch:crimson_stag_antlers"], "chest": ["discerning_the_eldritch:crimson_stag_robes"], "legs": ["discerning_the_eldritch:crimson_stag_leggings"], "feet": ["discerning_the_eldritch:crimson_stag_boots"]}, "perk": [["irons_spellbooks:blood_spell_power", 0.06, "add_multiplied_base", "above_half"]], "text": "+6% blood spell power while above half health", "cost": "native Eldritch ritual kept (netherite armor, corrupted cloth, liquid malice, blood)", "status": "implemented, not booted"},
  "ascended_seer": {"look": "018", "name": "Ascended Seer", "core": "Arcane", "spec": "Eldritch", "tier": 6, "weight": "medium", "slots": {"head": ["discerning_the_eldritch:eldritch_warlock_hood", "discerning_the_eldritch:eldritch_warlock_helmet", "discerning_the_eldritch:eldritch_warlock_mask"], "chest": ["discerning_the_eldritch:eldritch_warlock_robes"], "legs": ["discerning_the_eldritch:eldritch_warlock_leggings"], "feet": ["discerning_the_eldritch:eldritch_warlock_greaves"]}, "perk": [["irons_spellbooks:eldritch_spell_power", 0.06, "add_multiplied_base", ""]], "text": "+6% eldritch spell power", "cost": "pentagram ritual kept (Netherite Battlemage piece + rune)", "status": "implemented, not booted"},
  "starvoid_navigator": {"look": "019", "name": "Starvoid Navigator", "core": "Arcane", "spec": "Astralist", "tier": 5, "weight": "light", "slots": {"feet": ["discerning_the_eldritch:starvoid_greaves"], "legs": ["discerning_the_eldritch:starvoid_leggings"], "chest": ["discerning_the_eldritch:starvoid_chestplate"], "head": ["discerning_the_eldritch:starvoid_helmet"]}, "perk": [["irons_spellbooks:cooldown_reduction", 0.03, "add_multiplied_base", ""]], "text": "+3% spell cooldown reduction (brief: 6% on one movement spell)", "cost": "native recipe kept", "status": "implemented, not booted"},
  "emberbloom_vestments": {"look": "021", "name": "Emberbloom Vestments", "core": "Naturalist", "spec": "Herbalist", "tier": 3, "weight": "light", "slots": {"feet": ["hazennstuff:geckolib_fireblossom_gown_boots", "hazennstuff:fireblossom_gown_boots"], "legs": ["hazennstuff:geckolib_fireblossom_gown_leggings", "hazennstuff:fireblossom_gown_leggings"], "chest": ["hazennstuff:geckolib_fireblossom_gown_chestplate", "hazennstuff:fireblossom_gown_chestplate"], "head": ["hazennstuff:geckolib_fireblossom_gown_helmet", "hazennstuff:fireblossom_gown_helmet"]}, "perk": [["irons_spellbooks:nature_spell_power", 0.04, "add_multiplied_base", ""]], "text": "+4% nature spell power (brief: cultivation utility)", "cost": "native recipe kept", "status": "implemented, not booted"},
  "ossuary_scholar": {"look": "023", "name": "Ossuary Scholar", "core": "Arcane", "spec": "Necromancer", "tier": 3, "weight": "light", "slots": {"legs": ["hazennstuff:necromancer_leggings"], "chest": ["hazennstuff:necromancer_chestplate"], "head": ["hazennstuff:necromancer_helmet"]}, "perk": [["irons_spellbooks:blood_spell_power", 0.04, "add_multiplied_base", ""]], "text": "+4% blood spell power (no minion count change)", "cost": "native recipe kept", "status": "implemented, not booted"},
  "deepgrowth_mantle": {"look": "032", "name": "Deepgrowth Mantle", "core": "Naturalist", "spec": "Mycologist", "tier": 5, "weight": "light", "slots": {"feet": ["hazennstuff:geckolib_infestation_boots", "hazennstuff:infestation_boots"], "legs": ["hazennstuff:geckolib_infestation_leggings", "hazennstuff:infestation_leggings"], "chest": ["hazennstuff:geckolib_infestation_chestplate", "hazennstuff:infestation_chestplate"], "head": ["hazennstuff:geckolib_infestation_helmet", "hazennstuff:infestation_helmet"]}, "perk": [["minecraft:player.sneaking_speed", 0.07, "add_multiplied_base", ""]], "text": "+7% sneaking speed (brief: sculk detection utility)", "cost": "native recipe kept", "status": "implemented, not booted"},
  "mithril_channeler": {"look": "034", "name": "Mithril Channeler", "core": "Arcane", "spec": "Battlemage", "tier": 4, "weight": "medium", "slots": {"feet": ["hazennstuff:mithril_battlemage_boots"], "legs": ["hazennstuff:mithril_battlemage_leggings"], "chest": ["hazennstuff:mithril_battlemage_chestplate"], "head": ["hazennstuff:mithril_battlemage_helmet"]}, "perk": [["irons_spellbooks:casting_movespeed", 0.05, "add_multiplied_base", ""]], "text": "+5% movement while casting (cast interruption resistance)", "cost": "native recipe kept", "status": "implemented, not booted"},
  "pyrium_conduit": {"look": "035", "name": "Pyrium Conduit", "core": "Tech", "spec": "Artificer", "tier": 6, "weight": "medium", "slots": {"feet": ["hazennstuff:pyrium_battlemage_boots"], "legs": ["hazennstuff:pyrium_battlemage_leggings"], "chest": ["hazennstuff:pyrium_battlemage_chestplate"], "head": ["hazennstuff:pyrium_battlemage_helmet"]}, "perk": [["apothic_attributes:mining_speed", 0.08, "add_multiplied_base", ""]], "text": "+8% mining speed (brief: tool charge retention)", "cost": "native recipe kept", "status": "implemented, not booted"},
  "sanguine_husk": {"look": "039", "name": "Sanguine Husk", "core": "Arcane", "spec": "Hemomancer", "tier": 5, "weight": "light", "slots": {"feet": ["hazennstuff:flesh_mass_boots"], "legs": ["hazennstuff:flesh_mass_leggings"], "chest": ["hazennstuff:flesh_mass_chestplate"], "head": ["hazennstuff:flesh_mass_helmet"]}, "perk": [["irons_spellbooks:blood_spell_power", 0.05, "add_multiplied_base", ""]], "text": "+5% blood spell power (brief: health-cost reduction)", "cost": "native recipe kept", "status": "implemented, not booted"},
  "cinder_vow": {"look": "043", "name": "Cinder Vow", "core": "Adventurer", "spec": "Dread Knight", "tier": 4, "weight": "heavy", "slots": {"feet": ["hazennstuff:dark_ritual_templar_boots", "hazennstuff:geckolib_dark_ritual_templar_boots"], "legs": ["hazennstuff:dark_ritual_templar_leggings", "hazennstuff:geckolib_dark_ritual_templar_leggings"], "chest": ["hazennstuff:dark_ritual_templar_chestplate", "hazennstuff:geckolib_dark_ritual_templar_chestplate"]}, "perk": [["minecraft:generic.knockback_resistance", 0.25, "add_value", ""], ["irons_spellbooks:spell_resist", 0.05, "add_multiplied_base", ""]], "text": "+0.25 knockback resistance, +5% spell resistance (brief: guard after a blood cast); the borrowed hair is not part of the set", "cost": "native recipe kept", "status": "implemented, not booted"},
  "astraconic_runeweaver": {"look": "050", "name": "Astraconic Runeweaver", "core": "Arcane", "spec": "Astralist", "tier": 6, "weight": "light", "slots": {"feet": ["hazennstuff:astraconic_weaver_boots"], "legs": ["hazennstuff:astraconic_weaver_leggings"], "chest": ["hazennstuff:astraconic_weaver_chestplate"], "head": ["hazennstuff:astraconic_weaver_helmet"]}, "perk": [["minecraft:generic.fall_damage_multiplier", -0.08, "add_multiplied_base", ""]], "text": "-8% fall damage. Made from the Astraconic Weaver in a Hephaestus Forge ritual; 2 paper at a smithing table turns it back", "cost": "Hephaestus Forge, tier 3: Astraconic Weaver piece + cosmic rune + Stellarite Piece + essences", "status": "implemented, not booted"},
  "astraconic_weaver": {"look": "054", "name": "Astraconic Weaver", "core": "Arcane", "spec": "Astralist", "tier": 6, "weight": "light", "slots": {"feet": ["hazennstuff:geckolib_astraconic_weaver_boots"], "legs": ["hazennstuff:geckolib_astraconic_weaver_leggings"], "chest": ["hazennstuff:geckolib_astraconic_weaver_chestplate"], "head": ["hazennstuff:geckolib_astraconic_weaver_helmet"]}, "perk": [["irons_spellbooks:ender_spell_power", 0.06, "add_multiplied_base", ""]], "text": "+6% ender spell power. A Hephaestus Forge ritual with a cosmic rune and a Stellarite Piece turns it into the Runeweaver", "cost": "the mod's crafting recipe (zenalite, cosmic runes, Divine Mold, Cosmic Scholar piece) now makes this plain piece", "status": "implemented, not booted"},
  "prism_mechanic": {"look": "057", "name": "Prism Mechanic", "core": "Tech", "spec": "Artificer", "tier": 3, "weight": "medium", "slots": {"feet": ["hazennstuff:glassweaver_boots"], "legs": ["hazennstuff:glassweaver_leggings"], "chest": ["hazennstuff:glassweaver_chestplate"], "head": ["hazennstuff:glassweaver_helmet"]}, "perk": [["apothic_attributes:mining_speed", 0.04, "add_multiplied_base", ""]], "text": "+4% mining speed (small tool bonus)", "cost": "native recipe kept", "status": "implemented, not booted"},
  "mothlight_witch": {"look": "063", "name": "Mothlight Witch", "core": "Arcane", "spec": "Witch", "tier": 4, "weight": "light", "slots": {"feet": ["hazennstuff:mothic_witch_boots"], "legs": ["hazennstuff:mothic_witch_leggings"], "chest": ["hazennstuff:mothic_witch_chestplate"], "head": ["hazennstuff:mothic_witch_helmet"]}, "perk": [["irons_spellbooks:mana_regen", 0.05, "add_multiplied_base", ""]], "text": "+5% mana regeneration (ritual utility)", "cost": "native recipe kept", "status": "implemented, not booted"},
  "tempest_stalker": {"look": "065", "name": "Tempest Stalker", "core": "Naturalist", "spec": "Stormcaller", "tier": 4, "weight": "medium", "slots": {"feet": ["hazennstuff:thunder_prowler_boots"], "legs": ["hazennstuff:thunder_prowler_leggings"], "chest": ["hazennstuff:thunder_prowler_chestplate"], "head": ["hazennstuff:thunder_prowler_helmet"]}, "perk": [["irons_spellbooks:lightning_spell_power", 0.05, "add_multiplied_base", ""]], "text": "+5% lightning spell power (brief: movement burst after lightning)", "cost": "native recipe kept", "status": "implemented, not booted"},
  "harvest_warden": {"look": "076", "name": "Harvest Warden", "core": "Naturalist", "spec": "Druid", "tier": 2, "weight": "light", "slots": {"feet": ["irons_spellbooks:pumpkin_boots"], "legs": ["irons_spellbooks:pumpkin_leggings"], "chest": ["irons_spellbooks:pumpkin_chestplate"], "head": ["irons_spellbooks:pumpkin_helmet"]}, "perk": [["minecraft:player.block_break_speed", 0.03, "add_multiplied_base", ""]], "text": "+3% block breaking speed (harvest utility, no seed duplication)", "cost": "native recipe kept", "status": "implemented, not booted"},
  "rivetguard": {"look": "129", "name": "Rivetguard", "core": "Tech", "spec": "Vanguard", "tier": 3, "weight": "heavy", "slots": {"feet": ["hazens_archaic_hexerei_armaments:ironclad_boots"], "legs": ["hazens_archaic_hexerei_armaments:ironclad_leggings"], "chest": ["hazens_archaic_hexerei_armaments:ironclad_chestplate"], "head": ["hazens_archaic_hexerei_armaments:ironclad_helmet"]}, "perk": [["minecraft:generic.knockback_resistance", 0.2, "add_value", ""], ["minecraft:generic.movement_speed", -0.02, "add_multiplied_base", ""]], "text": "+0.20 knockback resistance, -2% speed (heavy recoil handling)", "cost": "native recipe kept", "status": "implemented, not booted"},
  "dustline_scout": {"look": "130", "name": "Dustline Scout", "core": "Tech", "spec": "Gunslinger", "tier": 2, "weight": "medium", "slots": {"feet": ["hazens_archaic_hexerei_armaments:desert_prowler_boots"], "legs": ["hazens_archaic_hexerei_armaments:desert_prowler_leggings"], "chest": ["hazens_archaic_hexerei_armaments:desert_prowler_chestplate"], "head": ["hazens_archaic_hexerei_armaments:desert_prowler_helmet"]}, "perk": [["apothic_attributes:draw_speed", 0.03, "add_multiplied_base", ""]], "text": "+3% draw speed (light revolver handling)", "cost": "native recipe kept", "status": "implemented, not booted"}
 },
 "stats": {
  "discerning_the_eldritch:crimson_stag_antlers": [3, 1],
  "discerning_the_eldritch:crimson_stag_boots": [3, 1],
  "discerning_the_eldritch:crimson_stag_leggings": [6, 2],
  "discerning_the_eldritch:crimson_stag_robes": [8, 4],
  "discerning_the_eldritch:eldritch_warlock_greaves": [3, 1],
  "discerning_the_eldritch:eldritch_warlock_helmet": [3, 1],
  "discerning_the_eldritch:eldritch_warlock_hood": [3, 1],
  "discerning_the_eldritch:eldritch_warlock_leggings": [6, 2],
  "discerning_the_eldritch:eldritch_warlock_mask": [3, 1],
  "discerning_the_eldritch:eldritch_warlock_robes": [8, 4],
  "discerning_the_eldritch:starvoid_chestplate": [6, 3],
  "discerning_the_eldritch:starvoid_greaves": [2, 0],
  "discerning_the_eldritch:starvoid_helmet": [2, 0],
  "discerning_the_eldritch:starvoid_leggings": [4, 1],
  "hazennstuff:astraconic_weaver_boots": [2, 1],
  "hazennstuff:astraconic_weaver_chestplate": [8, 3],
  "hazennstuff:astraconic_weaver_helmet": [2, 1],
  "hazennstuff:astraconic_weaver_leggings": [4, 1],
  "hazennstuff:dark_ritual_templar_boots": [3, 1],
  "hazennstuff:dark_ritual_templar_chestplate": [7, 2],
  "hazennstuff:dark_ritual_templar_leggings": [6, 2],
  "hazennstuff:fireblossom_gown_boots": [1, 0],
  "hazennstuff:fireblossom_gown_chestplate": [5, 1],
  "hazennstuff:fireblossom_gown_helmet": [1, 0],
  "hazennstuff:fireblossom_gown_leggings": [3, 0],
  "hazennstuff:flesh_mass_boots": [2, 0],
  "hazennstuff:flesh_mass_chestplate": [6, 3],
  "hazennstuff:flesh_mass_helmet": [2, 0],
  "hazennstuff:flesh_mass_leggings": [4, 1],
  "hazennstuff:geckolib_astraconic_weaver_boots": [2, 1],
  "hazennstuff:geckolib_astraconic_weaver_chestplate": [8, 3],
  "hazennstuff:geckolib_astraconic_weaver_helmet": [2, 1],
  "hazennstuff:geckolib_astraconic_weaver_leggings": [4, 1],
  "hazennstuff:geckolib_dark_ritual_templar_boots": [3, 1],
  "hazennstuff:geckolib_dark_ritual_templar_chestplate": [7, 2],
  "hazennstuff:geckolib_dark_ritual_templar_leggings": [6, 2],
  "hazennstuff:geckolib_fireblossom_gown_boots": [1, 0],
  "hazennstuff:geckolib_fireblossom_gown_chestplate": [5, 1],
  "hazennstuff:geckolib_fireblossom_gown_helmet": [1, 0],
  "hazennstuff:geckolib_fireblossom_gown_leggings": [3, 0],
  "hazennstuff:geckolib_infestation_boots": [2, 0],
  "hazennstuff:geckolib_infestation_chestplate": [6, 3],
  "hazennstuff:geckolib_infestation_helmet": [2, 0],
  "hazennstuff:geckolib_infestation_leggings": [4, 1],
  "hazennstuff:glassweaver_boots": [2, 0],
  "hazennstuff:glassweaver_chestplate": [6, 2],
  "hazennstuff:glassweaver_helmet": [2, 0],
  "hazennstuff:glassweaver_leggings": [3, 0],
  "hazennstuff:infestation_boots": [2, 0],
  "hazennstuff:infestation_chestplate": [6, 3],
  "hazennstuff:infestation_helmet": [2, 0],
  "hazennstuff:infestation_leggings": [4, 1],
  "hazennstuff:mithril_battlemage_boots": [2, 0],
  "hazennstuff:mithril_battlemage_chestplate": [8, 3],
  "hazennstuff:mithril_battlemage_helmet": [2, 0],
  "hazennstuff:mithril_battlemage_leggings": [4, 1],
  "hazennstuff:mothic_witch_boots": [2, 0],
  "hazennstuff:mothic_witch_chestplate": [5, 2],
  "hazennstuff:mothic_witch_helmet": [2, 0],
  "hazennstuff:mothic_witch_leggings": [3, 0],
  "hazennstuff:necromancer_chestplate": [4, 1],
  "hazennstuff:necromancer_helmet": [1, 0],
  "hazennstuff:necromancer_leggings": [3, 0],
  "hazennstuff:pyrium_battlemage_boots": [3, 1],
  "hazennstuff:pyrium_battlemage_chestplate": [8, 4],
  "hazennstuff:pyrium_battlemage_helmet": [3, 1],
  "hazennstuff:pyrium_battlemage_leggings": [6, 2],
  "hazennstuff:thunder_prowler_boots": [2, 0],
  "hazennstuff:thunder_prowler_chestplate": [8, 3],
  "hazennstuff:thunder_prowler_helmet": [2, 0],
  "hazennstuff:thunder_prowler_leggings": [4, 1],
  "hazens_archaic_hexerei_armaments:desert_prowler_boots": [1, 0],
  "hazens_archaic_hexerei_armaments:desert_prowler_chestplate": [5, 0],
  "hazens_archaic_hexerei_armaments:desert_prowler_helmet": [1, 0],
  "hazens_archaic_hexerei_armaments:desert_prowler_leggings": [3, 0],
  "hazens_archaic_hexerei_armaments:ironclad_boots": [2, 0],
  "hazens_archaic_hexerei_armaments:ironclad_chestplate": [8, 3],
  "hazens_archaic_hexerei_armaments:ironclad_helmet": [2, 0],
  "hazens_archaic_hexerei_armaments:ironclad_leggings": [4, 0],
  "hexerei:mushroom_witch_hat": [2, 0],
  "hexerei:witch_boots": [1, 0],
  "hexerei:witch_chestplate": [2, 0],
  "hexerei:witch_helmet": [1, 0],
  "irons_spellbooks:pumpkin_boots": [1, 0],
  "irons_spellbooks:pumpkin_chestplate": [3, 0],
  "irons_spellbooks:pumpkin_helmet": [1, 0],
  "irons_spellbooks:pumpkin_leggings": [2, 0],
  "soulscraft_tarnished_legacy:black_knife_boots": [2, 0],
  "soulscraft_tarnished_legacy:black_knife_chestplate": [8, 3],
  "soulscraft_tarnished_legacy:black_knife_helmet": [2, 0],
  "soulscraft_tarnished_legacy:black_knife_leggings": [4, 1],
  "soulscraft_tarnished_legacy:blaidd_boots": [3, 1],
  "soulscraft_tarnished_legacy:blaidd_chestplate": [8, 3],
  "soulscraft_tarnished_legacy:blaidd_helmet": [3, 1],
  "soulscraft_tarnished_legacy:blaidd_leggings": [5, 1],
  "soulscraft_tarnished_legacy:crucible_knight_boots": [3, 1],
  "soulscraft_tarnished_legacy:crucible_knight_chestplate": [8, 3],
  "soulscraft_tarnished_legacy:crucible_knight_helmet": [3, 1],
  "soulscraft_tarnished_legacy:crucible_knight_leggings": [5, 1],
  "soulscraft_tarnished_legacy:crucible_knight_variant_boots": [3, 1],
  "soulscraft_tarnished_legacy:crucible_knight_variant_chestplate": [8, 3],
  "soulscraft_tarnished_legacy:crucible_knight_variant_helmet": [3, 1],
  "soulscraft_tarnished_legacy:crucible_knight_variant_leggings": [5, 1],
  "soulscraft_tarnished_legacy:malenia_boots": [3, 1],
  "soulscraft_tarnished_legacy:malenia_chestplate": [7, 3],
  "soulscraft_tarnished_legacy:malenia_helmet": [3, 1],
  "soulscraft_tarnished_legacy:malenia_leggings": [5, 1],
  "soulscraft_tarnished_legacy:maliketh_boots": [3, 2],
  "soulscraft_tarnished_legacy:maliketh_chestplate": [10, 5],
  "soulscraft_tarnished_legacy:maliketh_helmet": [3, 2],
  "soulscraft_tarnished_legacy:maliketh_leggings": [6, 3],
  "soulscraft_tarnished_legacy:night_rider_boots": [2, 0],
  "soulscraft_tarnished_legacy:night_rider_chestplate": [6, 0],
  "soulscraft_tarnished_legacy:night_rider_helmet": [2, 0],
  "soulscraft_tarnished_legacy:night_rider_leggings": [3, 0],
  "soulscraft_tarnished_legacy:radahn_boots": [3, 2],
  "soulscraft_tarnished_legacy:radahn_chestplate": [10, 5],
  "soulscraft_tarnished_legacy:radahn_helmet": [3, 2],
  "soulscraft_tarnished_legacy:radahn_leggings": [6, 3],
  "soulscraft_tarnished_legacy:ronin_boots": [1, 0],
  "soulscraft_tarnished_legacy:ronin_chestplate": [5, 0],
  "soulscraft_tarnished_legacy:ronin_helmet": [1, 0],
  "soulscraft_tarnished_legacy:ronin_leggings": [3, 0],
  "soulscraft_tarnished_legacy:tree_sentinel_boots": [1, 0],
  "soulscraft_tarnished_legacy:tree_sentinel_chestplate": [5, 1],
  "soulscraft_tarnished_legacy:tree_sentinel_helmet": [1, 0],
  "soulscraft_tarnished_legacy:tree_sentinel_leggings": [3, 0]
 }
}/*END*/

// Stats: one lookup per item stack, by the Item object, and out. Registered after loading with no text priority
// (see keep_effects.js: a text priority made KubeJS scan every registry class and once froze a server start).
StartupEvents.postInit(() => {
  try {
    let BR = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
    let RL = Java.loadClass('net.minecraft.resources.ResourceLocation')
    let Attributes = Java.loadClass('net.minecraft.world.entity.ai.attributes.Attributes')
    let Mod = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier')
    let Op = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier$Operation')
    let Group = Java.loadClass('net.minecraft.world.entity.EquipmentSlotGroup')
    let Armor = Java.loadClass('net.minecraft.world.item.ArmorItem')
    let MAP = new (Java.loadClass('java.util.HashMap'))()
    Object.keys(global.AOC_ARMOR.stats).forEach(id => {
      let item = BR.ITEM.get(RL.parse(id)), v = global.AOC_ARMOR.stats[id]
      if (!(item instanceof Armor)) { console.warn('armor_sets: not an armor item here, stats skipped: ' + id); return }
      let slot = item.getEquipmentSlot(), rl = RL.parse('kubejs:armor_pass.' + slot.getName()) // one id per slot, like vanilla
      MAP.put(item, [new Mod(rl, v[0], Op.ADD_VALUE), new Mod(rl, v[1], Op.ADD_VALUE), Group.bySlot(slot), v[1] > 0])
    })
    NativeEvents.onEvent('net.neoforged.neoforge.event.ItemAttributeModifierEvent', e => {
      let m = MAP.get(e.getItemStack().getItem())
      if (!m) return
      e.removeAllModifiersFor(Attributes.ARMOR)
      e.removeAllModifiersFor(Attributes.ARMOR_TOUGHNESS)
      e.addModifier(Attributes.ARMOR, m[0], m[2])
      if (m[3]) e.addModifier(Attributes.ARMOR_TOUGHNESS, m[1], m[2])
    })
  } catch (err) { console.error('armor_sets: stats not applied: ' + err) }
})
