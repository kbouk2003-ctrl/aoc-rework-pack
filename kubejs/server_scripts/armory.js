// Armory (Kole, Dec 18): every armor set has one class and one tier. Where each set goes: drafts/armory_map.py and the
// cores page, sections 6 and 6b. Fantasy Armor stats and effects are in its two config files (drafts/fantasy_armor_stats.py
// writes them). SoulsCraft's Steamwright sets are in tiers.js with the other SoulsCraft sets. New names: kubejs/assets/*/lang.
(function () {
  let AOC = global.AOC_BOX.AOC
  let t = (n, g) => ({ tag: 'aoc:t' + n + '/' + g })
  let it = i => i.charAt(0) === '#' ? { tag: i.slice(1) } : { item: i }

  // Fantasy Armor: every piece was a netherite piece + Moon Crystal + one vanilla item at a smithing table. Now each set is
  // crafted at its own tier. The chestplate pays like loose() in tiers.js: alone = 4 tier materials, together = 1 of the set's
  // path + 1 of another. Helmet, leggings and boots take 1 material of the set's path each (found sets: any tech or magic).
  // M = bulk, S = the set's old smithing item, X = chestplate centre (S if not given). T1 has no tier materials: X takes that place.
  // path 'dawn' = tech, with magic as the other half.
  let FA = [ // set, tier, path, M, S, X
    ['eclipse_soldier', 4, 'tech', 'create:brass_ingot', 'create:precision_mechanism'],
    ['crucible_knight', 4, 'tech', '#c:ingots/steel', 'minecraft:blaze_powder', 'create:fluid_tank'], // Steamwright Boiler
    ['flesh_of_the_feaster', 4, 'tech', '#c:ingots/steel', 'minecraft:slime_ball', 'minecraft:iron_block'], // Siege Harness
    ['lady_maria', 5, 'tech', 'minecraft:leather', 'minecraft:feather'], // Hunter's Longcoat
    ['spark_of_dawn', 5, 'dawn', 'create:brass_ingot', 'minecraft:amethyst_shard'], // Dawn Reactor
    ['wandering_wizard', 1, null, 'minecraft:leather', '#minecraft:wool', 'fantasy_armor:moon_crystal'],
    ['wind_worshipper', 2, 'magic', 'irons_spellbooks:arcane_essence', 'minecraft:paper', 'fantasy_armor:moon_crystal'],
    ['grave_sentinel', 2, 'magic', 'minecraft:bone', 'minecraft:lily_of_the_valley', 'fantasy_armor:moon_crystal'],
    ['dark_lord', 3, 'magic', 'minecraft:iron_ingot', 'minecraft:bone'],
    ['forgotten_trace', 3, 'found', 'minecraft:leather', 'minecraft:prismarine_crystals'],
    ['gilded_hunt', 3, 'found', 'minecraft:leather', 'minecraft:raw_gold'],
    ['sunset_wings', 3, 'found', 'minecraft:feather', 'minecraft:gunpowder'],
    ['dragonslayer', 4, 'found', 'minecraft:diamond', 'minecraft:nether_wart'],
    ['ornstein', 5, 'found', 'minecraft:diamond', 'minecraft:gold_ingot'],
    ['golden_execution', 6, 'found', 'minecraft:netherite_ingot', 'minecraft:ender_pearl'],
    ['hero', 2, 'any', 'minecraft:leather', 'minecraft:iron_ingot'],
    ['ronin', 2, 'any', 'minecraft:iron_ingot', 'minecraft:sugar_cane'],
    ['thief', 2, 'any', 'minecraft:black_wool', 'minecraft:leather'],
    ['fog_guard', 3, 'any', 'minecraft:iron_ingot', 'minecraft:phantom_membrane'],
    ['silver_knight', 3, 'any', 'minecraft:iron_ingot', 'minecraft:snowball'],
    ['twinned', 3, 'any', 'minecraft:iron_ingot', 'minecraft:quartz'],
    ['evening_ghost', 3, 'any', 'minecraft:iron_ingot', 'minecraft:dried_kelp'],
    ['old_knight', 4, 'any', 'minecraft:diamond', 'minecraft:obsidian'],
    ['chess_board_knight', 4, 'any', 'minecraft:diamond', 'minecraft:honeycomb'],
    ['dead_gladiator', 4, 'any', 'minecraft:diamond', 'minecraft:red_sand'],
    ['malenia', 4, 'any', 'minecraft:diamond', 'minecraft:ghast_tear'],
    ['dark_cover', 4, 'any', 'minecraft:diamond', 'minecraft:coal'],
    ['dawncrest', 4, 'any', 'minecraft:diamond', 'minecraft:sunflower'],
    ['golden_horns', 5, 'any', 'minecraft:diamond', 'minecraft:flint'],
    ['redeemer', 5, 'any', 'minecraft:diamond', 'minecraft:emerald']]
  let SHAPES = { helmet: ['M+M', 'S S'], leggings: ['M+M', 'S S', 'M M'], boots: ['S S', 'M+M'] }
  AOC.recipes('armory: fantasy armor', ['fantasy_armor'], e => {
    FA.forEach(s => {
      let set = s[0], n = s[1], path = s[2], F = 'fantasy_armor:' + set + '_'
      let other = path === 'dawn' ? 'magic' : path === 'tech' ? 'not_tech' : path === 'magic' ? 'not_magic' : path === 'any' ? 'found' : 'any'
      let own = n < 2 ? it(s[5]) : t(n, path === 'dawn' ? 'tech' : path)
      let key = { M: it(s[3]), S: it(s[4]), X: it(s[5] || s[4]), '+': own, '*': t(n, other), '#': t(n, 'any') }
      let make = (id, piece, pattern, k) => {
        let used = pattern.join(''), j = { type: 'minecraft:crafting_shaped', category: 'equipment', pattern: pattern, key: {}, result: { id: F + piece, count: 1 } }
        Object.keys(k).forEach(c => { if (used.indexOf(c) >= 0) j.key[c] = k[c] })
        AOC.add(e, id, j)
      }
      let small = {} // the three smaller pieces: found sets pay with any tech or magic material
      Object.keys(key).forEach(c => { small[c] = key[c] })
      if (path === 'found') small['+'] = t(n, 'any')
      AOC.remove(e, ['helmet', 'chestplate', 'leggings', 'boots'].map(p => F + p))
      Object.keys(SHAPES).forEach(p => make('kubejs:armory/fantasy_armor/' + set + '_' + p, p, SHAPES[p], small))
      if (n < 2) make('kubejs:armory/fantasy_armor/' + set + '_chestplate', 'chestplate', ['S S', 'MXM', 'MSM'], key)
      else {
        make('kubejs:alone/fantasy_armor/' + set + '_chestplate', 'chestplate', ['# #', 'MXM', '#S#'], key)
        make('kubejs:together/fantasy_armor/' + set + '_chestplate', 'chestplate', ['+ *', 'MXM', 'MSM'], key)
      }
      AOC.expect('T' + n, n < 2 ? 1 : 2, [F + 'chestplate'])
      AOC.expect('T' + n, 1, [F + 'helmet', F + 'leggings', F + 'boots'])
    })
  })

  // Tesla Plate (Crystal Chronicles lightning knight): Technomancer T5. A netherite piece + Voltite Shard + 1 T5 tech material
  // at the smithing table. It is no longer an upgrade of Iron's Electromancer robe, which stays a Mage set.
  AOC.recipes('armory: tesla plate', ['crystal_chronicles'], e => {
    ;['helmet', 'chestplate', 'leggings', 'boots'].forEach(p => AOC.gate(e, 'crystal_chronicles:smithing/lightning_knight_' + p, j => {
      j.template = t(5, 'tech')
      j.base = { item: 'minecraft:netherite_' + p }
    }))
    AOC.expect('T5', 1, ['helmet', 'chestplate', 'leggings', 'boots'].map(p => 'crystal_chronicles:lightning_knight_' + p))
  })

  // Excelsius (Cataclysm Spellbooks): Technomancer T5. The Engineer base pieces take 1 T4 tech material. Each piece had the
  // same recipe twice (crafting table and smithing table); the smithing copy goes. The Witherite upgrades stay.
  AOC.recipes('armory: excelsius', ['cataclysm_spellbooks'], e => {
    let C = 'cataclysm_spellbooks:', P = ['hood', 'suit', 'leggings', 'boots']
    P.forEach(p => AOC.gate(e, C + 'engineer_' + p + '_crafting', j => { j.ingredients.push(t(4, 'tech')) }))
    AOC.remove(e, P.map(p => C + 'smithing/engineer_' + p + '_smithing'))
    AOC.expect('T4', 1, P.map(p => C + 'engineer_' + p))
  })

  // Desert Prowler (Hazen Hexerei): Gunslinger T2. An iron piece and brass instead of a diamond piece and gold.
  AOC.recipes('armory: desert prowler', ['hazens_archaic_hexerei_armaments', 'create'], e => {
    let H = 'hazens_archaic_hexerei_armaments:'
    ;['helmet', 'chestplate', 'leggings', 'boots'].forEach(p => AOC.gate(e, H + 'crafting/armor/desert_prowler/desert_prowler_' + p, j => {
      j.key.D = { item: 'minecraft:iron_' + p }
      j.key.G = { item: 'create:brass_ingot' }
      if (p === 'boots') j.pattern[0] = ' G ' // the boots had no gold
    }))
    AOC.expect('T2', 1, ['helmet', 'chestplate', 'leggings', 'boots'].map(p => H + 'desert_prowler_' + p))
  })
})()
