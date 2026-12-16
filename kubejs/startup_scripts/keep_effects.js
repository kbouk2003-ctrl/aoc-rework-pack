// Arcane Abilities takes hidden (no particles) Night Vision and Resistance from every player each tick, also when another
// mod gave it (Night Vision Goggles, airtight helmet, Kraken Shell). Its player tick runs between 'highest' and 'lowest',
// so a removal of those two effects in that moment is refused. Milk, /effect clear and running out still work.
let KEPT_FX = ['minecraft:night_vision', 'minecraft:resistance']
let fxTicking = [null, null] // server, client: they tick on their own threads
let fxSide = entity => entity.level.isClientSide() ? 1 : 0
// Registered after loading: a text priority ('highest') makes KubeJS scan every registry class, and doing that while the
// other mods still load froze one server start (two threads waited for each other).
if (Platform.isLoaded('arcane_abilities')) StartupEvents.postInit(() => {
  NativeEvents.onEvent('highest', 'net.neoforged.neoforge.event.tick.PlayerTickEvent$Pre', e => { let p = e.getEntity(); fxTicking[fxSide(p)] = p })
  NativeEvents.onEvent('lowest', 'net.neoforged.neoforge.event.tick.PlayerTickEvent$Pre', e => { fxTicking[fxSide(e.getEntity())] = null })
  NativeEvents.onEvent('net.neoforged.neoforge.event.entity.living.MobEffectEvent$Remove', e => {
    let p = e.getEntity()
    if (p.isPlayer() && fxTicking[fxSide(p)] === p && KEPT_FX.indexOf(String(e.getEffect().getRegisteredName())) >= 0) e.setCanceled(true)
  })
})
