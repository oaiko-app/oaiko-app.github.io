// 順番は共有済みのリンクに使うので固定。巣・食べ物・探検の各4タイプ。
const types = [
  ['nest','kinkuma','03_sleep'], ['wash','pearl','10_groom'],
  ['hello','longhair','08_welcome'], ['dig','robo','22_dig'],
  ['nap','campbell','25_doze'], ['stash','djungarian','05_cheeks'],
  ['seed','kinkuma','04_eat'], ['catch','pearl','16_catch'],
  ['flat','longhair','14_flatten'], ['tilt','campbell','20_kashige'],
  ['nose','djungarian','13_sniff'], ['run','robo','06_wheel']
];
// 場所、最初の姿、足元の小物、答えごとの姿と動き。選択肢の順は判定と共通。
const scenes = [
  ['theme_hokuo_nowheel','wear_bedhead','bell',      ['03_sleep','25_doze','12_stretch'], ['rest','nod','spring']],
  ['bakery','20_kashige','chou',                     ['14_flatten','13_sniff','19_lookup'],['rest','sniff','spring']],
  ['umi','wear_backpack','shell',                    ['10_groom','05_cheeks','18_turn'],   ['nod','spring','turn']],
  ['engawa','s_hako','ribbon',                       ['17_back','15_alert','08_welcome'],  ['rest','sniff','spring']],
  ['park','p_hug','acorn',                           ['09_lazy','04_eat','19_lookup'],     ['rest','nod','sniff']],
  ['theme_wa_nowheel','p_peek','mikan',               ['08_welcome','23_stuff','18_turn'],  ['spring','nod','turn']],
  ['room_s3_nowheel_eve','pj_pillow','yarn',         ['03_sleep','20_kashige','06_wheel'],['rest','turn','spring']]
];
const places = ['room_nowheel','ajisai','engawa','ochiba','theme_cafe_nowheel','inaho',
  'nanohana','bakery','umi','sakura','park','room_s3_nowheel_eve'];

function classify(answers) {
  const likes = [1,2,4,5].map(i => answers[i]);
  const votes = [0,1,2].map(x => likes.filter(v => x === v).length);
  // 同票のときだけ、最初に選んだ方を優先する。
  const theme = likes.find(x => votes[x] === Math.max(...votes));
  const pace = answers[0] + answers[3] + answers[6];
  return theme * 4 + [0,0,1,2,3,3,3][pace];
}
const buddy = [11,6,5,8,10,2,1,9,3,7,4,0];
// のんびり、こだわり、おもてなし、没頭、行動、観察。送り手と受け手で同じ文になる。
const interests=[0,1,2,3,0,2,1,4,5,5,4,3];
function pairKey(a,b){
  const left=interests[a],right=interests[b];
  return 'duo'+Math.min(left,right)+Math.max(left,right);
}
if (typeof module !== 'undefined') module.exports = {types, scenes, places, classify, buddy, pairKey};

