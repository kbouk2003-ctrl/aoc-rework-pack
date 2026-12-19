// Only skip these known integration recipes while their target mod is absent.
// Returning mods retain their own recipes. No blanket namespace exclusions.
ServerEvents.generateData('last', event => {
  const optional = {
    "spectrum": [
      "citrine_powder_from_citrine_block",
      "moonstone_powder_from_moonstone_block",
      "onyx_powder_from_onyx_block",
      "topaz_powder_from_topaz_block"
    ],
    "electroenergetics": [
      "crafting/cut_off_switch",
      "crafting/heavily_insulated_wire",
      "crafting/insulated_wire",
      "crafting/momentary_switch",
      "crafting/pantograph",
      "crafting/rail_contact_shoe"
    ],
    "powergrid": [
      "crafting/copper_cord",
      "crafting/insulated_copper_wire"
    ],
    "create_hypertube": [
      "hypertube_entrance",
      "hypertube_funnel"
    ],
    "createdieselgenerators": [
      "crafting/pumpjack_head",
      "mechanical_crafting/chemcial_sprayer"
    ],
    "corn_delight": [
      "pot/add/popcorn",
      "pot/add/tortilla",
      "pot/modify/caramel_popcorn",
      "pot/modify/classic_corn_dog",
      "pot/modify/corn_dog",
      "pot/modify/cornbread_stuffing",
      "pot/modify/nachos_block",
      "stockpot/modify/corn_soup",
      "stockpot/modify/creamed_corn",
      "stockpot/modify/creamy_corn_drink"
    ],
    "pineapple_delight": [
      "chopping_board/add/cheese_slice",
      "chopping_board/add/pineapple_cake_slice",
      "pot/modify/pineapple_fried_rice",
      "stockpot/modify/pineapple_ice_cream",
      "stockpot/modify/pineapple_milk_shake"
    ],
    "trailandtales_delight": [
      "chopping_board/add/cheese_slice",
      "chopping_board/add/cherry_cake_slice",
      "chopping_board/add/cherry_cheese_pie_slice",
      "chopping_board/add/cherry_petal_from_leaves",
      "chopping_board/add/cherry_petal_from_petals",
      "steamer/add/cooked_pitcher_taro",
      "stockpot/modify/ancient_coffee",
      "stockpot/modify/cherry_petal_tea",
      "stockpot/modify/pitcher_plant_tea",
      "stockpot/modify/torchflower_tea"
    ],
    "bakeries": [
      "compat/create/cocoa_dough",
      "compat/create/salted_dough",
      "compat/create/sweet_dough",
      "compat/rice_bread_dough",
      "integration/create/mixing/salted_dough",
      "integration/create/mixing/sweet_dough"
    ]
  }
  Object.keys(optional).forEach(mod => {
    if (Platform.isLoaded(mod)) return
    optional[mod].forEach(path => {
      event.json(mod + ':recipe/' + path, { 'neoforge:conditions': [{type:'neoforge:false'}] })
    })
  })

  // These integrations share a namespace with installed content.
  // Check the missing ingredient or output, not the namespace.
  const skip = path => event.json(path, { 'neoforge:conditions': [{type:'neoforge:false'}] })
  const needsItem = {
    "cataclysm_spellbooks:engineers_power_glove": [
      "cataclysm_spellbooks:recipe/engineers_power_glove"
    ],
    "cataclysm_spellbooks:excel_upgrade_cooldown": [
      "cataclysm_spellbooks:recipe/excel_upgrade_cooldown"
    ],
    "cataclysm_spellbooks:excel_upgrade_mana": [
      "cataclysm_spellbooks:recipe/excel_upgrade_mana"
    ],
    "cataclysm_spellbooks:excel_upgrade_resistence": [
      "cataclysm_spellbooks:recipe/excel_upgrade_resistence"
    ],
    "cataclysm_spellbooks:gauntlet_of_gattling": [
      "cataclysm_spellbooks:recipe/the_subjugator_upgrade"
    ],
    "cataclysm_spellbooks:gauntlet_of_power": [
      "cataclysm_spellbooks:recipe/the_ordeal_upgrade"
    ],
    "cataclysm_spellbooks:mechanical_brace": [
      "cataclysm_spellbooks:recipe/mechanical_brace"
    ],
    "cataclysm_spellbooks:mechanical_weapon_parts": [
      "cataclysm_spellbooks:recipe/the_berserker_upgrade",
      "cataclysm_spellbooks:recipe/the_combuster_upgrade",
      "cataclysm_spellbooks:recipe/the_nightstalker_upgrade"
    ],
    "cataclysm_spellbooks:murasama_blade": [
      "cataclysm_spellbooks:recipe/murasama"
    ],
    "createcraftedbeginning:gas_injection_chamber_filter": [
      "createcraftedbeginning:recipe/crafting/airtights/gas_injection_chamber_filter",
      "createcraftedbeginning:recipe/crafting/airtights/gas_injection_chamber_filter_reset"
    ],
    "discerning_the_eldritch:bucket_of_malice": [
      "discerning_the_eldritch:recipe/alchemist_cauldron/empty_liquid_malice_bucket",
      "discerning_the_eldritch:recipe/alchemist_cauldron/fill_liquid_malice_bucket"
    ],
    "extendedae:ex_emc_interface": [
      "extendedae:loot_table/blocks/ex_emc_interface"
    ],
    "kaleidoscope_chinesefood:doll_0": [
      "kaleidoscope_chinesefood:loot_table/blocks/doll_0"
    ],
    "kaleidoscope_chinesefood:doll_1": [
      "kaleidoscope_chinesefood:loot_table/blocks/doll_1"
    ],
    "kaleidoscope_chinesefood:doll_2": [
      "kaleidoscope_chinesefood:loot_table/blocks/doll_2"
    ],
    "kaleidoscope_chinesefood:doll_3": [
      "kaleidoscope_chinesefood:loot_table/blocks/doll_3"
    ],
    "kaleidoscope_chinesefood:doll_4": [
      "kaleidoscope_chinesefood:loot_table/blocks/doll_4"
    ],
    "kaleidoscope_chinesefood:doll_5": [
      "kaleidoscope_chinesefood:loot_table/blocks/doll_5"
    ],
    "kaleidoscope_cookery:raw_donkey_meat": [
      "kaleidoscope_nether:recipe/pot/gilded_barbaric_roast"
    ],
    "kaleidoscope_dim_wine:mead_essence": [
      "kaleidoscope_dim_wine:loot_table/advancements/mead_essence"
    ],
    "kaleidoscope_nether:giant_beast_croissant": [
      "cataclysm:recipe/pot/giant_beast_croissant"
    ],
    "kaleidoscope_nether:magma_sweet_and_sour_pork": [
      "cataclysm:recipe/pot/magma_sweet_and_sour_pork"
    ],
    "kaleidoscope_painting_extension:chocolpie_painting": [
      "kaleidoscope_painting_extension:loot_table/blocks/chocolpie_painting",
      "kaleidoscope_painting_extension:recipe/chocolpie_painting",
      "kaleidoscope_painting_extension:recipe/chocolpie_painting_paintingcut"
    ],
    "kaleidoscope_painting_extension:xxfql_painting": [
      "kaleidoscope_painting_extension:loot_table/blocks/xxfql_painting",
      "kaleidoscope_painting_extension:recipe/xxfql_painting",
      "kaleidoscope_painting_extension:recipe/xxfql_painting_paintingcut"
    ],
    "kaleidoscope_world_liquor:bamboo_barrel": [
      "kaleidoscope_world_liquor:loot_table/blocks/bamboo_barrel"
    ],
    "kaleidoscope_world_liquor:doll_0": [
      "kaleidoscope_world_liquor:loot_table/blocks/doll_0"
    ],
    "kaleidoscope_world_liquor:doll_1": [
      "kaleidoscope_world_liquor:loot_table/blocks/doll_1"
    ],
    "kaleidoscope_world_liquor:doll_2": [
      "kaleidoscope_world_liquor:loot_table/blocks/doll_2"
    ],
    "kaleidoscope_world_liquor:doll_3": [
      "kaleidoscope_world_liquor:loot_table/blocks/doll_3"
    ],
    "kaleidoscope_world_liquor:doll_4": [
      "kaleidoscope_world_liquor:loot_table/blocks/doll_4"
    ],
    "kaleidoscope_world_liquor:doll_5": [
      "kaleidoscope_world_liquor:loot_table/blocks/doll_5"
    ],
    "minecraft:pale_moss": [
      "mechanical_botany:recipe/insolating/integration/vanillabackport/pale_moss"
    ],
    "netherexp:false_carcass_spawn_egg": [
      "justenoughbreeding:recipe/transformation/netherexp/false_carcass"
    ],
    "netherexp:igneous_reeds": [
      "netherexp:recipe/igneous_reeds_orange_dye"
    ],
    "netherexp:indented_soul_slate_tiles": [
      "netherexp:recipe/stonecutting/from_pale_soul_slate/indented"
    ],
    "netherexp:iron_scrap": [
      "netherexp:recipe/cooking/iron_nugget_from_iron_scrap",
      "netherexp:recipe/cooking/iron_nugget_from_iron_scrap_blasting"
    ],
    "netherexp:warphopper_fur": [
      "netherexp:recipe/warphopper_fur_paper"
    ]
  }
  Object.keys(needsItem).forEach(id => {
    if (!Item.exists(id)) needsItem[id].forEach(skip)
  })
  if (!Fluid.exists('kaleidoscope_nether:warped_juice')) skip('kaleidoscope_nether:recipe/pressing_tub/warped_bucket')
})
