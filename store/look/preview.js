// 公式Webで、記録に応えるハムと、こころの天気の実画面を見比べる。
// ストアの国は既存の選択を使う。ボタンを押すまでページ外には移動しない。
(()=>{
'use strict';
const text={
 "en": [
  "iPhone app",
  "Stretch together",
  "Mood journal",
  "Back to my hamster",
  "Close",
  "After you log a stretch, your hamster reaches forward with both paws.",
  "Choose Rainy for your mood and your hamster invites you into its nest."
 ],
 "ko": [
  "iPhone 앱",
  "함께 기지개 켜기",
  "기분 일기",
  "햄스터에게 돌아가기",
  "닫기",
  "기지개를 켰다고 기록하자 햄스터도 두 앞발을 쭉 뻗어요.",
  "마음의 날씨로 비를 고르니 햄스터가 자기 집에서 함께 비를 피하자고 해요."
 ],
 "zh-Hant": [
  "iPhone 版",
  "跟倉鼠伸懶腰",
  "心情日記",
  "回去陪倉鼠",
  "關閉",
  "記下伸懶腰後，倉鼠也把兩隻前腳往前伸。",
  "心情選了雨天，倉鼠邀你一起進小窩躲雨。"
 ],
 "es": [
  "App para iPhone",
  "Estirarse juntos",
  "Diario de ánimo",
  "Volver con mi hámster",
  "Cerrar",
  "Al registrar un estiramiento, tu hámster estira las dos patitas delanteras.",
  "Si eliges la lluvia para describir cómo te sientes, tu hámster te invita a refugiarte en su nido."
 ],
 "pt-BR": [
  "App para iPhone",
  "Alongamento a dois",
  "Diário de humor",
  "Voltar para o meu hamster",
  "Fechar",
  "Quando você registra um alongamento, seu hamster estica as duas patinhas da frente.",
  "Se você escolher a chuva para mostrar como se sente, seu hamster convida você a se abrigar no ninho."
 ],
 "th": [
  "แอป iPhone",
  "ยืดเส้นด้วยกัน",
  "บันทึกอารมณ์",
  "กลับไปหาแฮมสเตอร์",
  "ปิด",
  "พอบันทึกว่ายืดเส้นแล้ว แฮมสเตอร์ก็ยืดขาหน้าทั้งสองข้างตาม",
  "เมื่อเลือกฝนตกแทนอารมณ์ แฮมสเตอร์จะชวนคุณไปหลบฝนในรังด้วยกัน"
 ],
 "fr": [
  "Sur iPhone",
  "S’étirer à deux",
  "Journal d’humeur",
  "Retrouver mon hamster",
  "Fermer",
  "Quand tu coches les étirements, ton hamster étend ses deux pattes avant.",
  "Si tu choisis la pluie pour décrire ton humeur, ton hamster t’invite à t’abriter dans son nid."
 ],
 "de": [
  "iPhone-App",
  "Gemeinsam strecken",
  "Stimmungstagebuch",
  "Zurück zu meinem Hamster",
  "Schließen",
  "Du hakst die Dehnübung ab und dein Hamster streckt beide Vorderpfoten aus.",
  "Du wählst Regen für deine Stimmung. Dein Hamster lädt dich ein, in seinem Nest Schutz zu suchen."
 ],
 "it": [
  "App per iPhone",
  "Stirarsi insieme",
  "Diario dell’umore",
  "Torna dal tuo criceto",
  "Chiudi",
  "Quando segni di aver fatto stretching, il criceto allunga entrambe le zampette anteriori.",
  "Se scegli la pioggia per descrivere il tuo umore, il criceto ti invita a ripararti nel suo nido."
 ],
 "zh-Hans": [
  "iPhone 版",
  "和仓鼠伸懒腰",
  "心情日记",
  "回去陪仓鼠",
  "关闭",
  "记下伸懒腰后，仓鼠也把两只前爪伸了出去。",
  "心情选了雨天，仓鼠邀你一起进小窝躲雨。"
 ],
 "id": [
  "Aplikasi iPhone",
  "Peregangan bersama",
  "Catatan suasana hati",
  "Kembali ke hamsterku",
  "Tutup",
  "Setelah kamu mencatat peregangan, hamstermu ikut meluruskan kedua kaki depannya.",
  "Saat kamu memilih hujan untuk menggambarkan suasana hati, hamstermu mengajakmu berteduh di sarangnya."
 ],
 "vi": [
  "Trên iPhone",
  "Cùng vươn vai",
  "Nhật ký cảm xúc",
  "Quay lại với bé hamster",
  "Đóng",
  "Khi bạn ghi lại lần vươn vai, bé hamster cũng duỗi cả hai chân trước.",
  "Khi bạn chọn trời mưa để diễn tả tâm trạng, bé hamster rủ bạn vào tổ trú mưa."
 ],
 "ar": [
  "تطبيق iPhone",
  "نتمدد معًا",
  "يوميات المشاعر",
  "العودة إلى الهامستر",
  "إغلاق",
  "عندما تسجّل أنك تمدّدت، يمدّ الهامستر كفّيه الأماميتين.",
  "عندما تختار المطر للتعبير عن مزاجك، يدعوك الهامستر للاحتماء في عشّه."
 ],
 "hi": [
  "iPhone ऐप",
  "साथ में अंगड़ाई लें",
  "मन की डायरी",
  "हैम्स्टर के पास लौटें",
  "बंद करें",
  "जब आप अंगड़ाई लेना दर्ज करते हैं, तो आपका हैम्स्टर भी दोनों अगले पंजे फैला लेता है।",
  "जब आप अपना हाल बताने के लिए बारिश चुनते हैं, तो हैम्स्टर आपको अपने घर में आकर बारिश से बचने को कहता है।"
 ]
};
const get=id=>document.getElementById(id);
const store=get('oaiko-store'),date=get('date');
if(!store||!date||get('iphone-jump'))return;
const wrap=document.createElement('div');
wrap.id='iphone-line';
const jump=document.createElement('a');
jump.id='iphone-jump';
jump.href='#oaiko-store';
const arrow='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20"><path d="m4 7 6 6 6-6"/></svg>';
jump.innerHTML='<img src="/icon.png" width="28" height="28" alt=""><span></span>'+arrow;
const android=/android/i.test(navigator.userAgent);
if(!android){
 date.before(wrap);
 wrap.append(date,jump);
}
let returnY;
jump.onclick=e=>{
 if(e.ctrlKey||e.shiftKey||e.altKey||e.metaKey||e.button!==0)return;
 const title=store.querySelector('h2');
 if(!title)return;
 e.preventDefault();
 returnY=window.scrollY;
 title.tabIndex=-1;
 title.focus({preventScroll:true});
 store.scrollIntoView({block:'start',behavior:'auto'});
};
const zoom=document.createElement('dialog');
zoom.id='iphone-zoom';
zoom.setAttribute('aria-labelledby','iphone-caption');
zoom.innerHTML='<div><strong id="iphone-caption"></strong><button type="button" autofocus></button></div><img alt="" width="390" height="844">';
const close=zoom.querySelector('button');
const full=zoom.querySelector('img');
const caption=zoom.querySelector('strong');
close.onclick=()=>zoom.close();
zoom.onclick=e=>{
 if(e.target!==zoom)return;
 const r=zoom.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)zoom.close();
};
// 地域を選んで気分記録を見に来た人だけに、同じ国・言葉の日記ページを案内する。
const journal=document.createElement('a');
journal.textContent='See the journal on the App Store';
journal.rel='noreferrer';
journal.target='_blank';
function matchPage(kind,lang,region){
 journal.remove();
 if(kind!=='mood'||lang!=='en'||!region?.value||android)return;
 const href=store.querySelector('a.os-open:not([hidden])')?.getAttribute('href')||'';
 const page=/^https:\/\/apps\.apple\.com\/([a-z]{2})\/app\/id6836835986(?:\?l=(en-US|en-GB))?$/.exec(href);
 if(!page||page[1]!==region.value.toLowerCase())return;
 const base=href.split('?')[0];
 journal.href=base+'?ppid=31876f42-795f-41b0-a9a9-eef938fa761c'+(page[2]?'&l='+page[2]:'');
 zoom.append(journal);
}
zoom.onclose=()=>{
 if(zoom.open)return;
 full.removeAttribute('src');
 journal.remove();
};
full.onerror=()=>{
 if(!zoom.open)return;
 if(full.src.endsWith('-small.jpg'))zoom.close();
 else full.src=full.src.replace(/\.jpg$/,'-small.jpg');
};
document.body.appendChild(zoom);
function draw(){
 const lang=document.documentElement.lang;
 const words=text[lang];
 if(!words)return;
 const [link,stretch,mood,back,exit,reach,rain]=words;
 jump.querySelector('span').textContent=link;
 const copy=store.querySelector('p');
 if(!copy||store.querySelector('#iphone-back'))return;
 // 販売中の地域を選んだら「私の地域にも出して」は休む。英語の体験ボタンは常に残す。
 const wish=get('lang')&&get('wish'),region=get('os-region');
 if(wish&&region){
   const sync=()=>{wish.hidden=!!region.value};
   region.addEventListener('change',sync);
   sync();
 }
 if(zoom.open)zoom.close();
 const example=document.createElement('div');
 example.className='iphone-example';
 const pictures=document.createElement('div');
 pictures.className='iphone-pics';
 const glass='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6m-3-3v6"/></svg>';
 for(const [key,label] of [['stretch',stretch],['mood',mood]]){
   const btn=document.createElement('button');
   btn.type='button';
   btn.dataset.preview=key;
   btn.setAttribute('aria-label',label);
   btn.setAttribute('aria-haspopup','dialog');
   btn.innerHTML='<img alt="" width="390" height="844" loading="lazy" decoding="async">'+glass;
   const shot=btn.querySelector('img');
   shot.onerror=()=>{
     if(zoom.open&&full.src===shot.src)zoom.close();
     if(btn.contains(document.activeElement))get('os-region')?.focus();
     btn.remove();
     if(!pictures.children.length&&example.isConnected)example.replaceWith(copy);
   };
   const source='/store/look/'+lang+'-'+key;
   shot.src=source+'-small.jpg';
   btn.onclick=()=>{
     if(zoom.open)return;
     caption.textContent=label;
     close.textContent=exit;
     full.alt=key==='stretch'?reach:rain;
     full.src=source+'.jpg';
     matchPage(key,lang,region);
     zoom.showModal();
     zoom.scrollTop=0;
   };
   pictures.append(btn);
 }
 if(typeof zoom.showModal==='function'){
   copy.before(example);
   example.append(copy,pictures);
 }else example.hidden=true;
 const again=document.createElement('button');
 again.type='button';
 again.id='iphone-back';
 again.innerHTML=arrow+'<span></span>';
 again.querySelector('span').textContent=back;
 again.onclick=()=>{
   const fromLink=returnY!==undefined&&jump.isConnected;
   const target=fromLink?jump:get('pet');
   if(!target)return;
   target.focus({preventScroll:true});
   if(fromLink)window.scrollTo({top:returnY,behavior:'auto'});
   else target.scrollIntoView({block:'center',behavior:'auto'});
   const r=target.getBoundingClientRect();
   if(r.top<0||r.bottom>innerHeight)target.scrollIntoView({block:'center',behavior:'auto'});
   returnY=undefined;
 };
 copy.closest('#oaiko-store>div')?.appendChild(again);
}
draw();
new MutationObserver(draw).observe(store,{childList:true});
})();
