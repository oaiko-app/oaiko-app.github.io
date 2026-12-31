'use strict';
// 節分の企画「ハムに、豆まき」。公開サイト（/mamemaki/）とアプリの日本語表示で共用する。
// 鬼のつもりのハムに豆を投げると、逃げずに、ぜんぶほおぶくろへしまう。豆は2月3日で23つぶ。
// 絵は、もとからある素材だけを使う。結果の画像と文に、名前・記録・端末の情報は入れない。
window.oaikoMamemaki=(()=>{
const BREEDS='kinkuma djungarian robo campbell longhair pearl normal cream black panda satin'.split(' ');
const NAMES=['キンクマ','ジャンガリアン','ロボロフスキー','キャンベル','長毛','パールホワイト','ノーマル','クリーム','ブラック','パンダ','サテン'];
const SHOWN=6; // 選べるのは前の6品種。あとの5品種は、前から飼っている人の子だけ
const ALL=23,SITE='https://oaiko-hamu.com/';
const RED='#c7392b',INK='#41261a',FACE='"Oaiko Mame","Kaisei Decol","Hiragino Mincho ProN","Yu Mincho",serif';
// しまった数で、姿とことばが変わる
const POSE=n=>n<1?'wear_oni':n<5?'01_stand':n<14?'05_cheeks':'s_paan';
const GROW=n=>n<5?1:n<14?1.07+(n-5)*.013:.93+(n-14)*.017;
// 口の位置（姿の枠に対する割合）。豆は、ここへ入る
const MOUTH={wear_oni:[.68,.43],'01_stand':[.66,.36],'05_cheeks':[.53,.43],s_paan:[.53,.4]};
const SAY={1:'鬼は、やめました',3:'豆は、ほおぶくろへ',5:'まだ、はいります',7:'長く押すと、ひとつかみ',9:'もう、かたほうにも',11:'半分、しまいました',14:'ちょっと、ふくらみました',17:'まだ、いけるそうです',20:'もごもご、言っています',22:'さいごの、ひとつぶ'};
/* ---------- 投げかたで決まる、今年の福。どれも、いい福 ---------- */
const LUCK={
 yasumi:['ひとやすみの福','とちゅうで、ひと休みしました。','休んでいるあいだも、福は待っています。'],
 dossari:['どっさりの福','ひとつかみずつ、ごうかいに。','来るときは、まとめて来ます。'],
 osusowake:['おすそわけの福','足もとにも、たくさんまきました。','となりの人まで、ちょっとうれしい年。'],
 kimagure:['きまぐれの福','はやかったり、とまったり。','気が向いた日に、いいことがあります。'],
 ikioi:['いきおいの福','考えるより先に、投げていました。','今年は、はじめの一歩が早い年。'],
 kokozo:['ここぞの福','ねらって、ためて、えいっ。','ここぞという日に、ちゃんと来ます。'],
 massugu:['まっすぐの福','ぜんぶ、口もとへ届きました。','まっすぐな人に、まっすぐ来ます。'],
 ponpon:['ぽんぽんの福','とまらない、かろやかな投げかた。','小さいいいことが、つづけて来ます。'],
 sotto:['そっとの福','ひとつぶずつ、手わたしのように。','いいことは、音を立てずに来ます。']
};
function luck(log,fallen){ // log：[{t 投げた時刻, n つかんだ数, power 0〜1, flick}]
 const gaps=log.slice(1).map((x,i)=>x.t-log[i].t),mid=[...gaps].sort((a,b)=>a-b)[gaps.length>>1]||600;
 const strong=log.reduce((a,x)=>a+x.power,0)/Math.max(1,log.length);
 if(gaps.some(g=>g>=7000))return 'yasumi';
 if(log.filter(x=>x.n>1).length>=3)return 'dossari';
 if(fallen>=6)return 'osusowake';
 if(gaps.length>5&&gaps.filter(g=>g>mid*2.3||g<mid*.42).length/gaps.length>.3)return 'kimagure';
 if(strong>.5)return mid<620?'ikioi':'kokozo';
 if(!fallen&&log.filter(x=>x.flick).length>=8)return 'massugu';
 return mid<620?'ponpon':'sotto'
}

/* ---------- 絵と書体 ---------- */
const canvas=(w,h)=>Object.assign(document.createElement('canvas'),{width:Math.round(w),height:Math.round(h)});
const cache=new Map();
function load(src){
 if(!cache.has(src)){const im=new Image();im.decoding='async';im.src=src;const p=im.decode?im.decode().then(()=>im):new Promise((y,n)=>{im.onload=()=>y(im);im.onerror=n});p.catch(()=>cache.delete(src));cache.set(src,p)}
 return cache.get(src)
}
let faceReady;
function font(src){
 if(!src)return Promise.resolve();
 if(!faceReady){const f=new FontFace('Oaiko Mame',`url(${src}) format("woff2")`);faceReady=f.load().then(()=>document.fonts.add(f)).catch(()=>{faceReady=null})}
 return Promise.race([faceReady,new Promise(r=>setTimeout(r,4000))])
}
// 豆の絵（mame.webp）には4つぶが並んでいる。重なっていない2つぶを、だ円で切り出して使う [中心x,中心y,長い半径,短い半径,かたむき]
const BEAN=[[141.5,93,36,27.2,.29],[97.9,130.2,38,26,-.23]];
function beans(im,size){ // size：長いほうの長さ（画素）。左右を返したものも作って4種類にする
 const k=im.naturalWidth/192;
 return BEAN.flatMap(([x,y,a,b,r])=>[1,-1].map(m=>{
  const s=size/(a*2),c=canvas(size+4,size+4),g=c.getContext('2d');
  g.imageSmoothingQuality='high';g.translate(c.width/2,c.height/2);g.scale(m,1);g.beginPath();g.ellipse(0,0,a*s,b*s,0,0,7);g.clip();g.rotate(-r);g.drawImage(im,-x*s,-y*s,im.naturalWidth/k*s,im.naturalHeight/k*s);return c
 }))
}
const shade=(g,x,y,w,h,a)=>{const q=g.createRadialGradient(0,0,0,0,0,w);q.addColorStop(0,`rgba(52,32,14,${a})`);q.addColorStop(.55,`rgba(52,32,14,${a*.42})`);q.addColorStop(1,'rgba(52,32,14,0)');g.save();g.translate(x,y);g.scale(1,h/w);g.fillStyle=q;g.fillRect(-w,-w,w*2,w*2);g.restore()};

const CSS=`
:host{display:block;color:${INK};--red:${RED};--line:#dcc9a6;--text:var(--body,"Hiragino Maru Gothic ProN","Zen Maru Gothic","Yu Gothic UI",sans-serif);font:16px/1.7 var(--text);-webkit-text-size-adjust:100%}
*{box-sizing:border-box}[hidden]{display:none!important}
.all{position:relative;min-height:100dvh;overflow:hidden;overflow:clip;background:linear-gradient(#d9e6ea,#d9cdb9 50%,#b09c80)}
.bg{position:absolute;inset:0;background-size:cover;background-position:50% 70%}
.bg::after{content:"";position:absolute;inset:0;background:linear-gradient(#fdf8ecf2 0,#fdf8ecc4 17%,#fdf8ec00 38%)}
.wrap{position:relative;margin:auto;max-width:480px;min-height:100dvh;padding:0 18px calc(14px + env(safe-area-inset-bottom));display:flex;flex-direction:column}
h1{font:400 27px/1.4 ${FACE};letter-spacing:.03em;margin:0;text-align:center}h1:focus{outline:0}
.top{display:flex;align-items:center;justify-content:space-between;min-height:54px;padding-top:env(safe-area-inset-top)}
.inapp .top{padding-top:0}
.top a,.top button{appearance:none;width:auto;border:0;background:transparent;color:inherit;font:700 16px/1.4 var(--text);padding:8px 4px;min-height:44px;text-decoration:none;display:flex;align-items:center;cursor:pointer}
.top a{font:400 20px/1.4 ${FACE};color:#9c3325}
.hint{align-self:center;margin:8px 0 0;padding:7px 20px;border-radius:999px;background:#fffaf0f0;box-shadow:0 3px 12px #3b1c1226;font:400 18px/1.6 ${FACE};letter-spacing:.03em;text-align:center;word-break:keep-all;overflow-wrap:anywhere}
:where(button,a.b){appearance:none;font:inherit;font-weight:700;color:inherit;border:1.5px solid var(--line);background:#fffaf0;border-radius:999px;min-height:48px;padding:9px 18px;cursor:pointer;text-align:center;text-decoration:none;display:block;width:100%;-webkit-tap-highlight-color:transparent}
button:focus-visible,a:focus-visible{outline:3px solid #2d5c50;outline-offset:3px}
button:active{transform:translateY(1px)}
.go{background:var(--red);border-color:var(--red);color:#fff8ea;font:400 19px/1.5 ${FACE};letter-spacing:.06em;min-height:56px;box-shadow:0 3px 0 #8c2820}
.go:active{box-shadow:0 1px 0 #8c2820}
.stack{display:grid;gap:11px;margin-top:18px}
.quiet{border-color:transparent;background:transparent;text-decoration:underline;text-underline-offset:5px;font-weight:600}
.two{display:grid;grid-template-columns:1fr 1fr;gap:10px}

/* 豆まきの場。大きさと位置は、下の size() が決める */
.field{position:relative;flex:1;min-height:350px;margin:0 -18px;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
.field>*{position:absolute;left:0;top:0;pointer-events:none}
.ham{transform-origin:50% 91.4%;will-change:transform}
.ham img{position:absolute;inset:0;width:100%;height:100%;opacity:0;transition:opacity .13s}
.ham img.on{opacity:1}
.masu{transform-origin:50% 84%}
.masu.call{animation:call 3s ease-in-out 1.4s infinite}
@keyframes call{0%,72%,100%{transform:none}78%{transform:rotate(-2.6deg)}84%{transform:rotate(2.4deg)}91%{transform:rotate(-1.2deg)}}
.beans{width:100%;height:100%}
.left{display:grid;place-items:center;align-content:center;width:74px;height:74px;border-radius:50%;background:#fffaf0f0;box-shadow:0 3px 12px #3b1c1226;font:400 14px/1.2 ${FACE};text-align:center}
.left b{display:block;font-weight:400;font-size:29px;line-height:1.05}
.field>.hit{inset:0;width:100%;height:100%;min-height:0;border:0;border-radius:0;padding:0;background:transparent;pointer-events:auto;touch-action:none;z-index:9}
.hit:active{transform:none}
.hit:focus-visible{outline-offset:-6px}

/* 結果 */
.done .bg::after{background:linear-gradient(#fdf8ecf0,#fdf8ecd0 40%,#fdf8ecb8)}
.got{display:block;width:min(100%,328px);aspect-ratio:4/5;margin:14px auto 0;border-radius:12px;box-shadow:0 10px 30px #3b1c1238;background:#efe4cf;animation:come .55s cubic-bezier(.2,.9,.3,1.06) both}
.sheet .got{width:auto;max-width:100%;max-height:46dvh;aspect-ratio:auto;-webkit-touch-callout:default;user-select:auto;-webkit-user-select:auto;animation:none}
@keyframes come{0%{opacity:0;transform:translateY(26px) scale(.95)}100%{opacity:1;transform:none}}
.note{font-size:14px;line-height:1.75;margin:16px 0 0;text-align:center;color:#3b2a20}
.gift{margin:16px 0 0;padding:16px 18px 18px;border-radius:22px;background:#fffaf0;text-align:center;box-shadow:0 3px 14px #3b1c121f}
.gift p{margin:0 0 12px;font:400 18px/1.6 ${FACE}}.gift p.ok{margin:0}
dialog{border:0;padding:0;margin:auto auto 0;width:min(100%,480px);max-width:none;max-height:92dvh;border-radius:26px 26px 0 0;background:#fdf6e7;color:inherit;overscroll-behavior:contain}
dialog::backdrop{background:#2d160dad}
.sheet{padding:22px 20px calc(18px + env(safe-area-inset-bottom))}
.sheet h2{font:400 23px/1.4 ${FACE};margin:0 0 4px;text-align:center}
.sheet p{margin:0;text-align:center;font-size:15px}
.kids{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:14px}
.kids button{position:relative;padding:0 0 9px;min-height:0;border-radius:18px;overflow:hidden;background:#fbeed6;font-size:14px;line-height:1.35}
.kids img{display:block;width:100%}
[aria-pressed=true]{border-color:var(--red);box-shadow:inset 0 0 0 1.5px var(--red);background:#fff!important}
.app{display:grid;grid-template-columns:64px 1fr;gap:2px 13px;align-items:center;margin-top:22px;padding:16px;border-radius:22px;background:#fffaf0}
.app img{width:64px;height:64px;align-self:center;object-fit:cover;grid-row:1/3;border-radius:18px;background:#f6dfb9}
.app b{font:400 18px/1.45 ${FACE}}
.app small{font-size:14px;line-height:1.5;color:#5d3f2c}
.app a{grid-column:1/3;margin-top:8px}
.app i{font-style:normal;display:inline-block}
@media (max-width:350px){h1{font-size:24px}.hint{font-size:17px;padding:6px 16px}.left{width:66px;height:66px}.left b{font-size:26px}}
@media (max-height:600px){.top{min-height:46px}.hint{margin-top:4px}.field{min-height:310px}}
@media (min-width:760px){.wrap{max-width:560px}.bg{left:calc(50% - 380px);right:auto;width:760px;background-position:50% 62%;-webkit-mask:linear-gradient(90deg,#0000,#000 16%,#000 84%,#0000);mask:linear-gradient(90deg,#0000,#000 16%,#000 84%,#0000)}}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-delay:0s!important;animation-iteration-count:1!important;transition-duration:.01ms!important}}
`;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
// ストアは、読む言葉とは別に、本人の地域で開く
function visitor(){
 let l;try{l=new Intl.Locale(navigator.language)}catch{}
 return {store:l?.language==='ja'&&l?.region==='JP'?'https://apps.apple.com/jp/app/id6836835986':'/store/?lang='+(l?.language==='ja'||!l?'ja':'en'),pet:b=>'/nade/'+(b<SHOWN?'#visit-'+BREEDS[b]:'')}
}

function open(host,o){
 // o：img(姿,品種)、deco{bg,mame,masu,font}、breed、native、close、gift（まだ受け取っていないときだけ。お礼の種を足す）、buzz、chime
 let root,live=null;const stop=new AbortController(),opt={signal:stop.signal},app=!!o.native;
 const ios=/iP(hone|ad|od)/.test(navigator.userAgent)||/Mac/.test(navigator.platform||'')&&navigator.maxTouchPoints>1;
 let turn=Math.max(0,BREEDS.indexOf(o.breed||'kinkuma')),gift=o.gift||null;
 const $=(s,r=root)=>r.querySelector(s),less=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
 const put=(html,cls)=>{live?.();live=null;root.innerHTML=`<style>${CSS}</style><div class="all ${cls||''} ${app?'inapp':''}"><div class="bg"></div>${html}</div>`;$('.bg').style.backgroundImage=`url("${o.deco.bg}")`;host.scrollTop=0;if(!app)scrollTo(0,0)};
 const topBar=other=>`<div class="top">${app?'<button type="button" id="bye">‹ もどる</button>':'<a href="/">おあいこ</a>'}${other&&!app?'<button type="button" id="who">ほかの子にする</button>':''}</div>`;
 const bye=()=>{const b=$('#bye');if(b)b.onclick=()=>o.close?.()};
 const buzz=ms=>{try{o.buzz?.(ms)}catch{}};
 function sheet(html){
  $('dialog')?.remove();const s=document.createElement('dialog');s.innerHTML=`<div class="sheet">${html}<div class="stack"><button type="button" class="quiet" id="shut">とじる</button></div></div>`;root.append(s);
  s.addEventListener('click',e=>{if(e.target===s)s.close()});s.addEventListener('close',()=>s.remove());s.showModal();$('#shut',s).onclick=()=>s.close();return s
 }

 /* ---------- 豆をまく ---------- */
 async function play(){
  put(`<div class="wrap">${topBar(true)}<h1 tabindex="-1">ハムに、豆まき</h1><p class="hint" role="status">鬼のつもりです。豆を、どうぞ</p>
   <div class="field"><div class="ham"></div><img class="masu call" src="${o.deco.masu}" alt="" draggable="false"><canvas class="beans"></canvas><div class="left" aria-hidden="true"><span>のこり<b>${ALL}</b>つぶ</span></div><button type="button" class="hit" aria-label="豆を投げる"></button></div></div>`,'');
  bye();const field=$('.field'),box=$('.ham'),masu=$('.masu'),hint=$('.hint'),left=$('.left'),view=$('.beans'),g=view.getContext('2d'),calm=less();
  $('#who')?.addEventListener('click',()=>{
   const s=sheet(`<h2>だれに、まきますか</h2><div class="kids" role="group" aria-label="ハムの種類">${NAMES.slice(0,SHOWN).map((n,i)=>`<button type="button" data-b="${i}" aria-pressed="${i===turn}"><img src="${o.img('wear_oni',BREEDS[i])}" alt="">${n}</button>`).join('')}</div>`);
   for(const b of s.querySelectorAll('[data-b]'))b.onclick=()=>{turn=+b.dataset.b;s.close();play()}
  });
  let W=0,H=0,S=0,M=0,foot=0,rim=0,dpr=1,art=[],bean=22; // S：ハムの枠、M：升の枠、foot：足もとの高さ、rim：升の口の高さ
  let gone=false,over=false,raf=0,last=performance.now(),inHand=ALL,kept=0,fallen=0,talk=0;
  const log=[],fly=[],floor=[],petal=[];
  const ham={x:0,to:null,hop:0,from:0,face:1,q:0,v:0,grow:1,pose:''};
  live=()=>{gone=true;cancelAnimationFrame(raf);watch.disconnect()};
  const im=await load(o.deco.mame).catch(()=>null);if(gone)return;
  function size(){
   const w=field.clientWidth,h=field.clientHeight;if(!w||!h)return;const k=W?w/W:1;
   W=w;H=h;S=Math.min(W*.68,H*.55,340);M=Math.min(W*.42,H*.3,180);bean=clamp(W*.066,20,30);
   rim=H-M*.8;foot=rim-Math.max(8,H*.03);dpr=Math.min(devicePixelRatio||1,2.5);
   view.width=Math.round(W*dpr);view.height=Math.round(H*dpr);view.style.width=W+'px';view.style.height=H+'px';
   box.style.width=box.style.height=S+'px';masu.style.width=masu.style.height=M+'px';masu.style.left=(W-M)/2+'px';masu.style.top=H-M*.93+'px';
   left.style.left=Math.min(W-left.offsetWidth-10,W/2+M*.5+6)+'px';left.style.top=H-M*.46-left.offsetHeight/2+'px';
   ham.x=ham.x?ham.x*k:W/2;for(const b of [...floor,...fly]){b.x*=k;b.y=b.floor?ground(b.deep):b.y}
   if(im)art=beans(im,bean*dpr)
  }
  const ground=deep=>foot+S*.012+deep*Math.max(6,(rim-foot)*.9);
  const watch=new ResizeObserver(size);size();watch.observe(field);
  const say=t=>{if(hint.textContent!==t)hint.textContent=t};
  async function pose(name){ // 次の姿を読み終えてから入れ替える
   if(ham.pose===name)return;ham.pose=name;let p=box.querySelector(`[data-p="${name}"]`);
   if(!p){p=new Image();p.alt='';p.draggable=false;p.dataset.p=name;p.src=o.img(name,BREEDS[turn]);box.append(p)}
   await Promise.race([p.decode().catch(()=>{}),wait(2200)]);if(gone||ham.pose!==name||!p.naturalWidth)return;
   for(const x of box.children)x.classList.toggle('on',x===p)
  }
  pose('wear_oni');for(const p of ['01_stand','05_cheeks','s_paan'])load(o.img(p,BREEDS[turn])).then(()=>{if(!gone&&!box.querySelector(`[data-p="${p}"]`)){const x=new Image();x.alt='';x.draggable=false;x.dataset.p=p;x.src=o.img(p,BREEDS[turn]);box.append(x)}}).catch(()=>{});
  const mouth=()=>{const [a,b]=MOUTH[ham.pose]||MOUTH['01_stand'];return {x:ham.x+(a-.5)*S*ham.grow*ham.face,y:foot-(.914-b)*S*ham.grow}};
  const reach=()=>S*(kept>=14?.44:.36);

  /* 投げる */
  function toss(tx,power,n,flick,from){
   n=Math.min(n,inHand);if(!n||over)return;
   if(!log.length)masu.classList.remove('call');
   log.push({t:performance.now(),n,power,flick});inHand-=n;$('b',left).textContent=inHand;
   if(!inHand)masu.style.transition='transform .5s cubic-bezier(.5,0,.9,.6),opacity .4s .1s';
   for(let i=0;i<n;i++){
    const spread=n>1?(i-(n-1)/2)*S*.2+(Math.random()-.5)*S*.12:(Math.random()-.5)*S*.06,x=clamp(tx+spread,W*.05,W*.95);
    const a=from||{x:W/2+(Math.random()-.5)*M*.36,y:rim+M*.1},far=Math.hypot(x-a.x,a.y-foot);
    fly.push({x0:a.x,y0:a.y,x1:x,t:-i*.045,sec:calm?.05:clamp(.58-power*.2+far/W*.1,.32,.72),up:S*(.5-power*.3),art:Math.random()*4|0,r:Math.random()*6.3,spin:(Math.random()<.5?-1:1)*(5+power*9),deep:Math.random(),aim:0})
   }
   buzz(8)
  }
  function gulp(){ // ほおぶくろへ
   kept++;ham.v+=2.7;buzz(6);pose(POSE(kept));ham.goal=GROW(kept);
   if(SAY[kept]&&kept<ALL&&!(kept===7&&log.some(x=>x.n>1))){say(SAY[kept]);talk=performance.now()}
   if(kept===1){burst(10);try{o.chime?.(0)}catch{}}
   if(kept>=ALL)end()
  }
  function burst(n){if(!calm)for(let i=0;i<n;i++){const a=Math.random()*6.3,m=mouth();petal.push({x:m.x+(Math.random()-.5)*S*.3,y:m.y-S*.22,vx:Math.cos(a)*S*.5,vy:-S*(.3+Math.random()*.7),r:a,s:3+Math.random()*4,life:1.7})}}
  /* 指：ふれて離すと、その場所へ1つぶ。すべらせると、その向きへ。長く押すと、つかむ数がふえる */
  let p=null;const hit=$('.hit');
  const at=e=>{const r=field.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top}};
  hit.addEventListener('pointerdown',e=>{if(e.button||over||!inHand)return;const q=at(e);p={id:e.pointerId,...q,x0:q.x,y0:q.y,t:performance.now(),path:[[performance.now(),q.x,q.y]]};try{hit.setPointerCapture(e.pointerId)}catch{}},opt);
  hit.addEventListener('pointermove',e=>{if(!p||p.id!==e.pointerId)return;Object.assign(p,at(e));p.path.push([performance.now(),p.x,p.y]);if(p.path.length>12)p.path.shift()},opt);
  const grip=()=>{const ms=performance.now()-p.t;return Math.min(5,inHand,ms<360?1:2+Math.floor((ms-360)/210))};
  hit.addEventListener('pointerup',e=>{
   if(!p||p.id!==e.pointerId)return;const now=performance.now(),n=grip(),old=p.path.find(([t])=>now-t<130)||p.path[0],dt=Math.max(16,now-old[0]),dx=p.x-old[1],dy=p.y-old[2],v=Math.hypot(dx,dy)/dt,far=Math.hypot(p.x-p.x0,p.y-p.y0);
   const from=now-p.t>150||far>26?{x:p.x,y:Math.min(p.y-bean*1.4,H-bean)}:null;
   if(far>26&&v>.18&&dy<0){const y=Math.max(20,p.y-(foot-S*.4));toss(p.x+dx/Math.max(8,-dy)*Math.min(y,S*1.3),clamp(v/2.1,.12,1),n,true,from)}
   else toss(p.y>rim-6?ham.x+(p.x-W/2)*.5:p.x,.22,n,false,from);
   p=null
  },opt);
  hit.addEventListener('pointercancel',()=>{p=null},opt);
  hit.addEventListener('click',e=>{if(e.detail===0)toss(ham.x,.22,1,false,null)},opt);

  /* 1コマ分 */
  function step(dt,now){
   // 豆
   for(let i=fly.length-1;i>=0;i--){
    const b=fly[i];b.t+=dt;if(b.t<0)continue;const k=Math.min(1,b.t/b.sec);
    if(!b.set){b.set=true;b.ok=Math.abs(b.x1-ham.x)<reach()&&(ham.to===null||Math.abs(b.x1-ham.to)<reach())}
    const m=mouth(),tx=b.ok?m.x:b.x1,ty=b.ok?m.y:ground(b.deep);
    b.x=b.x0+(tx-b.x0)*k;b.y=b.y0+(ty-b.y0)*k-b.up*4*k*(1-k);b.r+=b.spin*dt;b.k=b.ok?1-.3*k:1-.12*k;b.low=ground(b.deep);b.air=1-k*.4;
    if(k>=1){fly.splice(i,1);if(b.ok)gulp();else{fallen++;floor.push({x:b.x,y:b.y,floor:true,deep:b.deep,art:b.art,r:b.r,vx:(b.x1-b.x0)*.22+(Math.random()-.5)*30,vy:-S*.62,h:0,spin:b.spin,k:.88})}}
   }
   for(const b of floor){ // 床で、ころん
    if(b.vy!==null){b.h+=b.vy*dt;b.vy+=S*5.4*dt;b.x=clamp(b.x+b.vx*dt,bean*.6,W-bean*.6);b.r+=b.spin*dt*.6;if(b.h>=0&&b.vy>0){b.h=0;if(b.vy<S*.28){b.vy=null;b.vx=0}else{b.vy*=-.38;b.vx*=.5;b.spin*=.5}}}
    b.y=ground(b.deep)+(b.vy===null?0:b.h)
   }
   for(let i=petal.length-1;i>=0;i--){const q=petal[i];q.life-=dt;q.vy+=S*1.1*dt;q.vx*=1-dt*1.6;q.vy*=1-dt*2.2;q.x+=q.vx*dt+Math.sin(q.life*7+q.r)*.5;q.y+=q.vy*dt;q.r+=dt*2.4;if(q.life<=0)petal.splice(i,1)}
   // ハム：足もとの豆を、ひろいに行く
   if(ham.to===null&&kept&&floor.length&&!fly.some(b=>b.ok||b.t<0)){
    const b=floor.filter(b=>b.vy===null).sort((a,c)=>Math.abs(a.x-ham.x)-Math.abs(c.x-ham.x))[0];
    if(b&&(now-(log.at(-1)?.t||0)>520||!inHand)){ham.goalBean=b;ham.to=clamp(b.x,S*.3,W-S*.3);ham.hop=0;ham.from=ham.x;if(now-talk>1500)say('おちたのも、ひろいます')}
   }
   if(ham.to===null&&over&&!floor.length&&!fly.length&&Math.abs(ham.x-W/2)>4){ham.to=W/2;ham.from=ham.x;ham.hop=0}
   if(ham.to!==null){
    const way=ham.to-ham.from,n=Math.max(1,Math.round(Math.abs(way)/(S*.24)));
    if(Math.abs(way)<3||calm)ham.hop=n;else ham.hop+=dt/.2;
    if(ham.pose==='wear_oni'||ham.pose==='01_stand')ham.face=Math.abs(way)>8?Math.sign(way):ham.face;else ham.face=1;
    const k=Math.min(1,ham.hop/n),was=Math.floor((ham.hop-dt/.2)),isN=Math.floor(ham.hop);if(isN>was&&isN>0)ham.v+=1.2;
    ham.x=ham.from+way*k;ham.lift=k<1?Math.abs(Math.sin(ham.hop*Math.PI))*S*.055:0;
    if(k>=1){ham.to=null;ham.lift=0;const b=ham.goalBean;ham.goalBean=null;if(b){const i=floor.indexOf(b);if(i>=0){floor.splice(i,1);fly.push({x0:b.x,y0:b.y,x1:ham.x,t:0,sec:calm?.05:.2,up:S*.1,art:b.art,r:b.r,spin:8,deep:b.deep,set:true,ok:true})}}}
   }
   ham.v+=(-ham.q*430-ham.v*17)*dt;ham.q+=ham.v*dt;ham.grow+=((ham.goal||1)-ham.grow)*Math.min(1,dt*9);
   const breath=calm?0:Math.sin(now/520)*.006,sx=ham.grow*(1+ham.q*.75-breath*.6),sy=ham.grow*(1-ham.q*.9+breath);
   box.style.transform=`translate(${(ham.x-S/2).toFixed(2)}px,${(foot-S*.914-(ham.lift||0)).toFixed(2)}px) scale(${(sx*ham.face).toFixed(4)},${sy.toFixed(4)})`
  }
  function draw(){
   g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H);
   const one=(b,y)=>{if(!art.length)return;g.save();g.translate(b.x,y);g.rotate(b.r);const s=bean*(b.k||1);g.drawImage(art[b.art],-s/2,-s/2,s,s);g.restore()};
   for(const b of floor){shade(g,b.x,ground(b.deep)+bean*.24,bean*.62,bean*.2,.42);one(b,b.y)}
   for(const b of fly)if(b.t>=0&&b.x!==undefined){if(b.low&&!b.ok)shade(g,b.x,b.low+bean*.24,bean*.55,bean*.18,.2);one(b,b.y)}
   if(p&&inHand&&!over){const n=grip();for(let i=0;i<n;i++){const a=i*2.4+.5,r=i?bean*.52:0;one({x:p.x+Math.cos(a)*r,r:i*1.7+.4,art:i%4,k:1.08},p.y-bean*1.7+Math.sin(a)*r*.8)}if(n>1&&n!==p.was)buzz(4);p.was=n}
   for(const q of petal){g.save();g.globalAlpha=clamp(q.life*1.6,0,1);g.translate(q.x,q.y);g.rotate(q.r);g.fillStyle='#fffdf8';g.beginPath();g.ellipse(0,0,q.s,q.s*.74,0,0,7);g.fill();g.fillStyle='#f4c9cc';g.beginPath();g.ellipse(-q.s*.55,0,q.s*.32,q.s*.24,0,0,7);g.fill();g.restore()}
  }
  const under=canvas(1,1);under.className='low';under.style.cssText='width:100%;height:100%';box.before(under); // ハムと升の影
  function shades(){const c=under.getContext('2d');if(under.width!==view.width||under.height!==view.height){under.width=view.width;under.height=view.height}c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,W,H);const up=(ham.lift||0)/S;shade(c,ham.x,foot-S*.006,S*(.36+.06*(ham.grow-1))*(1-up),S*.052,.5-up*2);if(!masu.hidden)shade(c,W/2,H-M*.115,M*.5,M*.1,.42*(+masu.dataset.a||1))}
  const tick=now=>{if(gone)return;const dt=Math.min(.034,(now-last)/1000);last=now;if(W){step(dt,now);draw();shades()}raf=requestAnimationFrame(tick)};
  raf=requestAnimationFrame(t=>{last=t;tick(t)});
  async function end(){ // さいごの1つぶ
   if(over)return;over=true;hit.hidden=true;left.hidden=true;masu.style.transform='translateY(46%)';masu.style.opacity=0;masu.dataset.a=.01;
   say('ぜんぶ、しまいました');try{o.chime?.(1)}catch{}buzz(26);burst(16);
   await wait(calm?500:2300);if(!gone)result(luck(log,fallen))
  }
  if(app)$('h1').focus({preventScroll:true})
 }

 /* ---------- 結果 ---------- */
 async function result(id){
  const [name,a,b]=LUCK[id],visit=app?null:visitor();
  put(`<div class="wrap">${topBar()}<h1 tabindex="-1">ぜんぶ、しまわれました</h1><canvas class="got" role="img" aria-label="鬼は外、のはずでした。今年の福は、${name}。${a}${b}"></canvas>
   ${app&&gift?'<div class="gift"><p>お礼に、種を23こ。<br>豆は、かえしません。</p><button type="button" class="go" id="gift">種をうけとる</button></div>':''}
   <div class="stack"><button type="button" class="${app&&gift?'':'go'}" id="send">この絵をおくる・保存する</button>${app?'':'<a class="b" id="tw" target="_blank" rel="noopener">Xにポストする</a>'}<div class="two"><button type="button" id="again">もう一度まく</button>${app?'<button type="button" id="home">おへやへ</button>':`<a class="b" href="${visit.pet(turn)}">ハムをなでる</a>`}</div></div>
   ${app?'':`<div class="app"><img src="${o.img('05_cheeks',BREEDS[turn])}" alt=""><b>明日も、ハムと。</b><small>${ios?'<i>顔を洗ったら、</i><i>ハムも、くしくし。</i><br><i>iPhoneアプリ・基本無料</i>':'<i>ブラウザでも、</i><i>なでられます</i>'}</small><a class="b go" rel="noreferrer" href="${ios?visit.store:visit.pet(turn)}">${ios?'iPhone版を見る':'ハムをなでる'}</a></div>`}
   <p class="note">本物のハムスターには、豆をあげないでね。</p></div>`,'done');
  bye();let alive=true;live=()=>{alive=false};
  const text=`鬼は外、のはずが、豆を23つぶ、ぜんぶしまわれました。\n今年の福は「${name}」。\n#おあいこ #ハムスター #節分`,url=SITE+'mamemaki/';
  const tw=$('#tw');if(tw)tw.href='https://x.com/intent/post?text='+encodeURIComponent(text+'\n'+url);
  $('#again').onclick=()=>play();const home=$('#home');if(home)home.onclick=()=>o.close?.();
  $('#send').onclick=e=>picture(e.currentTarget,()=>card(o,id,turn),text+'\n'+url);
  const give=$('#gift');if(give)give.onclick=()=>{ // 1回だけ
   if(!gift)return;const f=gift;gift=null;f();buzz(24);const p=$('.gift p');p.textContent='種を、23こもらいました';p.className='ok';p.setAttribute('role','status');give.remove();$('#send').className='go'
  };
  $('h1').focus({preventScroll:true});
  await font(o.deco.font);const k=await card(o,id,turn).catch(()=>null),c=$('.got');if(!alive||!k||!c)return;c.width=k.width;c.height=k.height;c.getContext('2d').drawImage(k,0,0)
 }
 async function picture(b,draw,text){
  const label=b.textContent;b.disabled=true;b.textContent='用意しています';
  try{
   await font(o.deco.font);const a=await draw();
   if(app){o.native({t:'share',img:a.toDataURL('image/png'),text});return}
   const blob=await new Promise(r=>a.toBlob(r,'image/jpeg',.93)),file=new File([blob],'hamu-mamemaki.jpg',{type:'image/jpeg'});
   const box=sheet(`<h2>画像ができました</h2><p>長押しでも、保存できます。</p><img class="got" alt="できあがった画像"><div class="stack">${navigator.canShare?.({files:[file]})?'<button type="button" class="go" id="p1">保存・共有する</button>':'<a class="b go" id="p2">保存する</a>'}</div>`);
   const link=URL.createObjectURL(blob);$('.got',box).src=link;box.addEventListener('close',()=>setTimeout(()=>URL.revokeObjectURL(link),4000));
   const p=$('#p1',box),q=$('#p2',box);if(p)p.onclick=()=>navigator.share({files:[file],text}).catch(()=>{});if(q){q.href=link;q.download='hamu-mamemaki.jpg'}
  }catch{b.textContent='もう一度、おためしください';await wait(1600)}finally{b.disabled=false;b.textContent=label}
 }

 const start=()=>{root=host.shadowRoot||host.attachShadow({mode:'open'});play()};
 Promise.race([font(o.deco.font),wait(1500)]).then(()=>{if(!stop.signal.aborted)start()});
 return {stop(){live?.();stop.abort();if(root)root.innerHTML=''}}
}

