'use strict';
// 着信は端末の中で再生する。受取人の名前・連絡先・識別子は扱わない。
(()=>{
const breeds='kinkuma black campbell cream djungarian longhair normal panda pearl robo satin'.split(' ');
const names={ja:'日本語',en:'English',ko:'한국어','zh-Hant':'繁體中文','zh-Hans':'简体中文',es:'Español','pt-BR':'Português',fr:'Français',de:'Deutsch',it:'Italiano',th:'ไทย',id:'Indonesia',vi:'Tiếng Việt',ar:'العربية',hi:'हिन्दी'};
const labels={"ar": [["kinkuma", "ذهبي"], ["djungarian", "سيبيري"], ["robo", "روبوروفسكي"], ["campbell", "كامبل"], ["longhair", "طويل الشعر"], ["pearl", "أبيض لؤلؤي"]], "de": [["kinkuma", "Goldhamster"], ["djungarian", "Dsungare"], ["robo", "Roborowski"], ["campbell", "Campbell"], ["longhair", "Langhaar"], ["pearl", "Perlweiß"]], "en": [["kinkuma", "Golden"], ["djungarian", "Winter white"], ["robo", "Robo"], ["campbell", "Campbell’s"], ["longhair", "Longhair"], ["pearl", "Pearl"]], "es": [["kinkuma", "Dorado"], ["djungarian", "Siberiano"], ["robo", "Robo"], ["campbell", "Campbell"], ["longhair", "Pelo largo"], ["pearl", "Perla"]], "fr": [["kinkuma", "Doré"], ["djungarian", "Russe"], ["robo", "Roborovski"], ["campbell", "Campbell"], ["longhair", "Angora"], ["pearl", "Blanc perle"]], "hi": [["kinkuma", "सुनहरा"], ["djungarian", "विंटर व्हाइट"], ["robo", "रोबोरोव्स्की"], ["campbell", "कैंपबेल"], ["longhair", "लंबे बालों वाला"], ["pearl", "मोती सा सफ़ेद"]], "ja": [["kinkuma", "キンクマ"], ["djungarian", "ジャンガリアン"], ["robo", "ロボロフスキー"], ["campbell", "キャンベル"], ["longhair", "長毛"], ["pearl", "パールホワイト"]], "id": [["kinkuma", "Emas"], ["djungarian", "Winter White"], ["robo", "Roborovski"], ["campbell", "Campbell"], ["longhair", "Bulu panjang"], ["pearl", "Putih mutiara"]], "it": [["kinkuma", "Dorato"], ["djungarian", "Siberiano"], ["robo", "Roborovski"], ["campbell", "Campbell"], ["longhair", "Pelo lungo"], ["pearl", "Bianco perla"]], "ko": [["kinkuma", "골든"], ["djungarian", "정글리안"], ["robo", "로보로브스키"], ["campbell", "캠벨"], ["longhair", "장모"], ["pearl", "펄화이트"]], "pt-BR": [["kinkuma", "Dourado"], ["djungarian", "Siberiano"], ["robo", "Robo"], ["campbell", "Campbell"], ["longhair", "Pelo longo"], ["pearl", "Pérola"]], "th": [["kinkuma", "โกลเด้น"], ["djungarian", "วินเทอร์ไวท์"], ["robo", "โรโบ"], ["campbell", "แคมป์เบลล์"], ["longhair", "ขนยาว"], ["pearl", "เพิร์ล"]], "vi": [["kinkuma", "Vàng"], ["djungarian", "Winter White"], ["robo", "Roborovski"], ["campbell", "Campbell"], ["longhair", "Lông dài"], ["pearl", "Trắng ngọc"]], "zh-Hans": [["kinkuma", "金丝熊"], ["djungarian", "三线仓鼠"], ["robo", "老公公仓鼠"], ["campbell", "坎贝尔仓鼠"], ["longhair", "长毛金丝熊"], ["pearl", "银狐仓鼠"]], "zh-Hant": [["kinkuma", "金絲熊"], ["djungarian", "三線鼠"], ["robo", "老公公鼠"], ["campbell", "一線鼠"], ["longhair", "長毛熊"], ["pearl", "銀狐鼠"]]};
const $=id=>document.getElementById(id);
const card=document.querySelector('canvas'),pen=card.getContext('2d');
const picker=$('language');
// 共有先が読むのは固定の見本だけ。ページの説明にURLの中身や個別の写真を使わない。
const about={
 ja:'いっしょに遊ぶハムを選んで、ふたりの記念写真を作れます。登録はいりません。',
 en:'Pick a playmate for your hamster and take a photo of the two together. No sign-up needed.',
 ko:'함께 놀 햄스터를 고르고 둘만의 기념사진을 만들어 보세요. 가입할 필요 없어요.',
 'zh-Hant':'選一隻倉鼠當玩伴，幫牠們拍張合照。不用註冊。',
 'zh-Hans':'选一只仓鼠当玩伴，给它们拍张合照。不用注册。',
 es:'Elige un compañero de juegos y haz una foto de los dos hámsteres. No hace falta registrarse.',
 'pt-BR':'Escolha um amiguinho para brincar e tire uma foto dos dois hamsters. Não precisa de cadastro.',
 fr:'Choisissez un compagnon de jeu et prenez les deux hamsters en photo. Sans inscription.',
 de:'Such einen Spielgefährten aus und mach ein Foto von den beiden Hamstern. Ganz ohne Anmeldung.',
 it:'Scegli un compagno di giochi e scatta una foto ai due criceti. Non serve registrarsi.',
 th:'เลือกเพื่อนเล่นให้แฮมสเตอร์ แล้วถ่ายรูปคู่กันได้เลย ไม่ต้องสมัครสมาชิก',
 id:'Pilih teman bermain untuk hamstermu, lalu buat foto mereka berdua. Tanpa perlu mendaftar.',
 vi:'Chọn bạn chơi cho bé hamster rồi chụp ảnh hai bé cùng nhau. Không cần đăng ký.',
 ar:'اختر رفيق لعب للهامستر والتقط لهما صورة معًا. لا حاجة إلى التسجيل.',
 hi:'हैम्स्टर के लिए एक साथी चुनें और दोनों की साथ में फ़ोटो लें। खाता बनाने की ज़रूरत नहीं है।'
};
const raw=navigator.language.toLowerCase(),base=raw.split('-')[0];
let lang=base==='zh'?(/hant|tw|hk|mo/.test(raw)?'zh-Hant':'zh-Hans'):base==='pt'?'pt-BR':Object.hasOwn(names,base)?base:'en';
for(const [code,name] of Object.entries(names))picker.add(new Option(name,code));
picker.value=lang;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const poses='away bath carry curl eat exit peek pivot rest roll side take turn walk wash'.split(' ').flatMap(g=>[0,1,2,3].map(i=>g+i));
const cache=new Map();
function image(path){
 if(cache.has(path))return cache.get(path);
 const promise=new Promise((resolve,reject)=>{
  const pic=new Image();pic.onload=()=>resolve(pic);pic.onerror=reject;pic.src=path
 });
 cache.set(path,promise);promise.catch(()=>cache.delete(path));return promise
}
async function animal(breed,keys){
 const path='/nade/post/',single=breed==='kinkuma';
 const frames={};
 await Promise.all(keys.map(async key=>{
  const pic=await image(path+(single?'life/'+key:'life-breeds/'+breed)+'.webp');
  const i=poses.indexOf(key),w=pic.naturalWidth/(single?1:10),h=pic.naturalHeight/(single?1:6);
  const x=single?0:i%10*w,y=single?0:Math.floor(i/10)*h;
  const probe=document.createElement('canvas');probe.width=144;probe.height=144;
  const ctx=probe.getContext('2d');ctx.drawImage(pic,x,y,w,h,0,0,144,144);
  const px=ctx.getImageData(0,0,144,144).data;
  let l=144,t=144,r=0,b=0;
  for(let j=0;j<144;j++)for(let k=0;k<144;k++)if(px[(j*144+k)*4+3]>96){
   l=Math.min(l,k);t=Math.min(t,j);r=Math.max(r,k+1);b=Math.max(b,j+1)
  }
  if(r<=l||b<=t)throw Error('輪郭を読み取れません');
  const cx=(l+r)/288,feet=b/144;
  frames[key]=(at,floor,width,reverse=false)=>{
   const scale=width/(w*(r-l)/144);
   pen.save();pen.translate(at,floor);if(reverse)pen.scale(-1,1);
   pen.fillStyle='#40210745';pen.beginPath();pen.ellipse(0,0,width*.45,width*.055,0,0,Math.PI*2);pen.fill();
   pen.drawImage(pic,x,y,w,h,-cx*w*scale,-feet*h*scale,w*scale,h*scale);pen.restore()
  }
  probe.width=probe.height=0
 }));
 return frames
}
let words,version=0,first,second,scene='call',ready=false,url='',photoUrl='',pending,background,left,right;
const keys=['peek3','peek1','turn1','turn2','walk0','walk1','walk2','walk3'];
function render(){
 words=window.oaikoPressWords(lang);
 const root=document.documentElement;root.lang=lang;root.dir=lang==='ar'?'rtl':'ltr';
 $('brand').textContent=lang==='ja'?'おあいこ':'Oaiko';
 document.title=words.call+' · '+$('brand').textContent;
 document.querySelector('meta[name="description"]')?.setAttribute('content',about[lang]||about.en);
 const text=words[scene==='call'?'call':scene==='friends'?'choose':'together'];
 $('heading').textContent=text;card.setAttribute('aria-label',text);$('print').alt=text;
 $('answer').querySelector('span').textContent=words.answer;
 for(const id of ['copy','again','play','reply','select','save'])$(id).textContent=words[id];
 $('retry').textContent=words.failed;$('privacy').textContent=words.privacy;
 $('store').href='/store/?lang='+lang;$('play').href=lang==='ja'?'/nade/':'/world/'+lang+'/';
 for(const id of ['answer','friends','pair'])$(id).hidden=!ready||id!==(scene==='call'?'answer':scene);
 $('friends').setAttribute('aria-label',words.choose);
 $('friends').replaceChildren();
 for(const [breed,name] of labels[lang]){
  const button=document.createElement('button'),thumb=new Image();button.dataset.breed=breed;
  thumb.alt=name;thumb.src='/nade/keepsake/'+breed+'0.webp';button.append(thumb);
  button.onclick=()=>show('pair',breed);$('friends').append(button)
 }
}
function paint(t){
 const w=864,h=972;
 const scale=Math.max(w/background.width,h/background.height);
 pen.drawImage(background,(w-background.width*scale)/2,(h-background.height*scale)/2,background.width*scale,background.height*scale);
 if(scene==='pair'){
  left[t<.55?'turn2':'peek3'](238,767,366);
  right[t<.32?'turn1':t<.78?'turn2':'peek3'](622,778,368,true)
 }else{
  const p=Math.min(1,t*1.35),step=1-(1-p)**2;
  const pose=p<1?'walk'+Math.floor(t*10)%4:t<.84?'turn1':t<.93?'turn2':'peek3';
  left[pose](244+188*step,655+132*step,344+169*step)
 }
 pen.textAlign='center';pen.fillStyle='#fffef7';pen.shadowColor='#362613';pen.shadowBlur=9;
 pen.font='bold 32px system-ui,sans-serif';pen.fillText('oaiko-hamu.com',432,924);pen.shadowBlur=0
}
function show(stage,friend){
 if(stage==='friends'&&second&&second!==first)cache.delete('/nade/post/life-breeds/'+second+'.webp');
 scene=stage;second=friend;ready=false;
 const current=++version;
 $('retry').hidden=$('link').hidden=$('print').hidden=true;card.hidden=false;
 $('message').textContent='';$('save').removeAttribute('href');
 if(photoUrl){URL.revokeObjectURL(photoUrl);photoUrl=''}
 render();$('actions').setAttribute('aria-busy','true');
 if(stage!=='call')$('heading').focus();
 function fail(){
  if(current!==version)return;
  $('actions').removeAttribute('aria-busy');$('retry').hidden=false;
  $('retry').onclick=()=>show(stage,friend)
 }
 const walk=stage==='friends'&&!reduced.matches;
 Promise.all([image('/nade/ed/bg_flowers.jpg'),animal(first,walk?keys:['peek3','turn2']),friend&&animal(friend,['peek3','turn1','turn2'])]).then(result=>{
  if(current!==version)return;
  [background,left,right]=result;
  function done(){
   if(current!==version)return;
   ready=true;render();$('actions').removeAttribute('aria-busy')
  }
  const start=performance.now();
  function frame(now){
   if(current!==version)return;
   try{
    const t=stage==='call'||reduced.matches?1:Math.max(0,Math.min(1,(now-start)/1050));
    paint(t);
    if(t<1){requestAnimationFrame(frame);return}
    if(stage!=='pair'){done();return}
    url='https://oaiko-hamu.com/bell/#1-'+first+'-'+friend;
    card.toBlob(blob=>{
     if(current!==version)return;
     if(!blob){fail();return}
     photoUrl=URL.createObjectURL(blob);$('save').href=photoUrl;$('print').src=photoUrl;
     $('print').hidden=false;card.hidden=true;done()
    },'image/png')
   }catch{fail()}
  }
  frame(start)
 }).catch(fail)
}
function start(){
 const parts=location.hash.slice(1).split('-');
 const valid=parts[0]==='1'&&[2,3].includes(parts.length)&&parts.slice(1).every(b=>breeds.includes(b));
 first=valid?parts[1]:'kinkuma';pending=valid?parts[2]:null;
 cache.clear();show('call')
}
async function copy(){
 const current=version;
 try{await navigator.clipboard.writeText(url);if(version===current)$('message').textContent=words.copied}
 catch{if(version===current){$('link').textContent=url;$('link').hidden=false}}
}
$('copy').onclick=copy;
$('reply').onclick=async()=>{
 if(!navigator.share){await copy();return}
 const current=version;
 try{await navigator.share({text:words.together,url})}
 catch(e){if(e.name!=='AbortError'&&current===version){$('link').textContent=url;$('link').hidden=false}}
};
$('answer').onclick=()=>show(pending?'pair':'friends',pending);
$('again').onclick=()=>show('pair',second);
$('select').onclick=()=>show('friends');
picker.onchange=()=>{lang=picker.value;$('message').textContent='';render()};
window.addEventListener('hashchange',start);start();
})();
