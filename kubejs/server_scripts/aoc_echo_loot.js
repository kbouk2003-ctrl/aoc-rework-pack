// Arcane Abilities 0.2.8 uses loot_tables/ for the Dungeon Echo chests.
// Expose the original roll and stack ranges at the 1.21 IDs used by Explorer.
// Each row is a vanilla item, minimum and maximum rolls, then minimum and maximum count, and entry weight.
ServerEvents.generateData('last', event => {
  if (!Platform.isLoaded('arcane_abilities')) return
  const ranges = {
    common_01: [
      ["wheat", 3, 5, 1, 5, 1],
      ["vine", 1, 5, 1, 3, 1],
      ["string", 1, 4, 1, 4, 1],
      ["rotten_flesh", 1, 3, 1, 3, 1]
    ],
    common_02: [
      ["arrow", 1, 2, 2, 6, 1],
      ["rotten_flesh", 1, 2, 1, 2, 1],
      ["soul_torch", 1, 3, 1, 3, 1],
      ["vine", 1, 3, 1, 2, 1]
    ],
    common_03: [
      ["rotten_flesh", 3, 6, 1, 4, 1],
      ["cobweb", 2, 4, 2, 5, 1],
      ["gold_nugget", 2, 3, 1, 3, 1]
    ],
    common_04: [
      ["rotten_flesh", 3, 5, 2, 4, 1],
      ["raw_iron_block", 1, 1, 1, 1, 1],
      ["cobweb", 3, 5, 1, 4, 1],
      ["string", 3, 5, 1, 5, 1],
      ["dead_bush", 3, 4, 1, 3, 1]
    ],
    ice_common_01: [
      ["ice", 1, 2, 1, 4, 3],
      ["dead_bush", 1, 2, 1, 2, 1],
      ["light_blue_dye", 1, 2, 1, 3, 1],
      ["light_blue_wool", 1, 2, 1, 3, 1]
    ],
    ice_common_02: [
      ["potion", 1, 2, 1, 4, 3],
      ["packed_ice", 1, 2, 1, 2, 1],
      ["blue_dye", 1, 2, 1, 3, 1],
      ["blue_wool", 1, 2, 1, 4, 1]
    ],
    ice_legendary_01: [
      ["ice", 1, 2, 1, 4, 3],
      ["raw_gold", 1, 2, 1, 3, 1],
      ["diamond", 1, 2, 1, 2, 1],
      ["cobweb", 1, 3, 1, 1, 1]
    ],
    ice_rare_01: [
      ["packed_ice", 1, 2, 1, 4, 3],
      ["lapis_lazuli", 1, 2, 1, 3, 1],
      ["rotten_flesh", 1, 3, 1, 2, 1],
      ["cobweb", 1, 3, 1, 1, 1]
    ],
    legendary_01: [
      ["golden_apple", 1, 3, 1, 4, 2],
      ["bread", 2, 4, 1, 5, 1],
      ["candle", 2, 4, 1, 4, 1],
      ["feather", 2, 3, 1, 4, 1],
      ["emerald", 2, 3, 1, 3, 1],
      ["potion", 2, 3, 1, 3, 1]
    ],
    legendary_02: [
      ["gold_ingot", 2, 5, 1, 5, 1],
      ["diamond", 1, 3, 1, 3, 1],
      ["iron_ingot", 1, 3, 1, 3, 1]
    ],
    legendary_03: [
      ["raw_gold_block", 1, 1, 1, 1, 1],
      ["diamond_ore", 1, 1, 1, 1, 1],
      ["diamond", 1, 1, 1, 1, 1],
      ["golden_carrot", 1, 1, 1, 1, 1],
      ["gold_ingot", 1, 1, 1, 1, 1],
      ["cobweb", 1, 1, 1, 1, 1]
    ],
    rare_01: [
      ["golden_apple", 1, 3, 1, 2, 2],
      ["vine", 2, 4, 1, 3, 3],
      ["diamond", 1, 1, 1, 2, 2],
      ["dripstone_block", 1, 3, 1, 2, 1]
    ],
    rare_02: [
      ["iron_ingot", 2, 4, 1, 3, 1],
      ["gold_nugget", 2, 5, 1, 5, 1],
      ["golden_carrot", 2, 4, 1, 4, 1]
    ],
    rare_03: [
      ["raw_gold_block", 1, 1, 1, 1, 1],
      ["cobweb", 2, 5, 1, 4, 1],
      ["dead_bush", 3, 5, 2, 4, 1],
      ["stick", 3, 6, 1, 4, 1],
      ["string", 2, 4, 1, 3, 1],
      ["lapis_lazuli", 1, 3, 1, 3, 1]
    ],
    rare_04: [
      ["azalea", 1, 3, 1, 3, 1],
      ["moss_block", 1, 4, 1, 2, 1],
      ["cobweb", 3, 6, 1, 6, 1],
      ["azure_bluet", 1, 4, 1, 4, 1],
      ["sugar", 2, 4, 1, 3, 1]
    ]
  }
  const range = (low, high) => low === high ? low : {type:'minecraft:uniform', min:low, max:high}
  // The source gives potions no type, which shows as Uncraftable Potion.
  const potionFor = name => name.startsWith('ice_') ? 'minecraft:water' : 'minecraft:healing'
  Object.keys(ranges).forEach(name => {
    const table = {
      type: 'minecraft:chest',
      pools: ranges[name].map(row => ({
        rolls: range(row[1], row[2]),
        entries: [{
          type: 'minecraft:item', name: 'minecraft:' + row[0], weight:row[5],
          functions: [{function:'minecraft:set_count', count:range(row[3], row[4])}]
            .concat(row[0] === 'potion' ? [{function:'minecraft:set_potion', id:potionFor(name)}] : [])
        }]
      }))
    }
    if (!name.startsWith('ice_')) table.random_sequence = 'dungeon_echo:chests/' + name
    event.json('dungeon_echo:loot_table/chests/' + name, table)
  })
})