'use strict';
const w=JSON.parse(document.body.dataset.words);
const root='/shindan/files/';
const byId=id=>document.getElementById(id);
let ham=/** @type {HTMLImageElement} */(byId('ham'));
const heading=document.querySelector('h1'), body=byId('body');
const lang=document.documentElement.lang;
const friend=types.findIndex(([code])=>code===new URLSearchParams(location.search).get('r'));
const answers=[];
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let busy=false;
function add(tag,text,parent=body,cls=''){
  const el=document.createElement(tag);
  el.className=cls;
  el.textContent=text;
  parent.append(el);
  return el;
}
function control(label,action,cls='',parent=body){
  const el=add(typeof action==='string'?'a':'button',label,parent,cls);
  if(typeof action==='string') el.href=action;
  else el.onclick=()=>{if(!busy) action(el)};
  return el;
}
// どの答えでも同じ順で、次の場所と結果の候補を少しずつ読む。
const pictures=new Map([['sit',ham]]);
function pictureFor(name){
  if(!pictures.has(name)){
    const im=new Image();
    im.alt='';
    im.src=root+name+'.webp';
    pictures.set(name,im);
  }
  return pictures.get(name);
}
function preload(i){
  if(i+1<scenes.length){
    const [place,animal,item]=scenes[i+1];
    for(const name of ['bg_'+place,animal,item]) pictureFor(name);
  }
  for(const n of [2*i,2*i+1]){
    if(n<types.length){
      pictureFor('bg_'+places[n]);
      pictureFor('r'+n);
    }
  }
}
function pose(name,motion=''){
  const next=pictureFor(name);
  if(ham!==next){
    next.id='ham';
    ham.replaceWith(next);
    ham=next;
  }
  ham.className=motion;
}
function screen(kind,title,label,picture,place,item){
  document.body.className=kind;
  const scene=byId('scene');
  const bg=pictureFor('bg_'+place);
  bg.id='landscape';
  if(bg!==scene.firstChild){
    byId('landscape')?.remove();
    scene.prepend(bg);
  }
  byId('prop').replaceChildren(...(item?[pictureFor(item)]:[]));
  pose(picture);
  body.replaceChildren();
  heading.replaceChildren();
  if(label) add('span',label,heading);
  heading.append(title);
  heading.focus({preventScroll:true});
  scrollTo(0,0);
}
function start(){
  answers.length=0;
  if(friend<0) screen('intro',lang==='ja'?w.poster.replace('|','\n').replace('|',''):w.title,'','sit',places[0]);
  else{
    screen('intro',w['name'+friend],w.friend,'r'+friend,places[friend]);
    add('p',w['desc'+friend]);
    add('h2',w.ask);
  }
  control(w.start,question,'primary');
}
function question(){
  const i=answers.length;
  const [place,animal,item,replies,motions]=scenes[i];
  const title=lang==='ja'?w['q'+i].replace('寝る前に','寝る前に\n').replace('予定のない日。','予定のない日。\n'):w['q'+i];
  screen('quiz',title,(i+1)+' / 7',animal,place,item);
  document.body.dataset.step=String(i);
  for(const reply of replies) pictureFor(reply);
  preload(i);
  for(let j=0;j<3;j++){
    control(w['q'+i+j],el=>{
      busy=true;
      el.classList.add('picked');
      pose(replies[j],motions[j]);
      setTimeout(()=>{
        answers.push(j);
        busy=false;
        if(answers.length===scenes.length) result(classify(answers));
        else question();
      },reduce.matches?120:700);
    },'choice');
  }
  control(w.back,()=>{if(answers.length){answers.pop();question()}else start()},'back');
}

function storeLink(){
  let jp=false;
  try{
    jp=lang==='ja' && new Intl.Locale(navigator.language).region==='JP'
      && Intl.DateTimeFormat().resolvedOptions().timeZone==='Asia/Tokyo';
  }catch{ /* 地域を確認できなければ、選択画面を使う。 */ }
  return jp?'https://apps.apple.com/jp/app/id6836835986':'/store/?lang='+lang;
}
function result(i){
  const [code,breed]=types[i],name=w['name'+i],rest=w['pause'+i];
  screen('result',name,w.you,'r'+i,places[i]);
  add('p',w['desc'+i],body,'lead');
  let duo='';
  if(friend>=0){
    add('h2',w.pair);
    const line=w[pairKey(i,friend)];
    duo=name+' × '+w['name'+friend]+'\n'+line;
    add('strong',name+' × '+w['name'+friend]);
    add('p',line);
  }
  add('h2',w.familiar);
  const ul=add('ul',''),offset=Math.floor(i/4)*2;
  for(const trait of [w['trait'+i],w['habit'+offset],w['habit'+(offset+1)]]) add('li',trait,ul);
  const mate=add('div','',body,'mate');
  const small=pictureFor('r'+buddy[i]);
  small.removeAttribute('id');
  mate.append(small);
  const caption=add('div','',mate);
  add('h2',w.best,caption);
  add('p',w['name'+buddy[i]],caption);
  add('h2',w.rest);
  add('p',rest);
  const url=document.querySelector('[rel=canonical]').getAttribute('href')+'?r='+code;
  const text=(duo||w.me+' '+name+'\n'+w['desc'+i])+'\n'+w.ask+' #おあいこ #ハムスター';
  const actions=add('div','',body,'actions');
  const fileName='oaiko-'+code+'.png';
  const picture=card(i).catch(()=>null);
  async function invite(el){
    if(navigator.share){
      try{await navigator.share({url});return}
      catch(e){if(e.name==='AbortError')return}
    }
    try{await navigator.clipboard.writeText(url);el.textContent=w.copied}
    catch{
      const field=actions.querySelector('input')||add('input','',actions);
      field.readOnly=true;
      field.value=url;
      field.setAttribute('aria-label',w.copy);
      field.select();
    }
  }
  control(w.copy,invite,'primary',actions).setAttribute('aria-live','polite');
  function save(blob){
    const a=document.createElement('a');
    a.href=URL.createObjectURL(blob);
    a.download=fileName;
    a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),60000);
  }
  control(w.save,async()=>save(await picture||await card(i)),'save',actions);
  if(navigator.share) control(w.share,async()=>{
    const blob=await picture||await card(i);
    const files=[new File([blob],fileName,{type:'image/png'})];
    try{
      if(navigator.canShare?.({files})) await navigator.share({files,text,url});
      else save(blob);
    }catch(e){if(e.name!=='AbortError') save(blob)}
  },'minor',actions);
  control(w.tweet,'https://twitter.com/intent/tweet?'+new URLSearchParams({text,url}),'minor',actions);
  control(w.pet,'/nade/#visit-'+breed,'pet');
  if(/iPhone/i.test(navigator.userAgent)) control(w.app,storeLink());
  control(w.again,start);
}

