'use strict';
const $=id=>document.getElementById(id);
const key='oaiko.en.room.1';
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const videos=[...document.querySelectorAll('video')];
const pad=n=>String(n).padStart(2,'0');
function day(now=new Date()){
  return [now.getFullYear(),pad(now.getMonth()+1),pad(now.getDate())].join('-');
}
const dateLabel=d=>new Date(d+'T12:00:00').toLocaleDateString(lang,{weekday:'short',month:'short',day:'numeric'});
let firstVisit=true,canSave=true,data={breed:'kinkuma',history:{},first:day(),paused:false,wish:false,events:{}};

const validDate=d=>typeof d==='string'&&/^\d{4}-\d\d-\d\d$/.test(d)&&day(new Date(d+'T12:00:00'))===d;
function restore(){
 let raw;
 try{raw=localStorage.getItem(key)}catch{canSave=false;return}
 if(!raw)return;
 try{
  const d=JSON.parse(raw);
  if(!Object.hasOwn(pals,d.breed)||typeof d.breed!=='string'||!validDate(d.first))return;
  const history={};
  for(const date of Object.keys(d.history).filter(validDate).sort().slice(-7)){
   for(const b of Object.keys(pals)){
    const list=d.history[date]?.[b];
    if(!Array.isArray(list))continue;
    const actions=[...new Set(list.filter(a=>['pet','food','water','rest'].includes(a)))];
    if(actions.length)(history[date]??={})[b]=actions;
   }
  }
  firstVisit=false;
  data={breed:d.breed,history,first:d.first,paused:d.paused===true,wish:d.wish===true,events:{}};
  for(const k of ['return1','return7','first30','pet','food','water','rest'])if(d.events?.[k]===true)data.events[k]=true;
 }catch{/* 壊れた履歴でも新しい部屋を開く */}
}
restore();
// 別タブでの削除後に古い履歴を再保存しない。
window.addEventListener('storage',e=>{
 if(e.key!==key&&e.key!==null)return;
 if(e.newValue===null){location.reload();return}
 const breed=data.breed;
 restore();
 data.breed=breed;

});
function persist(){
 if(canSave)try{localStorage.setItem(key,JSON.stringify(data))}catch{canSave=false}
 $('storage').hidden=canSave;
}
// 試作の計測はブラウザ内だけ。日付と定型の行動以外は収集しない。
function mark(event){
 data.events[event]??=true;
 persist();
}

