// DRAFT. Removes recipes that do the same job twice in the same machine.
// Format: recipe to keep -> recipes to drop. At least one recipe per group always stays.
// Almost Unified also merges recipes that end up identical; these pairs cover the ones that differ a little.
(function () {
  let AOC = global.AOC_BOX.AOC
  let PAIRS = {
    // Alloys. Two mods turn iron and coal into steel in Create's mixer. Petrochem's needs heat, so steel waits for a Blaze Burner.
    // Petrochem's coke recipe stays as its own route.
    'petrochem:mixing/steel_alloy_coal': ['createnuclear:mixing/steel'],

    // Create machines
    'createaddition:pressing/zinc_ingot': ['createcasing:pressing/zinc'],
    'create:crushing/raw_platinum_block': ['createpropulsion:crushing/raw_platinum_block'],
    'create:crushing/raw_zinc': ['createnuclear:crushing/raw_zinc']
  }
  AOC.recipes('dedupe', [], e => {
    Object.keys(PAIRS).forEach(keep => {
      // Almost Unified may already have merged the preferred one away, so keep whichever is first and loaded
      let loaded = [keep].concat(PAIRS[keep]).filter(id => e.containsRecipe({ id: id }))
      if (loaded.length > 1) AOC.remove(e, loaded.slice(1))
      else if (!loaded.length) AOC.skipped.push([keep, 'no recipe of this group is loaded'])
    })
  })
})()
