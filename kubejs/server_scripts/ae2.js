// AE2 without wireless power or cross-dimension links. What its inscriber costs is in tiers.js.
(function () {
  let AOC = global.AOC_BOX.AOC
  AOC.recipes('ae2', ['ae2'], e => {
    AOC.remove(e, ['ae2:network/blocks/quantum_ring', 'ae2:network/blocks/quantum_link'])
    AOC.expect('off', 0, ['ae2:quantum_ring', 'ae2:quantum_link'])
  })
  AOC.recipes('extendedae', ['extendedae'], e => {
    // Wireless connector and hub carry a whole network, power included, through the air.
    AOC.remove(e, ['extendedae:assembler/wireless_connector', 'extendedae:assembler/wireless_hub',
      'extendedae:assembler/wireless_kit', 'extendedae:wireless_hub_upgrade'])
    AOC.expect('off', 0, ['extendedae:wireless_connect', 'extendedae:wireless_hub', 'extendedae:wireless_tool',
      'extendedae:wireless_connector_upgrade'])
  })

  if (!Platform.isLoaded('ae2')) return
  // The FE P2P tunnel has no recipe. A plain P2P tunnel becomes one when clicked with an item in this tag...
  ServerEvents.tags('item', e => { e.removeAll('ae2:p2p_attunements/fe_p2p_tunnel') })
  // ...or with any item that holds FE, which no tag controls. So block that click on cable blocks.
  BlockEvents.rightClicked('ae2:cable_bus', e => {
    let Attune = Java.loadClass('appeng.api.features.P2PTunnelAttunement')
    if (String(Attune.getTunnelPartByTriggerItem(e.item).id) === 'ae2:fe_p2p_tunnel') e.cancel()
  })
})()
