'use strict';
// 画面の言語と購入地域は別。配信を確認したストアだけを表示し、選択は保存・送信しない。
(()=>{
const markets='au ca co sg th cl nz ph pe mo my mx hk tw kr jp ar ag in uy ec sv gy gm gt gd cr sl jm ch sc kn vc lc sb dm do tt to na ni pa vu bs pg pw py bb fj bz bo hn fm lr kh gw kw sr nr bt mn il mv bm ky'.toUpperCase().split(' ');
// 地域を変えずにウェブ掲載で確認した言語へ。未翻訳で日本語の画像が出る場合は英語へ。
const publicLanguages={"AR":{"en":"en-GB"},"BO":{"en":"en-GB"},"BZ":{"es":"es-MX"},"CA":{"fr":"fr-CA"},"CH":{"en":"en-GB","fr":"fr","it":"it"},"CL":{"en":"en-GB"},"CO":{"en":"en-GB"},"CR":{"en":"en-GB"},"DO":{"en":"en-GB"},"EC":{"en":"en-GB"},"GT":{"en":"en-GB"},"GW":{"fr":"fr"},"GY":{"fr":"fr"},"HK":{"en":"en-GB"},"HN":{"en":"en-GB"},"IL":{"fallback":"en-GB"},"IN":{"fallback":"en-GB","hi":"hi"},"JP":{"en":"en-US"},"KH":{"fr":"fr"},"KR":{"en":"en-GB"},"KW":{"ar":"ar"},"MO":{"en":"en-GB"},"MX":{"en":"en-GB"},"MY":{"fallback":"en-GB"},"NI":{"en":"en-GB"},"PA":{"en":"en-GB"},"PE":{"en":"en-GB"},"PY":{"en":"en-GB"},"SC":{"fr":"fr"},"SG":{"zh-Hans":"zh-Hans-CN"},"SR":{"fallback":"en-GB"},"SV":{"en":"en-GB"},"TH":{"th":"th"},"TT":{"fr":"fr"},"TW":{"en":"en-GB"},"UY":{"es":"es-MX"},"VU":{"fr":"fr"}};
const messages={
 en:['Oaiko for iPhone','Log a stretch and your hamster stretches with you. Keep a mood journal together, one day at a time.','Your App Store region','Choose a region','View on the App Store','Region not listed? You can still play here.','Play on the web'],
 ko:['iPhone용 Oaiko','기지개를 켰다고 기록하면 햄스터도 따라 해요. 그날의 기분도 함께 일기로 남겨 보세요.','사용 중인 App Store 지역','지역 선택','App Store에서 보기','지역이 목록에 없어도 여기에서 놀 수 있어요.','웹에서 놀기'],
 'zh-Hant':['iPhone 版 Oaiko','記下你伸了個懶腰，倉鼠也會跟著伸懶腰。一起寫下每天的心情日記吧。','你的 App Store 地區','選擇地區','在 App Store 查看','找不到你的地區嗎？你還是可以在這裡玩。','在網頁上玩'],
 es:['Oaiko para iPhone','Tu hámster virtual se estira contigo cuando registras tus estiramientos. También puedes anotar cómo te sientes en tu diario.','Tu región del App Store','Elige una región','Ver en el App Store','¿No aparece tu región? Puedes seguir jugando aquí.','Jugar en la web'],
 'pt-BR':['Oaiko para iPhone','Quando você marca que se alongou, seu hamster se espreguiça também. Vocês podem registrar juntos como foi o dia.','Sua região na App Store','Escolha uma região','Ver na App Store','Sua região não está na lista? Você pode continuar brincando aqui.','Brincar na web'],
 th:['Oaiko สำหรับ iPhone','เมื่อคุณบันทึกว่ายืดเส้นแล้ว แฮมสเตอร์ก็จะบิดขี้เกียจตาม มาจดความรู้สึกในแต่ละวันไปด้วยกันนะ','ภูมิภาคของ App Store ที่คุณใช้','เลือกภูมิภาค','ดูใน App Store','ไม่พบภูมิภาคของคุณใช่ไหม ยังเล่นที่นี่ต่อได้นะ','เล่นบนเว็บ'],
 fr:['Oaiko pour iPhone','Quand tu coches tes étirements, ton hamster s’étire aussi. Tu peux aussi noter ton humeur dans ton journal.','Ta région dans l’App Store','Choisir une région','Voir dans l’App Store','Ta région n’est pas dans la liste ? Tu peux continuer à jouer ici.','Jouer sur le Web'],
 de:['Oaiko fürs iPhone','Wenn du deine Dehnübungen abhakst, streckt sich dein Hamster mit dir. Halte auch deine Stimmung im Tagebuch fest.','Deine App Store-Region','Region auswählen','Im App Store ansehen','Deine Region fehlt? Du kannst hier weiterspielen.','Im Browser spielen'],
 it:['Oaiko per iPhone','Quando segni di aver fatto stretching, anche il tuo criceto si stiracchia. Tieni un diario delle tue emozioni insieme a lui.','La tua regione dell’App Store','Scegli una regione','Vedi sull’App Store','Non trovi la tua regione? Puoi continuare a giocare qui.','Gioca sul web'],
 'zh-Hans':['iPhone 版 Oaiko','记下你伸了个懒腰，仓鼠也会跟着伸懒腰。一起写下每天的心情日记吧。','你的 App Store 地区','选择地区','在 App Store 中查看','找不到你的地区？你仍然可以在这里玩。','在网页上玩'],
 id:['Oaiko untuk iPhone','Saat kamu mencatat sudah melakukan peregangan, hamstermu ikut menggeliat. Kamu juga bisa menulis jurnal suasana hati bersamanya.','Wilayah App Store kamu','Pilih wilayah','Lihat di App Store','Wilayahmu tidak ada di daftar? Kamu tetap bisa bermain di sini.','Main di web'],
 vi:['Oaiko cho iPhone','Khi bạn đánh dấu đã vươn vai, bé hamster cũng vươn vai theo. Cùng bé viết nhật ký cảm xúc mỗi ngày nhé.','Khu vực App Store của bạn','Chọn khu vực','Xem trên App Store','Không thấy khu vực của bạn? Bạn vẫn có thể chơi ở đây.','Chơi trên web'],
 ar:['Oaiko على iPhone','عندما تسجّل أنك قمت بتمارين التمدّد، يتمدّد الهامستر معك. ويمكنك أيضًا تدوين مشاعرك يومًا بيوم.','منطقة حسابك في App Store','اختر منطقة','عرض في App Store','منطقتك غير مدرجة؟ يمكنك مواصلة اللعب هنا.','العب على الويب'],
 hi:['iPhone के लिए Oaiko','जब आप दर्ज करते हैं कि आपने स्ट्रेचिंग की है, तो आपका हैम्स्टर भी अंगड़ाई लेता है। उसके साथ अपनी भावनाएँ डायरी में लिखें।','आपके App Store का क्षेत्र','क्षेत्र चुनें','App Store में देखें','आपका क्षेत्र सूची में नहीं है? आप यहाँ खेलना जारी रख सकते हैं।','वेब पर खेलें'],
 ja:['iPhone版 おあいこ','「のびをした」と記録すると、ハムもいっしょにのびをします。その日の気持ちを日記にも残せます。','お使いのApp Storeの地域','地域を選ぶ','App Storeで見る','地域が見つからなくても、ここで遊べます。','ブラウザで遊ぶ']
};
const panel=document.getElementById('oaiko-store');
if(!panel)return;
const standalone=panel.hasAttribute('data-standalone');
const root=document.documentElement;
// ひと休みだけで遊べる言語は、このページに入っている案内を使う。
// iPhone版へのリンクは英語があることを確認した掲載先へ。販売地域は本人が選ぶ。
function localWords(){
 if(standalone||!panel.dataset.storeWords)return null;
 try{
  const words=JSON.parse(panel.dataset.storeWords);
  if(Array.isArray(words)&&words.length===6&&words.every(w=>typeof w==='string'&&w.trim()))return words;
 }catch{}
 return null
}
const local=localWords();
const valid=code=>Object.prototype.hasOwnProperty.call(messages,code)?code:'en';
if(standalone){
 root.lang=valid(new URLSearchParams(location.search).get('lang'));
 root.dir=root.lang==='ar'?'rtl':'ltr';
}
function suggested(){
 // 表示言語から国を補完しない。明示された地域も選び直せる初期値にだけ使う。
 try{
  const region=new Intl.Locale(navigator.language).region;
  return markets.includes(region)?region:'';
 }catch{return ''}
}
let region=suggested();
function render(){
 const lang=valid(root.lang);
 const [title,copy,label,prompt,open,hint,play]=local||messages[lang];
 const section=document.createElement('div');
 section.innerHTML='<div class="os-name"><img src="/icon.png" width="58" height="58" alt=""><h2></h2></div><p></p><label for="os-region"></label><div class="os-actions"><select id="os-region" aria-describedby="os-hint"></select><a class="os-open" rel="noreferrer" hidden></a></div><p id="os-hint"></p>';
 const get=s=>section.querySelector(s);
 get('h2').textContent=title;
 get('p').textContent=copy;
 get('label').textContent=label;
 const select=get('select'),link=get('a');
 select.add(new Option(prompt,''));
 let names;
 try{names=new Intl.DisplayNames([local?root.lang:lang],{type:'region'})}catch{}
 const choices=markets.map(cc=>[cc,names?.of(cc)||cc]);
 choices.sort((a,b)=>a[1].localeCompare(b[1],local?root.lang:lang));
 for(const [cc,name] of choices)select.add(new Option(name,cc));
 select.value=region;
 link.textContent=open;
 function update(){
  region=markets.includes(select.value)?select.value:'';
  link.hidden=!region;
  if(region){
   const pages=publicLanguages[region];
   const locale=pages?.[lang]||pages?.fallback;
   link.href='https://apps.apple.com/'+region.toLowerCase()+'/app/id6836835986'+(locale?'?l='+locale:'');
  }
  else link.removeAttribute('href');
 }
 select.onchange=update;
 update();
 get('#os-hint').textContent=hint;
 if(standalone){
  document.title=title;
  const web=document.createElement('a');
  web.href=lang==='ja'?'/nade/':'/world/'+lang+'/';
  web.className='os-play';
  web.textContent=play;
  section.append(web);
 }
 panel.replaceChildren(section);
}
render();
if(!standalone)new MutationObserver(render).observe(root,{attributeFilter:['lang']});
})();
