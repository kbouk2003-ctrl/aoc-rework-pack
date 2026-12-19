// Eldritch Pentagram (Arcane Creation) recipes from the pack. The mod's own Pentagram recipes are in its jar.
// Kole, Dec 18: Discerning the Eldritch's later recipes use the Pentagram, and Hemalite gets a tier 5 way.
(function () {
  let AOC = global.AOC_BOX.AOC
  let D = 'discerning_the_eldritch:', I = 'irons_spellbooks:'
  let it = i => i.charAt(0) === '#' ? { tag: i.slice(1) } : { item: i }
  // center item, points [[item, count]], result, mB of blood. Ritual length and color as the mod's own Eldritch recipes.
  let invoke = (center, points, result, count, blood, duration) => ({ type: 'arcanecreation:invoking', center: it(center),
    ingredients: points.map(p => ({ ingredient: it(p[0]), count: p[1] })), result: { id: result, count: count },
    duration: duration, color: 16726576, blood: blood })

  // The Eldritch Warlock set and the weapons that were smithing upgrades: the mod's smithing items (a little more cloth), but the base goes
  // in the middle of the Pentagram and blood is needed. The plain Apocrypha recipe goes: the mod's Pentagram one stays.
  AOC.recipes('pentagram: eldritch', ['arcanecreation', 'discerning_the_eldritch', 'irons_spellbooks'], e => {
    let R = [D + 'eldritch_upgrade_template', 1], C = n => [D + 'corrupted_cloth', n], S = [D + 'eldritch_soul_shard', 1]
    let M = [ // result, center, points, the mod's smithing recipe it replaces
      ['eldritch_warlock_hood', I + 'netherite_mage_helmet', [R, C(3)], 'eldritch_hood_smithing'],
      ['eldritch_warlock_helmet', I + 'netherite_mage_helmet', [R, C(1), ['minecraft:netherite_ingot', 1]], 'eldritch_helmet_smithing'],
      ['eldritch_warlock_mask', I + 'netherite_mage_helmet', [R, C(1), ['minecraft:netherite_scrap', 1]], 'eldritch_mask_smithing'],
      ['eldritch_warlock_robes', I + 'netherite_mage_chestplate', [R, C(2)], 'eldritch_robes_smithing'],
      ['eldritch_warlock_leggings', I + 'netherite_mage_leggings', [R, C(2)], 'eldritch_leggings_smithing'],
      ['eldritch_warlock_greaves', I + 'netherite_mage_boots', [R, C(2)], 'eldritch_greaves_smithing'],
      ['forsaken_flamberge', I + 'keeper_flamberge', [R, ['minecraft:echo_shard', 2]], 'forsaken_flamberge_smithing'],
      ['ymir', D + 'forsaken_flamberge', [S, [D + 'broken_legends_blade', 1]], 'ymir_smithing'],
      ['staff_of_eldritch', D + 'staff_of_ascension', [S, [D + 'broken_legends_staff', 1]], 'staff_of_vehemence_smithing'],
      ['soul_fire_scythe', I + 'decrepit_scythe', [[D + 'soul_ember', 1], [I + 'timeless_slurry', 1]], 'soul_fire_scythe']]
    M.forEach(m => AOC.add(e, 'kubejs:pentagram/' + m[0], invoke(m[1], m[2], D + m[0], 1, 750, m[0].indexOf('warlock') > 0 ? 600 : 1200)))
    AOC.remove(e, M.map(m => D + 'smithing/' + m[3]).concat([D + 'the_apocrypha_spellbook']))
    AOC.expect('T5', 1, M.map(m => D + m[0]))
    AOC.expect('T5', 1, [D + 'the_apocrypha_spellbook'])
  })

  // Hemalite: the mod's Pentagram recipe needs a Divine Soulshard from the Dark Star Forge (tier 6). This is the tier 5 way: half as much.
  AOC.recipes('pentagram: hemalite', ['arcanecreation', 'crystal_chronicles'], e => {
    AOC.add(e, 'kubejs:pentagram/hemalite_shard', invoke('#aoc:t5/any', [['minecraft:redstone', 4]], 'crystal_chronicles:hemalite_shard', 2, 1250, 400))
    AOC.expect('T5', '1+', ['crystal_chronicles:hemalite_shard'])
  })
})()
