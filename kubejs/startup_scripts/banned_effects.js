// Food and drink effects that break the pack's rules, blocked whatever gives them: flight, walking through walls,
// free teleports, instant kills, no death, no XP cost, free levels, +15 damage on every hit, and double ore drops from placed blocks.
let BANNED_FX = ['kaleidoscope_world_liquor:creative_flight', 'kaleidoscope_world_liquor:respawn', 'kaleidoscope_world_liquor:beheading',
  'kaleidoscope_world_liquor:level_boost', 'kaleidoscope_world_liquor:treasure_guide', 'kaleidoscope_dim_wine:unbound_grace', 'kaleidoscope_dim_wine:skyborn_grace', 'kaleidoscope_dim_wine:paradox',
  'kaleidoscope_twilight:phantom', 'kaleidoscope_twilight:erudition', 'kaleidoscope_end:dream', 'kaleidoscope_end:void_erosion',
  'kaleidoscope_tavern:zenith', 'kaleidoscope_grilling:invincible', 'kaleidoscope_sculk:sonic_wave']
// Longest a level II or stronger version may last on a player, in ticks. Some Twilight dishes gave Regeneration III for 4 minutes.
// Level I, beacons and the enchanted golden apple (20 s) are not touched.
let CAPPED_FX = { 'minecraft:regeneration': 600, 'minecraft:resistance': 1200 }
let $FxResult = Java.loadClass('net.neoforged.neoforge.event.entity.living.MobEffectEvent$Applicable$Result')
let $Fx = Java.loadClass('net.minecraft.world.effect.MobEffectInstance')
NativeEvents.onEvent('net.neoforged.neoforge.event.entity.living.MobEffectEvent$Applicable', e => {
  let fx = e.getEffectInstance(), id = String(fx.getEffect().getRegisteredName())
  if (BANNED_FX.indexOf(id) >= 0) { e.setResult($FxResult.DO_NOT_APPLY); return }
  let max = CAPPED_FX[id]
  if (max && fx.getAmplifier() > 0 && fx.getDuration() > max && e.getEntity().isPlayer()) {
    e.setResult($FxResult.DO_NOT_APPLY)
    e.getEntity().addEffect(new $Fx(fx.getEffect(), max, 1)) // passes this check itself, so it cannot loop
  }
})
