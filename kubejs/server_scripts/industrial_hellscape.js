// Industrial Hellscape (Kole, Dec 29). One iron makes one vesselplate, one plate cuts into two slabs, and every slab
// smelted back into a full iron ingot (or was recut into a full plate): endless iron. Slabs leave that group.
ServerEvents.tags('item', e => {
  if (!Platform.isLoaded('industrialhellscape')) return
  ;['', 'gray_', 'rusty_'].forEach(c => {
    e.remove('industrialhellscape:vesselplate_smeltable_item', [
      'industrialhellscape:' + c + 'riveted_vesselplate_slab',
      'industrialhellscape:' + c + 'vesselplate_sheeting_slab',
      'industrialhellscape:smooth_' + c + 'vesselplate_slab'
    ])
  })
})
