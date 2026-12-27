(()=>{
const poses='away bath carry curl eat exit peek pivot rest roll side take turn walk wash'.split(' ').flatMap(g=>[0,1,2,3].map(i=>g+i));
const cache=new Map();
function image(path){
 if(cache.has(path))return cache.get(path);
 const promise=new Promise((resolve,reject)=>{
  const pic=new Image();pic.onload=()=>resolve(pic);pic.onerror=reject;pic.src=path
 });
 if(cache.size>=18)cache.delete(cache.keys().next().value);cache.set(path,promise);promise.catch(()=>cache.delete(path));return promise
}
async function animal(breed,keys,pen){
 const path='/nade/post/',single=breed==='kinkuma';
 const frames={};
 await Promise.all(keys.map(async key=>{
  const solo=single||key==='hello';
  const pic=await image(path+(key==='hello'?'welcome/'+breed:single?'life/'+key:'life-breeds/'+breed)+'.webp');
  const i=poses.indexOf(key),w=pic.naturalWidth/(solo?1:10),h=pic.naturalHeight/(solo?1:6);
  const x=solo?0:i%10*w,y=solo?0:Math.floor(i/10)*h;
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
   const scale=Math.min(width/(w*(r-l)/144),(floor-32)/(h*(b-t)/144));
   pen.save();pen.translate(at,floor);if(reverse)pen.scale(-1,1);
   pen.save();pen.scale(width*.55,width*.086);
   const shade=pen.createRadialGradient(0,0,0,0,0,1);
   shade.addColorStop(0,'#32180bb0');shade.addColorStop(.56,'#40210760');shade.addColorStop(1,'#40210700');
   pen.fillStyle=shade;pen.fillRect(-1,-1,2,2);pen.restore();
   pen.drawImage(pic,x,y,w,h,-cx*w*scale,-feet*h*scale,w*scale,h*scale);pen.restore()
  }
  probe.width=probe.height=0
 }));
 return frames
}

const breeds='kinkuma black campbell cream djungarian longhair normal panda pearl robo satin'.split(' ');
const extra=['roll','wash'];
const themes=(kind,level)=>{
 const choices={paw:['flowers','beach','party'],seed:['cafe','flowers','tatami'],rest:['night','party','tatami'],
   roll:['tatami','tatami','flowers'],wash:['flowers','flowers','beach']};
 return 'ed/bg_'+choices[kind][Math.max(0,Math.min(2,(level||1)-1))]+'.jpg'
};
// 公開カードそのものは複写しない。品種の絵と選んだしぐさだけで二匹を並べる。
async function pairPhoto(left,right,kind,level,current){
 const sheet=document.createElement('canvas');sheet.width=1080;sheet.height=1350;
 const pen=sheet.getContext('2d'),pose={paw:['hello','hello'],seed:['take3','eat2'],rest:['curl3','curl3'],roll:['roll2','roll3'],wash:['wash2','wash1']}[kind];
 const load=(s,i)=>animal(breeds.includes(s)?s:'kinkuma',[pose[i]],pen);
 try{
  const [a,b,bg]=await Promise.all([load(left,0),load(right,1),image(themes(kind,level))]);
  if(!current())throw Error();
  pen.fillStyle='#fff9ed';pen.fillRect(0,0,1080,1350);
  pen.imageSmoothingQuality='high';
  pen.save();pen.translate(40,40);
  pen.beginPath();pen.rect(0,0,1000,1190);pen.clip();
  const scale=Math.max(1000/bg.width,1190/bg.height);
  pen.drawImage(bg,(1000-bg.width*scale)*.5,(1190-bg.height*scale)*.6,bg.width*scale,bg.height*scale);
  // 少し奥にいる一匹が手前の一匹と近づく。足の影と余白は実際の輪郭に合わせる。
  a[pose[0]](270,909,435);
  b[pose[1]](720,969,458,true);
  pen.restore();
  pen.fillStyle='#6a492f';pen.font='600 34px "Avenir Next",system-ui,sans-serif';pen.textAlign='center';pen.direction='ltr';
  pen.fillText('oaiko-hamu.com',540,1302);
  const data=sheet.toDataURL('image/png');
  if(!data.startsWith('data:image/png;base64,'))throw Error();
  return data
 }finally{sheet.width=sheet.height=0}
}
async function scene(canvas,left,right,kind,current,level=1){
 const pen=canvas.getContext('2d'), seed=kind==='seed',rest=kind==='rest';
 const posesFor=group=>[0,1,2,3].map(n=>group+n);
 const special=extra.includes(kind);
 const steps=special?posesFor(kind):rest?posesFor('curl'):seed?posesFor('take'):['turn1','turn2','peek3','hello'];
 const load=(s,extra)=>animal(breeds.includes(s)?s:'kinkuma',['peek3',...steps,...extra],pen);
 const [a,b,bg]=await Promise.all([load(left,[]),load(right,seed?posesFor('eat'):[]),image(themes(kind,level))]);
 if(!current())return;
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches, start=performance.now();
 function draw(now){
  if(!current())return;
  const t=still?1:Math.min(1,(now-start)/1800),u=Math.min(1,t*2),s=(1-Math.cos(Math.PI*u))/2;
  const scale=Math.max(680/bg.width,382/bg.height);
  pen.drawImage(bg,(680-bg.width*scale)/2,(382-bg.height*scale)*.68,bg.width*scale,bg.height*scale);
  const key=v=>v<0?'peek3':steps[Math.min(3,Math.floor(v*4))];
  const bounce=!special&&!seed&&!rest?Math.sin(Math.PI*s)*18:0;
  if(special){
   const aKey=key((t-.02)*1.18),bKey=key((t-.12)*1.18);
   a[aKey](180+s*29,329,242);
   b[bKey](500-s*29,342,252,true)
  }else if(!seed&&!rest){
   const pose=t<.45?key(t*1.62):'hello';
   a[pose](170+s*54,338-bounce,238);
   b[pose](510-s*54,338-bounce,238,true)
  }else{
  a[seed&&t>.55?'peek3':key((t-.08)*2)](170+s*45,338-bounce,246);
  b[seed&&t>.52?'eat'+Math.min(3,Math.floor((t-.52)*8)):key((t-.18)*2)](510-s*45,344-bounce,247,true);
  }
  if(seed&&t<.72){
   const v=Math.min(1,Math.max(0,(t-.16)*2));
   pen.save();pen.translate(248+176*v,230-96*Math.sin(v*Math.PI));pen.rotate(v*4);
   pen.fillStyle='#573b29';pen.beginPath();pen.ellipse(0,0,12,22,0,0,Math.PI*2);pen.fill();
   pen.fillStyle='#f8deb1';pen.beginPath();pen.ellipse(0,0,4,22,0,0,Math.PI*2);pen.fill();pen.restore()
  }
  if(s>.6){
   pen.save();pen.translate(340,120-42*s);pen.globalAlpha=Math.min(1,(s-.6)*3);
   pen.fillStyle=rest?'#ffedb9':'#a93741';pen.strokeStyle='#fff7e3';pen.lineWidth=4;
   pen.beginPath();pen.moveTo(0,24);pen.bezierCurveTo(-61,-10,-16,-39,0,-15);pen.bezierCurveTo(16,-39,61,-10,0,24);pen.stroke();pen.fill();pen.restore()
  }
  if(t<1)requestAnimationFrame(draw)
 }
 draw(start)
}
'use strict';
// 旧版のいいねと共通で一投稿に一回。外へ送るのは投稿番号と定型のしぐさだけ。
window.oaikoFriends=({gal,api,store,toApp,inApp,breed,haptic,toast,reload,present,track=()=>{}})=>{
 const $=s=>document.querySelector(s), lang=document.documentElement.lang;
 const words=()=>window.oaikoCircle(lang), w=words();
 let appPort=null,appSeen={};
 const receipts=new Map();
 const nodes=new Map(),pending=new Set(), gone=new Set(), mine=new Set();
 const ownIds=()=>[...mine].filter(k=>!gone.has(k));
 const valid=id=>typeof id==='string'&&/^[a-z0-9]{4,24}$/.test(id);
 const duo=window.oaikoDuoLabels?.[lang]||window.oaikoDuoLabels?.en;
 const days=window.oaikoFriendDays;
 let counter=0,linked=false;
 const familiar=new Set();
 const jobs=new Map();
 function levelOf(id,op){
  if(!days||!valid(id)||mine.has(id))return Promise.resolve(0);
  if(!linked||!appPort)return Promise.resolve(days.act(id,op));
  // アプリでは親の専用ポートを使い、段階だけを受け取る。投稿者番号を紐づけない。
  const port=appPort,request=++counter;
  return new Promise(resolve=>{
    function finish(level){
      clearTimeout(timer);
      jobs.delete(request);
      resolve([-1,0,1,2,3].includes(level)?level:0)
    }
    const timer=setTimeout(()=>finish(0),1600);
    jobs.set(request,finish);
    try{port.postMessage({t:'meetCard',request,id,op})}catch{finish(0)}
  })
 }
 function showReturn(id,on){
   if(!duo||mine.has(id))return;
   if(on)familiar.add(id);else familiar.delete(id);
   for(const b of document.querySelectorAll('.gi[data-id="'+id+'"] .frPlay,#galView[data-post="'+id+'"] .frPlay')){
     b.textContent=on||gal.liked.has(id)?duo.again:w.play;
     b.classList.toggle('frKnown',on)
   }
 }
 function markKnown(id){
   if(!duo||!valid(id)||mine.has(id))return;
   const post=nodes.get(id);
   levelOf(id,'known').then(level=>{
     if(nodes.get(id)===post)showReturn(id,level===1)
   })
 }
 function clearPlay(id){
   if(valid(id)){showReturn(id,false);levelOf(id,'forget')}
 }
 function canPlay(post){
   return post&&valid(post.id)&&!mine.has(post.id)&&!gone.has(post.id)&&!post.hidden&&
     nodes.get(post.id)===post&&!!$('#galGrid .gi[data-id="'+post.id+'"]')&&!$('#mk').hidden
 }
 const addIds=a=>{if(Array.isArray(a))for(const id of a)if(valid(id)&&!gone.has(id))mine.add(id)};
 addIds(store.get('mkPosts',[])); addIds(store.get('myGallery',[]));
 const make=(tag,text,cls)=>{const el=document.createElement(tag);if(text)el.textContent=text;if(cls)el.className=cls;return el};
 function btn(t,op,cls){const el=make('button',t,cls);el.type='button';el.onclick=op;return el}
 async function request(path,data){
  const c=new AbortController(),timer=setTimeout(()=>c.abort(),12000);
  try{
   const r=await fetch(api+path,{signal:c.signal,cache:'no-store',...(data?{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(data)}:{})});
   if(!r.ok)throw Error('通信失敗');
   return await r.json()
  }finally{clearTimeout(timer)}
 }
 const enter=btn(w.mine,()=>inbox(),'friendEntry');enter.id='mineOpen';
 $('#galSort').before(enter);
 function sheet(title){
  const d=make('dialog',null,'friendsSheet'), head=make('header'), h=make('h2',title);
  d.setAttribute('aria-label',title);d.dir=lang==='ar'?'rtl':'ltr';
  const close=btn('×',()=>d.close(),'frClose'); close.setAttribute('aria-label',w.close);
  head.append(h,close);d.append(head);
  document.body.append(d); d.onclose=()=>d.remove(); d.showModal();
  return d
 }
 const typeList=['paw','seed','rest'];
 function renderLike(id){
  for(const b of document.querySelectorAll('[data-lk="'+id+'"],#galView[data-post="'+id+'"] .gvl')){
   const on=gal.liked.has(id);
   b.classList.toggle('on',on);b.disabled=on||pending.has(id)||mine.has(id);
   b.setAttribute('aria-pressed',String(on));
   const count=b.querySelector('b');
   if(count)count.textContent=String(nodes.get(id)?.lk||0)
  }
 }
 async function like(id,gesture){
  if(!valid(id)||pending.has(id)||mine.has(id)||gal.liked.has(id)||gone.has(id))return;
  pending.add(id);renderLike(id);
  try{
   const data=await request('/like',{id,gesture});
   if(data.ok!==true)throw Error('受付不可');
   gal.liked.add(id);store.set('galLiked',[...gal.liked].slice(-300));
   const x=nodes.get(id);if(x&&!data.dup)x.lk=(x.lk||0)+1;
   if(!data.dup)track(gesture==='heart'?'gal_heart':'duo_sent');
   haptic('light');
   const action=$('#galView[data-post="'+id+'"] .frPlay');
   const tile=$('.gi[data-id="'+id+'"] .frPlay');
   for(const b of [action,tile])if(b){b.disabled=!duo;b.textContent=duo?.again||w.already}
   return data.dup?w.already:w.sent
  }catch{if(gesture==='heart')toast(w.fail);return null}
  finally{pending.delete(id);renderLike(id)}
 }
 function viewer(v,id){
  v.dataset.post=id;
  const action=v.querySelector('.frPlay')||btn('',null,'frPlay');
  v.querySelector('.gvb').before(action);
  action.disabled=!mine.has(id)&&(!canPlay(nodes.get(id))||!!(!duo&&gal.liked.has(id)));
  action.textContent=mine.has(id)?w.mine:gal.liked.has(id)?duo?.again||w.already:w.play;
  action.onclick=()=>mine.has(id)?inbox():play(nodes.get(id));
  action.classList.remove('frKnown');
  if(familiar.has(id))showReturn(id,true);
  v.inert=false;renderLike(id)
 }
 // 新着の先頭は動かさない。非表示・自分・既読を除外した後、同じページで一作だけを紹介する。
 function welcome(items,id){
   if(!valid(id)||gal.s!=='new'||gal.th||gal.focus||mine.has(id)||gone.has(id)||gal.liked.has(id))return;
   const index=items.findIndex(x=>x.id===id);
   if(index<2||items[index].lk)return;
   items.splice(1,0,...items.splice(index,1))
 }
 function emptyGallery(){
  if(!duo?.emptyGallery)return;
  const el=$('#galEmpty');
  el.textContent=duo.emptyGallery;
  if(gal.th)el.append(btn(duo.seeAll,()=>{
    gal.th='';gal.focus=null;topicOpen=false;reload();
    ($('#foldTopic')||$('#tabGal')).focus()
  },'friendEntry'))
 }
 function cards(items,reset){
  emptyGallery();
  if(reset){nodes.clear();familiar.clear()}
  for(const x of items){
   nodes.set(x.id,x);renderLike(x.id);
   const img=$('.gi[data-id="'+x.id+'"] img');
   if(!img)continue;
   img.tabIndex=0;img.setAttribute('role','button');
   img.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();img.click()}};
   if(!mine.has(x.id)&&(duo||!gal.liked.has(x.id))){
    const tile=img.parentElement,button=btn(gal.liked.has(x.id)?duo.again:w.play,()=>play(x),'frPlay');
    const name=tile.querySelector('.gn b');
    if(name?.textContent){name.id='guest-'+x.id;button.setAttribute('aria-describedby',name.id)}
    tile.querySelector('.gb').before(button);
    markKnown(x.id)
   }
  }
 }
 function play(post,replay,resume){
  if(!post||!replay&&!canPlay(post))return;
  const id=post.id,had=gal.liked.has(id),owner=breeds.includes(breed())?breed():'kinkuma';
  const title=replay?w.likes:had&&duo?duo.again:w.play;
  const d=sheet(title),canvas=make('canvas'),choice=make('div',null,'frChoices'),status=make('p');
  status.setAttribute('role','status');canvas.width=680;canvas.height=382;canvas.setAttribute('role','img');
  d.append(canvas,status,choice);
  let value,seq=0,level=resume?.level||0,recorded=!!(resume||replay),fixed=false;
  const ok=()=>d.open&&(replay||canPlay(post));
  const photo=btn(duo?.photo,()=>{
    if(!ok()||!present||photo.disabled)return;
    const kind=value;
    const inView=$('#galView:not([hidden]) .frPlay');
    const origin=inView||$('.gi[data-id="'+id+'"] .frPlay');
    d.close();
    // 送る文は選んだしぐさと言語だけで作る。相手や自分の入力は含めない。
    const action=extra.includes(kind)?duo[kind]:w[kind];
    const tags=window.oaikoPicture?.t?.('tags')||(lang==='ja'?'#おあいこ #ハムスター':'#Oaiko #hamster');
    present({title:duo.photo,alt:duo.alt+' '+action,source:'duo',caption:(duo['note_'+kind]||duo.alt)+'\n'+tags,
      picture:()=>pairPhoto(owner,post.sp,kind,level,()=>canPlay(post)),
      after:()=>{
        if(!canPlay(post))return;
        const trigger=origin?.getClientRects().length?origin:$('.gi[data-id="'+id+'"] .frPlay');
        trigger?.focus({preventScroll:true});
        play(post,null,{level,kind})
      }})
  },'frPhoto');
  const send=btn(w.send,async()=>{
   if(!ok()||!typeList.includes(value)||gal.liked.has(id))return;
   send.disabled=photo.disabled=true;choice.inert=true;about.inert=true;
   const result=await like(id,value);
   if(!d.open)return;
   choice.inert=false;about.inert=false;photo.disabled=!ok();
   if(!result){status.textContent=gal.liked.has(id)?w.already:w.fail;send.disabled=gal.liked.has(id);return}
   fixed=true;choice.hidden=true;status.textContent=result;send.textContent=w.close;send.onclick=()=>d.close();send.disabled=false;send.focus()
  },'frSend');
  const about=make('details',null,'frRecord'),forget=btn(duo?.forget,async()=>{
   if(!ok())return;
   forget.disabled=true;
   const result=await levelOf(id,'forget');
   if(!d.open)return;
   if(result!==-1){status.textContent=duo.temp;forget.disabled=false;return}
   level=0;forget.remove();showReturn(id,false);
   for(const b of choice.querySelectorAll('[data-extra]'))b.remove();
   d.querySelector('h2').textContent=title;
   if(!fixed)select(typeList.includes(value)?value:'paw');
   about.querySelector('p').textContent=duo.ok;
   about.querySelector('summary').focus()
  },'frForget');
  if(!replay&&!had)d.append(send);
  photo.disabled=true;
  if(!replay&&duo){
    if(present)d.append(photo);
    about.append(make('summary',duo.about),make('p',duo.how));
    d.append(about)
  }
  const add=k=>{
    const b=btn(replay?w.retry:extra.includes(k)?duo[k]:w[k],()=>select(k));
    if(extra.includes(k))b.dataset.extra='true';
    b.dataset.gesture=k;choice.append(b)
  };
  const update=()=>{
    if(!duo||replay||!d.open)return;
    if(!level){about.querySelector('p').textContent=duo.temp;return}
    showReturn(id,true);
    d.querySelector('h2').textContent=[title,duo.first,duo.second,duo.third][level];
    about.append(forget);
    for(const k of extra.slice(0,level-1))if(!choice.querySelector('[data-gesture='+k+']'))add(k)
  };
  const select=k=>{
   const ticket=++seq;value=k;
   const local=extra.includes(k)||gal.liked.has(id);
   send.disabled=photo.disabled=true;
   send.hidden=local;
   for(const b of choice.children)b.setAttribute('aria-pressed',String(b.dataset.gesture===k));
   canvas.setAttribute('aria-label',extra.includes(k)?duo[k]:w[k]);status.textContent=w.loading;
   // リプレイの相手は匿名の訪問役。送信者の種類・名前・画像は保存しない。
   const guest=replay?(post.sp==='kinkuma'?'robo':'kinkuma'):owner;
   const current=()=>ticket===seq&&ok();
   scene(canvas,guest,post.sp,k,current,level).then(()=>{
    if(!current())return;
    if(!recorded){recorded=true;track('duo_play')}
    status.textContent=replay?w[k]:local?(duo?.playOnly||w.already):w.invite;
    send.disabled=local;photo.disabled=false
   }).catch(()=>{if(ticket===seq)status.textContent=w.fail})
  };
  for(const k of replay?[replay]:typeList)add(k);
  // 見に行ったカードについてだけ、1日1回まで覚える。いいね・投稿とは独立。
  if(!replay&&duo&&!recorded){
    status.textContent=w.loading;choice.inert=true;send.disabled=true;
    canvas.setAttribute('aria-label',title);
    levelOf(id,'meet').then(n=>{
      if(!ok())return;
      level=n>0?n:0;choice.inert=false;update();select('paw')
    })
  }else{
    update();
    select(replay||resume?.kind||'paw')
  }
 }
 function remember(id,rid,a,th){
  if(!valid(id))return;
  mine.add(id);
  store.set('myGallery',[...new Set([...store.get('myGallery',[]),id])].slice(-200));
  if(/^[a-f0-9]{32}$/.test(rid)){
   const receipt={rid,a,th:th||''};
   receipts.set(id,receipt);
   store.set('mine_'+id,receipt);
   appPort?.postMessage({id,...receipt})
  }
  toApp({t:'posted',id})
 }
 function forget(id){
  gone.add(id);mine.delete(id);nodes.delete(id);receipts.delete(id);
  for(const key of ['myGallery','mkPosts'])store.set(key,store.get(key,[]).filter(x=>x!==id));
  try{
   localStorage.removeItem('oaiko_mine_'+id);
   for(const key of Object.keys(localStorage).filter(k=>k.startsWith('oaiko_card_receipt_'))){
    try{if(JSON.parse(localStorage.getItem(key))?.id===id)localStorage.removeItem(key)}catch{}
   }
  }catch{}
  toApp({t:'withdrawn',id});
  if($('#galView')?.dataset.post===id)$('#galView .gvx').click();
  $('.gi[data-id="'+id+'"]')?.remove();reload()
 }
 async function inbox(){
  if($('.frInbox[open]'))return;
  const d=sheet(w.mine);d.classList.add('frInbox');
  const body=make('div',w.loading,'frPosts');body.setAttribute('aria-live','polite');d.append(body);
  const ids=ownIds().reverse(), seen=store.get('circleSeen',{})||{}, rows=[];
  try{
   for(let i=0;i<ids.length;i+=30){
    const part=ids.slice(i,i+30);
    const result=await request('/list?ids='+part.join(','));
    if(!Array.isArray(result.items))throw Error('読込失敗');
    rows.push(...result.items.filter(p=>part.includes(p.id)&&!gone.has(p.id)));
    if(!d.open)return
   }
  }catch{body.textContent=w.fail;body.append(btn(w.retry,()=>{d.close();inbox()}));return}
  body.replaceChildren();
  const counts={}, map=new Map(rows.map(p=>[p.id,p]));
  const unread=p=>Math.max(0,(p.lk||0)-Math.max(seen[p.id]||0,appSeen[p.id]||0));
  const ordered=ids.map(id=>map.get(id)||{id,hidden:true}).sort((a,b)=>unread(b)-unread(a));
  const news=ordered.reduce((n,p)=>n+unread(p),0);
  if(news){const note=make('strong',w.fresh+'  +'+news,'frFresh');body.append(note);haptic('medium')}
  for(const p of ordered){
   const row=make('article'), pic=make('img'), info=make('div'), n=unread(p);
   pic.loading='lazy';pic.src=p.hidden?'keepsake/kinkuma0.webp':api+'/img/'+p.id;pic.alt=p.n||'';
   if(p.hidden)info.append(make('b','#'+p.id.slice(-6)));
   else info.append(make('b',p.n||''),make('p',w.likes+' '+(p.lk||0)+(n?'  (+'+n+')':'')));
   if(n>0&&n===p.lk&&duo?.firstReply)info.append(make('strong',duo.firstReply,'frFirst'));
   if(n&&duo?.replayHint&&typeList.some(k=>p.rx?.[k]>0))info.append(make('p',duo.replayHint,'frHint'));
   for(const k of typeList)if(p.rx?.[k]>0)info.append(btn(w[k]+' × '+p.rx[k],()=>play(p,k),'frReplay'));
   row.append(pic,info);
   const receipt=receipts.get(p.id)||store.get('mine_'+p.id,null);
   if(receipt?.rid){
    const remove=btn(w.remove,()=>{
     const confirm=sheet(w.confirm), err=make('p');
     err.setAttribute('role','alert');
     const yes=btn(w.remove,async()=>{
      yes.disabled=true;
      try{
       const {withdrawn}=await request('/withdraw',{id:p.id,a:receipt.a,rid:receipt.rid});
       if(!withdrawn)throw Error('取り下げ未完了');
       confirm.close();forget(p.id);row.remove();
       body.querySelector('.frFresh')?.remove();
       if(!body.querySelector('article'))body.textContent=w.empty;
       if(d.open)d.querySelector('button').focus()
      }catch{yes.disabled=false;err.textContent=w.fail}
     },'frRemove');
     confirm.append(err,btn(w.cancel,()=>confirm.close()),yes)
    },'frRemove');
    info.append(remove)
   }else{
    const a=make('a',w.help);a.href='mailto:support@oaiko-hamu.com?subject=Oaiko%20'+p.id;
    info.append(make('p',w.old),a)
   }
   seen[p.id]=Math.max(seen[p.id]||0,p.lk||0);counts[p.id]=p.lk||0;
   body.append(row)
  }
  if(!ordered.length)body.textContent=w.empty;
  store.set('circleSeen',seen);enter.textContent=w.mine;
  toApp({t:'mineSeen',counts})
 }
 let topicOpen=false;
 function theme(t){
  const state=words(),wrap=$('#galTheme'), active=gal.th===t.id;
  if(gal.th&&!active&&gal.th!==state.prior)gal.th='';
  const end=new Date(t.to+'T00:00:00Z');
  const label=wrap.querySelector('small');
  if(label){
   const when=end.toLocaleDateString(lang,{month:'short',day:'numeric',timeZone:'UTC'});
   label.textContent=label.textContent.replace(/\d{1,2}\/\d{1,2}/,()=>when)
  }
  const only=$('#thOnly');only.setAttribute('aria-pressed',String(active));
  const filter=id=>{
   gal.focus=null;gal.th=gal.th===id?'':id;topicOpen=true;reload();
   $(id===t.id?'#thOnly':'#thPrior')?.focus({preventScroll:true})
  };
  only.onclick=()=>filter(t.id);
  if(state.prior){
   const prior=btn(w.previous,()=>filter(state.prior),'t');
   prior.id='thPrior';prior.setAttribute('aria-pressed',String(gal.th===state.prior));wrap.append(prior)
  }
  if(ownIds().some(id=>(receipts.get(id)||store.get('mine_'+id,null))?.th===t.id))wrap.querySelector('div').append(make('strong',w.joined));
  const join=$('#thJoin'),title=wrap.querySelector('b'),info=make('div'),fold=btn(title.textContent);
  fold.id='foldTopic';info.id='topicInfo';const filters=make('div');filters.id='topicFilter';
  fold.setAttribute('aria-controls',info.id+' '+filters.id);
  const sync=()=>{
    info.hidden=!topicOpen;
    fold.setAttribute('aria-expanded',String(topicOpen));
    filters.hidden=!topicOpen&&!gal.th
  };
  fold.onclick=()=>{topicOpen=!topicOpen;sync()};
  // 題名と参加ボタンは常時残す。詳細には期間・ヒント・絞り込みだけを入れる。
  title.remove();
  for(const n of Array.from(wrap.children))if(n!==join)(n.matches('button')?filters:info).append(n);
  wrap.prepend(fold);wrap.append(info,filters);sync();
 }
 if(inApp){
  addEventListener('message',e=>{
   if(e.source!==parent||e.data?.src!=='app'||e.data.t!=='friendIds')return;
   addIds(e.data.ids);
   appSeen=e.data.seen||{};
   // 受付の返送はアプリが渡した専用の通信口だけ。保存済みの番号を親へ送り返さない。
   if(e.ports[0]&&['null','file://','https://local.test'].includes(e.origin)){
     appPort=e.ports[0];linked=e.data.meetCard===1;
     appPort.onmessage=reply=>{
      const data=reply.data;
      if(data?.t==='meetLevel')jobs.get(data.request)?.(data.level)
     }
   }
   if(Array.isArray(e.data.receipts))for(const pair of e.data.receipts.slice(-300)){
    if(!Array.isArray(pair))continue;
    const [id,r]=pair;
    if(valid(id)&&/^[a-f0-9]{32}$/.test(r?.rid)&&/^[a-z0-9]{12,32}$/.test(r?.a)){
     receipts.set(id,r);mine.add(id)
    }
   }
   for(const id of mine){renderLike(id);$('.gi[data-id="'+id+'"] .frPlay')?.remove()}
   if(linked)for(const id of nodes.keys())markKnown(id);
   if(e.data.unread)enter.textContent=w.mine+'  ·  '+w.fresh;
   if(e.data.open)inbox()
  });
  toApp({t:'friendsReady'})
 }
 return {like,viewer,welcome,cards,remember,theme,clearPlay,visible:x=>valid(x.id)&&!gone.has(x.id)}
};

})();
