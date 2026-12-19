// config/quark-common.toml disables Ancient Tomes. The item still registers,
// but quark:tome_enchant throws when it draws from an empty enchantment list.
// Keep each roll's original weight and the other loot. Retire if tomes return.
LootJS.lootTables(event => {
  const rooms = ['enchanting', 'grand_library', 'secret_lab']
  rooms.forEach(room => {
    const id = 'integrated_stronghold:chests/' + room
    if (!event.hasLootTable(id)) return
    event.getLootTable(id).modifyEntry(entry => {
      if (!entry.isItem() || String(entry.getItem().id) !== 'quark:ancient_tome') return entry
      return LootEntry.empty().withWeight(entry.getWeight())
    }, false)
  })
})