const asset=(b,n)=>window.roomFiles?.['v/'+b+'/'+n]||(entryLang?'../':'')+'v/'+b+'/'+n;
const path=n=>asset(data.breed,n);
let currentDay=day(),started=performance.now(),serial=0,cur=null,timer,active='idle',sleep=false;
let paused=data.paused||reduced.matches;
function record(action){
 window.worldActivity?.();
 const dayLog=data.history[currentDay]??={};
 const actions=dayLog[data.breed]??=[];
 if(actions.includes(action))actions.splice(actions.indexOf(action),1);
 actions.push(action);
 for(const old of Object.keys(data.history).sort().slice(0,-7))delete data.history[old];
 const days=(Date.parse(currentDay)-Date.parse(data.first))/86400000;
 if(days===1||days===7)mark('return'+days);
 if(firstVisit&&!days&&performance.now()-started<=30000)mark('first30');
 if(!days)mark(action);
 persist();
}
const poses={idle:'02_sit',look:'20_kashige',happy:'25_doze',eat:'04_eat',sleep:'03_sleep',sleeploop:'03_sleep',sip:'24_drink',groom:'20_kashige'};
function showPose(k){
 $('pose').src=path(poses[k]+'.webp');
 $('bottle').hidden=k!=='sip'||data.breed!=='kinkuma';
 $('still').hidden=false;
}
function stop(){
 clearTimeout(timer);serial++;
 for(const v of videos){v.onended=v.onerror=v.onplaying=null;v.pause();v.classList.remove('on')}
 cur=null;
}
let turn=0;
function play(k){
 clearTimeout(timer);
 const ticket=++serial;
 active=k;
 const next=()=>{
  if(serial!==ticket||paused)return;
  if(sleep)play('sleeploop');
  else if(k==='idle')play(['look','idle','groom','idle'][turn++%4]);
  else play('idle');
 };
 function still(){
  if(ticket!==serial)return;
  clearTimeout(timer);
  for(const v of videos){v.onplaying=v.onerror=v.onended=null;v.pause();v.classList.remove('on')}
  cur=null;showPose(k);
  if(!paused&&k!=='idle'&&!sleep)timer=setTimeout(next,k==='sip'?4400:3200);
 }
 if(paused||k==='sip'){still();return}
 const v=videos.find(el=>el!==cur);
 if(cur){cur.onended=null;cur.onerror=null}
 v.onplaying=null;v.onerror=null;v.onended=null;v.pause();
 v.muted=true;v.loop=k==='sleeploop';v.src=path(k+'.mp4');
 v.onerror=still;
 v.onplaying=()=>{
  if(ticket!==serial||cur===v)return;
  clearTimeout(timer);
  const old=cur;cur=v;
  $('still').hidden=true;
  v.classList.add('on');
  if(old){old.pause();old.classList.remove('on')}
  v.onended=next;
 };
 timer=setTimeout(()=>{if(ticket===serial&&cur!==v){v.onplaying=null;still()}},4500);
 v.play().catch(e=>{if(e.name!=='AbortError'&&ticket===serial)still()});
}
function rollover(){
 if(day()!==currentDay){enter();return true}
 return false;
}
function heart(x,y){
 if(paused)return;
 const r=$('stage').getBoundingClientRect();
 const dot=document.createElementNS('http://www.w3.org/2000/svg','svg');
 dot.setAttribute('viewBox','0 0 24 24');dot.innerHTML='<use href="#heart"/>';
 dot.style.left=(x?x-r.left-14:r.width*.56)+'px';dot.style.top=(y?y-r.top-26:r.height*.53)+'px';
 $('float').append(dot);setTimeout(()=>dot.remove(),1250);
}
for(const k of ['rest','food','water'])$(k).onclick=()=>act(k);
let finger=null;
$('pet').onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return;
 finger={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false};
 $('pet').setPointerCapture(e.pointerId);
};
$('pet').onpointermove=e=>{
 if(!finger||finger.id!==e.pointerId||sleep)return;
 if(e.pointerType==='touch'&&!finger.moved&&Math.abs(e.clientY-finger.y)>Math.abs(e.clientX-finger.x))return;
 if(Math.hypot(finger.x-e.clientX,finger.y-e.clientY)>23){
  const dir=Math.abs(finger.x-e.clientX)<18?1:e.clientX>finger.x?2:0;
  finger.moved=true;finger.x=e.clientX;finger.y=e.clientY;
  act('pet',finger.x,finger.y,dir);
 }
};
$('pet').onpointercancel=()=>finger=null;
$('pet').onclick=e=>{
 if(!e.detail||!finger?.moved)act('pet',e.clientX,e.clientY);
 finger=null;
};
function motion(v){
 paused=v;controls();
 if(v&&cur){clearTimeout(timer);serial++;for(const video of videos)video.pause();return}
 stop();play(active);
}
$('pause').onclick=()=>{data.paused=!paused;motion(data.paused);persist()};
reduced.addEventListener('change',e=>{if(e.matches)motion(true)});
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){if(!paused)stop()}else if(!rollover()&&!paused)play(active)
});
window.addEventListener('pageshow',e=>{if(!e.persisted)return;
 if(canSave)try{
  if(!localStorage.getItem(key)){location.reload();return}
  const breed=data.breed;restore();data.breed=breed;
 }catch{canSave=false}
 if(!rollover()&&!paused)play(active)});
