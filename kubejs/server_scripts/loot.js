// No switched-off items in loot.
(function () {
  if (!Platform.isLoaded('lootjs')) return
  LootJS.lootTables(e => {
    ;['stronghold_crossing', 'stronghold_corridor'].forEach(t => {
      let id = 'reliquary:inject/chests/' + t
      if (e.hasLootTable(id)) e.getLootTable(id).removeItem('reliquary:angelheart_vial')
    })
  })
})()
