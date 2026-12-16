// Three skills that a datapack alone cannot do. The other skills are in datapacks/skill_trees (made by mkskills.py), and the tags below come from there.
(function () {
  if (!Platform.isLoaded('puffish_skills')) return
  let $Crop = Java.loadClass('net.minecraft.world.level.block.CropBlock'), $Bee = Java.loadClass('net.minecraft.world.entity.animal.Bee')
  let has = (p, tag) => p.tags.contains(tag)

  // Green Fingers: two unripe crops next to the one you harvested grow one step. Never the same crop twice, and no chain: growing is not harvesting.
  let grow = (level, pos) => {
    let near = []
    for (let x = -1; x < 2; x++) for (let z = -1; z < 2; z++) {
      let at = pos.offset(x, 0, z), state = level.getBlockState(at)
      if ((x || z) && state.block instanceof $Crop && !state.block.isMaxAge(state)) near.push([at, state])
    }
    for (let i = 0; i < 2 && near.length; i++) {
      let one = near.splice(Math.floor(Math.random() * near.length), 1)[0], crop = one[1].block
      level.setBlock(one[0], crop.getStateForAge(crop.getAge(one[1]) + 1), 2)
    }
  }
  let ripe = state => state.block instanceof $Crop && state.block.isMaxAge(state)

  BlockEvents.broken(event => {
    let p = event.player, block = event.block
    if (!p) return
    // Momentum: Haste II for 5 seconds
    if (has(p, 'aoc_sk_engineering_momentum') && block.hasTag('c:ores')) p.potionEffects.add('minecraft:haste', 100, 1, false, false)
    if (has(p, 'aoc_sk_naturalist_green_fingers') && ripe(block.blockState)) grow(event.level, block.pos)
  })
  // Hive Heart: no bee picks you as a target
  NativeEvents.onEvent('net.neoforged.neoforge.event.entity.living.LivingChangeTargetEvent', event => {
    if (!(event.entity instanceof $Bee)) return
    let t = event.newAboutToBeSetTarget
    if (t && t.isPlayer() && has(t, 'aoc_sk_naturalist_hive_heart')) event.setCanceled(true)
  })
})()
