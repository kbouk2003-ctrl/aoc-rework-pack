// Six loose tiers. Nothing is locked: a tier is only "about this far along".
// A strong item costs a few materials of its tier, and there are always two ways to pay:
//   alone    = 4 to 6 materials of that tier, all from one path if you like
//   together = 1 material of the item's own path and 1 from another path (magic, tech or something found while exploring)
// Plastic is a bucket, and the empty bucket comes back.
// Blocks stand where one piece costs far less than the other materials of its tier (testing/reach.py shows the prices).
// Found materials only count in the together recipe, so a lucky chest helps but cannot skip a tier.
// Dragon scales are the Naturalist's materials: a tamed dragon sheds them (shears). The rarer the dragon, the higher the tier.
// The page, the vault note Concept/Progression and the quests (questbook/config.js) use these same lists.
(function () {
  let AOC = global.AOC_BOX.AOC
  let TIERS = {
    2: { tech: ['create:brass_ingot', 'justdirethings:ferricore_ingot', 'createpropulsion:platinum_ingot'],
      magic: ['irons_spellbooks:arcane_ingot', 'forbidden_arcanus:arcane_crystal'],
      found: ['apotheosis:timeworn_fabric', 'bookofdragons:terrible_terror_scales', 'bookofdragons:hobgobbler_scales'] },
    3: { tech: ['petrochem:steel_ingot', 'justdirethings:blazegold_ingot', 'createcraftedbeginning:airtight_sheet_block'],
      magic: ['forbidden_arcanus:deorum_ingot', 'tempad:time_steel'],
      found: ['apotheosis:luminous_crystal_shard', 'cataclysm:ancient_metal_ingot', 'aether:zanite_gemstone', 'deep_aether:skyjade', 'aether:enchanted_gravitite',
        'bookofdragons:gronckle_scales', 'bookofdragons:deadlynadder_scales', 'bookofdragons:hideouszippleback_scales', 'bookofdragons:speed_stinger_scales'] },
    4: { tech: ['petrochem:plastic_bucket', 'createcraftedbeginning:end_alloy_block', 'createcasing:chorium_ingot'],
      magic: ['irons_spellbooks:mithril_ingot', 'forbidden_arcanus:obsidiansteel_ingot'],
      found: ['bookofdragons:monstrousnightmare_scales', 'bookofdragons:whisperingdeath_scales', 'bookofdragons:fireproof_scalemail', 'bookofdragons:gronckle_iron', 'apotheosis:arcane_sands', 'minecraft:echo_shard', 'undergarden:forgotten_ingot', 'cataclysm:cursium_ingot', 'cataclysm:essence_of_the_storm', 'hazennstuff:chlorophyte_ingot', 'hazennstuff:dreadstone', 'hazennstuff:solar_core', 'undergarden:cloggrum_ingot', 'undergarden:froststeel_ingot', 'undergarden:utherium_crystal'] },
    5: { tech: ['justdirethings:celestigem_block', 'create_riftborne:noctite_ingot'],
      magic: ['forbidden_arcanus:stellarite_piece'],
      found: ['apotheosis:godforged_pearl', 'cataclysm:witherite_block', 'deeperdarker:soul_crystal', 'cataclysm:abyssal_egg', 'deeperdarker:resonarium', 'deeperdarker:warden_carapace', 'bookofdragons:skrill_scales', 'bookofdragons:nightfury_scales'] },
    6: { tech: ['justdirethings:eclipsealloy_block', 'create:shadow_steel', 'create:refined_radiance'],
      magic: ['forbidden_arcanus:eternal_stella'],
      found: ['irons_spellbooks:pyrium_ingot', 'discerning_the_eldritch:starmetal_ingot', 'cataclysm:ignitium_ingot', 'cataclysm:monstrous_horn', 'cataclysm:sandstorm_in_a_bottle',
        'eternal_starlight:deepsilver_ingot', 'eternal_starlight:aethersent_ingot', 'eternal_starlight:thermal_springstone_ingot', 'eternal_starlight:glacite_shard', 'eternal_starlight:amaramber_ingot', 'eternal_starlight:thioquartz_shard', 'eternal_starlight:golem_steel_ingot', 'eternal_starlight:unrealium_ingot'] }
  }
  let GROUPS = { tech: ['tech'], magic: ['magic'], found: ['found'], any: ['tech', 'magic'], not_tech: ['magic', 'found'], not_magic: ['tech', 'found'] }
  AOC.tiers = TIERS
  let tag = (n, g) => ({ tag: 'aoc:t' + n + '/' + g })

  ServerEvents.tags('item', e => {
    Object.keys(TIERS).forEach(n => Object.keys(GROUPS).forEach(g => GROUPS[g].forEach(p => TIERS[n][p].forEach(i => {
      if (Item.exists(i)) e.add('aoc:t' + n + '/' + g, i)
      else if (g === p) console.warn('AOCCHECK INFO tier ' + n + ' ' + p + ' material is not installed: ' + i)
    }))))
  })

  // In the patterns: # = any tech or magic material of the tier, + = one of the item's own path, * = one of another path.
  // Every other letter is the mod's own ingredient. No pair of recipes overlaps: the alone one always has a # where the other has an own ingredient.
  let loose = function (e, id, tier, path, alone, together, edit) {
    let json = AOC.read(e, id)
    if (!json) { AOC.failed.push([id, 'tier recipe not found']); return }
    if (edit) edit(json)
    AOC.remove(e, [id])
    let pays = { '#': tag(tier, 'any'), '+': tag(tier, path), '*': tag(tier, path === 'tech' ? 'not_tech' : path === 'magic' ? 'not_magic' : 'any') } // found items: the other material is tech or magic
    ;[['alone', alone], ['together', together]].forEach(v => {
      let j = JSON.parse(JSON.stringify(json)), used = v[1].join('')
      j.pattern = v[1]
      Object.keys(pays).forEach(k => { j.key[k] = pays[k] })
      Object.keys(j.key).forEach(k => { if (used.indexOf(k) < 0) delete j.key[k] }) // the game rejects letters that are not in the pattern
      let rid = 'kubejs:' + v[0] + '/' + id.replace(':', '/')
      AOC.add(e, rid, j)
      if (AOC.added.indexOf(rid) < 0) AOC.failed.push([rid, 'tier recipe was not added'])
    })
  }
  // Our own mod makes the Dark Nether Star in its forge. Without the mod nothing below that uses the star changes.
  let STAR = 'forbidden_arcanus:dark_nether_star'
  let hasStar = ['arcanecreation', 'create', 'forbidden_arcanus', 'justdirethings'].every(m => Platform.isLoaded(m))
  let T = (name, mods, fn) => AOC.recipes('tiers: ' + name, mods, fn)

  // Tier 3
  T('irons_spellbooks', ['irons_spellbooks'], e => {
    loose(e, 'irons_spellbooks:arcane_anvil', 3, 'magic', ['AAA', '#D#', '#V#'], ['AAA', '+D*', 'SVS'])
    AOC.expect('T3', Platform.isLoaded('create_wizardry') ? 3 : 2, ['irons_spellbooks:arcane_anvil']) // the third is the assembly line
    // Frames are a fast way between two places, so they come late. Create: Wizardry's copy costs a tenth of it.
    AOC.remove(e, ['irons_spellbooks:sequenced_assembly/portal_frame'])
    loose(e, 'irons_spellbooks:portal_frame', 5, 'magic', ['MEM', 'I#I', '###'], ['MEM', 'I I', '+ *'])
    AOC.expect('T5', 2, ['irons_spellbooks:portal_frame'])
  })
  T('irons assembly', ['irons_spellbooks', 'create_wizardry'], e => {
    AOC.gate(e, 'irons_spellbooks:sequenced_assembly/arcane_anvil', j => {
      j.ingredient = tag(3, 'not_magic')
      j.sequence.splice(j.sequence.length - 1, 0, { type: 'create:deploying', ingredients: [{ item: j.transitional_item.id }, tag(3, 'magic')], results: [{ id: j.transitional_item.id }] })
    })
  })

  // Tier 4. The oil tower opens this tier, so like the jetpacks and suitcases it costs tier 3 materials.
  T('petrochem', ['petrochem'], e => {
    loose(e, 'petrochem:crafting/null/distillation_controller', 3, 'tech', ['#B#', 'PCP', '#B#'], ['+B*', 'PCP', 'SBS'])
    AOC.expect('T4', 2, ['petrochem:distillation_controller'])
  })
  T('jetpacks', ['create_sa'], e => {
    loose(e, 'create_sa:andesite_jetpack_recipe', 3, 'tech', ['#212#', '32423', '#565#'], ['+212*', '32423', '35653'])
    loose(e, 'create_sa:copper_propeler_recipe', 4, 'tech', ['#1#', '#2#', '343'], ['+1*', '020', '343']) // it has far the cheapest parts of the three
    loose(e, 'create_sa:brass_jetpack_recipe', 3, 'tech', ['#212#', '32423', '#252#'], ['+212*', '32423', ' 252 '])
    AOC.expect('T4', 2, ['andesite', 'copper', 'brass'].map(i => 'create_sa:' + i + '_jetpack_chestplate')) // the netherite one is made from brass
  })
  T('pocket_repose', ['pocket_repose'], e => { // the mod id has an underscore, its items a dash
    loose(e, 'pocket-repose:suitcase', 3, 'magic', ['#G#', '#C#', 'LLL'], ['+G*', 'GCG', 'LLL'])
    AOC.expect('T4', '1+', ['pocket-repose:suitcase']) // doors and dyed ones turn back into it
  })
  T('justdirethings 4', ['justdirethings'], e => {
    loose(e, 'justdirethings:totem_of_death_recall', 4, 'tech', ['b#b', '#e#', 'b#b'], ['b+b', 'lel', 'b*b'])
    loose(e, 'justdirethings:upgrade_dropteleport', 4, 'tech', ['#e#', 'fbf', '#a#'], ['+ea', 'fbf', 'ae*'])
    AOC.expect('T4', 2, ['totem_of_death_recall', 'upgrade_dropteleport'].map(i => 'justdirethings:' + i))
  })
  T('soul_return_rice', ['kaleidoscope_nether'], e => { // a dish that takes you back to where you died
    AOC.gate(e, 'kaleidoscope_nether:pot/soul_return_rice', j => { j.ingredients[0] = tag(4, 'any') })
    AOC.expect('T4', 1, ['kaleidoscope_nether:soul_return_rice'])
  })

  // Tier 5. Every AE2 processor needs an inscriber, so the inscriber is the only AE2 recipe that changes. It opens the tier, so it costs tier 4 materials.
  T('ae2', ['ae2'], e => {
    loose(e, 'ae2:network/blocks/inscribers', 4, 'tech', ['#b#', '#c#', '#b#'], ['+ba', 'c a', 'ab*'])
    AOC.expect('T5', 2, ['ae2:inscriber'])
    AOC.expect('T5', 1, ['ae2:drive', 'ae2:controller'])
  })
  T('createnuclear', ['createnuclear'], e => { // was a Nether star and 4 netherite
    loose(e, 'createnuclear:mechanical_crafting/reactor_controller', 5, 'tech',
      ['CCCCC', 'C#O#C', 'CTNTC', 'C#V#C', 'CCCCC'], ['CCCCC', 'C+O*C', 'CTNTC', 'CCVCC', 'CCCCC'])
    AOC.expect('T5', 2, ['createnuclear:reactor_controller'])
  })
  T('justdirethings 5', ['justdirethings'], e => {
    loose(e, 'justdirethings:portalgun', 5, 'tech', ['#bb', '#eb', 'b##'], ['+bb', 'beb', 'b* '])
    loose(e, 'justdirethings:upgrade_flight', 5, 'tech', ['#e#', 'fbf', '#a#'], ['+ea', 'fbf', 'ae*'])
    AOC.expect('T5', 2, ['portalgun', 'upgrade_flight'].map(i => 'justdirethings:' + i))
    AOC.expect('T5', 1, ['portalgun_v2', 'voidshift_wand'].map(i => 'justdirethings:' + i)) // cost celestigem already
  })
  T('portal wand', ['irons_spellbooks', 'create_wizardry'], e => { // carries the Portal spell. A stick, pearls and some mana was enough, so it skipped every other door
    AOC.gate(e, 'irons_spellbooks:sequenced_assembly/hither_thither_wand', j => {
      let hands = j.sequence.filter(s => s.type === 'create:deploying')
      hands[0].ingredients[1] = tag(5, 'magic')
      j.ingredient = { item: 'irons_spellbooks:arcane_ingot' }; j.loops = 2; j.results = [j.results[0]] // it also failed 2 times in 3
    })
    AOC.expect('T5', 1, ['irons_spellbooks:hither_thither_wand'])
  })
  // Time Steel counts as a magic material, but was only iron and netherite scrap.
  T('time steel', ['tempad', 'irons_spellbooks'], e => {
    let magic = { item: 'irons_spellbooks:arcane_ingot' }
    AOC.gate(e, 'tempad:time_steel_create', j => { j.ingredients[0] = magic })
    AOC.gate(e, 'tempad:time_steel_shaped', j => { j.key.i = magic })
    AOC.remove(e, ['tempad:time_steel_shapeless']) // the same price in another shape
  })
  // Oathbound Relics (replaced Reliquary, Kole Dec 16). The mod already gates its best gear behind boss drops, End loot and 99.5% Branded Progress,
  // so only the ring line, the End armor set and the five sin weapons get tier prices. The Rite of Severance (the way out) stays cheap.
  T('oathbound rings', ['oathboundrelics'], e => {
    let O = 'oathboundrelics:'
    loose(e, O + 'cyan_ring', 3, 'magic', ['#P#', 'DOD', '#R#'], ['+P*', 'DOD', ' R '])
    loose(e, O + 'nebula_ring', 4, 'magic', ['#A#', 'EOR', '#A#'], ['+A*', 'EOR', ' A ']) // every sin weapon needs one
    AOC.expect('T3', 2, [O + 'cyan_ring'])
    AOC.expect('T4', 2, [O + 'nebula_ring'])
  })
  T('oathbound aredrite', ['oathboundrelics'], e => { // End armor; its 4-piece bonus survives one lethal hit, so two pieces carry the tier
    let O = 'oathboundrelics:'
    loose(e, O + 'aredrite_chestplate', 5, 'magic', ['# #', 'AOA', '#A#'], ['+ *', 'AOA', 'AAA'])
    loose(e, O + 'aredrite_leggings', 5, 'magic', ['#A#', '#O#', 'A A'], ['+A*', 'AOA', 'A A'])
    AOC.expect('T5', 2, [O + 'aredrite_chestplate', O + 'aredrite_leggings'])
  })
  // SoulsCraft: Tarnished Legacy (Kole, Dec 16): exploring path. Every set and weapon needs a relic from a chest or a mob, so the tier price
  // and a material from the dimension that tier opens are the only gates. The chestplate carries the tier price (no set bonus without it),
  // the other three pieces only swap one ingredient for that dimension's material. Weapons pay the full tier price.
  // Nagakiba and the Beasthunter Saif needed no relic at all; their Blood Loss burst (12% of max health) now asks for a Soul in a Bottle and tier 4.
  T('soulscraft sets', ['soulscraft_tarnished_legacy'], e => {
    let S = 'soulscraft_tarnished_legacy:'
    // set, tier, dimension material (chest), the letter of the plain ingredient it replaces, what replaces it in helmet/legs/boots,
    // and a new plain metal M if any. Armor brief (Dec 20): the rare item only in the chest, a common one in the small pieces;
    // new names in kubejs/assets/soulscraft_tarnished_legacy/lang, perks in startup_scripts/armor_sets.js.
    let SETS = [['night_rider', 2, 'minecraft:phantom_membrane', 'S', 'minecraft:black_wool'], // Gloam Rider
      ['ronin', 2, 'minecraft:bamboo', 'S', 'minecraft:bamboo'], // Reedblade Wanderer
      ['tree_sentinel', 3, 'deep_aether:skyjade', 'S', 'minecraft:vine'], // Canopy Sentinel
      ['blaidd', 4, 'undergarden:froststeel_ingot', 'S', 'minecraft:leather'], // Frostfang Warden
      ['malenia', 5, 'undergarden:utherium_crystal', 'S', 'minecraft:string'], // Scarlet Petal (was T4)
      ['black_knife', 4, 'minecraft:echo_shard', 'S', 'minecraft:obsidian', 'minecraft:leather'], // Veilknife: dark leather, not iron
      ['radahn', 6, 'minecraft:shulker_shell', 'I', 'minecraft:shulker_shell'], // Gravity Sovereign (was T5)
      ['maliketh', 6, 'deeperdarker:soul_crystal', 'S', 'deeperdarker:soul_crystal']] // Oath of Ash
    SETS.forEach(s => {
      let set = s[0], tier = s[1], X = { item: s[2] }, k = s[3], small = { item: s[4] }, M = s[5] ? { item: s[5] } : null
      // chestplate: M M / MRM / MSM (radahn: G G / GRG / GIG); the plain ingredient k becomes the dimension material X
      loose(e, S + set + '_chestplate', tier, 'found', ['# #', 'MRM', '#X#'], ['+ *', 'MRM', 'MXM'], j => {
        let r = Object.keys(j.key).find(c => String(j.key[c].item).indexOf(S) === 0), m = Object.keys(j.key).find(c => c !== r && c !== k)
        j.key = { R: j.key[r], M: M || j.key[m], X: X } // relic, plain metal, dimension material (Ronin calls its relic B)
      })
      ;['helmet', 'leggings', 'boots'].forEach(p => AOC.gate(e, S + set + '_' + p, j => { j.key[k] = small; if (M) j.key.M = M }))
      AOC.expect('T' + tier, 2, [S + set + '_chestplate'])
    })
    // Steamwright Bulwark (Kole, Dec 18): Vanguard, tech T4, made and not found, mostly steel. No relic: 1 Undergarden Forgotten
    // Ingot takes its place. Briarhart Strider (armor brief, Dec 20; was Steamwright Strider): Naturalist T4 on the found path,
    // leather and Farmer's Delight tree bark instead of brass and steel, the Forgotten Ingot kept. Neither needs the Crucible Scale.
    let STEEL = { tag: 'c:ingots/steel' }, BRASS = { item: 'create:brass_ingot' }, FORGOTTEN = { item: 'undergarden:forgotten_ingot' }
    ;[['crucible_knight', STEEL, BRASS, 'tech'], ['crucible_knight_variant', { item: 'minecraft:leather' }, { item: 'farmersdelight:tree_bark' }, 'found']].forEach(s => {
      let key = () => ({ M: s[1], R: FORGOTTEN, S: s[2] }) // the mod's letters: M plain metal, R relic, S the odd one
      loose(e, S + s[0] + '_chestplate', 4, s[3], ['# #', 'MRM', '#S#'], ['+ *', 'MRM', 'MSM'], j => { j.key = key() })
      ;['helmet', 'leggings', 'boots'].forEach(p => AOC.gate(e, S + s[0] + '_' + p, j => { j.key = key() }))
      AOC.expect('T4', 2, [S + s[0] + '_chestplate'])
    })
    // weapon, tier, dimension material, alone, together (letters: the mod's own; X = dimension material, Q = Soul in a Bottle)
    let W = [['night_rider_glaive', 2, 'minecraft:phantom_membrane', ['#IX', '#RI', 'B##'], ['+IX', '*RI', 'B  ']],
      ['tree_sentinel_halberd', 3, 'deep_aether:skyjade', ['#GX', '#RG', 'B##'], ['+GX', '*RG', 'B  ']],
      ['tree_sentinel_shield', 3, 'deep_aether:skyjade', ['#X#', 'GRG', '#G#'], ['+X*', 'GRG', ' G ']],
      ['crucible_greatsword', 4, 'undergarden:forgotten_ingot', ['#N#', 'RNX', 'B##'], ['+NG', 'RNX', 'BG*']],
      ['crucible_shield', 4, 'undergarden:forgotten_ingot', ['#N#', 'GRX', '#G#'], ['+N*', 'GRX', ' G ']],
      ['blaidd_royal_greatsword', 4, 'undergarden:froststeel_ingot', ['#D#', '#RD', 'BX#'], ['+DD', 'IRD', 'BX*']],
      ['nagakiba', 4, 'undergarden:forgotten_ingot', ['#QD', '#I#', 'B#X'], ['+QD', '*I ', 'B X']],
      ['beasthunter_saif', 4, 'minecraft:echo_shard', ['IN#', 'XQ#', '#B#'], ['IN+', 'XQ*', ' B ']],
      ['hand_of_malenia', 5, 'minecraft:shulker_shell', ['#GX', 'RG#', 'B##'], ['+GX', 'RG*', 'B  ']],
      ['black_knife', 5, 'minecraft:shulker_shell', ['#XP', 'RN#', 'B##'], ['+XP', 'RN*', 'B  ']],
      ['starscourge_greatsword', 5, 'minecraft:shulker_shell', ['#A#', 'XRN', 'B##'], ['+AN', 'XRN', 'B *']],
      ['maliketh_black_blade', 6, 'deeperdarker:soul_crystal', ['#E#', 'RXN', 'B##'], ['+EN', 'RXN', 'B *']]]
    // The Crucible greatsword and shield go with the Steamwright sets: tech, and steel where the relic was.
    let TECH = ['crucible_greatsword', 'crucible_shield']
    W.forEach(w => loose(e, S + w[0], w[1], TECH.indexOf(w[0]) < 0 ? 'found' : 'tech', w[3], w[4], j => {
      j.key.X = { item: w[2] }; j.key.Q = { item: S + 'soul_in_a_bottle' }
      if (TECH.indexOf(w[0]) >= 0) j.key.R = STEEL
    }))
    W.forEach(w => AOC.expect('T' + w[1], 2, [S + w[0]]))
  })
  T('tempad door', ['tempad'], e => { // a two-way door, also between dimensions, for copper and iron
    loose(e, 'tempad:timedoor_projector', 5, 'magic', ['cc#', '#EC', '#I#'], ['cc*', 'gEC', 'I+I'])
    AOC.expect('T5', 2, ['tempad:timedoor_projector'])
  })
  T('chunk_stabilizer', ['createcraftedbeginning'], e => { // keeps land loaded, so it costs server time
    loose(e, 'createcraftedbeginning:mechanical_crafting/chunk_stabilizer', 5, 'tech',
      [' GGG ', '#AEA#', 'GEPEG', '#AEA#', ' SSS '], [' GGG ', '+AEA*', 'GEPEG', 'GAEAG', ' SSS '])
    AOC.expect('T5', 2, ['createcraftedbeginning:chunk_stabilizer'])
  })

  // Tier 6
  T('extendedae', ['extendedae'], e => {
    loose(e, 'extendedae:assembler_matrix_frame', 5, 'tech', ['#L#', 'LML', '#L#'], ['+LQ', 'LML', 'QL*'], j => { j.result.count = 2 }) // one matrix needs many frames
    loose(e, 'extendedae:cobblestone_cell', 6, 'tech', ['#L#', 'WXW', '#I#'], ['+L*', 'WXW', 'III']) // endless cobblestone at any speed
    AOC.expect('T6', 2, ['extendedae:assembler_matrix_frame', 'extendedae:infinity_cobblestone_cell'])
  })
  T('oathbound sin weapons', ['oathboundrelics'], e => { // the strongest gear in the mod, each with a heavy drawback
    let O = 'oathboundrelics:', sins = ['lethargic_greatsword', 'vanitys_edge', 'covetfang', 'ruinwake', 'heartseeker']
    sins.forEach(s => loose(e, O + s, 6, 'magic', ['#V#', 'TIT', '#N#'], ['+V*', 'TIT', 'VNV']))
    AOC.expect('T6', 2, sins.map(s => O + s))
  })
  T('tempad', ['tempad'], e => {
    loose(e, 'tempad:tempad', 6, 'magic', ['#G#', 'QER', '#B#'], ['+G*', 'QER', 'TBT'])
    AOC.expect('T6', 5, ['tempad:tempad']) // ours plus three upgrades that need a Tempad already
  })
  T('justdirethings 6', ['justdirethings'], e => {
    let D = hasStar ? 'D' : 'e' // no damage at all is the strongest upgrade, so a star takes the place of one shield
    loose(e, 'justdirethings:upgrade_invulnerability', 6, 'tech', ['#' + D + '#', 'fbf', '#e#'], ['+' + D + ' ', 'fbf', ' e*'], j => { j.key.D = { item: STAR } })
    loose(e, 'justdirethings:upgrade_deathprotection', 6, 'tech', ['#e#', 'fbf', '#e#'], ['+et', 'fbf', 'te*'])
    AOC.expect('T6', 2, ['upgrade_invulnerability', 'upgrade_deathprotection'].map(i => 'justdirethings:' + i))
  })
  ;['sophisticatedbackpacks', 'sophisticatedstorage'].forEach(mod => T(mod, [mod], e => {
    loose(e, mod + ':stack_upgrade_omega_tier', 6, 'tech', ['#S#', 'SSS', '#S#'], ['+S*', ' S ', 'S S'])
    AOC.expect('T6', null, [mod + ':stack_upgrade_omega_tier'])
  }))
  T('omega conversion', ['sophisticatedstorage', 'sophisticatedbackpacks'], e => {
    // One backpack Omega became three for storage, so each cost a third of its tier 6 price.
    AOC.gate(e, 'sophisticatedstorage:storage_stack_upgrade_omega_tier_from_backpack_stack_upgrade_omega_tier', j => { j.result.count = 1 })
  })
  T('airtight suit', ['createcraftedbeginning'], e => {
    // Flies like creative mode and takes 20% off all damage a piece. Two recipes cannot share one assembly line, so each piece costs 2 of any path.
    // The chestplate swaps one of them for a Dark Nether Star.
    let C = 'createcraftedbeginning:', suit = ['airtight_helmet', 'airtight_chestplate', 'airtight_leggings', 'airtight_boots']
    suit.forEach(i => AOC.gate(e, C + 'sequenced_assembly/' + i, j => {
      for (let n = 0; n < 2; n++) j.sequence.push({ type: 'create:deploying', ingredients: [{ item: C + 'incomplete_' + i }, n === 0 && hasStar && i === 'airtight_chestplate' ? { item: STAR } : tag(6, 'any')], results: [{ id: C + 'incomplete_' + i }] })
      if (hasStar && i === 'airtight_chestplate') j.results = [{ id: C + i, count: 1 }] // it failed 1 time in 10, and a star is too much to lose
    }))
    AOC.expect('T6', 1, suit.map(i => C + i))
  })

  T('chromatic compound', ['create_fantasizing'], e => {
    // It becomes Shadow Steel or Refined Radiance, both tier 6, but cost only dust, prismarine and chorus fruit. Now it takes two tier 5 materials, so even at two metals per compound a tier 6 costs more than a tier 5.
    let id = 'create_fantasizing:%/alternative_chromatic_compound'
    AOC.gate(e, id.replace('%', 'mixing'), j => { j.ingredients.push(tag(5, 'any'), tag(5, 'any')) })
    AOC.gate(e, id.replace('%', 'sequenced_assembly'), j => {
      let last = j.sequence.find(s => s.type === 'create:deploying' && s.ingredients[1].tag === 'c:dusts/obsidian') // the line runs twice, so this step costs two
      if (!last) { AOC.failed.push([id, 'no obsidian step']); return }
      last.ingredients[1] = tag(5, 'any')
    })
    AOC.expect('T6', 2, ['create_fantasizing:alternative_chromatic_compound'])
  })

  // The Dark Nether Star comes only from the Dark Star Forge, and the strongest items ask for one.
  if (!hasStar) return
  T('dark star', [], e => {
    AOC.remove(e, ['forbidden_arcanus:dark_nether_star'])
    AOC.expect('T6', null, [STAR])
  })
  // The forge makes 2 Pyrium from 3 netherite. Blasting Pyrium gave 5 ancient debris each, which is free netherite.
  T('pyrium loop', ['irons_spellbooks'], e => AOC.remove(e, ['irons_spellbooks:ancient_debris_from_pyrium']))
  // Kole, Dec 16: pyrium and starmetal weapons and the star and fire armor come from the Dark Star Forge,
  // Hemalite and what is made from it from the Eldritch Pentagram. Runic Forge 1.12.0 has their new recipes.
  T('forge only', ['irons_spellbooks'], e => AOC.remove(e, ['irons_spellbooks:decrepit_scythe_repair', 'irons_spellbooks:legionnaire_flamberge_repair',
    'irons_spellbooks:pyrium_staff', 'irons_spellbooks:infernal_sorcerer_chestplate', 'irons_spellbooks:sequenced_assembly/hellrazor',
    'irons_spellbooks:sequenced_assembly/legionnaire_flamberge', 'irons_spellbooks:sequenced_assembly/pyrium_staff',
    'irons_spellbooks:sequenced_assembly/infernal_sorcerer_chestplate']))
  T('forge only: starmetal', ['discerning_the_eldritch'], e => AOC.remove(e, ['discerning_the_eldritch:smithing/starmetal_odachi',
    'discerning_the_eldritch:smithing/starmetal_scythe', 'discerning_the_eldritch:smithing/starvoid_helmet_smithing',
    'discerning_the_eldritch:smithing/starvoid_chestplate_smithing', 'discerning_the_eldritch:smithing/starvoid_leggings_smithing',
    'discerning_the_eldritch:smithing/starvoid_boots_smithing']))
  T('pentagram only: hemalite', ['crystal_chronicles'], e => AOC.remove(e, ['crystal_chronicles:fire_chakram', 'crystal_chronicles:hemalite_shard',
    'crystal_chronicles:blood_scythe', 'crystal_chronicles:smithing/blood_knight_helmet', 'crystal_chronicles:smithing/blood_knight_chestplate',
    'crystal_chronicles:smithing/blood_knight_leggings', 'crystal_chronicles:smithing/blood_knight_boots']))
  let star = (mod, id, pattern, letter) => T('dark star: ' + id, [mod], e => {
    AOC.gate(e, id, j => { j.pattern = pattern || j.pattern; j.key[letter] = { item: STAR } })
  })
  star('justdirethings', 'justdirethings:upgrade_instabreak', ['aDa', 'fbf', 'aea'], 'D') // one of its two Nether stars
  star('justdirethings', 'justdirethings:paradoxmachine', ['fDf', 'dod', 'frf'], 'D') // one of its three time crystals
  star('hazens_archaic_hexerei_armaments', 'hazens_archaic_hexerei_armaments:crafting/guns/star_cannon', null, 'S')
  star('apotheosis', 'apotheosis:pinnacle_spawner_upgrade_rune', null, 'E')
})()
