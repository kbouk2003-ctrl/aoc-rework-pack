// Recipes that break the pack rules: wireless power, creative parts, cheap endless items and free copies. What strong items cost is in tiers.js.
(function () {
  let AOC = global.AOC_BOX.AOC

  AOC.recipes('justdirethings', ['justdirethings'], e => {
    AOC.remove(e, ['justdirethings:energytransmitter', 'justdirethings:energytransmitter_nbtclear']) // wireless power
    AOC.expect('off', 0, ['justdirethings:energytransmitter'])
  })

  // The Kaleidoscope millstone gave 3 ingots per ore from the first day, more than every real ore machine. It stays a food and dye mill.
  AOC.recipes('kaleidoscope_cookery', ['kaleidoscope_cookery'], e => {
    AOC.remove(e, ['coal_from_coal_ore', 'coal_from_deepslate_coal_ore', 'diamond_from_deepslate_diamond_ore', 'diamond_from_diamond_ore',
      'emerald_from_deepslate_emerald_ore', 'emerald_from_emerald_ore', 'gold_nugget_from_gilded_blackstone', 'gold_nugget_from_nether_gold_ore',
      'lapis_lazuli_from_deepslate_lapis_ore', 'lapis_lazuli_from_lapis_ore', 'quartz_from_nether_quartz_ore', 'raw_copper_from_copper_ore',
      'raw_copper_from_deepslate_copper_ore', 'raw_gold_from_deepslate_gold_ore', 'raw_gold_from_gold_ore', 'raw_iron_from_deepslate_iron_ore',
      'raw_iron_from_iron_ore', 'redstone_from_deepslate_redstone_ore', 'redstone_from_redstone_ore'].map(x => 'kaleidoscope_cookery:millstone/' + x))
  })

  // Archived machines (Kole, Dec 24): the Arcane Reactor, Runic Crucible and Storm Spire are out for now. The cores cannot be crafted
  // and their recipes are hidden. Delete this block to bring them back; their quests are in git history (before this change).
  AOC.recipes('archived machines', ['arcanecreation'], e => {
    ;['reactor_core', 'crucible_core', 'spire_core'].forEach(c => e.remove({ output: 'arcanecreation:' + c }))
    ;['reacting', 'melding', 'charging'].forEach(t => e.remove({ type: 'arcanecreation:' + t }))
  })

  // Creative items with survival recipes
  AOC.recipes('appliedcreate', ['appliedcreate'], e => {
    // The ME Gearbox stores stress in disks and gives up to 16.7 million SU from one block, so it and its cells are off.
    AOC.remove(e, ['creative_motor_from_stress_cell', 'creative_stress_cell', 'me_gearbox', 'stress_storage_component_1k'].map(x => 'appliedcreate:' + x))
    AOC.expect('off', 0, ['create:creative_motor', 'appliedcreate:creative_stress_cell', 'appliedcreate:me_gearbox', 'appliedcreate:stress_storage_component_1k'])
  })
  // Create Encased's 'creative' blocks are only a casing style, so they stay. Its real Creative Cogwheel has no recipe.

  // Farmable rare items. One echo shard grew into endless shards, and one Nether star into four skulls, enough for the next Wither.
  AOC.recipes('kaleidoscope_sculk', ['kaleidoscope_sculk'], e => { AOC.remove(e, ['kaleidoscope_sculk:echo_shard']) })
  AOC.recipes('kaleidoscope_nether', ['kaleidoscope_nether'], e => {
    AOC.remove(e, ['star_dust/skull', 'star_dust/golden_apple', 'millstone/sugar_cane'].map(x => 'kaleidoscope_nether:' + x))
  })
  AOC.recipes('create_fantasizing', ['create_fantasizing'], e => { // one boss item in, two out
    AOC.remove(e, ['mechanical_crafting/nether_star_copy'].concat(['echo_shard', 'heavy_core', 'heart_of_the_sea'].reduce((a, x) =>
      a.concat(['mechanical_crafting/' + x + '_copy', 'sequenced_assembly/' + x + '_copy']), [])).map(x => 'create_fantasizing:' + x))
  })
  AOC.recipes('productivebees', ['productivebees'], e => { // echo shards come from the Deep Dark, and bee netherite is ten times slower
    AOC.gate(e, 'productivebees:centrifuge/honeycomb_sculk', j => { j.outputs = j.outputs.filter(o => o.item.item !== 'minecraft:echo_shard') })
    AOC.gate(e, 'productivebees:centrifuge/raw_materials/honeycomb_netherite', j => { j.outputs[0].chance = 0.01 })
    AOC.gate(e, 'productivebees:centrifuge/raw_materials/honeycomb_mithril', j => { j.outputs[0].chance = 0.1 }) // the ore needs a netherite pickaxe, the bee did not
    // The top two tech metals came out of a hive without end. The bees stay, but they are a trickle now (were 40% and 20%).
    AOC.gate(e, 'productivebees:centrifuge/justdirethings/honeycomb_celestigem', j => { j.outputs[0].chance = 0.05 })
    AOC.gate(e, 'productivebees:centrifuge/justdirethings/honeycomb_eclipsealloy', j => { j.outputs[0].chance = 0.02 })
    // Kole, Dec 18: the stellarite bee costs 2 Eternal Stella, then made more of it forever. It keeps its combs (stellarite, a tier below).
    AOC.gate(e, 'productivebees:bee_produce/forbidden_arcanus/stellarite_bee', j => { j.results = j.results.filter(r => r.item.item !== 'forbidden_arcanus:eternal_stella') })
  })
  // Apotheosis turns the armor one metal down into this with 4 gold or diamonds, and the smeltery gave back up to 8. Now it gives those 4.
  AOC.recipes('hephaestus_armor', ['hephaestus', 'apotheosis'], e => {
    ;['golden', 'diamond'].forEach(m => ['helmet', 'chestplate', 'leggings'].forEach(p =>
      AOC.gate(e, 'hephaestus:smeltery/melting/armor/' + m + '_' + p, j => { j.result.amount = 360 })))
  })
  // Wither roses doubled in a planter.
  AOC.recipes('mechanical_botany', ['mechanical_botany'], e => { AOC.remove(e, ['mechanical_botany:insolating/wither_rose']) })
  // Create: Wizardry makes nearly all of Iron's loot in machines. Found-only items that cost it next to nothing stay found-only.
  // Found by testing/reach.py
  AOC.recipes('steel without heat', ['hazentouvelib', 'petrochem'], e => { // a plain furnace made steel from crude metal, so the hot mixer and the Clibano had no use
    AOC.remove(e, ['hazentouvelib:smelting/steel_ingot_from_smelting_crude_metal', 'hazentouvelib:smelting/blasting/steel_ingot_from_blasting_crude_metal'])
  })
  AOC.recipes('hazen steel without heat', ['hazennstuff', 'petrochem'], e => { // the same loophole in Hazen 'N Stuff: 4 iron and 4 coal, then a furnace. Almost Unified turns it into Petrochem steel
    AOC.remove(e, ['minecraft:steel_ingot_from_smelting_crude_metal', 'minecraft:steel_ingot_from_blasting_crude_metal'])
  })
  AOC.recipes('starlight netherite', ['eternal_starlight'], e => { // its alloy furnace made netherite from 2 scrap and 4 gold, half the scrap of the smithing table
    AOC.remove(e, ['eternal_starlight:alloy/netherite'])
  })
  AOC.recipes('blaze rod loop', ['create'], e => { // one rod crushed into powder came back as up to 3 rods
    AOC.gate(e, 'create:mixing/blaze_rod_mixing', j => { j.ingredients = [{ item: 'minecraft:slime_ball' }].concat([1, 2, 3, 4].map(() => ({ item: 'minecraft:blaze_powder' }))) })
  })
  AOC.recipes('artisan relic', ['forbidden_arcanus', 'irons_spellbooks'], e => { // obsidiansteel and everything after it waited for one lucky village chest
    AOC.add(e, 'kubejs:artisan_relic', { type: 'minecraft:crafting_shaped', pattern: ['DCD', 'CMC', 'DCD'], key: { D: { item: 'forbidden_arcanus:deorum_ingot' }, C: { item: 'forbidden_arcanus:arcane_crystal' }, M: { item: 'irons_spellbooks:mithril_scrap' } }, result: { id: 'forbidden_arcanus:artisan_relic', count: 1 } })
    AOC.expect('T3', null, ['forbidden_arcanus:artisan_relic'])
  })

  AOC.recipes('create_wizardry', ['create_wizardry'], e => {
    AOC.remove(e, ['teleportation_amulet', 'magehunter', 'tarnished_helmet'].map(x => 'irons_spellbooks:sequenced_assembly/' + x))
    // Nine pickings of junk around a 20% chance. Now 6 in 10 work and the rest gives the tuff back.
    AOC.gate(e, 'irons_spellbooks:sequenced_assembly/blank_rune', j => { j.results = [{ chance: 60, id: 'irons_spellbooks:blank_rune' }, { chance: 40, id: 'minecraft:tuff' }] })
  })
  // Apothic: one echo shard became four, again and again.
  AOC.recipes('apothic_enchanting', ['apothic_enchanting'], e => { AOC.remove(e, ['apothic_enchanting:infusion/echo_shard']) })
  // Strongest ink came out of a mixer by the bucket. Legendary ink now only comes from the Alchemist Cauldron: brewed from epic ink, or boiled down from scrolls.
  AOC.recipes('legendary_ink', ['irons_spellbooks'], e => {
    AOC.remove(e, ['irons_spellbooks:mixing/legendary_ink', 'irons_spellbooks:mixing/legendary_ink_mana_recipe', 'minecraft:mixing/cei_legendary_ink_recipe'])
  })

  // 3 ancient debris gave 4 netherite ingots. Now 3 give 1, still better than the 4 a crafting table needs.
  AOC.recipes('hephaestus_netherite', ['hephaestus'], e => {
    AOC.gate(e, 'hephaestus:smeltery/alloying/netherite', j => { j.output.amount = 90 })
  })
  // 4,096 stress units with no fuel for one andesite casing. It belongs to tier 2.
  AOC.recipes('creatorsword', ['creatorsword'], e => {
    AOC.remove(e, ['creatorsword:sword_pedestal_from_depot']) // the cheap second way to make it
    AOC.gate(e, 'creatorsword:sword_pedestal', j => { j.key.A = { item: 'create:precision_mechanism' }; j.key.B = { item: 'create:brass_casing' } })
    AOC.expect('T2', 1, ['creatorsword:sword_pedestal'])
  })
})()
