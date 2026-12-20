// Only move the rendered widget. FTB stores chapter positions in world coordinates.
let acFoundryWidget = null, acFoundryFailed = false
if (Platform.isClientEnvironment()) NativeEvents.onEvent('net.neoforged.neoforge.client.event.ScreenEvent$Render$Pre', event => {
  if (acFoundryFailed) return
  try {
    if (!(event.getScreen() instanceof Java.loadClass('dev.ftb.mods.ftblibrary.ui.ScreenWrapper'))) return
    var file = Java.loadClass('dev.ftb.mods.ftbquests.client.ClientQuestFile').INSTANCE
    if (!file) return
    var book = file.getQuestScreen().orElse(null)
    if (!book) return
    var chapter = book.getSelectedChapter().orElse(null)
    var target=chapter && ({"101AD3797FD8468B":"721B7C04AB101000","3AAED5F441322A19":"721B7C04AB102000","4BEEBF8E4354D56B":"721B7C04AB100000","68EAC271DD0DA72C":"6C3EFA95BD302000","305ABEF04E94F90C":"71AE9A04B4112000","048AB9655BAEC29A":"721B7C04AB103000","74314F2EB040DF92":"71DB94631A500000","5215BB93D925F3FA":"6C3EFA95BD301000","7AAE8A8FD9D47C6C":"71DB94631A501000","20A0FFB93BF1CA65":"71DB94631A503000","5DCD8A027DDCC18B":"618C55DF7BC26ACF","73987852DE1A47AF":"71DB94631A505000","776B67C2BC2A1C4E":"71DB94631A506000","7FDD26C3D92D100D":"71DB94631A507000","7FF2874A6AAD533C":"721B7C04AB121000","6DE8A08318E965FC":"721B7C04AB104000","1DDC1ED9FD684C23":"61A75FAA41000000","6626E3F046DE9BAF":"71AE9A04B4111000","6CFBB87ED662277F":"71DB94631A513000","6622A9945495623E":"721B7C04AB105000","44FD3934E90E5AB1":"71DB94631A514000","69377A7E2741029D":"71DB94631A516000","2F0E0EA36055F538":"6C3EFA95BD300000","3039D96945883C2F":"71DB94631A521000","3E34934F09B08365":"721B7C04AB106000","360DE41615A7530C":"71AE9A04B4110000","35D8F896AF6583C7":"61A75FAA41001000","6FEA250600000051":"6FEA250600000052","50CE8E96837056E2":"61A75FAA41002000","1E277457E6BC233C":"61A75FAA41003000","54CFFEFFD996C521":"71DB94631A504000","28C3720BB895E67E":"71DB94631A509000","339A8B404A357A40":"71DB94631A508000","313654BF12C656FE":"71DB94631A515000","6F48D8F074EB8F16":"71DB94631A511000","3018828FFE182A48":"71DB94631A519000","3445EBA03BDDEAC7":"71DB94631A510000","6BE1BA3E4F3F27B6":"71DB94631A517000","42A2A61E91FED9D3":"71DB94631A520000","419E6BA9EFC976CC":"71DB94631A502000","4986DCB0058A519B":"71DB94631A512000","4290E6CDBECA259C":"721B7C04AB120000","6FEA250600000001":"6FEA250600000002"})[String(chapter.getCodeString()).toUpperCase()]
    if (!target) { acFoundryWidget=null; return }
    var p=book.questPanel, widgets=p.getWidgets()
    if (!acFoundryWidget || !widgets.contains(acFoundryWidget)) {
      acFoundryWidget=null
      var img=Java.loadClass('dev.ftb.mods.ftbquests.client.gui.quests.ChapterImageButton')
      for(var i=0;i<widgets.size();i++){
        var candidate=widgets.get(i)
        if(candidate instanceof img && String(candidate.moveAndDeleteFocus().getCodeString()).toUpperCase()==target){
          acFoundryWidget=candidate
          break
        }
      }
    }
    if (!acFoundryWidget) return
    var win=Java.loadClass('net.minecraft.client.Minecraft').getInstance().getWindow()
    var inset=["721B7C04AB101000","721B7C04AB102000","721B7C04AB100000","721B7C04AB103000","618C55DF7BC26ACF","721B7C04AB104000"].indexOf(String(target))<0 ? Math.max(0,book.getChapterPanelRight()-6) : 0
    var x=Math.trunc(p.getScrollX())-p.getX(),y=Math.trunc(p.getScrollY())-p.getY()
    acFoundryWidget.setPosAndSize(x-4+inset,y-4,win.getGuiScaledWidth()+8-inset,win.getGuiScaledHeight()+8)
  } catch(err) {
    acFoundryFailed=true
    console.error('Foundry viewport: '+err)
  }
})

