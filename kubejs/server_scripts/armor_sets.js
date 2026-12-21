// Armor set perks (Kole's armor brief, Dec 20). The table is global.AOC_ARMOR in startup_scripts/armor_sets.js.
// Every 10 ticks each player's four armor slots are read. A set is on when every slot it lists holds one of its pieces
// (and the perk's condition holds). Its modifiers are transient, with fixed ids (kubejs:armor_set/<set>/<n>): added when the set is
// on, removed when it is off. Transient modifiers are not saved, and death makes a new player, so swapping a piece,
// logging out, dying, changing dimension or /reload all end in the same state on the next pass.
// Perks that need a trigger (after a cast, a parry, a reload) are passives here; drafts/armor-pass/armor_pass.md lists them.
(function () {
  let A = global.AOC_ARMOR
  if (!A) { console.error('AOCCHECK FAIL armor sets: startup table missing (restart needed after adding startup_scripts/armor_sets.js)'); return }
  let BR = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
  let RL = Java.loadClass('net.minecraft.resources.ResourceLocation')
  let Mod = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier')
  let Op = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier$Operation')
  let Slot = Java.loadClass('net.minecraft.world.entity.EquipmentSlot')
  let OPS = { add_value: Op.ADD_VALUE, add_multiplied_base: Op.ADD_MULTIPLIED_BASE, add_multiplied_total: Op.ADD_MULTIPLIED_TOTAL }
  let SLOTS = { head: Slot.HEAD, chest: Slot.CHEST, legs: Slot.LEGS, feet: Slot.FEET }
  let KEYS = Object.keys(A.sets)

  let MODS = [] // [set key, attribute holder, modifier, condition]
  KEYS.forEach(k => A.sets[k].perk.forEach((p, i) => {
    let h = BR.ATTRIBUTE.getHolder(RL.parse(p[0]))
    if (h.isPresent() && OPS[p[2]]) MODS.push([k, h.get(), new Mod(RL.parse('kubejs:armor_set/' + k + '/' + i), p[1], OPS[p[2]]), p[3] || ''])
  }))

  let under = p => String(BR.BLOCK.getKey(p.level.getBlockState(p.getOnPos()).getBlock()))
  let WHEN = {
    '': () => true,
    above_half: p => p.getHealth() > p.getMaxHealth() / 2,
    blocking: p => p.isBlocking(),
    grounded: p => p.onGround(),
    on_leaves: p => /leaves|moss/.test(under(p)),
    natural_guard: p => p.isBlocking() && /grass|dirt|podzol|moss|leaves|mud|mycelium|rooted|_log$/.test(under(p)),
    still: (p, moved) => !moved
  }
  let last = {} // player name -> [x, z] at the last pass (server-side movement, for 'still')
  // getStringUUID is not reachable from KubeJS (boot Dec 21: every pass failed on it); sky_travel.js keys players by username too
  let warned = false

  let apply = p => {
    let worn = {}
    Object.keys(SLOTS).forEach(s => { worn[s] = String(BR.ITEM.getKey(p.getItemBySlot(SLOTS[s]).getItem())) })
    let uuid = String(p.username), prev = last[uuid], x = p.getX(), z = p.getZ()
    last[uuid] = [x, z]
    let moved = !prev || Math.abs(prev[0] - x) + Math.abs(prev[1] - z) > 0.05
    let on = {}
    KEYS.forEach(k => {
      let s = A.sets[k]
      on[k] = Object.keys(s.slots).every(sl => s.slots[sl].indexOf(worn[sl]) >= 0)
    })
    MODS.forEach(m => {
      let inst = p.getAttribute(m[1])
      if (!inst) return
      let want = on[m[0]] && WHEN[m[3]](p, moved), has = inst.hasModifier(m[2].id())
      if (want && !has) inst.addTransientModifier(m[2])
      else if (!want && has) inst.removeModifier(m[2].id())
    })
  }
  PlayerEvents.tick(e => {
    let p = e.player
    if (p.tickCount % 10 !== 0) return
    try { apply(p) } catch (err) { if (!warned) { warned = true; console.error('AOCCHECK FAIL armor sets: ' + err) } }
  })
  PlayerEvents.loggedOut(e => { delete last[String(e.player.username)] })

  // Static checks, and a dump of the armor values each set piece has now and had before this pass.
  ServerEvents.loaded(e => {
    let bad = 0
    KEYS.forEach(k => {
      let s = A.sets[k]
      s.perk.forEach(p => {
        if (!BR.ATTRIBUTE.getHolder(RL.parse(p[0])).isPresent() || !OPS[p[2]]) { bad++; console.log('AOCCHECK FAIL armor set ' + k + ': unknown attribute or operation ' + p[0] + ' ' + p[2]) }
        if (!WHEN.hasOwnProperty(p[3] || '')) { bad++; console.log('AOCCHECK FAIL armor set ' + k + ': unknown condition ' + p[3]) }
      })
      Object.keys(s.slots).forEach(sl => s.slots[sl].forEach(i => { if (!Item.exists(i)) console.log('AOCCHECK INFO armor set ' + k + ': piece not installed: ' + i) }))
    })
    console.log('AOCCHECK ' + (bad ? 'FAIL' : 'PASS') + ' armor sets: ' + KEYS.length + ' sets, ' + MODS.length + ' modifiers, ' + bad + ' problems')
    let sum = (mods, name) => { let n = 0; mods.modifiers().forEach(en => { if (String(en.attribute().unwrapKey().get().location()) === name) n += en.modifier().amount() }); return n }
    let seen = {}
    KEYS.forEach(k => Object.keys(A.sets[k].slots).forEach(sl => A.sets[k].slots[sl].forEach(i => {
      if (seen[i] || !Item.exists(i)) return
      seen[i] = true
      try {
        let item = Item.of(i).getItem(), was = item.getDefaultAttributeModifiers(), now = Item.of(i).getAttributeModifiers()
        console.log('AOCCHECK ARMOR ' + i + ' native ' + sum(was, 'minecraft:generic.armor') + '/' + sum(was, 'minecraft:generic.armor_toughness') + ' kb ' + sum(was, 'minecraft:generic.knockback_resistance') +
          ' now ' + sum(now, 'minecraft:generic.armor') + '/' + sum(now, 'minecraft:generic.armor_toughness'))
      } catch (err) { console.log('AOCCHECK INFO armor dump ' + i + ': ' + err) }
    })))
  })
})()
