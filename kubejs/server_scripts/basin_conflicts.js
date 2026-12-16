// A mixer starts on whatever is already in the basin. Recipes that need only ONE item (melt copper, melt sugar, beat egg...)
// therefore eat the first ingredient of a bigger recipe before the rest arrives, e.g. copper for brass.
// These keep the same recipe, but need a press instead of a mixer.
ServerEvents.recipes(event => {
  const PRESS = ['createcafe:mixing/sugar_melting', 'farmersdelight:integration/create/mixing/cabbage_slice_from_mixing', 'create_things_and_misc:slimefluidcraft',
    'create_sa:magma_cream_recipe', 'ratatouille:mixing/nibs_to_liquor', 'create_confectionery:white_chocolate_recipe_2', 'create_confectionery:black_chocolate_recipe_2',
    'create:mixing/chocolate_melting', 'create_confectionery:caramel_recipe_2',
    // fluid-only ones: they drain the water or milk from bigger recipes (Petrochem's steam alone hits 27)
    'petrochem:mixing/steam', 'ratatouille:mixing/cocoa_press']
  event.forEachRecipe({ id: /^createmetalwork:mixing\/melting\/.*/ }, r => { PRESS.push(String(r.getOrCreateId())) }) // metal melting
  let n = 0
  PRESS.forEach(id => { event.forEachRecipe({ id: id }, r => {
    const j = JSON.parse(String(r.json)); j.type = 'create:compacting'; delete j['neoforge:conditions']
    // KubeJS only knows NeoForge's names for Create's fluid ingredients; without this the moved recipe silently vanishes
    j.ingredients = j.ingredients.map(x => x.type == 'fluid_tag' ? { type: 'neoforge:tag', tag: x.fluid_tag, amount: x.amount } : x.type == 'fluid_stack' ? { type: 'neoforge:single', fluid: x.fluid, amount: x.amount } : x)
    j.results = j.results.map(x => x.item && x.item.id ? { id: x.item.id, count: x.count || 1 } : x); event.custom(j).id('kubejs:press/' + id.replace(':', '/')); n++ }); event.remove({ id: id }) })
  console.log('AOCBASIN moved ' + n + ' of ' + PRESS.length)
})
