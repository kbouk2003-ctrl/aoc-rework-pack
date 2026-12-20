// Arcane Creation (Kole, Dec 19): nobody starts with guide books. The Summoner mod gives its Covenant Codex
// on first login and has no setting for it, so new players lose that copy a second later. They craft it
// (book, bone, string). Players with more than a minute of play time keep theirs. Uses var: Rhino loop bug.
var AocStats = Java.loadClass('net.minecraft.stats.Stats')
PlayerEvents.loggedIn(function (event) {
  var p = event.player
  if (p.persistentData.getBoolean('aoc_join_codex_checked')) return
  p.persistentData.putBoolean('aoc_join_codex_checked', true)
  if (p.getStats().getValue(AocStats.CUSTOM.get(AocStats.PLAY_TIME)) > 1200) return
  event.server.scheduleInTicks(20, function () {
    var inv = p.getInventory()
    for (var i = 0; i < inv.getContainerSize(); i++) {
      var s = inv.getItem(i)
      if (!s.isEmpty() && String(s.getItem().builtInRegistryHolder().key().location()) == 'summoner:covenant_codex') { s.shrink(1); return }
    }
  })
})
