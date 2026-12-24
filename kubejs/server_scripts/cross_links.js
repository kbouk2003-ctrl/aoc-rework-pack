// Shortcuts between the paths. Every item here keeps its normal recipe, these are only extra ways for someone who plays another path.
(function () {
  let AOC = global.AOC_BOX.AOC
  let k = n => 'kubejs:' + n, it = id => ({ item: id }), tag = id => ({ tag: id }), out = (id, n) => ({ id: id, count: n })
  let x = (n, v) => { let a = []; for (let i = 0; i < n; i++) a.push(v); return a }
  let cauldron = (ings, result) => ({ type: 'hexerei:mixingcauldron', fluid: { id: 'minecraft:water', amount: 250 }, ingredients: ings, output: result }) // always 8 ingredients
  let clibano = (first, second, result) => ({ type: 'forbidden_arcanus:clibano_combustion', category: 'misc', cooking_time: 100, experience: 0.4, fire_type: 'fire',
    ingredients: { first: first, second: second }, residue: { type: 'forbidden_arcanus:arcane_crystal', chance: 0.05 }, result: result })

  // Hazen 'N Stuff lists a Hydro Rune jewelry material it never ships (no material file, no palette), which breaks this tag.
  ServerEvents.tags('irons_jewelry:material', e => e.remove('irons_spellbooks:rune', 'hazennstuff:hydro_rune'))

  ServerEvents.tags('item', e => {
    if (Item.exists('netherexp:black_ice')) e.add('irons_spellbooks:ice_focus', 'netherexp:black_ice') // ice from the Nether makes an ice rune too
    // Nature -> magic: a scale carries its dragon's element, so it makes that rune
    ;[['fire', 'monstrousnightmare'], ['lightning', 'skrill'], ['nature', 'hideouszippleback']].forEach(f => {
      if (Item.exists('bookofdragons:' + f[1] + '_scales')) e.add('irons_spellbooks:' + f[0] + '_focus', 'bookofdragons:' + f[1] + '_scales')
    })
    // Repairs: these tags name items that do not exist, and a tag with a bad entry can fail to load as a whole.
    let bad = {
      'kaleidoscope_nether:mod_items': ['soup', 'pudding', 'kabob', 'salad'].map(i => 'kaleidoscope_nether:glowing_' + i),
      'kaleidoscope_cookery:cookery_mod_items': ['cook_stool', 'chair', 'table'].reduce((a, b) =>
        a.concat(['blossom', 'ancient', 'azalea'].map(w => 'kaleidoscope_cookery:kalc/quark/' + b + '_' + w)), []),
      'lunarinispread:fish': ['kaleidoscope_cookery:braised_fish'],
      'lunarinispread:fowl': ['kaleidoscope_cookery:yakitori']
    }
    Object.keys(bad).forEach(t => bad[t].forEach(i => { if (!Item.exists(i)) e.remove(t, i) }))
  })

  AOC.recipes('cross_links', [], e => {
    // Magic -> tech, one per tier
    AOC.add(e, k('andesite_alloy_cauldron'), cauldron([].concat(x(4, it('minecraft:andesite')), x(4, tag('c:nuggets/iron'))), out('create:andesite_alloy', 4))) // what a mixer gives
    let brass = cauldron([].concat(x(4, tag('c:ingots/copper')), x(4, tag('c:ingots/zinc'))), out('create:brass_ingot', 6)) // no Blaze Burner, but a mixer gives 8
    brass.heatRequirement = 'heated'
    AOC.add(e, k('brass_cauldron'), brass)
    AOC.add(e, k('steel_clibano'), clibano(tag('c:ingots/iron'), it('minecraft:coal'), out('petrochem:steel_ingot', 1)))
    let mech = AOC.read(e, 'create:sequenced_assembly/precision_mechanism')
    if (mech) {
      mech.ingredient = it('irons_spellbooks:arcane_ingot'); mech.loops = 3 // a gold sheet needs 5 rounds
      AOC.add(e, k('precision_mechanism_arcane'), mech)
    } else AOC.failed.push(['precision_mechanism_arcane', 'Create recipe not found'])
    AOC.add(e, k('fluix_clibano'), clibano(it('ae2:charged_certus_quartz_crystal'), it('forbidden_arcanus:arcane_crystal_dust'), out('ae2:fluix_crystal', 3)))

    // Tech -> magic: half the dust that it takes by hand. The mods bring plenty more of these themselves.
    AOC.add(e, k('deorum_mixing'), { type: 'create:mixing', heat_requirement: 'heated', results: [out('forbidden_arcanus:deorum_ingot', 1)],
      ingredients: [tag('c:ingots/gold'), it('minecraft:charcoal'), it('minecraft:charcoal'), it('forbidden_arcanus:arcane_crystal_dust'), it('forbidden_arcanus:mundabitur_dust')] })

    // Nature -> magic: ink from herbs and bees, as much as two ink sacs and one essence give
    AOC.add(e, k('common_ink_herbal'), cauldron([it('minecraft:glass_bottle'), it('minecraft:glass_bottle'), it('hexerei:belladonna_berries'), it('hexerei:belladonna_berries'),
      it('hexerei:mandrake_root'), it('hexerei:dried_sage'), tag('c:honeycombs'), tag('c:honeycombs')], out('irons_spellbooks:common_ink', 2)))

    // Exploring -> tech: a metal you bring home does the work of one brass ingot
    ;['undergarden:cloggrum_ingot', 'aether:zanite_gemstone'].forEach(m => { if (Item.exists(m)) // ponytail: logs only, like most players do it; the wood block has its own recipe
      AOC.add(e, k('brass_casing_from_' + m.split(':')[1]), { type: 'create:item_application', ingredients: [tag('c:stripped_logs'), it(m)], results: [out('create:brass_casing', 1)] }) })
    // Magic -> tech: a crystal from the ground instead of grinding rose quartz
    AOC.add(e, k('electron_tube_arcane'), { type: 'minecraft:crafting_shaped', category: 'misc', pattern: ['C', 'N'], key: { C: it('forbidden_arcanus:arcane_crystal'), N: tag('c:plates/iron') }, result: out('create:electron_tube', 1) })

    // Exploring -> tech: utherium holds the red charge that rose quartz otherwise needs 8 redstone for
    AOC.add(e, k('rose_quartz_utherium'), AOC.shapeless('create:rose_quartz', 2, [tag('c:gems/quartz'), tag('c:gems/quartz'), it('undergarden:utherium_crystal')]))
    // Magic -> tech: liquid lightning from Create: Wizardry charges certus in a spout
    AOC.add(e, k('charged_certus_lightning'), { type: 'create:filling', ingredients: [it('ae2:certus_quartz_crystal'), { type: 'neoforge:single', amount: 250, fluid: 'create_wizardry:lightning' }], results: [{ id: 'ae2:charged_certus_quartz_crystal' }] })
    // Magic helps magic: essence instead of waiting for phantoms
    AOC.add(e, k('mundabitur_dust_essence'), AOC.shapeless('forbidden_arcanus:mundabitur_dust', 4, ['forbidden_arcanus:arcane_crystal_dust', 'minecraft:redstone', 'minecraft:blaze_powder', 'minecraft:bone_meal', 'irons_spellbooks:arcane_essence', 'minecraft:gunpowder'].map(it)))

    // Seven more links between mods that shared nothing (ideas from the modpack-engineer review)
    let water = { type: 'neoforge:single', amount: 250, fluid: 'minecraft:water' }
    AOC.add(e, k('blank_rune_cauldron'), { type: 'hexerei:mixingcauldron', fluid: { id: 'minecraft:water', amount: 250 }, // sure, next to the assembly line that fails sometimes
      ingredients: [].concat(x(4, it('minecraft:tuff')), x(2, it('irons_spellbooks:arcane_essence')), x(2, it('hexerei:selenite_shard'))), output: { id: 'irons_spellbooks:blank_rune', count: 1 } })
    AOC.add(e, k('mana_ambrosium'), { type: 'create:mixing', heat_requirement: 'heated', ingredients: [it('aether:ambrosium_shard'), it('aether:ambrosium_shard'), water], results: [{ amount: 250, id: 'create_wizardry:mana' }] })
    AOC.add(e, k('prismarine_alloy_fin'), { type: 'create:mixing', ingredients: [it('aquamirae:fin'), it('create:copper_nugget'), it('create:copper_nugget')], results: [out('create_aquatic_ambitions:prismarine_alloy', 2)] })
    AOC.add(e, k('honey_glue_wax'), { type: 'create:compacting', ingredients: x(4, it('productivebees:wax')).concat([tag('c:plates/iron')]), results: [{ id: 'simulated:honey_glue' }] })
    AOC.add(e, k('railway_casing_black_steel'), { type: 'create:item_application', ingredients: [it('create:brass_casing'), it('cataclysm:black_steel_ingot')], results: [{ id: 'create:railway_casing' }] })
    AOC.add(e, k('precision_mechanism_resonarium'), { type: 'create:deploying', ingredients: [it('create:golden_sheet'), it('deeperdarker:resonarium')], results: [{ id: 'create:precision_mechanism' }] })
    AOC.add(e, k('end_alloy_void_crystal'), { type: 'create:mixing', heat_requirement: 'superheated', ingredients: [it('the_beyond:void_crystal'), tag('c:plates/brass'), tag('c:plates/obsidian'), tag('c:ender_pearls')], results: [out('createcraftedbeginning:end_alloy', 3)] })

    // Islands that shared nothing (ideas from the fourth modpack-engineer review)
    AOC.add(e, k('gem_dust_from_jewelry_gem'), { type: 'create:crushing', processing_time: 200, ingredients: [tag('irons_jewelry:lootable_gems')], results: [{ id: 'apotheosis:gem_dust' }] })
    AOC.add(e, k('moon_crystal_selenite'), AOC.shapeless('fantasy_armor:moon_crystal', 1, x(4, it('hexerei:selenite_shard')).concat([it('minecraft:amethyst_shard')])))
    AOC.add(e, k('frozen_bone_from_sharp_bones'), AOC.shapeless('irons_spellbooks:frozen_bone', 4, x(4, it('aquamirae:sharp_bones')).concat([it('minecraft:packed_ice')])))
    let orb = AOC.read(e, 'irons_spellbooks:upgrade_orb') // a unique sword you already have twice, melted down
    if (orb) { orb.key.S = it('simplyswords:empowered_remnant'); AOC.add(e, k('upgrade_orb_from_remnant'), orb) }

    // Exploring -> everything. Ignis, Maledictus and Scylla drop 3 or 4 each, so 3 make one star: one kill, one star.
    ;['ignitium_ingot', 'cursium_ingot', 'essence_of_the_storm'].forEach(b =>
      AOC.add(e, k('nether_star_from_' + b), AOC.shapeless('minecraft:nether_star', 1, x(3, it('cataclysm:' + b)))))

    // Repair: this dish asks for a donkey meat Kaleidoscope Cookery does not have, so it could not be cooked at all.
    let nether = n => it('kaleidoscope_nether:' + n)
    AOC.add(e, k('gilded_barbaric_roast'), { type: 'kaleidoscope_cookery:pot', carrier: it('minecraft:bowl'), stir_fry_count: 6, time: 650,
      ingredients: [].concat(x(2, nether('gilded_fragment')), x(2, tag('c:hot_spices')), x(5, tag('c:foods/raw_meat'))),
      result: out('kaleidoscope_nether:gilded_barbaric_roast', 1) })
    AOC.expect('repair', null, ['kaleidoscope_nether:gilded_barbaric_roast'])
  })
})()
