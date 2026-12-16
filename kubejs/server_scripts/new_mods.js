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
})()
