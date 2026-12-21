// Armor pass: each piece of a set in startup_scripts/armor_sets.js names its set and the set perk in its tooltip.
if (global.AOC_ARMOR) ItemEvents.modifyTooltips(e => {
  let A = global.AOC_ARMOR
  Object.keys(A.sets).forEach(k => {
    let s = A.sets[k], n = Object.keys(s.slots).length
    Object.keys(s.slots).forEach(sl => s.slots[sl].forEach(i => {
      try { e.add(i, [Text.gold('Set: ' + s.name + ' (' + n + ' pieces): ').append(Text.gray(s.text))]) } catch (err) { console.warn('armor_sets tooltip ' + i + ': ' + err) }
    }))
  })
})
