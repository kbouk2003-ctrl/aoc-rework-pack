// Armor pass: each piece of a set in startup_scripts/armor_sets.js names its set and the set perk in its tooltip.
// Ids that are not registered in this game are skipped: e.add() fails later, outside any try, and kills every tooltip.
if (global.AOC_ARMOR) ItemEvents.modifyTooltips(e => {
  let A = global.AOC_ARMOR
  let BR = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries'), RL = Java.loadClass('net.minecraft.resources.ResourceLocation')
  Object.keys(A.sets).forEach(k => {
    let s = A.sets[k], n = Object.keys(s.slots).length
    Object.keys(s.slots).forEach(sl => s.slots[sl].forEach(i => {
      if (!BR.ITEM.containsKey(RL.parse(i))) return
      e.add(i, [Text.gold('Set: ' + s.name + ' (' + n + ' pieces): ').append(Text.gray(s.text))])
    }))
  })
})
