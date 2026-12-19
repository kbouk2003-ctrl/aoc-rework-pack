// Quark furniture IDs referenced by Kaleidoscope Cookery but absent from this build.
ServerEvents.tags('block', event => {
  const ids = [
    "kaleidoscope_cookery:kalc/quark/chair_ancient",
    "kaleidoscope_cookery:kalc/quark/chair_azalea",
    "kaleidoscope_cookery:kalc/quark/chair_blossom",
    "kaleidoscope_cookery:kalc/quark/cook_stool_ancient",
    "kaleidoscope_cookery:kalc/quark/cook_stool_azalea",
    "kaleidoscope_cookery:kalc/quark/cook_stool_blossom",
    "kaleidoscope_cookery:kalc/quark/table_ancient",
    "kaleidoscope_cookery:kalc/quark/table_azalea",
    "kaleidoscope_cookery:kalc/quark/table_blossom"
  ]
  ids.forEach(id => {
    if (!Item.exists(id)) event.remove('carryon:block_blacklist', id)
  })
})