// ブラウザの文字組みを使い、タイ語の単語・結合文字・右から左の文字を途中で切らない。
async function card(i,og=false){
  const load=async name=>{
    const im=pictureFor(name);
    await im.decode();
    return im;
  };
  const [room,pet]=await Promise.all([load('bg_'+places[og?0:i]),load(og?'sit':'r'+i),document.fonts.ready]);
  const c=document.createElement('canvas'),g=c.getContext('2d');
  c.width=og?1200:1080;c.height=og?630:1350;
  g.fillStyle='#fffaed';g.fillRect(0,0,c.width,c.height);
  const side=og?630:1080, floor=og?552:673, center=og?315:540;
  g.save();
  g.beginPath();g.rect(0,0,side,og?630:712);g.clip();
  g.drawImage(room,0,og?265:304,640,og?640:422,0,0,side,og?630:712);
  const scale=Math.min((og?460:920)/pet.naturalWidth,(og?400:619)/pet.naturalHeight);
  const pw=scale*pet.naturalWidth,ph=scale*pet.naturalHeight;
  g.filter='blur(16px)';g.fillStyle='#532708a8';
  g.beginPath();g.ellipse(center,floor-6,pw*.44,25,0,0,Math.PI*2);g.fill();
  g.filter='none';g.drawImage(pet,center-pw/2,floor-ph,pw,ph);g.restore();
  g.textAlign='center';g.textBaseline='middle';g.direction=document.documentElement.dir==='rtl'?'rtl':'ltr';
  function print(text,y,size,width,lines,bold=true){
    const parts=Intl.Segmenter?Array.from(new Intl.Segmenter(lang,{granularity:'word'}).segment(text),x=>x.segment):Array.from(text);
    let rows;
    for(;;size-=2){
      g.font=(bold?'700 ':'400 ')+size+'px '+(lang==='ja'&&bold?'Zen,':'')+'system-ui,sans-serif';
      rows=[''];
      for(const part of parts){
        if(rows.at(-1)&&g.measureText(rows.at(-1)+part).width>width&&!/^[。、！？?!., ]+$/.test(part))rows.push('');
        rows[rows.length-1]+=part;
      }
      if((rows.length<=lines&&rows.every(line=>g.measureText(line).width<=width))||size<=32)break;
    }
    g.fillStyle=bold?'#482c1d':'#714329';
    rows.forEach((line,n)=>g.fillText(line.trim(),og?915:540,y+(n-(rows.length-1)/2)*size*1.32,width));
  }
  if(og){
    const lines=w.poster.split('|');
    lines.forEach((line,n)=>print(line,275+(n-(lines.length-1)/2)*96,68,504,1));
    print('Oaiko',496,44,500,1,false);
  }else{
    print(w['name'+i],801,108,1010,1);
    print(w['desc'+i],955,56,978,2,false);
    print(w.rest,1084,46,950,1);
    print(w['pause'+i],1191,52,972,2,false);
    g.direction='ltr';
    print('oaiko-hamu.com/'+(lang==='ja'?'shindan':'which-hamster'),1300,40,980,1,false);
  }
  return new Promise(resolve=>c.toBlob(resolve,og?'image/jpeg':'image/png',.92));
}
start();