/* ---------- 結果の絵 1080×1350 ---------- */
async function card(o,id,turn){
 const w=1080,h=1350,k=canvas(w,h),c=k.getContext('2d'),[name,a,b]=LUCK[id];
 const [bg,ham]=await Promise.all([load(o.deco.bg),load(o.img('s_paan',BREEDS[turn]))]),s=w/bg.naturalWidth;
 c.imageSmoothingQuality='high';c.drawImage(bg,0,-255,w,bg.naturalHeight*s);
 const top=c.createLinearGradient(0,0,0,760);top.addColorStop(0,'#fdf8eceb');top.addColorStop(.62,'#fdf8ec9c');top.addColorStop(1,'#fdf8ec00');c.fillStyle=top;c.fillRect(0,0,w,760);
 const S=700,x=(w-S)/2,y=352;shade(c,w/2,y+S*.908,S*.4,S*.055,.55);c.drawImage(ham,x,y,S,S);
 const vertical=(t,px,py,size,gap)=>{c.font=`${size}px ${FACE}`;c.textAlign='center';c.textBaseline='middle';[...t].forEach((q,i)=>{const small='、。'.includes(q);c.fillText(q,px+(small?size*.62:0),py+gap*(i+.5)-(small?size*.58:0))})};
 c.save();c.shadowColor='#fffaf0';c.shadowBlur=22;c.fillStyle=INK;for(let i=0;i<3;i++){vertical('鬼は外、',936,58,132,136);vertical('のはずでした。',146,58,86,89)}c.restore();
 // 福の札
 const X=64,Y=1030,B=w-X*2,T=286;c.save();c.shadowColor='#3b1c124d';c.shadowBlur=34;c.shadowOffsetY=10;c.fillStyle='#fffcf3';c.beginPath();c.roundRect?c.roundRect(X,Y,B,T,26):c.rect(X,Y,B,T);c.fill();c.restore();
 c.strokeStyle=RED;c.lineWidth=3;c.beginPath();c.roundRect?c.roundRect(X+13,Y+13,B-26,T-26,16):c.rect(X+13,Y+13,B-26,T-26);c.stroke();
 const line=(t,py,size,col)=>{c.fillStyle=col;c.textAlign='center';c.textBaseline='middle';do{c.font=`${size}px ${FACE}`}while(c.measureText(t).width>B-70&&--size>20);c.fillText(t,w/2,py)};
 line('今年は、'+name,Y+72,60,RED);line(a,Y+139,35,INK);line(b,Y+187,35,INK);line('おあいこ　oaiko-hamu.com/mamemaki',Y+241,26,'#7a4a33');
 return k
}
open.card=card;open.luck=luck;open.lucks=LUCK;open.font=font;open.breeds=BREEDS;open.all=ALL;
return open
})();
