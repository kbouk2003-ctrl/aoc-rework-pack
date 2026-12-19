// Our own summoner mod, back in the pack (Kole, Dec 18: the Summoner class is Iron's summons + Familiars + this mod).
// Its recipes use vanilla items. From tier 2 on, one key ingredient becomes "any tech or magic material of the tier" (tiers.js),
// so a staff sits beside the other gear of its tier. Tier 1 stays vanilla: a first staff should be easy.
// Armor tiers follow the Armory map (Waxweave T1, Silkspinner T2, Bastion T3, Starweave T5).
(function () {
  let AOC = global.AOC_BOX.AOC
  // item: [tier, letter of the ingredient that becomes the tier material]. A shapeless recipe names the item to replace.
  let SWAP = {
    hive_staff: [2, 'I'], lash_band: [2, 'G'], mistveil_charm: [2, 'E'],
    silkspinner_helmet: [2, 'X'], silkspinner_chestplate: [2, 'X'], silkspinner_leggings: [2, 'X'], silkspinner_boots: [2, 'X'],
    spiderling_staff: [3, 'D'], brood_sac_staff: [3, 'D'], frostlash: [3, 'D'], gemini_lens: [3, 'D'], beetle_carapace: [3, 'D'],
    bastion_helmet: [3, 'X'], bastion_chestplate: [3, 'X'], bastion_leggings: [3, 'X'], bastion_boots: [3, 'X'],
    cinder_sprite_staff: [4, 'G'], clockwork_orb_staff: [4, 'D'], corvid_staff: [4, 'D'], radiant_lash: [4, 'D'], emberlash: [4, 'C'],
    clinging_seed_staff: [5, 'N'], scarab_sigil: [5, 'minecraft:nether_star'],
    starweave_helmet: [5, 'X'], starweave_chestplate: [5, 'X'], starweave_leggings: [5, 'X'], starweave_boots: [5, 'X'],
    star_wyrm_staff: [6, 'N'], starlash: [6, 'N']
  }
  AOC.recipes('summoner tiers', ['summoner'], e => {
    Object.keys(SWAP).forEach(k => {
      let t = SWAP[k][0], what = SWAP[k][1], mat = { tag: 'aoc:t' + t + '/any' }
      AOC.gate(e, 'summoner:' + k, j => {
        if (j.key) { if (!j.key[what]) throw new Error('summoner:' + k + ' has no key ' + what); j.key[what] = mat }
        else j.ingredients = j.ingredients.map(i => i.item === what ? mat : i)
      })
      AOC.expect('T' + t, 1, ['summoner:' + k])
    })
  })
})()