const dialog=document.querySelector('dialog');
function sheet(title,body){
 $('contextFeedback')?.remove();
 $('title').textContent=title;$('content').innerHTML=body;
 const place=places.find(k=>t(k)===title);
 if(place){
  const button=document.createElement('button');
  button.id='contextFeedback';button.type='button';button.className='soft';button.textContent=t('feedback');
  button.onclick=()=>{draft.place=place;openFeedback()};
  dialog.append(button);
 }
 if(!dialog.open)dialog.showModal();
 $('content').scrollTop=0;$('close').focus();
}
$('close').onclick=()=>dialog.close();
dialog.onclick=e=>{if($('close').disabled)return;if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}};
let heading='hello',line='intro',lastAction,last=-Infinity;
function controls(){
 $('pause').innerHTML=paused?'<svg viewBox="0 0 24 24"><path d="M7 5v14l12-7Z" fill="currentColor"/></svg>':'<svg viewBox="0 0 24 24"><path d="M8 6v12m8-12v12" stroke-width="3.6"/></svg>';
 $('pause').setAttribute('aria-label',t(paused?'play':'pause'));
 $('pet').setAttribute('aria-label',t(data.breed)+' · '+t(sleep?'wake':'pet'));
 $('hint').hidden=!sleep&&!!data.history[currentDay]?.[data.breed]?.length;
 $('hint').lastChild.textContent=t(sleep?'wake':'pet');
 $('rest').querySelector('span').textContent=t(sleep?'wake':'rest');
 $('greeting').textContent=t(heading,t(data.breed));
 $('say').textContent=t(line);
}
function translate(){
 window.worldLabel?.();
 // 最初の表示では、言語別ページに書いた題名と説明を残す。
 if(lang!==document.documentElement.lang){
  document.querySelector('meta[name=description]').content=t('intro');
  document.title='Oaiko · '+t('room');
 }
 $('quickFeedback').textContent=t('wording');
 for(const id of ['neighbors','postbox','wish','feedback'])$(id).textContent=t(id);
 $('legal').textContent=t('legal');$('legal').href='/legal/'+lang+'/';
 document.documentElement.lang=lang;
 document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 $('lang').value=lang;
 for(const id of ['days','card','save','storage'])$(id).lastChild.textContent=t(id);
 for(const id of ['food','water'])$(id).querySelector('span').textContent=t(id);
 $('friends').children[1].textContent=t('friends');
 for(const id of ['about','close'])$(id).setAttribute('aria-label',t(id));
 for(const [target,key] of [['nav','room'],['.scene','room'],['.actions','actions']])document.querySelector(target).setAttribute('aria-label',t(key));
 $('date').textContent=dateLabel(currentDay);
 controls();
}
$('lang').onchange=()=>{
 lang=$('lang').value;
 if(entryLang)history.replaceState(null,'','/world/'+lang+'/');
 try{localStorage.setItem(localeKey,lang)}catch{}
 translate();
};
function enter(){
 recent.length=0;prev=-Infinity;
 stop();lastAction=null;sleep=false;currentDay=day();
 const past=Object.keys(data.history).filter(d=>d<currentDay&&data.history[d]?.[data.breed]).sort().at(-1);
 $('poster').src=path('poster.jpg');$('still').hidden=true;
 const today=data.history[currentDay]?.[data.breed];
 heading=today||past?'back':'hello';
 line=today?'return':past?data.history[past][data.breed].at(-1)+'Memory':'intro';
 $('portraits').innerHTML=Object.keys(pals).filter(b=>b!==data.breed).map(b=>'<img alt="" src="'+asset(b,'02_sit.webp')+'">').join('');
 translate();play(past?'look':'idle');persist();
}
function act(action,x,y,dir=1){
 rollover();
 const now=performance.now();
 if(lastAction===action&&now-last<240)return;
 lastAction=action;last=now;heading='together';
 if(sleep&&(action==='pet'||action==='rest')){
  sleep=false;line='wakeReply';play('look');controls();return;
 }
 sleep=action==='rest';
 record(action);
 line=action==='pet'&&line==='petReply'?'petAgain':action+'Reply';
 if(action==='pet'){rememberPat(dir);heart(x,y)}
 if(action!=='pet'||active!=='happy'||paused)play({pet:'happy',food:'eat',water:'sip',rest:'sleep'}[action]);
 controls();
}
$('friends').onclick=()=>{
 sheet(t('friends'),Object.keys(pals).map(b=>'<button class="pal" data-b="'+b+'"><img alt="" src="'+asset(b,'02_sit.webp')+'"><span>'+t(b)+'</span>'+t(b===data.breed?'here':'visit')+'</button>').join(''));
 dialog.querySelectorAll('.pal').forEach(el=>el.onclick=()=>{
  dialog.close();if(el.dataset.b!==data.breed){data.breed=el.dataset.b;enter()}
 });
};
$('days').onclick=()=>{
 rollover();
 const days=Object.keys(data.history).sort().reverse();
 sheet(t('days'),'<p>'+t(days.length?'daysInfo':'empty')+'</p>');
 for(const d of days)for(const [b,items] of Object.entries(data.history[d])){
  const row=document.createElement('div');
  row.className='entry';
  row.innerHTML='<img alt="" src="'+asset(b,'02_sit.webp')+'"><b>'+dateLabel(d)+' · '+t(b)+'</b>'+items.map(k=>t(k+'Card')).join(' · ')+'<button class="soft">'+t('card')+'</button>';
  row.querySelector('button').onclick=()=>postcard(b,items.at(-1));
  $('content').append(row);
 }
};
$('save').onclick=()=>sheet(t('save'),'<p>'+t(canSave?'saved':'storage')+'</p>');
$('about').onclick=()=>{
 sheet(t('about'),'<p>'+t('info')+'</p><a href="mailto:support@oaiko-hamu.com">support@oaiko-hamu.com</a><button class="soft" id="clear">'+t('clear')+'</button>');
 $('clear').onclick=()=>{
  sheet(t('confirm'),'<button id="cancel">'+t('cancel')+'</button><button class="soft" id="erase">'+t('clear')+'</button>');
  $('cancel').onclick=()=>dialog.close();
  $('erase').onclick=()=>{try{localStorage.removeItem("world-study-v1");localStorage.removeItem(localeKey);localStorage.removeItem(key);location.reload()}catch{sheet(t('about'),'<p>'+t('storage')+'</p>')}};
 };
};
let url;
function releaseCard(){if(url)URL.revokeObjectURL(url);url=null}
dialog.addEventListener('close',()=>{if(!dialog.open)releaseCard()});
async function postcard(b,action,story=false){
 releaseCard();
 const name=t(b),line=action?t(action+'Card'):t('together',name);
 sheet(t('card'),'<canvas role="img"></canvas><div class="switches"><button id="feedSize" aria-pressed="'+!story+'">'+t('post')+' · 4:5</button><button id="storySize" aria-pressed="'+story+'">'+t('story')+' · 9:16</button></div><p id="progress" role="status">'+t('making')+'</p><button hidden id="share">'+t('share')+'</button><a hidden id="download">'+t('download')+'</a>');
 const canvas=dialog.querySelector('canvas'),status=$('progress');
 canvas.setAttribute('aria-label',name+' · '+line);
 $('feedSize').onclick=()=>postcard(b,action,false);
 $('storySize').onclick=()=>postcard(b,action,true);
 try{
  const img=new Image();img.src=asset(b,'poster.jpg');
  await Promise.all([img.decode(),document.fonts.ready]);
  if(!canvas.isConnected||!dialog.open)return;
  canvas.width=1080;canvas.height=story?1920:1350;
  const ctx=canvas.getContext('2d'),y=story?300:72,h=story?1100:920;
  ctx.fillStyle={pearl:'#e7efdf',robo:'#f4e7ee',kinkuma:'#fff3df'}[b];ctx.fillRect(0,0,1080,canvas.height);
  ctx.save();ctx.beginPath();ctx.roundRect(58,y,964,h,65);ctx.clip();
  const scale=Math.max(964/img.width,h/img.height);
  ctx.drawImage(img,540-img.width*scale/2,y+(h-img.height*scale)*.72,img.width*scale,img.height*scale);ctx.restore();
  ctx.fillStyle='#e9ae54db';ctx.save();ctx.translate(540,y);ctx.rotate(.08);ctx.fillRect(-126,-28,252,56);ctx.restore();
  ctx.textAlign='center';ctx.direction=lang==='ar'?'rtl':'ltr';ctx.fillStyle='#522f1e';
  // 長い言葉は横につぶさず、字を小さくして収める。
  const face=lang==='zh-Hans'?', "PingFang SC", "Microsoft YaHei", "Noto Sans SC", sans-serif':', sans-serif';
  let size=86;
  do ctx.font='800 '+size+'px Baloo'+face;while(ctx.measureText(line).width>976&&(size-=4)>50);
  ctx.fillText(line,540,y+h+132,976);
  ctx.fillStyle='#316455';ctx.font='800 46px Nunito'+face;ctx.fillText(name+'   ·   Oaiko',540,y+h+212);
  const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
  if(!canvas.isConnected||!dialog.open)return;
  if(!blob)throw Error();
  const file=new File([blob],'Oaiko-'+name+'.png',{type:'image/png'});
  url=URL.createObjectURL(blob);
  const link=$('download');link.href=url;link.download=file.name;link.hidden=false;
  status.textContent=t('private');
  if(navigator.canShare?.({files:[file]})){
   $('share').hidden=false;
   $('share').onclick=async()=>{try{await navigator.share({files:[file]})}catch(e){if(e.name!=='AbortError')status.textContent=t('fail')}};
  }
 }catch{status.textContent=t('fail')}
}
$('card').onclick=()=>{rollover();postcard(data.breed,data.history[currentDay]?.[data.breed]?.at(-1))};
