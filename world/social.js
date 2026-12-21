// なでなで便は公開版と同じ6桁。端末や名前は入れない。
const coat=Object.keys(window.letterArt).slice(1);
const recent=[];
let prev=-Infinity;
function rememberPat(dir){
 const now=performance.now(),delta=now-prev;
 if(delta>5000)recent.length=0;
 recent.push(dir+(recent.length?(delta<470?0:delta<870?3:6):0));
 if(recent.length>4){recent.shift();recent[0]%=3}
 prev=now;
}
function checksum(s){return [...s].reduce((a,n,i)=>a+Number(n)*(i%2?3:1),0)%10}
function codeFor(b,seq){
 const n=seq.reduce((a,v)=>a*9+v,1);
 const s=String(n*11+b).padStart(5,'0');return s+checksum(s);
}
function decode(s){
 if(!/^\d{6}$/.test(s)||checksum(s.slice(0,5))!==Number(s[5]))return;
 const raw=Number(s.slice(0,5)),seq=[];
 let n=Math.floor(raw/11);
 while(n>1){seq.unshift(n%9);n=Math.floor(n/9)}
 if(n!==1||!seq.length||seq.length>4||seq[0]>2)return;
 return [raw%11,seq];
}
function scene(){
 const wrap=$('content').firstElementChild;
 return (f,ms)=>setTimeout(()=>{if(dialog.open&&wrap.isConnected)f()},ms);
}
function letter(b=coat.indexOf(data.breed),seq=[...recent],auto=false){
 sheet(t('postbox'),'<p>'+t('how')+'</p><button id="patHam" aria-label="'+t('pet')+'"><img alt=""></button><div class="beats" aria-live="polite"></div><output id="digits"></output><div class="switches"><button id="again">'+t('replay')+'</button><button id="copyCode">'+t('copy')+'</button></div><button class="soft" id="reset">'+t('reset')+'</button><label>'+t('code')+'<input inputmode="numeric" maxlength="7" id="inbox" placeholder="000 000"></label><button id="openLetter">'+t('replay')+'</button><p role="status" id="bad"></p>');
 const later=scene(),ham=$('patHam'),img=ham.firstChild;
 const pose=i=>img.src=window.letterArt[coat[b]][i];
 let last=0;
 function draw(active=-1){
  $('digits').textContent=seq.length?codeFor(b,seq):'';
  $('again').disabled=$('copyCode').disabled=!seq.length;
  $('copyCode').textContent=t('copy');
  document.querySelector('.beats').innerHTML=seq.map((v,i)=>'<span class="'+(i===active?'beat':'')+'">'+['←','↓','→'][v%3]+'</span>').join('');
  pose(active<0||paused?1:2);
 }
 function replay(){
  let ms=0;
  ham.disabled=true;
  seq.forEach((v,i)=>{
   if(i)ms+=[370,640,980][Math.floor(v/3)];
   later(()=>draw(i),ms);
   later(()=>draw(),ms+260);
  });
  later(()=>{ham.disabled=false},ms+280);
 }
 ham.onclick=()=>{
  const now=performance.now(),gap=now-last;
  if(last&&gap<230)return;
  if(seq.length===4)seq=[];
  seq.push(1+(seq.length?(gap<470?0:gap<870?3:6):0));
  last=now;draw(seq.length-1);const stamp=last;
  later(()=>{if(last===stamp&&!ham.disabled)draw()},260);
 };
 $('again').onclick=()=>letter(b,seq,true);
 $('reset').onclick=()=>letter(coat.indexOf(data.breed),[]);
 $('copyCode').onclick=()=>copyText($('copyCode'),codeFor(b,seq));
 $('openLetter').onclick=()=>{
  const decoded=decode($('inbox').value.replace(/\s/g,''));
  if(decoded)letter(...decoded,true);else $('bad').textContent=t('bad');
 };
 draw();if(auto&&seq.length)replay();
}
$('postbox').onclick=()=>letter();
// 三匹が一緒に動く短い場面。実在する相手との通信は行わない。
$('neighbors').onclick=()=>{
 const order=Object.keys(pals);
 sheet(t('neighbors'),'<p>'+t('togetherHint')+'</p><div id="trio">'+order.map(b=>'<button data-pal="'+b+'"><img alt="">'+t(b)+'</button>').join('')+'</div><div class="switches">'+['food','rest','water'].map(k=>'<button data-game="'+k+'">'+t(k)+'</button>').join('')+'</div><p id="story" aria-live="polite"></p>');
 const later=scene();
 let leader=data.breed,turn=0;
 function chooseLeader(b){
  leader=b;
  for(const btn of dialog.querySelectorAll('[data-pal]')){
   const id=btn.dataset.pal;
   btn.setAttribute('aria-pressed',String(b===id));
   btn.firstChild.src=asset(id,'02_sit.webp');
   btn.onclick=()=>{turn++;chooseLeader(id);$('story').textContent=t('together',t(id))};
  }
 }
 chooseLeader(leader);
 for(const btn of dialog.querySelectorAll('[data-game]'))btn.onclick=()=>{
  const ticket=++turn,k=btn.dataset.game;
  chooseLeader(leader);
  $('story').textContent=t('together',t(leader));
  for(let i=0;i<3;i++)later(()=>{
   if(ticket!==turn)return;
   const id=order[(order.indexOf(leader)+i)%3];
   document.querySelector('[data-pal="'+id+'"] img').src=asset(id,({food:'04_eat',water:'24_drink',rest:'03_sleep'})[k]+'.webp');
   if(i===2)$('story').textContent=t(k+'Reply');
  },paused?0:i*550);
 };
};

enter();
