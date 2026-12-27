'use strict';
// おへや、きもちの小さな画面。同じとじ方、読み上げ、戻り先を使う。
window.oaikoPocket=(()=>{
 const catalog={"ja":{"close":"とじる","back":"もどる","cancel":"やめる","save":"保存する","remove":"消す","edit":"書き直す","retry":"もう一度","saved":"保存しました","deleted":"消しました","fail":"保存できませんでした。端末の空き容量を確認して、もう一度お試しください。"},"en":{"close":"Close","back":"Back","cancel":"Cancel","save":"Save","remove":"Delete","edit":"Edit","retry":"Try again","saved":"Saved","deleted":"Deleted","fail":"Couldn’t save. Check the space on your device and try again."},"ko":{"close":"닫기","back":"뒤로","cancel":"취소","save":"저장","remove":"삭제","edit":"수정","retry":"다시 시도","saved":"저장했어요","deleted":"삭제했어요","fail":"저장하지 못했어요. 기기의 여유 공간을 확인한 뒤 다시 시도해 주세요."},"zh-Hant":{"close":"關閉","back":"返回","cancel":"取消","save":"儲存","remove":"刪除","edit":"編輯","retry":"再試一次","saved":"已儲存","deleted":"已刪除","fail":"無法儲存。請確認裝置的可用空間後再試。"},"es":{"close":"Cerrar","back":"Volver","cancel":"Cancelar","save":"Guardar","remove":"Eliminar","edit":"Editar","retry":"Reintentar","saved":"Guardado","deleted":"Eliminado","fail":"No se pudo guardar. Revisa el espacio disponible y vuelve a intentarlo."},"pt-BR":{"close":"Fechar","back":"Voltar","cancel":"Cancelar","save":"Salvar","remove":"Excluir","edit":"Editar","retry":"Tentar de novo","saved":"Salvo","deleted":"Excluído","fail":"Não foi possível salvar. Confira o espaço no aparelho e tente de novo."},"th":{"close":"ปิด","back":"ย้อนกลับ","cancel":"ยกเลิก","save":"บันทึก","remove":"ลบ","edit":"แก้ไข","retry":"ลองอีกครั้ง","saved":"บันทึกแล้ว","deleted":"ลบแล้ว","fail":"บันทึกไม่สำเร็จ ลองเช็กพื้นที่ว่างในเครื่องแล้วลองอีกครั้ง"},"fr":{"close":"Fermer","back":"Retour","cancel":"Annuler","save":"Enregistrer","remove":"Supprimer","edit":"Modifier","retry":"Réessayer","saved":"Enregistré","deleted":"Supprimé","fail":"Enregistrement impossible. Vérifie l’espace disponible et réessaie."},"de":{"close":"Schließen","back":"Zurück","cancel":"Abbrechen","save":"Speichern","remove":"Löschen","edit":"Bearbeiten","retry":"Erneut versuchen","saved":"Gespeichert","deleted":"Gelöscht","fail":"Speichern fehlgeschlagen. Prüfe den freien Speicher und versuche es erneut."},"it":{"close":"Chiudi","back":"Indietro","cancel":"Annulla","save":"Salva","remove":"Elimina","edit":"Modifica","retry":"Riprova","saved":"Salvato","deleted":"Eliminato","fail":"Salvataggio non riuscito. Controlla lo spazio disponibile e riprova."},"zh-Hans":{"close":"关闭","back":"返回","cancel":"取消","save":"保存","remove":"删除","edit":"编辑","retry":"重试","saved":"已保存","deleted":"已删除","fail":"无法保存。请检查设备的可用空间后重试。"},"id":{"close":"Tutup","back":"Kembali","cancel":"Batal","save":"Simpan","remove":"Hapus","edit":"Edit","retry":"Coba lagi","saved":"Tersimpan","deleted":"Dihapus","fail":"Gagal menyimpan. Periksa ruang kosong di perangkat dan coba lagi."},"vi":{"close":"Đóng","back":"Quay lại","cancel":"Hủy","save":"Lưu","remove":"Xóa","edit":"Sửa","retry":"Thử lại","saved":"Đã lưu","deleted":"Đã xóa","fail":"Không lưu được. Hãy kiểm tra dung lượng trống trên thiết bị rồi thử lại."},"ar":{"close":"إغلاق","back":"رجوع","cancel":"إلغاء","save":"حفظ","remove":"حذف","edit":"تعديل","retry":"حاول مجددًا","saved":"تم الحفظ","deleted":"تم الحذف","fail":"تعذّر الحفظ. تحقّق من المساحة المتوفرة على جهازك ثم حاول مجددًا."},"hi":{"close":"बंद करें","back":"वापस","cancel":"रद्द करें","save":"सहेजें","remove":"मिटाएँ","edit":"बदलें","retry":"फिर कोशिश करें","saved":"सहेजा गया","deleted":"मिटा दिया","fail":"सहेज नहीं पाए। डिवाइस में खाली जगह जाँचकर फिर कोशिश करें।"}};
 const language=()=>window.roomLanguage?.code||'ja';
 const words=(book,lang=language())=>(key,vars={})=>{
   const value=book?.[lang]?.[key]??catalog?.[lang]?.[key]??book?.en?.[key]??catalog?.en?.[key];
   if(!value)throw Error('文言がありません '+key);
   return value.replace(/\{(\w+)\}/g,(_,k)=>String(vars[k]??''))
 };
 function make(tag,value,cls){
   const el=document.createElement(tag);
   if(cls)el.className=cls;
   if(value!==undefined&&value!==null)el.textContent=value;
   return el
 }
 function button(label,fn,cls,id){
   const b=make('button',label,cls);b.type='button';
   if(id)b.id=id;
   b.onclick=()=>{if(b.isConnected&&!b.disabled&&!b.closest('[inert]'))fn(b)};
   return b
 }
 function art(url,label=''){
   const pic=make('img');pic.alt=label;pic.draggable=false;pic.src=url;
   return pic
 }
 function sheet({id,trigger,lang=language(),say,container,onExit}){
   if(!container&&document.querySelector('dialog.oaPocket[open]'))return;
   const holder=container||make('dialog');
   holder.classList.add('oaPocket');holder.id=id;
   holder.setAttribute('aria-labelledby',id+'Title');
   holder.lang=lang;holder.dir=lang==='ar'?'rtl':'ltr';
   const header=make('header',null,'opHead'),title=make(container?'h1':'h2');
   title.id=id+'Title';title.tabIndex=-1;
   const body=make('div',null,'opBody');
   const sayNow=make('p',null,'opLive');sayNow.setAttribute('role','status');
   const before=trigger||document.activeElement;
   let back,dispose,closeGuard,ended=false;
   const opened=()=>!ended&&holder.isConnected&&(!!container||holder.open);
   function clean(){const release=dispose;dispose=null;release?.()}
   function exit(){
     if(ended)return;
     ended=true;clean();
     if(!container){
       if(holder.open)holder.close();
       holder.remove();
       const target=before?.isConnected?before:before?.id&&document.getElementById(before.id);
       if(target?.isConnected){target.focus({preventScroll:true});target.scrollIntoView({block:'nearest'})}
     }
     onExit?.()
   }
   function goBack(){if(back)back();else if(!closeGuard?.())exit()}
   const top=button('',goBack,'opBack');
   header.append(title,top);holder.replaceChildren(header,body,sayNow);
   if(!container){
     holder.oncancel=e=>{e.preventDefault();goBack()};
     holder.onclose=exit;
     document.body.append(holder);holder.showModal()
   }
   function page(label,prev,finish){
     if(!opened())return;
     clean();dispose=finish;back=prev;closeGuard=null;
     sayNow.textContent='';body.replaceChildren();
     title.textContent=label;top.hidden=!!container&&!prev;
     top.textContent=say(prev?'back':'close');
     if(container)document.title=label+' · Oaiko';
     holder.scrollTop=0;
     if(!container||container.dataset.visited)title.focus({preventScroll:true});
     if(container){container.dataset.visited='1';window.scrollTo(0,0)}
   }
   return {holder,body,title,header,top,sayNow,page,exit,goBack,opened,guard:f=>{closeGuard=f}}
 }
 return {language,words,make,button,art,sheet}
})();
