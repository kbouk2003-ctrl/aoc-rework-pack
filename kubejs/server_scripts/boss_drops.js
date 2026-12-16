// What a boss drop is good for at its own tier. Every result here has a normal recipe too, so no boss is ever needed. The full list: testing/results/bosses.md.
// Which boss metals count as tier materials is in tiers.js (the "found" lists), and 3 Ignitium, Cursium or Storm Essence for a Nether Star is in cross_links.js.
(function () {
  let AOC = global.AOC_BOX.AOC
  let k = n => 'kubejs:boss/' + n, it = id => ({ item: id }), out = (id, n) => ({ id: id, count: n })
  // A copy of a mod's own recipe with one ingredient letter changed
  let swap = function (e, id, name, edit) {
    let json = AOC.read(e, id)
    if (!json) { AOC.failed.push([id, 'recipe for a boss drop not found']); return }
    edit(json)
    AOC.add(e, k(name), json)
  }
  let B = (name, mods, fn) => AOC.recipes('boss_drops: ' + name, mods, fn)

  // Netherite Monstrosity, tier 6: 16 to 24 Lava Power Cells that had no use at all. One superheats a Blaze Burner, like a Blaze Cake.
  ServerEvents.tags('item', e => { if (Item.exists('cataclysm:lava_power_cell')) e.add('create:blaze_burner_fuel/special', 'cataclysm:lava_power_cell') })

  // Tier 3. Naga: 6 scales instead of 8 diamonds, and she drops at least 6. Same recipe type, so the backpack keeps what is in it.
  B('naga', ['sophisticatedbackpacks', 'twilightforest'], e => swap(e, 'sophisticatedbackpacks:diamond_backpack', 'diamond_backpack_from_naga', j => {
    j.pattern = ['D D', 'DBD', 'D D']; j.key.D = it('twilightforest:naga_scale')
  }))
  // Lich: ink goes up one step by hand, one bottle for one. A cauldron takes four bottles for one.
  B('lich', ['irons_spellbooks', 'twilightforest'], e => AOC.add(e, k('epic_ink_from_lich'),
    AOC.shapeless('irons_spellbooks:epic_ink', 2, ['irons_spellbooks:rare_ink', 'irons_spellbooks:rare_ink', 'twilightforest:exanimate_essence'].map(it))))
  // Karkinos, the giant crab you fish up: its claw holds things for you. It stands in for the Precision Mechanism and gives two arms.
  B('karkinos', ['create', 'hybrid_aquatic'], e => swap(e, 'create:crafting/kinetics/mechanical_arm', 'mechanical_arm_from_karkinos', j => {
    j.key.I = it('hybrid_aquatic:karkinos_claw'); j.result.count = 2
  }))

  // Tier 4. Scylla: a storm in a tank, 16 buckets of 250 for charging certus or lightning runes
  B('scylla', ['create_wizardry', 'cataclysm'], e => AOC.add(e, k('lightning_from_scylla'), { type: 'create:mixing',
    ingredients: [it('cataclysm:essence_of_the_storm'), { type: 'neoforge:single', amount: 1000, fluid: 'minecraft:water' }], results: [{ amount: 4000, id: 'create_wizardry:lightning' }] }))
  // Maledictus: Cursium holds a spell as well as Mithril does
  B('maledictus', ['irons_spellbooks', 'cataclysm'], e => swap(e, 'irons_spellbooks:upgrade_orb', 'upgrade_orb_from_maledictus', j => { j.key.S = it('cataclysm:cursium_ingot') }))

  // Tier 5. Harbinger: a war machine is full of good parts
  B('harbinger', ['create', 'cataclysm'], e => AOC.add(e, k('precision_mechanism_from_harbinger'), { type: 'create:deploying',
    ingredients: [it('create:golden_sheet'), it('cataclysm:witherite_ingot')], results: [out('create:precision_mechanism', 4)] }))
  // Ender Golem, the guard of the Ender Guardian: a small hole in space. The Matter Condenser needs 256,000 items for one.
  B('ender golem', ['ae2', 'cataclysm'], e => AOC.add(e, k('singularity_from_ender_golem'),
    AOC.shapeless('ae2:singularity', 1, ['cataclysm:void_core', 'ae2:matter_ball', 'ae2:matter_ball'].map(it))))
})()
