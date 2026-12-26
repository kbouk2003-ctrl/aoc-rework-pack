// Fly above the clouds to reach Skyreach at the same spot. Drop out of its underside to come back. Highreach sits above Skyreach in the same way. Replaces Immersive Portals.
// Ships go with everyone aboard, their linked parts and their speed: Dimensional Sable does that, and it comes inside Create: Riftborne.
(function () {
  if (!Platform.isLoaded('dimensional_sable')) { console.error('AOC sky travel is OFF: Dimensional Sable (from Create: Riftborne) is missing'); return }
  let $Warper = Java.loadClass('dev.egg.dimensionalsable.SubLevelWarper'), $V3d = Java.loadClass('org.joml.Vector3d')
  let $Trip = Java.loadClass('net.minecraft.world.level.portal.DimensionTransition'), $Vec3 = Java.loadClass('net.minecraft.world.phys.Vec3')
  // All heights are for the bottom of the ship or the player's feet. Lithosphere raises the Overworld top to 511, so the way up sits
  // above every mountain (Kole, Dec 19). Nothing can be built at the Skyreach arrival height; the Overworld one is open sky above the terrain.
  // ponytail: ships over 35 blocks tall could touch a low island on arrival. Void damage starts at -128, so there is little room to go lower.
  let LINKS = [
    { from: 'minecraft:overworld', to: 'aoc:skyreach', out: y => y > 500, arrive: -100 },
    { from: 'aoc:skyreach', to: 'minecraft:overworld', out: y => y < -118, arrive: 490 },
    // Highreach, a trial world above Skyreach (Kole, Dec 26). Skyreach's build limit is 320. Coming back you arrive under 365, or you would go straight up again.
    { from: 'aoc:skyreach', to: 'aoc:highreach', out: y => y > 365, arrive: -100 },
    { from: 'aoc:highreach', to: 'aoc:skyreach', out: y => y < -118, arrive: 350 }
  ]
  // Sable's own helpers name client classes, so scripts cannot see them on a server. These methods it adds to worlds and entities work.
  let aboard = (p, boxes) => p.sable$getTrackingSubLevel() != null || p.isPassenger() && Math.abs(p.getRootVehicle().x) > 1e7 || // a seat on a ship is far outside the world
    boxes.some(b => p.x > b.minX() - 4 && p.x < b.maxX() + 4 && p.y > b.minY() - 4 && p.y < b.maxY() + 4 && p.z > b.minZ() - 4 && p.z < b.maxZ() + 4)

  let copy = list => { let a = []; list.forEach(x => { a.push(x) }); return a } // the lists change while ships leave

  // The trip takes everyone out of their seat, and a pilot who floats above a falling ship gets hurt. So they go back into the same seat.
  // A ship keeps its far away building place in the new world, so the seat is at the same spot there.
  let $Seat = Platform.isLoaded('create') ? Java.loadClass('com.simibubi.create.content.contraptions.actors.seat.SeatBlock') : null, $Pos = Java.loadClass('net.minecraft.core.BlockPos')
  let seated = level => { let a = []; if ($Seat) copy(level.getPlayers()).forEach(p => { let v = p.getVehicle(); if (v && String(v.type) == 'create:seat' && Math.abs(v.x) > 1e7) a.push({ p: p, at: new $Pos(Math.floor(v.x), Math.floor(v.y + 0.25), Math.floor(v.z)) }) }); return a }
  let sitAgain = (server, there, s, tries) => server.scheduleInTicks(5, () => {
    if (s.p.isRemoved() || s.p.level != there || s.p.isPassenger()) return
    if (String(there.getBlock(s.at).id).indexOf('seat') > 0) $Seat.sitDown(there, s.at, s.p)
    else if (tries > 0) sitAgain(server, there, s, tries - 1)
  })

  let landing = {} // players floating down from a world above: the slow fall ends when they land
  ServerEvents.tick(event => {
    let server = event.server
    if (server.tickCount % 20 == 0) Object.keys(landing).forEach(n => { let p = copy(server.players).find(x => x.username == n); if (!p || p.onGround() || p.isInWater()) { delete landing[n]; if (p) server.runCommandSilent(`effect clear ${n} minecraft:slow_falling`) } })
    let quiet = server.tickCount % 10 // ships every 10 ticks; a falling player every tick, or void damage (from -128) kills them first
    LINKS.forEach(l => {
      let here = server.getLevel(l.from), there = server.getLevel(l.to)
      if (!here || !there) return
      if (quiet && !copy(here.getPlayers()).some(p => l.out(p.y))) return
      let boxes = []
      copy(here.sable$getPlotContainer().getAllSubLevels()).forEach(ship => {
        if (ship.isRemoved()) return // went along with the ship it is joined to
        let box = ship.boundingBox(), pos = ship.logicalPose().position()
        if (!l.out(box.minY())) { boxes.push(box); return }
        let pilots = seated(here)
        $Warper.warpConnectedSubLevels(ship, there, new $V3d(pos.x(), pos.y() + l.arrive - box.minY(), pos.z()))
        pilots.forEach(s => { if (s.p.level == there) sitAgain(server, there, s, 12) })
      })
      copy(here.getPlayers()).forEach(p => {
        if (!l.out(p.y) || p.isSpectator() || aboard(p, boxes)) return
        let ride = p.getRootVehicle() // a plane or a mount comes along
        ride.changeDimension(new $Trip(there, new $Vec3(ride.x, l.arrive, ride.z), ride.getDeltaMovement(), ride.yaw, ride.pitch, $Trip.DO_NOTHING))
        if (l.arrive > 0 && ride == p) { let n = p.username; server.scheduleInTicks(2, () => server.runCommandSilent(`effect give ${n} minecraft:slow_falling 120 0 true`)); landing[n] = 1 } // a 400 block fall would kill them; landing clears it
      })
    })
  })
})()
