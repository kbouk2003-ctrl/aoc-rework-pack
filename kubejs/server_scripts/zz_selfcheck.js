// DRAFT. Logs what actually happened after recipes load. Search the log for "AOCCHECK ".
(function () {
  let AOC = global.AOC_BOX.AOC
  let pass = 0, fail = 0
  let say = (ok, text) => { if (ok) pass++; else fail++; console.log('AOCCHECK ' + (ok ? 'PASS ' : 'FAIL ') + text) }

  ServerEvents.afterRecipes(e => {
    AOC.files.forEach(f => {
      if (f[1] === 'SKIP') console.log('AOCCHECK SKIP file ' + f[0] + ': ' + f[2])
      else say(f[1] === 'PASS', 'file ' + f[0] + ': ' + f[2])
    })
    let gone = 0
    AOC.removed.forEach(id => {
      if (e.countRecipes({ id: id }) === 0) gone++
      else console.log('AOCCHECK INFO removed recipe is still there: ' + id)
    })
    say(gone === AOC.removed.length, 'removed recipes gone: ' + gone + ' of ' + AOC.removed.length)
    AOC.added.forEach(id => { let n = e.countRecipes({ id: id }); say(n === 1, 'added recipe ' + id + ': ' + n) })
    AOC.failed.forEach(f => { say(false, 'recipe rejected: ' + f[0] + ': ' + f[1]) })
    AOC.skipped.forEach(s => { console.log('AOCCHECK SKIP ' + s[0] + ': ' + s[1]) })

    Object.keys(AOC.items).forEach(item => {
      let want = AOC.items[item]
      if (!Item.exists(item)) { say(want.count === 0, 'item does not exist: ' + item); return }
      // recharge and clean recipes take the item itself, so they are not a way to get it
      let n = e.countRecipes({ output: item }) - e.countRecipes({ output: item, input: item })
      let text = 'outputs ' + item + ' [' + want.tier + ']: ' + n
      // null: several routes, or a machine recipe type that may not report its output to KubeJS.
      if (want.count === null) console.log('AOCCHECK INFO ' + text)
      else if (want.count === '1+') say(n > 0, text + ', expected at least 1')
      else say(n === want.count, text + ', expected ' + want.count)
    })
    e.forEachRecipe({ output: 'tempad:tempad' }, r => { console.log('AOCCHECK INFO tempad recipe ' + r) })
    console.log('AOCCHECK DONE pass=' + pass + ' fail=' + fail)
  })

  // A tier without a tech or a magic material would turn "alone or together" into a lock.
  ServerEvents.loaded(e => Object.keys(AOC.tiers).forEach(n => Object.keys(AOC.tiers[n]).forEach(g => {
    let size = AOC.tiers[n][g].filter(i => Item.exists(i) && Item.of(i).hasTag('aoc:t' + n + '/' + g)).length
    console.log('AOCCHECK ' + (size ? 'PASS' : 'FAIL') + ' tier ' + n + ' ' + g + ' materials: ' + size)
  })))

  if (!Platform.isLoaded('ae2')) return
  ServerEvents.loaded(e => {
    // Proves the class used by the FE P2P click guard loads, and shows whether emptying the tag was enough.
    try {
      let Attune = Java.loadClass('appeng.api.features.P2PTunnelAttunement')
      let cell = Item.of('ae2:energy_cell')
      console.log('AOCCHECK ' + (cell.hasTag('ae2:p2p_attunements/fe_p2p_tunnel') ? 'FAIL' : 'PASS') + ' FE P2P tag is empty')
      console.log('AOCCHECK INFO an energy cell attunes a P2P tunnel to: ' + Attune.getTunnelPartByTriggerItem(cell).id)
    } catch (err) { console.log('AOCCHECK FAIL FE P2P guard: ' + err) }
  })
})()
