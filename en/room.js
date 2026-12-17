'use strict';
const $=id=>document.getElementById(id);
const pals={kinkuma:['Mugi','Golden, a little curious'],pearl:['Yuki','Snowy white, a little shy'],robo:['Pip','Tiny, always exploring']};
const key='oaiko.en.room.1';
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const videos=[...document.querySelectorAll('video')];
const pad=n=>String(n).padStart(2,'0');
function day(now=new Date()){
  return [now.getFullYear(),pad(now.getMonth()+1),pad(now.getDate())].join('-');
}
const dateLabel=d=>new Date(d+'T12:00:00').toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'});
let firstVisit=true,canSave=true,data={breed:'kinkuma',history:{},first:day(),paused:false,wish:false,events:{}};
const variant=new URLSearchParams(location.search).get('headline');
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
 wishLabel();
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
const who=()=>pals[data.breed][0];
const asset=(b,n)=>window.roomFiles?.['v/'+b+'/'+n]||'v/'+b+'/'+n;
const path=n=>asset(data.breed,n);
let currentDay=day(),started=performance.now(),serial=0,cur=null,timer,active='idle',sleep=false;
let paused=data.paused||reduced.matches;
const notes={pet:'A gentle stroke',food:'A sunflower seed',water:'A sip together',rest:'A quiet rest'};
const verbs={pet:'Pet',food:'Give a seed to',water:'Take a sip with',rest:'Rest with'};
function record(action){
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
function controls(){
 $('pause').innerHTML=paused?'<svg viewBox="0 0 24 24"><path d="M7 5v14l12-7Z" fill="currentColor"/></svg>':'<svg viewBox="0 0 24 24"><path d="M8 6v12m8-12v12" stroke-width="3.6"/></svg>';
 $('pause').setAttribute('aria-label',paused?'Play motion':'Pause motion');
 $('pet').setAttribute('aria-label',sleep?'Wake '+who():verbs.pet+' '+who());
 $('hint').hidden=!sleep&&!!data.history[currentDay]?.[data.breed]?.length;
 $('hint').lastChild.textContent=sleep?'Tap to wake '+who():'Stroke or tap to pet';
 $('rest').querySelector('span').textContent=sleep?'Wake up':'Rest a bit';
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
const memories={
 pet:'Last time, you found just the right spot behind my ears.',
 food:'Remember that seed? I tucked it away for later.',
 water:'We took a water break together. Another little sip?',
 rest:'Last time we curled up together. We can take it slow today, too.'
};
const voices={kinkuma:'I saved you a cozy spot.',pearl:'I peeked out when I heard you.',robo:'I’ve been exploring. Come see!'};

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
let pats=[],patAt=-Infinity;
function addPat(dir){
 const now=performance.now(),gap=now-patAt;
 if(gap>5000)pats=[];
 pats.push(dir+(pats.length?(gap<470?0:gap<870?3:6):0));
 if(pats.length>4){pats.shift();pats[0]%=3}
 patAt=now;
 $('pat').textContent='Send these pats';
}
$('pat').hidden=location.protocol==='file:';
$('pat').onclick=()=>location.assign('/touch/#draft-en-'+data.breed+'-'+pats.join(''));
function enter(switched=false){
 pats=[];patAt=-Infinity;$('pat').textContent='Send a little pat';
 stop();lastAction=null;sleep=false;currentDay=day();
 const name=who(),today=data.history[currentDay]?.[data.breed];
 const past=Object.keys(data.history).filter(d=>d<currentDay&&data.history[d]?.[data.breed]).sort().at(-1);
 $('poster').src=path('poster.jpg');$('still').hidden=true;
 $('date').textContent=dateLabel(currentDay)+'  ·  '+(past?'Together again':'A little break');
 if(!past&&!today){
  $('greeting').textContent=!switched&&variant==='B'?'Take a sip together.':!switched&&variant==='A'?'Meet your tiny hamster.':'Meet '+name+'.';
  $('say').textContent=switched?'Say hello with a gentle stroke. You can visit the others whenever you like.':['A','B'].includes(variant)?'This is '+name+'. Share a quiet moment. No chores, no streaks.':'A little hamster to share a moment with. No chores, no streaks.';
 }
 if(past&&!today){
  $('greeting').textContent=name+' remembers.';
  $('say').textContent='“'+memories[data.history[past][data.breed].at(-1)]+'”';
 }else if(today){
  $('greeting').textContent='Hi again!';
  $('say').textContent=name+' says, “'+voices[data.breed]+'”';
 }
 $('portraits').innerHTML=Object.keys(pals).filter(b=>b!==data.breed).map(b=>'<img alt="" src="'+asset(b,'02_sit.webp')+'">').join('');
 controls();play(past?'look':'idle');persist();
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
let lastAction,last=-Infinity,strokes=0;
function act(action,x,y,dir=1){
 rollover();
 const now=performance.now();
 if(lastAction===action&&now-last<240)return;
 lastAction=action;
 last=now;
 const name=who();
 $('greeting').textContent=name+' & you';
 if(sleep&&(action==='rest'||action==='pet')){
  sleep=false;play('look');$('say').textContent='A little stretch… hello again!';controls();return;
 }
 sleep=action==='rest';
 record(action);measure(action);controls();
 if(action==='pet'){
  addPat(dir);strokes++;
  if(active!=='happy'||paused)play('happy');
  heart(x,y);
  $('say').textContent=[name+' leans into your hand.','A little closer… right there.',name+' looks so cozy with you.'][(strokes-1)%3];
 }else if(action==='rest'){
  play('sleep');$('say').textContent='We can leave the rest for later. Let’s just stay here.';
 }else if(action==='food'){
  play('eat');$('say').textContent={kinkuma:'One tiny seed. Two very roomy cheeks.',pearl:'Yuki takes the seed with both paws. A tiny crunch.',robo:'Pip found the perfect spot for a snack.'}[data.breed];
 }else{
  play('sip');$('say').textContent='One sip for you, one for '+name+'. Take your time.';
 }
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
  const breed=data.breed;restore();data.breed=breed;wishLabel();
 }catch{canSave=false}
 if(!rollover()&&!paused)play(active)});
const dialog=document.querySelector('dialog');
function sheet(title,body){
 $('title').textContent=title;$('content').innerHTML=body;
 if(!dialog.open)dialog.showModal();
 $('content').scrollTop=0;$('close').focus();
}
$('close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}};
$('friends').onclick=()=>{
 sheet('Little friends','<p>Choose who to spend time with. Your moments with each friend stay in My days.</p>'+Object.entries(pals).map(([b,[name,info]])=>'<button class="pal" data-b="'+b+'"><img alt="" src="'+asset(b,'02_sit.webp')+'"><span>'+name+'<small>'+info+'</small></span>'+(b===data.breed?'Here':'Visit')+'</button>').join(''));
 document.querySelectorAll('.pal').forEach(el=>el.onclick=()=>{
  dialog.close();if(el.dataset.b!==data.breed){data.breed=el.dataset.b;strokes=0;enter(true)}
 });
};
$('days').onclick=()=>{
 rollover();
 sheet('My days','<p>Your last seven days together, saved in this browser.</p>');
 const days=Object.keys(data.history).sort().reverse();
 if(!days.length)$('content').innerHTML='<p>Your first page is waiting. Pet '+who()+' or share a sip when you feel like it.</p>';
 for(const d of days){
  for(const [b,actions] of Object.entries(data.history[d])){
   if(!Object.hasOwn(pals,b)||!Array.isArray(actions))continue;
   const row=document.createElement('div'),label=document.createElement('b');
   row.className='entry';label.textContent=dateLabel(d)+' · '+pals[b][0];
   const icon=document.createElement('img');
   icon.alt='';icon.src=asset(b,({pet:'25_doze',food:'04_eat',rest:'03_sleep',water:'02_sit'}[actions.at(-1)])+'.webp');
   row.append(icon,label,actions.map(a=>notes[a]).filter(Boolean).join(' · '));const make=document.createElement('button');
   make.className='soft';make.textContent='Postcard with '+pals[b][0];make.onclick=()=>postcard(b,actions.at(-1));
   row.append(make);$('content').append(row);
  }
 }
};
$('save').onclick=()=>sheet('Come back anytime',canSave?'<p>Bookmark this page and open it in the same browser on this device. '+who()+' will be here.</p><p>On iPhone, tap Share, then Add Bookmark. In a social app, open this page in your usual browser first.</p><p>Private browsing or clearing site data can erase your visits.</p>':'<p>This browser can’t save your visits. Try a regular browser window with site storage turned on.</p>');
function wishLabel(){
 $('wish').lastChild.textContent=data.wish?'My app preference':'Preview the app';
}
function preference(){
 sheet('Oaiko in English','<p>The full app is currently in Japanese. Would you like an English version with daily check-ins and a journal?</p><p>This preference is local. Sending a vote is a separate choice.</p><button id="vote">'+(data.wish?'Remove my answer':'Yes, I’d use it')+'</button><button class="soft" id="later">Back to the room</button>');
 sendInterest();
 $('later').onclick=()=>dialog.close();
 $('vote').onclick=()=>{
  data.wish=!data.wish;wishLabel();persist();
  sheet(data.wish?'Preference noted.':'Answer removed.',canSave?'<p>You can change your answer here anytime.</p>':'<p>This answer lasts only while this page is open.</p>');
  if(data.wish)sendInterest();
 };
};
$('about').onclick=()=>{
 sheet('About Oaiko','<p>Oaiko (oh-eye-koh) is about taking care of each other. When you take a sip, your hamster takes one too. Resting counts.</p><p>This English preview keeps your choice, recent moments, motion setting and trial activity on this device only. No account or ads. Optional shared counts are separate.</p><p><a href="mailto:support@oaiko-hamu.com">support@oaiko-hamu.com</a></p><button class="soft" id="clear">Clear this visit history</button>');
 $('clear').onclick=()=>{
  sheet('Start over?','<p>This removes all your friends’ memories, preferences and app interest from this browser.</p><button id="erase">Clear everything</button><button id="cancel" class="soft">Keep my days</button>');
  $('cancel').onclick=()=>dialog.close();
  $('erase').onclick=()=>{try{localStorage.removeItem(metricKey);localStorage.removeItem(key);location.reload()}catch{sheet('Storage unavailable','<p>Close this page to end your visit.</p>')}};
 };
};


const captions={pet:'A little closer.',food:'One seed, two cheeks.',water:'A sip for each of us.',rest:'Rest is enough.'};
let localLoad;
function posterSource(b){
 if(location.protocol!=='file:'||window.roomFiles)return asset(b,'poster.jpg');
 localLoad??=new Promise((resolve,reject)=>{
  const s=document.createElement('script');s.src='local-posters.js';s.onload=resolve;s.onerror=reject;document.head.append(s);
 });
 return localLoad.then(()=>window.localPosters[b]);
}
let cardUrl;
function releaseCard(){
 if(cardUrl)URL.revokeObjectURL(cardUrl);
 cardUrl=null;
}
dialog.addEventListener('close',releaseCard);
async function postcard(b,action,story=false){
 const name=pals[b][0],line=captions[action]||'A little break with you.';
 sheet('A tiny postcard','<canvas role="img"></canvas><div class="switches"><button id="feedSize" aria-pressed="'+!story+'">Post · 4:5</button><button id="storySize" aria-pressed="'+story+'">Story · 9:16</button></div><p id="progress" role="status">Making your postcard…</p><button hidden id="share">Share image</button><a hidden id="download">Save image</a><button class="soft" id="copy">Copy caption</button>');
 releaseCard();
 const canvas=dialog.querySelector('canvas'),status=$('progress');
 canvas.setAttribute('aria-label',name+'. '+line);
 $('feedSize').onclick=()=>postcard(b,action,false);
 $('storySize').onclick=()=>postcard(b,action,true);
 const caption=line+' A moment with '+name+' · Oaiko #Oaiko #Hamster';
 $('copy').onclick=async()=>{try{await navigator.clipboard.writeText(caption);status.textContent='Caption copied.'}catch{status.textContent=caption}};
 try{
  const img=new Image();img.src=await posterSource(b);
  await Promise.all([img.decode(),document.fonts.ready]);
  if(!canvas.isConnected||!dialog.open)return;
  canvas.width=1080;canvas.height=story?1920:1350;
  const ctx=canvas.getContext('2d'),y=story?300:72,h=story?1100:920;
  ctx.fillStyle={pearl:'#e7efdf',robo:'#f4e7ee',kinkuma:'#fff3df'}[b];ctx.fillRect(0,0,1080,canvas.height);
  ctx.save();ctx.beginPath();ctx.roundRect(58,y,964,h,65);ctx.clip();
  const scale=Math.max(964/img.width,h/img.height);
  ctx.drawImage(img,540-img.width*scale/2,y+(h-img.height*scale)*.72,img.width*scale,img.height*scale);ctx.restore();
  ctx.fillStyle='#e9ae54db';ctx.save();ctx.translate(540,y);ctx.rotate(.08);ctx.fillRect(-126,-28,252,56);ctx.restore();
  ctx.textAlign='center';ctx.fillStyle='#522f1e';ctx.font='800 86px Baloo, sans-serif';ctx.fillText(line,540,y+h+132,976);
  ctx.fillStyle='#316455';ctx.font='800 46px Nunito, sans-serif';ctx.fillText(name+'   ·   Oaiko',540,y+h+212);
  const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
  if(!canvas.isConnected||!dialog.open)return;
  if(!blob)throw Error();
  const file=new File([blob],'Oaiko-'+name+'.png',{type:'image/png'});
  cardUrl=URL.createObjectURL(blob);
  const link=$('download');link.href=cardUrl;link.download=file.name;link.hidden=false;
  status.textContent='Only the photo and the words above are included.';
  if(navigator.canShare?.({files:[file]})){
   $('share').hidden=false;
   $('share').onclick=async()=>{try{await navigator.share({files:[file]})}catch(e){if(e.name!=='AbortError')status.textContent='Try Save image instead.'}};
  }
 }catch{status.textContent='Couldn’t make the image. You can still copy the caption.'}
}
$('card').onclick=()=>{rollover();postcard(data.breed,data.history[currentDay]?.[data.breed]?.at(-1))};
$('wish').onclick=()=>{
 const name=who();
 sheet('Life with '+name,'<div class="sample"><small>ENGLISH APP CONCEPT</small><img alt="" src="'+path('20_kashige.webp')+'"><b>How’s your day going?</b><div class="switches"><button id="slow" aria-pressed="false">Low energy</button><button id="bright" aria-pressed="false">Pretty good</button></div><p id="reply" aria-live="polite">Try a check-in. Your choice won’t be saved.</p></div><button class="soft" id="month">Peek at day 30</button><p>The app is currently available in Japanese. This is a sample.</p><button id="interest">'+(data.wish?'My app preference':'I’d like an English app')+'</button>');
 for(const k of ['slow','bright'])$(k).onclick=()=>{
  for(const n of ['slow','bright'])$(n).setAttribute('aria-pressed',String(k===n));
  dialog.querySelector('.sample img').src=path(k==='slow'?'03_sleep.webp':'04_eat.webp');
  $('reply').textContent=k==='slow'?name+' curls up beside you. “We can just be here.”':name+' grabs a seed. “Snack break together?”';
 };
 $('interest').onclick=preference;
 $('month').onclick=()=>{
  sheet('A guide to me','<div class="sample"><small>DAY 30 · EXAMPLE</small><img alt="" src="'+path('02_sit.webp')+'"><b>My favorite little pause</b><p>“On busy days I like to sit by the window with '+name+' and a glass of water.”</p></div><p>In the app, your check-ins and journal entries help you notice your own patterns. This example is fictional.</p><button id="back">Back to the check-in</button><button class="soft" id="interest">English app preference</button>');
  $('back').onclick=$('wish').onclick;$('interest').onclick=preference;
 };
};
if(firstVisit&&/^#visit-(pearl|robo|kinkuma)$/.test(location.hash))data.breed=location.hash.slice(7);
wishLabel();enter();


// 英語の部屋だけ。各項目ごとに別の乱数を作り、同じ操作の再送だけをまとめる。
const onlineRoom=location.origin==='https://oaiko-hamu.com'&&location.pathname.startsWith('/en/');
const metricKey='oaiko.en.metrics.1';
const jstDay=()=>new Date(Date.now()+32400000).toISOString().slice(0,10);
function readMetrics(){
 try{return JSON.parse(localStorage.getItem(metricKey))||{}}catch{return {}}
}
function writeMetrics(m){
 try{localStorage.setItem(metricKey,JSON.stringify(m));return true}catch{return false}
}
const pending=new Set();
async function countEvent(event){
 if(!onlineRoom||!canSave||pending.has(event))return false;
 const m=readMetrics(),d=jstDay();
 if(event!=='wish'&&!m.joined)return false;
 if(m[event]?.sent)return true;
 if(m[event]?.d!==d)m[event]={d,id:crypto.randomUUID().replaceAll('-','')};
 if(!writeMetrics(m))return false;
 const {id}=m[event];
 pending.add(event);
 try{
  const r=await fetch('https://oaiko-ai.yukiya1013.workers.dev/gal/en',{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',keepalive:true,body:JSON.stringify({event,d,id})});
  if(!r.ok||!(await r.json()).saved)return false;
  const current=readMetrics();
  if(current[event]?.id===id){current[event].sent=true;writeMetrics(current)}
  return true;
 }catch{return false}finally{pending.delete(event)}
}
function measure(action){
 if(!onlineRoom)return;
 const m=readMetrics(),d=jstDay();
 if(!m.joined)return;
 const age=(Date.parse(d)-Date.parse(m.joined))/86400000;
 if(age===0){
  void countEvent('start');
  if(action)void countEvent(action);
 }else if(action&&(age===1||age===7))void countEvent('return'+age);
}
$('counts').hidden=!onlineRoom;
$('counts').onclick=()=>{
 const enabled=!!readMetrics().joined;
 sheet('Help improve Oaiko','<p>Optional. Share counts of joining, first-day activities and coming back on days 1 and 7 (Japan time). No mood answers, photos or names.</p><p>Cloudflare processes the connection. Each count uses a separate random receipt, kept for 30 days. Totals are public. Turn this off anytime to stop future counts.</p><button id="allow">'+(enabled?'Stop sharing counts':'Share counts')+'</button><button class="soft" id="leave">Back to the room</button>');
 $('leave').onclick=()=>dialog.close();
 $('allow').onclick=()=>{
  const m=readMetrics();
  if(!writeMetrics(enabled?{wish:m.wish}:{...m,joined:jstDay()})){sheet('Storage unavailable','<p>Counts are off.</p>');return}
  if(!enabled)measure();
  dialog.close();
 };
};
function sendInterest(){
 if(!onlineRoom)return;
 const done=!!readMetrics().wish?.sent;
 const btn=document.createElement('button');
 btn.id='sendWish';btn.disabled=done;
 btn.textContent=done?'Vote already sent':'Send one vote';
 $('content').insertAdjacentHTML('beforeend','<p>Optional. Send one vote for an English app. Cloudflare processes the request. A random receipt expires after 30 days. The public total cannot be undone. No email or activity sharing required.</p>');
 $('content').append(btn);
 btn.onclick=async()=>{
  btn.disabled=true;
  const ok=await countEvent('wish');
  btn.textContent=ok?'Vote sent. Thank you!':'Not sent. Try again';
  btn.disabled=ok;
 };
}
measure();
