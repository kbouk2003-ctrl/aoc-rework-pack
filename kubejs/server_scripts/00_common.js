// priority: 1000
// DRAFT. Shared helpers. Every other file uses global.AOC_BOX.AOC, and zz_selfcheck.js reads what they recorded.
// All server scripts share one scope in KubeJS 2101, so each file is wrapped in a function.
(function () {
  let AOC = { removed: [], added: [], skipped: [], failed: [], items: {}, files: [] }
  global.AOC_BOX.AOC = AOC // fresh on every /reload

  // First id in a recipe JSON that is not registered, or ''.
  AOC.missing = function (v) {
    if (v === null || typeof v !== 'object') return ''
    if (Array.isArray(v)) {
      for (let i = 0; i < v.length; i++) { let m = AOC.missing(v[i]); if (m) return m }
      return ''
    }
    if (typeof v.item === 'string' && !Item.exists(v.item)) return v.item
    if (typeof v.fluid === 'string' && !Fluid.exists(v.fluid)) return v.fluid
    if (typeof v.id === 'string') {
      if (v.amount !== undefined ? !Fluid.exists(v.id) : !Item.exists(v.id)) return v.id
    }
    if (typeof v.result === 'string' && !Item.exists(v.result)) return v.result
    let keys = Object.keys(v).filter(x => x !== 'components') // ids in there can be spells or enchantments
    for (let i = 0; i < keys.length; i++) { let m = AOC.missing(v[keys[i]]); if (m) return m }
    return ''
  }

  // Runs fn inside the recipe event if every listed mod is loaded. One broken file cannot stop the others.
  AOC.recipes = function (name, mods, fn) {
    ServerEvents.recipes(e => {
      let absent = mods.filter(m => !Platform.isLoaded(m))
      if (absent.length) { AOC.files.push([name, 'SKIP', 'not installed: ' + absent.join(', ')]); return }
      try { fn(e); AOC.files.push([name, 'PASS', 'ran']) }
      catch (err) { AOC.files.push([name, 'FAIL', String(err)]) }
    })
  }

  AOC.add = function (e, id, json) {
    let miss = Platform.isLoaded(json.type.split(':')[0]) ? AOC.missing(json) : json.type
    if (miss) { AOC.skipped.push([id, 'missing ' + miss]); return }
    // A rejected recipe is logged and skipped, so it cannot stop the gates after it.
    try { e.custom(json).id(id); AOC.added.push(id) }
    catch (err) { AOC.failed.push([id, String(err)]) }
  }

  AOC.remove = function (e, ids) {
    ids.forEach(id => {
      if (!e.containsRecipe({ id: id })) { AOC.skipped.push([id, 'not in this pack']); return }
      e.remove({ id: id })
      AOC.removed.push(id)
    })
  }

  // A copy of recipe `id` as JSON, or null.
  AOC.read = function (e, id) {
    let json = null
    e.forEachRecipe({ id: id }, r => { json = JSON.parse(JsonUtils.toString(r.originalJson || r.json)) })
    if (json) delete json['neoforge:conditions']
    return json
  }

  // Replaces recipe `id` with an edited copy of itself, so the mod's own layout is kept.
  // If the edited copy cannot be built, the original still goes: a gate fails closed, not open.
  AOC.gate = function (e, id, edit) {
    let json = AOC.read(e, id)
    if (!json) { AOC.skipped.push([id, 'not in this pack']); return }
    edit(json)
    AOC.remove(e, [id])
    AOC.add(e, 'kubejs:gated/' + id.replace(':', '/'), json)
  }

  // Expected number of recipes that output an item, for the self-check. '1+' = at least one, null = report only.
  AOC.expect = function (tier, count, items) {
    items.forEach(i => { AOC.items[i] = { tier: tier, count: count } })
  }

  AOC.shaped = function (out, count, pattern, key) {
    return { type: 'minecraft:crafting_shaped', pattern: pattern, key: key, result: { id: out, count: count } }
  }
  AOC.shapeless = function (out, count, ingredients) {
    return { type: 'minecraft:crafting_shapeless', ingredients: ingredients, result: { id: out, count: count } }
  }
})()
