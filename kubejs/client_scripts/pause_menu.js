// Pause and title menus: hide the Create: Deep Seas config button (the mod has no setting for it) and log every pause-menu button's box once, so overlaps show up in the log.
// Runs on the first drawn frame because some mods add their buttons after Init.Post. try/catch: an error here crashes the game.
let $Pause = Java.loadClass('net.minecraft.client.gui.screens.PauseScreen')
let $Title = Java.loadClass('net.minecraft.client.gui.screens.TitleScreen')
let $Widget = Java.loadClass('net.minecraft.client.gui.components.AbstractWidget')
let logged = null
NativeEvents.onEvent('net.neoforged.neoforge.client.event.ScreenEvent$Render$Pre', e => {
  try {
    let s = e.screen, pause = s instanceof $Pause
    if (!pause && !(s instanceof $Title)) return
    let cls = w => String(w).split('@')[0], ws = [], list = s.children()
    for (let i = 0; i < list.size(); i++) {
      let w = list.get(i)
      if (!(w instanceof $Widget)) continue
      if (cls(w).indexOf('DeepSeasMenuButton') >= 0) { w.visible = false; w.active = false; continue }
      if (w.visible) ws.push(w)
    }
    if (!pause || logged === s) return
    logged = s
    ws.forEach(w => console.info(`AOCMENU ${cls(w)} "${w.getMessage().getString()}" ${w.getX()},${w.getY()} ${w.getWidth()}x${w.getHeight()}`))
    ws.forEach((a, i) => ws.slice(i + 1).forEach(b => {
      if (a.getX() < b.getX() + b.getWidth() && b.getX() < a.getX() + a.getWidth() && a.getY() < b.getY() + b.getHeight() && b.getY() < a.getY() + a.getHeight())
        console.warn(`AOCMENU OVERLAP "${a.getMessage().getString()}" / "${b.getMessage().getString()}"`)
    }))
  } catch (err) { console.error('AOCMENU script error: ' + err) }
})