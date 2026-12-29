'use strict';
// 投稿やユーザー照合はせず、このタブの中だけで同じしぐさを再現する。
(()=>{
  const $=s=>document.querySelector(s),kit=window.oaikoBreak,lang=document.documentElement.lang;
  const {frames,dwarf,words}=JSON.parse($('#start').textContent);
  const w={...kit?.text(lang),...words};
  const dialog=$('dialog'),surface=$('#scene'),touch=$('#touch'),call=$('.call'),loading=$('.loader');
  const title=$('h1'),guide=$('#guide'),go=$('#go'),again=$('#again'),give=$('#give'),caption=$('#caption');
  const choices=[...document.querySelectorAll('.choices button')];
  const live=matchMedia('(prefers-reduced-motion: reduce)');
  const photo=$('#postcard'),copy=$('#copy'),download=$('#download'),picture=$('#picture'),status=$('#status');
  const petPath=$('#pet').getAttribute('href');
  const primary=['kinkuma','djungarian','robo','campbell','longhair','pearl'];
  const source='/nade/post/',cache=new Map();
  const stage=document.createElement('canvas');stage.width=900;stage.height=1500;
  const brush=stage.getContext('2d',{alpha:false});
  const screen=surface.getContext('2d',{alpha:false});
  let token=0,session=0,loadingTimer=0,pressTimer=0,photoURL='',playback=0,fixFocus=false;
  let breed='kinkuma',mode=0,phase='loading',ready=false,still='',elapsed=0,previous=0,look=false;
  let room,pet,parts,sentFile,activePointer=null,pending=false;
  if(!kit){
    loading.textContent=w.offline;
    go.disabled=false;go.textContent=w.retry;go.onclick=()=>location.reload();
    return
  }

  function asset(url){
    if(cache.has(url))return cache.get(url);
    const result=new Promise((resolve,reject)=>{
      const image=new Image();
      const failed=()=>{clearTimeout(timer);reject(new Error('絵を読み込めませんでした'))};
      const timer=setTimeout(failed,13000);
      image.onload=()=>{clearTimeout(timer);resolve(image)};
      image.onerror=failed;
      image.src=url
    });
    cache.set(url,result);
    result.catch(()=>{if(cache.get(url)===result)cache.delete(url)});
    return result
  }

  // 色違いのシートの輪郭は一度だけ測る。原画の縦横比と足元を保つ。
  function measure(image){
    const scale=Math.max(1,image.naturalWidth/1620);
    const probe=document.createElement('canvas');
    const width=probe.width=Math.round(image.naturalWidth/scale);
    const height=probe.height=Math.round(image.naturalHeight/scale);
    const c=probe.getContext('2d');c.drawImage(image,0,0,width,height);
    const pixels=c.getImageData(0,0,width,height).data;
    probe.width=probe.height=0;
    const rows='away bath carry curl eat exit peek pivot rest roll side take turn walk wash'.split(' ');
    const data={};
    for(const [key,[l,t,r,b]] of Object.entries(frames)){
      const cell=rows.indexOf(key.slice(0,-1))*4+Number(key.slice(-1));
      const col=cell%10,row=Math.floor(cell/10);
      const x0=Math.round(width*col/10),x1=Math.round(width*(col+1)/10);
      const y0=Math.round(height*row/6),y1=Math.round(height*(row+1)/6);
      let left=x1,top=y1,right=x0,bottom=y0;
      for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){
        if(pixels[4*(y*width+x)+3]<128)continue;
        if(x<left)left=x;if(y<top)top=y;if(x>=right)right=x+1;if(y>=bottom)bottom=y+1
      }
      if(right-left<40||bottom-top<35||left<=x0||right>=x1||top<=y0||bottom>=y1)throw Error('しぐさの輪郭');
      const unit=Math.sqrt((r-l)*(b-t)/((right-left)*(bottom-top)))/scale;
      const a=Math.max(x0,left-4),d=Math.max(y0,top-4);
      const src=[a*scale,d*scale,(Math.min(right+4,x1)-a)*scale,(Math.min(bottom+4,y1)-d)*scale];
      data[key]={src,unit,x:((left+right)/2-a)*scale,foot:(bottom-d)*scale}
    }
    return data
  }

  function paint(key,post=false){
    if(!post&&still===key)return;
    const [left,,right,bottom]=frames[key];
    const factor=({rest0:.77,rest1:.74,rest2:.735,rest3:.738,curl0:.72,curl1:.72,curl2:.7,curl3:.68})[key]||(key.startsWith('eat')?.81:.79);
    const scale=(dwarf.includes(breed)?.86:1)*690/640*(1-.4*.14)*factor;
    const y=1500*(.675-.17*.14),x=450;
    brush.drawImage(room,0,0,900,1500);
    kit.floor(brush,x,y,scale*(right-left));
    brush.save();brush.translate(x,y);
    if(parts){
      const {src,unit,x:cx,foot}=parts[key];
      brush.scale(unit*scale,unit*scale);
      brush.drawImage(pet,...src,-cx,-foot,src[2],src[3])
    }else{
      brush.scale(scale,scale);brush.drawImage(pet[key],-(left+right)/2,-bottom)
    }
    brush.restore();
    if(post)return;
    screen.drawImage(stage,0,324,900,900,0,0,900,900);
    still=key
  }

  function lines(node){
    if(lang!=='ja')return;
    const phrases=node.textContent.split(/(?<=。)/);
    if(phrases.length<2)return;
    node.textContent='';
    for(const phrase of phrases){
      const span=document.createElement('span');span.className='jp-line';span.textContent=phrase;node.append(span)
    }
  }
  function fit(){
    if(phase!=='idle'&&phase!=='loading')return;
    const frame=$('.photo');
    const reserved=go.getBoundingClientRect().bottom+scrollY-frame.offsetHeight+14;
    frame.style.setProperty('--fit',Math.max(144,Math.floor(innerHeight-reserved))+'px')
  }
  document.querySelectorAll('.actions p').forEach(lines);
  function state(next){
    phase=next;
    const playing=phase==='play',done=phase==='done',waiting=phase==='loading',error=phase==='error';
    const word=kit.moves[mode];
    caption.setAttribute('aria-busy',String(waiting));
    choices.forEach((b,i)=>{
      b.setAttribute('aria-pressed',String(i===mode));
      b.disabled=waiting
    });
    title.textContent=error?w.offline:done?(look?w.watchEnd:w[word+'End']):playing?w[word+'Move']:mode===0?w.take:w[word+'Intro'];
    guide.textContent=error?'':done?kit.message(lang,mode):playing?w.watchHint:w[word+'Hint'];
    lines(guide);
    go.hidden=done;go.disabled=waiting;
    go.textContent=error?w.retry:playing?w.stopHere:[w.sipDone,w.handGo,w.napGo][mode];
    give.hidden=!done;give.disabled=done;
    again.disabled=waiting;again.hidden=error||playing;again.textContent=done?w.again:w.justWatch;
    touch.disabled=waiting||error;
    touch.setAttribute('aria-label',waiting?w.load:playing?w.stopHere:done?w[word+'Bubble']+' · '+w.again:mode?w[word+'Go']:w.justWatch);
    call.hidden=!done;call.textContent=done?w[word+'Bubble']:'';
    loading.hidden=!waiting;
    touch.setAttribute('aria-busy',String(waiting));
    const supported=primary.includes(breed);
    $('#pet').href=petPath+(supported?'#visit-'+breed:'');
    fit()
  }

  function stop(){
    if(playback)cancelAnimationFrame(playback);
    playback=0;previous=0;activePointer=null;
    clearTimeout(pressTimer);clearTimeout(loadingTimer)
  }
  function clearGift(){
    session++;sentFile=null;pending=false;
    if(photoURL)URL.revokeObjectURL(photoURL);
    photoURL='';download.removeAttribute('href');download.hidden=true;picture.hidden=true;
    photo.width=photo.height=0
  }
  function hideGift(){
    if(dialog.open)dialog.close();
    clearGift()
  }
  const ends=[5,3.5,5.6];
  function at(t){
    if(!mode){
      const n=[.4,.84,1.14,1.48,1.96,2.48,2.75,3.05,3.48,3.62,3.77,5].findIndex(end=>t*.82<end);
      return t>=4.65?'peek3':'eat'+[0,1,2,1,0,1,2,1,0,1,2,3][n]
    }
    if(mode===1&&t>2.55)return 'rest3';
    const n=[.65,1,1.32,1.62,2.1,2.8,3.15,3.52,3.84,Infinity].findIndex(end=>t*(mode===1?.88:.92)<end);
    return ['peek1','peek2','rest0','rest1','rest2','rest3','curl0','curl1','curl2','curl3'][n]
  }
  function finish(){
    if(phase!=='play')return;
    stop();
    const focus=document.activeElement===go||fixFocus;
    fixFocus=false;
    paint(live.matches?kit.poses[mode]:at(ends[mode]));state('done');
    // 完了の瞬間に同じ場所を連打しても、共有先は開かない。
    pressTimer=setTimeout(()=>{if(phase==='done'){
      give.disabled=false;
      if(focus&&document.activeElement===document.body)give.focus({preventScroll:true})
    }},480)
  }
  function tick(now){
    playback=0;
    if(phase!=='play'||document.hidden)return;
    if(previous)elapsed+=Math.min(100,now-previous)/1000;
    previous=now;
    if(elapsed>=ends[mode]||live.matches)return finish();
    paint(at(elapsed));playback=requestAnimationFrame(tick)
  }
  function play(watch){
    if(phase!=='idle'||!ready)return;
    stop();look=watch;elapsed=0;fixFocus=document.activeElement===again;
    state('play');
    if(live.matches)finish();else playback=requestAnimationFrame(tick)
  }
  function change(modeIndex,update=false){
    stop();fixFocus=false;look=false;elapsed=0;
    mode=modeIndex;
    if(update){
      try{history.replaceState(null,'',new URL(kit.url(breed,mode)).hash)}catch{}
    }
    if(ready&&!hasFrames(mode))return fetchScene(false,mode);
    if(ready){paint('peek1');state('idle')}
  }
  // 最初は開いたしぐさの絵だけを読む。ほかは選んだときに追加する。
  function posesFor(i){
    return !i?['peek1','peek3','eat0','eat1','eat2','eat3']:
      Object.keys(frames).filter(k=>k==='peek1'||k==='peek2'||k.startsWith('rest')||(i===2&&k.startsWith('curl')))
  }
  const hasFrames=i=>!!parts||!!pet&&posesFor(i).every(key=>!!pet[key]);
  async function fetchScene(retry=false,select){
    const mine=++token;
    stop();hideGift();
    const chosen=kit.decode(location.hash);
    if(!chosen&&location.hash){
      try{history.replaceState(null,'',location.pathname)}catch{}
    }
    const next=chosen?.breed||'kinkuma';
    const which=select??chosen?.mode??0;
    if(!retry&&breed===next&&ready&&hasFrames(which)){change(which);return}
    const keep=!retry&&breed===next&&!!pet&&!!room&&!!pet.peek1;
    ready=false;still='';mode=which;breed=next;state('loading');
    if(!keep){screen.clearRect(0,0,900,900);pet={};parts=null}
    if(retry)cache.clear();
    for(const key of cache.keys())if(key.includes('life-breeds/')&&!key.endsWith('/'+breed+'.webp'))cache.delete(key);
    try{
      const golden=breed==='kinkuma',path=source+'life/';
      const [bg,first]=await Promise.all([asset('/pause/room.webp'),asset(golden?path+'peek1.webp':source+'life-breeds/'+breed+'.webp')]);
      if(mine!==token)return;
      room=bg;
      if(golden)pet.peek1=first;
      else{pet=first;parts=measure(first)}
      paint('peek1');
      if(golden){
        const keys=posesFor(mode).filter(key=>!pet[key]);
        const batch=await Promise.all(keys.map(key=>asset(path+key+'.webp')));
        if(mine!==token)return;
        keys.forEach((key,i)=>pet[key]=batch[i])
      }
      ready=true;change(mode)
    }catch{if(mine===token)state('error')}
  }
  go.onclick=()=>phase==='error'?fetchScene(true,mode):phase==='play'?finish():play(false);
  again.onclick=()=>{
    if(phase==='done'){change(mode);return}
    play(true)
  };
  choices.forEach((b,i)=>{b.onclick=()=>{
    if(phase==='error'){
      try{history.replaceState(null,'',new URL(kit.url(breed,i)).hash)}catch{}
      return fetchScene(true,i)
    }
    change(i,true);
    if(surface.getBoundingClientRect().top<0)touch.scrollIntoView({block:'center'})
  }});
  touch.onpointerdown=e=>{
    if(e.isPrimary&&phase==='idle'&&mode===1&&e.button===0){
      paint('peek2');touch.setAttribute('aria-label',w.hold+' '+w.handGo);call.textContent=w.hold;call.hidden=false;activePointer=e.pointerId
    }
  };
  touch.onpointerup=touch.onpointercancel=touch.onpointerleave=e=>{
    if(activePointer===e.pointerId&&phase==='idle'){
      activePointer=null;touch.setAttribute('aria-label',w.handGo);paint('peek1');call.hidden=true
    }
  };
  touch.onclick=()=>{
    if(phase==='play')finish();
    else if(phase==='done')change(mode);
    else play(mode===0)
  };
  document.addEventListener('visibilitychange',()=>{
    previous=0;
    if(!document.hidden&&phase==='play'&&!playback)playback=requestAnimationFrame(tick)
  });
  live.addEventListener('change',()=>{if(live.matches&&phase==='play')finish()});
  $('#lang').onchange=e=>{
    const code=e.target.value;
    if([...e.target.options].some(o=>o.value===code)){
      location.assign('/pause/'+code+'/'+new URL(kit.url(breed,mode)).hash)
    }
  };
  window.addEventListener('hashchange',()=>fetchScene());
  window.addEventListener('resize',fit);
  document.fonts.ready.then(fit);
  // 文字サイズだけ変えた場合も、写真の余白から先に譲る。
  const layout=new ResizeObserver(()=>requestAnimationFrame(fit));
  layout.observe(caption);layout.observe($('.line'));
  $('#discover').onclick=event=>{
    const store=$('#oaiko-store');
    if(store.childElementCount){
      event.preventDefault();
      store.focus({preventScroll:true});store.scrollIntoView({block:'start'})
    }
  };
  window.addEventListener('pagehide',()=>{if(dialog.open)hideGift()});
  window.addEventListener('pageshow',()=>{$('#lang').value=lang});

  // 写真の生成やリンクの見本を見た段階では、外部に送信しない。
  const link=()=>kit.url(breed,mode);
  function manual(){
    status.textContent=w.manual;
    const url=$('#url');
    url.value=link();url.hidden=false;
    url.focus();url.select();url.setSelectionRange(0,url.value.length)
  }
  async function send(image){
    if(pending||!dialog.open||!ready||!navigator.share||image&&!sentFile)return;
    const mine=session;
    pending=true;
    try{
      if(image)await navigator.share({files:[sentFile]});
      else await navigator.share({url:link(),text:w.invite})
    }catch(e){
      if(e.name!=='AbortError'&&session===mine&&dialog.open){
        if(!image)manual();
        else{picture.hidden=true;download.focus()}
      }
    }finally{if(session===mine)pending=false}
  }
  copy.onclick=async()=>{
    if(!dialog.open||pending)return;
    const mine=session;
    try{
      await navigator.clipboard.writeText(link());
      if(session===mine&&dialog.open){status.textContent=w.copied;$('#url').hidden=true}
    }catch{if(session===mine&&dialog.open)manual()}
  };
  $('#share').onclick=()=>send(false);
  picture.onclick=()=>send(true);
  give.onclick=()=>{
    if(dialog.open||phase!=='done'||give.disabled)return;
    clearGift();const mine=session;
    status.textContent='';$('#url').value='';$('#url').hidden=true;
    $('#share').hidden=typeof navigator.share!=='function';
    photo.hidden=false;photo.setAttribute('aria-label',kit.message(lang,mode)+' '+w[kit.moves[mode]+'Move']);
    try{
      paint(kit.poses[mode],true);kit.card(photo,stage,lang,mode);
      photo.toBlob(blob=>{
        if(!blob||!dialog.open||mine!==session)return;
        if(URL.createObjectURL){
          photoURL=URL.createObjectURL(blob);download.href=photoURL;download.hidden=false
        }
        try{
          const file=new File([blob],'oaiko.png',{type:'image/png'});
          if(navigator.share&&navigator.canShare?.({files:[file]})){
            sentFile=file;picture.hidden=false
          }
        }catch{}
      },'image/png')
    }catch{photo.hidden=true}
    dialog.showModal();dialog.scrollTop=0;$('#close').focus({preventScroll:true})
  };
  $('#close').onclick=hideGift;
  dialog.oncancel=()=>clearGift();
  dialog.onclose=()=>{
    if(dialog.open)return;
    clearGift();if(!give.hidden)give.focus({preventScroll:true})
  };
  fetchScene()
})();
