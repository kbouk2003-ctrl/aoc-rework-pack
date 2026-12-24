// Repairs for mods added on December 13.
(function () {
  let AOC = global.AOC_BOX.AOC

  // These ask for a steel that nothing makes. Any steel works now.
  AOC.recipes('hexerei_armaments', ['hazens_archaic_hexerei_armaments'], e => {
    let H = 'hazens_archaic_hexerei_armaments:crafting/', made = ['ironclad_helmet', 'ironclad_chestplate', 'ironclad_leggings', 'ironclad_boots']
    made.map(i => 'armor/ironclad/' + i).concat(['guns/tactical_crossgun', 'materials/warhog_cog']).forEach(id => AOC.gate(e, H + id, j => {
      Object.keys(j.key).forEach(k => {
        if (j.key[k].item === 'hazentouvelib:steel_ingot') j.key[k] = { tag: 'c:ingots/steel' }
        if (j.key[k].item === 'hazentouvelib:steel_block') j.key[k] = { tag: 'c:storage_blocks/steel' }
      })
    }))
    AOC.expect('T3', 1, made.concat(['tactical_crossgun', 'warhog_cog']).map(i => 'hazens_archaic_hexerei_armaments:' + i))
  })

  // The gyrodyne flew for logs, wool and iron. Now every aircraft starts with a Create propeller, and the engine ones need brass.
  AOC.recipes('immersive_aircraft', ['immersive_aircraft', 'create'], e => {
    AOC.gate(e, 'immersive_aircraft:propeller', j => { j.pattern = ['II ', ' P ', ' II']; j.key.P = { item: 'create:propeller' } })
    AOC.expect('T1', 1, ['immersive_aircraft:propeller', 'immersive_aircraft:gyrodyne'])
    AOC.expect('T2', 1, ['immersive_aircraft:engine'])
  })

  // Mods added on December 18. Tiers from the branches page, section 17. Soft gates: each mod's own way stays unless it says otherwise.
  let t = (n, g) => ({ tag: 'aoc:t' + n + '/' + g })
  AOC.recipes('paragliders', ['paraglider', 'create'], e => { // T1: the glider needs one andesite alloy, the first Create part
    AOC.gate(e, 'paraglider:paraglider', j => { j.pattern[1] = j.pattern[1].slice(0, 1) + 'A' + j.pattern[1].slice(2); j.key.A = { item: 'create:andesite_alloy' } })
    AOC.expect('T1', 1, ['paraglider:paraglider'])
  })
  // Book of Dragons (Kole, Dec 23): the Naturalist and Magic way to fly, next to the Create aircraft. No Create part anywhere in it.
  AOC.recipes('book of dragons', ['bookofdragons', 'irons_spellbooks', 'hexerei'], e => {
    // The book had no recipe: only a trader sells it, and that trader shows up once, at your first iron ingot.
    AOC.add(e, 'kubejs:book_of_dragons', AOC.shapeless('bookofdragons:book_of_dragons', 1, [{ item: 'minecraft:book' }, { item: 'minecraft:leather' }, { item: 'irons_spellbooks:common_ink' }]))
    // The two tools that command dragons were bones and iron nuggets. Now they take a little magic.
    AOC.gate(e, 'bookofdragons:dragon_whistle', j => { j.pattern = ['B', 'E', 'N']; j.key.E = { item: 'irons_spellbooks:arcane_essence' } })
    AOC.gate(e, 'bookofdragons:rattlestaff', j => { j.key.N = { item: 'hexerei:selenite_shard' } })
    AOC.expect('T1', 1, ['bookofdragons:book_of_dragons', 'bookofdragons:dragon_whistle', 'bookofdragons:rattlestaff'])
  })
  AOC.recipes('eternal_starlight', ['eternal_starlight'], e => {
    // No 8-for-8 swaps between its gems and vanilla gold and diamonds. (Its cheap netherite is in rule_breakers.js.)
    AOC.remove(e, ['gold_from_malarite', 'malarite_from_gold', 'diamond_from_starlit_diamond', 'starlit_diamond_from_diamond'].map(i => 'eternal_starlight:alloy/' + i))
    // Iron and deepsilver swapped 8 for 8 too, so Starlight metal came from home.
    AOC.remove(e, ['deepsilver_from_iron', 'iron_from_deepsilver'].map(i => 'eternal_starlight:alloy/' + i))
    // No extra Orb of Prophecy recipe: Starlight is the T5-T6 world. The Gatekeeper at a Portal Ruin drops or trades the first Orb,
    // and the travel lock in Arcane Creation decides who may enter.
  })
  AOC.recipes('dimensional dungeons', ['dimdungeons', 'create_riftborne'], e => {
    // The "Rift Key" of the quests: Rift material instead of a blaze rod. The key stacks to 1, so 1 key.
    // Kole, Dec 18: the mod's own name tag + blaze rod key skipped this, so it goes. Dungeon loot keys stay.
    AOC.add(e, 'kubejs:rift_key', AOC.shapeless('dimdungeons:item_portal_key', 1, [{ item: 'create_riftborne:primordium' }, { item: 'minecraft:name_tag' }, t(3, 'any')]))
    AOC.remove(e, ['dimdungeons:recipe_item_blank_key'])
    AOC.expect('T3', 1, ['dimdungeons:item_portal_key'])
    // The teleporter key had no recipe, only dungeon loot. Now T4, next to the Build Key.
    AOC.add(e, 'kubejs:teleporter_key', AOC.shapeless('dimdungeons:item_blank_teleporter_key', 1,
      [{ item: 'dimdungeons:item_homeward_pearl' }, { item: 'minecraft:echo_shard' }, { item: 'minecraft:ender_pearl' }, t(4, 'any')]))
    AOC.expect('T4', null, ['dimdungeons:item_blank_teleporter_key'])
  })
  AOC.recipes('hazen first sets', ['hazennstuff', 'irons_spellbooks', 'create'], e => {
    // The Divine Mold, needed for every first set, also took a Divine Soulshard, pyrium and dragonskin (T6 and the Ender Dragon).
    // This T4 way makes 2 instead of 4. Its own recipe and its copy recipe stay.
    AOC.add(e, 'kubejs:together/hazennstuff/divine_mold', AOC.shaped('hazennstuff:divine_mold', 2, ['Z+Z', 'ZSZ', ' * '],
      { Z: { item: 'hazennstuff:raw_zenalite' }, S: { item: 'irons_spellbooks:blank_rune' }, '+': t(4, 'magic'), '*': t(4, 'not_magic') }))
    // Zenalite ingots needed a Nether Star fragment. Without the Wither: a superheated mixer, 1 T4 material for 2.
    AOC.add(e, 'kubejs:zenalite_mixing', { type: 'create:mixing', heat_requirement: 'superheated', results: [{ id: 'hazennstuff:starkissed_zenalite', count: 2 }],
      ingredients: [{ item: 'hazennstuff:raw_zenalite' }, { item: 'hazennstuff:raw_zenalite' }, t(4, 'any')] })
    AOC.expect('T4', null, ['hazennstuff:divine_mold', 'hazennstuff:starkissed_zenalite'])
  })
  AOC.recipes('lift crystal', ['arcanecreation', 'aeronautics', 'sable', 'create_wizardry'], e => {
    // Kole, Dec 19: the Lift Crystal had no recipe. T3, after the first Levitite ship (docs/lift/DECISIONS.md): one bucket of Levitite Blend (the solid uses minecraft:empty),
    // a brass casing because it is a Create machine, arcane sheets for the mana it burns, and two T3 materials.
    if (!Item.exists('arcanecreation:lift_crystal')) return // registers only with Sable and Simulated
    AOC.add(e, 'kubejs:lift_crystal', AOC.shaped('arcanecreation:lift_crystal', 1, [' L ', '#C#', 'S S'],
      { L: { item: 'aeronautics:levitite_blend_bucket' }, C: { item: 'create:brass_casing' }, S: { item: 'create_wizardry:arcane_sheet' }, '#': t(3, 'any') }))
    AOC.expect('T3', 1, ['arcanecreation:lift_crystal'])
  })
})()
