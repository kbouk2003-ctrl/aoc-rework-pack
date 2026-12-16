// Hephaestus only melts and casts these metals when AllTheOres or FTB Materials is installed. The pack has neither, and the
// smeltery is the T1 way to brass. Numbers are the ones Hephaestus uses for the same metals.
(function () {
  let AOC = global.AOC_BOX.AOC
  let METALS = { // melting temperature, then what each cast gives
    zinc: [419, { ingot: 'create:zinc_ingot', nugget: 'create:zinc_nugget', plate: 'createaddition:zinc_sheet', block: 'create:zinc_block' }],
    brass: [930, { ingot: 'create:brass_ingot', nugget: 'create:brass_nugget', plate: 'create:brass_sheet', block: 'create:brass_block' }],
    bronze: [950, { ingot: 'petrochem:bronze_ingot', plate: 'petrochem:bronze_sheet' }],
    lead: [327, { ingot: 'createnuclear:lead_ingot', nugget: 'createnuclear:lead_nugget', block: 'createnuclear:lead_block' }],
    electrum: [1000, { ingot: 'createaddition:electrum_ingot', nugget: 'createaddition:electrum_nugget', plate: 'createaddition:electrum_sheet', block: 'createaddition:electrum_block' }],
    platinum: [1768, { ingot: 'createpropulsion:platinum_ingot', nugget: 'createpropulsion:platinum_nugget', plate: 'createpropulsion:platinum_sheet', block: 'createpropulsion:platinum_block' }]
  }
  let FORMS = { ingot: [90, 100, 'ingots/'], nugget: [10, 33, 'nuggets/'], plate: [90, 100, 'plates/'], block: [810, 200, 'storage_blocks/'] } // amount, time, tag

  AOC.recipes('smeltery', ['hephaestus'], e => {
    Object.keys(METALS).forEach(m => {
      let heat = METALS[m][0], items = METALS[m][1], fluid = 'hephaestus:molten_' + m
      let melt = (form, tag, amount, time) => AOC.add(e, 'kubejs:smeltery/' + m + '_' + form + '_melting', { type: 'hephaestus:melting',
        fuel: { amount: 50, id: 'minecraft:lava' }, ingredient: { tag: 'c:' + tag }, result: { amount: amount, id: fluid }, temperature: heat, time: time })
      Object.keys(items).forEach(f => {
        let a = FORMS[f]
        melt(f, a[2] + m, a[0], a[1])
        if (f === 'block') AOC.add(e, 'kubejs:smeltery/' + m + '_block', { type: 'hephaestus:casting_basin', input: { amount: a[0], id: fluid }, result: items[f], time: a[1] })
        else AOC.add(e, 'kubejs:smeltery/' + m + '_' + f, { type: 'hephaestus:casting_table', cast: { item: 'hephaestus:' + f + '_cast' }, cooling_time: a[1],
          fluid: { amount: a[0], id: fluid }, result: items[f] })
      })
      if (m === 'zinc' || m === 'lead' || m === 'platinum') { // metals that come out of the ground
        melt('raw', 'raw_materials/' + m, 90, 150)
        melt('raw_block', m === 'lead' ? 'raw_storage_blocks/lead' : 'storage_blocks/raw_' + m, 810, 250) // the lead mod names its tag the other way round
      }
    })
  })
})()
