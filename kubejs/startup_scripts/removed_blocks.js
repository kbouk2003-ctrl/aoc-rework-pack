// Pelagic Prehistory left the pack on Dec 24. Its sediment makes up real sea floor in worlds made before that, and a missing block loads as air.
// These aliases turn it into vanilla blocks when an old chunk loads, so the sea floor has no holes.
if (!Platform.isLoaded('pelagic_prehistory')) {
  let $Reg = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
  let $Id = Java.loadClass('net.minecraft.resources.ResourceLocation')
  let OLD = { ancient_sediment: 'tuff', ancient_sediment_fossil: 'tuff', ancient_sediment_coal_ore: 'coal_ore' }
  Object.keys(OLD).forEach(k => $Reg.BLOCK.addAlias($Id.parse('pelagic_prehistory:' + k), $Id.parse('minecraft:' + OLD[k])))
}
