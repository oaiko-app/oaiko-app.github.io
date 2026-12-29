'use strict';
// アプリと公開サイトで共用。アプリの記録や公開名は受け取らない。
window.oaikoPost=function(host,{initial,art,breedSheets,native}){
const lang=window.roomLanguage||window.oaikoMailSite;
const mail=window.oaikoMailSite?.packs||/*mail-catalog*/null,local=mail?.[lang?.code];
const tr=(k,jp)=>local?(local[k]||lang.text(k)):jp;
const ui=k=>k==='preview'?local.preview:window.oaikoPrintLanguage?.tr(k)||local[k];
const root=host.attachShadow({mode:'open'}),$=id=>root.getElementById(id);
const app=!!native,events=new AbortController(),opt={signal:events.signal};
const scrollTop=()=>{if(app)host.closest('dialog').scrollTop=0;else window.scrollTo(0,0)};
const poses='walk0 walk1 walk2 walk3 turn1 turn2 peek1 peek2 peek3 rest0 rest1 rest2 rest3 wash1 wash2'.split(' ');
root.innerHTML=`<style>:host{--ink:#3e3025;--green:#215449;--line:#d8cdb8;--red:#a1412b;--paper:#fffdf6;color:var(--ink);background:#f8f3e9;font:16px/1.6 var(--device,"Hiragino Maru Gothic ProN","Yu Gothic UI",sans-serif)}
*{box-sizing:border-box}
[hidden]{display:none!important}
.wrap{margin:auto;padding:0 24px max(24px,env(safe-area-inset-bottom));max-width:1120px}
header,nav,header b,.bar,.breed{display:flex;align-items:center;justify-content:space-between;gap:10px}
header{border-bottom:1px solid var(--line);padding:18px 0}
header b{color:var(--red);font-size:23px;letter-spacing:.05em}
nav{gap:6px}
main{display:grid;grid-template-columns:1.1fr 1fr;gap:7%;align-items:start;padding:36px 14px}
.stage{position:sticky;top:22px;text-align:center;min-width:0}
#picture{background:transparent;border:none;margin:0 auto;display:block;padding:0;width:min(100%,56vh);filter:drop-shadow(0 10px 12px #5d48232a);border-radius:4px}
canvas{width:100%;display:block;height:auto}
#hint,footer,#status{font-size:15px;color:#705541}
#hint{margin:16px 0 0;min-height:1.6em}
h1{font-size:clamp(24px,2.6vw,31px);margin:0;line-height:1.35;letter-spacing:.02em}
h1:focus{outline:none}
h2,.lines{font-size:16px;display:block;font-weight:bold;margin:16px 0 7px}
p{margin:7px 0 16px;overflow-wrap:anywhere}
fieldset,.desk{min-width:0;padding:0;margin:0;border:none}
.row{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
button,select,a,input{font:inherit;color:inherit;background:var(--paper);border:1px solid var(--line);border-radius:13px;min-height:46px;padding:8px 12px;max-width:100%}
button,a{font-weight:650;cursor:pointer;text-align:center;text-decoration:none}
button:hover,a:hover{border-color:var(--green)}
button:disabled{cursor:default}
button:focus-visible,select:focus-visible,input:focus-visible,a:focus-visible{outline:3px solid #b05817;outline-offset:3px}
.row button{padding:6px 0;font-size:15px;line-height:1.4}
.row button canvas{width:46px;margin:0 auto 3px}
button[aria-pressed=true]{border-color:var(--green);box-shadow:inset 0 0 0 1.5px var(--green);background:#e4eee1;color:#133e34}
#seasons button:before{content:'';display:inline-block;width:13px;height:13px;background:var(--swatch);border-radius:50%;margin-inline-end:6px}
.breed{font-weight:bold;margin-top:18px}
select{font-weight:500;min-width:0}
.lines select{width:100%;display:block;margin-top:6px}
.primary,#reader button,#save,#cancelReply,dialog a,dialog #body button{display:block;width:100%;margin-top:10px}
.primary{background:var(--green);color:white;border:none;padding:13px;margin-top:20px}
#preview{display:block;margin-top:8px;width:100%}
.plain{background:none;border:none;color:var(--green);text-decoration:underline;text-underline-offset:5px}
footer{text-align:center;border-top:1px solid var(--line);padding:18px 0}
dialog{padding:20px;border:0;border-radius:20px;background:var(--paper);color:inherit;width:min(92vw,430px);max-height:90dvh;overscroll-behavior:contain}
dialog::backdrop{background:#322a20a6}
.bar{margin-bottom:14px}
.bar h2{margin:0;font-size:21px}
input,.code{display:block;width:100%;font-weight:bold;letter-spacing:.15em;text-align:center;font-size:25px;color:var(--green)}
dialog img{display:block;max-height:35dvh;max-width:100%;margin:auto}
#body p{font-size:15px;margin:12px 0}
#status:empty{display:none}
#status{color:var(--red);margin:10px 0 0}
@media(max-width:750px){
.wrap{max-width:500px;padding-inline:15px}
header{padding:8px 0}header b{font-size:18px;gap:5px}header svg{width:28px}
nav button{font-size:15px;padding:5px 10px}
main{padding:17px 0;display:block}
.stage{position:static}#picture{width:min(94%,36dvh)}
#hint{margin:8px 0 14px}
h1{font-size:22px}
#lead{margin:4px 0 8px}
.breed{margin-top:8px}
.row{gap:5px}
.row button{font-size:14px}
#reader{text-align:center}
}
@media(max-width:350px){header svg{display:none}.breed{flex-wrap:wrap;gap:4px}#breed{max-width:100%}#seasons button:before{margin-inline-end:3px}}
@media(max-height:500px) and (min-width:550px){main{display:grid;grid-template-columns:42% 54%;gap:4%}.wrap{max-width:none}#picture{width:min(100%,56dvh)}.stage{position:sticky}}

:host{display:block}
.wrap{margin:auto}
nav{flex-wrap:wrap}
#visit{margin-top:24px;padding-top:18px;border-top:1px dashed var(--line)}
#visit a, #retry{display:block;margin-top:8px}
#visit p{text-wrap:balance;white-space:pre-line}#visit p span{display:inline-block}#visit b{font-size:1.125em;text-wrap:balance}
#visit a{font-size:1em;line-height:1.45;text-wrap:balance;overflow-wrap:anywhere}
#body .url{font-size:16px;letter-spacing:0;text-align:start;font-weight:400;user-select:text}
#body img{height:auto}
#body button:disabled{opacity:.6}
#body .mini{font-size:14px}
#body .saved{display:flex;text-align:start;gap:12px;align-items:center}
.saved canvas{width:48px;flex-shrink:0}
#reader{text-align:center}
.inside{padding:0}
.inside header{padding:0 0 8px}
.inside header b{font-size:17px}
.inside header svg{display:none}
.inside header button{padding:5px 9px;font-size:15px}
.inside main{display:block;padding:12px 0}
.inside .stage{position:static}
.inside #picture{width:min(92%,32dvh)}
.inside h1{font-size:21px}
.inside .row{gap:5px}
.inside .row button{font-size:14px}
.inside .breed{flex-wrap:wrap}
.inside #hint{margin:8px 0}
.inside #lead{margin-bottom:4px}
.inside #breed{max-width:100%}
.inside footer{padding-bottom:0}
.inside .desk{margin-top:10px}
#body .entry{border-bottom:1px solid var(--line);padding-bottom:10px}
#body .entry .plain{margin-top:0;text-align:right;font-size:14px}
@media(max-width:355px){header b{font-size:16px}header svg{display:none}}
#preview{display:flex;align-items:center;justify-content:center;gap:13px}
#thumb{width:72px;filter:drop-shadow(0 2px 4px #5d48232a)}
.inside #lead{display:none}
.inside header{justify-content:space-between}
.inside header b{font-size:15px}
.inside h1{font-size:19px}
.inside #desk h1{display:none}
.inside #hint{font-size:14px}
.inside #picture{width:min(96%,36dvh)}
.inside .breed{margin-top:0}
#body .url,#body .code,#body input{user-select:text;-webkit-user-select:text}
#body img{-webkit-touch-callout:default;user-select:auto}
footer a{display:inline-block;margin-top:12px}
@media(min-width:751px){.wrap:not(.inside) #thumb{display:none}}
</style><div class="wrap">
<header><b><svg width="34" height="34" viewBox="0 0 36 36" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="18" cy="18" r="16"/><path d="M8 12h20v13H8z M8 12l10 8 10-8 M12 13C5 6 19 6 18 13C18 6 30 6 24 13"/></g></svg>おあいこ</b>
<nav><button id="receive">受け取る</button><button id="box">文箱</button></nav></header>
<main>
<section class="stage" aria-label="お届けの見本">
<button id="picture" disabled><canvas width="1080" height="1350" id="card"></canvas></button>
<p id="hint" role="status">お届けの準備中…</p>
</section>
<section class="desk" id="desk">
<h1 tabindex="-1">ハムの小さなお届け便</h1>
<p id="lead">あの人に、ひとこと届けてもらおう。</p>
<fieldset id="controls" disabled>
<label class="breed">届ける子<select id="breed"></select></label>
<h2>季節の便せん</h2><div class="row" id="seasons"></div>
<h2>一緒に包むもの</h2><div class="row" id="gifts"></div>
<label class="lines">伝えたいこと<select id="line"></select></label>
<button class="plain" id="preview"><canvas id="thumb" aria-hidden="true" width="216" height="270"></canvas><span>開封を試してみる</span></button>
<button id="save" class="primary">リンク・画像を用意する</button>
<button id="cancelReply" hidden>お返事をやめる</button>
</fieldset>
</section>
<section id="reader" class="desk" hidden>
<h1 id="title" aria-live="polite" tabindex="-1"></h1><p id="detail"></p>
<button id="action" class="primary"></button>
<button id="keep">文箱にしまう</button><button id="reply">お返事を書く</button>
<button id="sendPreview" hidden>この一通を届ける</button><button id="again">もう一度見る</button><button id="back" class="plain">編集に戻る</button>
<div id="visit" hidden><b>今度は、おへやで。</b><p><span>なでて、話して、</span><span>いっしょに暮らす。</span><br><span>iPhoneで基本無料。</span></p><a href="../">Webでなでてみる</a><a href="/store/?lang=ja" rel="noreferrer">iPhone版を見る</a></div>
</section>
</main>
<footer>名前・日記・気分は届きません。<br>文箱はこの端末だけに残ります。</footer>
<dialog id="modal" aria-labelledby="heading"><div class="bar"><h2 id="heading"></h2><button id="close">閉じる</button></div>
<div id="body"></div><p id="status" role="status"></p></dialog>
</div>`;
if(app){
 root.querySelector('.wrap').classList.add('inside');
 root.querySelector('header b').textContent=tr('snapPost','お手紙')
}else{
 const home=document.createElement('a');home.textContent='おあいこで遊ぶ';home.href='../';
 root.querySelector('footer').append(document.createElement('br'),home);
 const iphone=$('visit').querySelectorAll('a')[1];
 // ストアを日本へ決め打ちしない。日本語ページでも、地域が分からなければ選んでもらう。
 if(!local){
  try{if(new Intl.Locale(navigator.language).region==='JP')iphone.href='https://apps.apple.com/jp/app/id6836835986'}catch{}
 }
 if(/Android/i.test(navigator.userAgent)){
  iphone.hidden=true;
  $('visit').querySelector('p').hidden=true;
 }
}
if(local){
 if(!app){
  root.querySelector('header b').textContent=local.snapPost;
  $('visit').querySelector('b').textContent=local.homeT||'Oaiko';
  $('visit').querySelector('p').textContent=local.homeP||local.pet;
  const links=$('visit').querySelectorAll('a');
  links[0].href='/world/'+encodeURIComponent(lang.code)+'/';links[0].textContent=local.visit||local.pet;links[1].textContent=local.homeB||'iPhone · Oaiko';
  links[1].href='/store/?lang='+encodeURIComponent(lang.code);
 }
 host.lang=lang.code;host.dir=lang.code==='ar'?'rtl':'ltr';
 const style=document.createElement('style');
 style.textContent='header,nav,.bar{flex-wrap:wrap;height:auto} .desk,header b,button,select,label{min-width:0;max-width:100%;overflow-wrap:anywhere} button{height:auto;white-space:normal} .row{flex-wrap:wrap} .code,.url{direction:ltr}';
 root.append(style);
 for(const [id,key] of Object.entries({receive:'receive',box:'box',lead:'lead',save:'prepare',cancelReply:'cancel',keep:'keep',reply:'reply',sendPreview:'send',again:'replay',back:'bkPrev',close:'close'}))$(id).textContent=tr(key);
 $('hint').textContent=ui('wait');
 root.querySelector('.stage').setAttribute('aria-label',ui('preview'));
 root.querySelector('.breed').firstChild.textContent=local.courier;
 root.querySelector('.lines').firstChild.textContent=local.message;
 $('seasons').previousElementSibling.textContent=local.season;
 $('gifts').previousElementSibling.textContent=local.gift;
 $('preview').querySelector('span').textContent=ui('preview');
 root.querySelector('footer').textContent=local.privacy;
}
const motions='away bath carry curl eat exit peek pivot rest roll side take turn walk wash'.split(' ').flatMap(g=>[0,1,2,3].map(i=>g+i));
let cells=null;
function measureSheet(sheet){
 // 大きなシートも、1コマ162pxの写しで輪郭を測る（端末のメモリと時間を使いすぎない）
 const k=Math.max(1,sheet.naturalWidth/1620),w=Math.round(sheet.naturalWidth/k),h=Math.round(sheet.naturalHeight/k);
 const probe=make(w,h),ctx=probe.getContext('2d');
 ctx.drawImage(sheet,0,0,w,h);
 const pixels=ctx.getImageData(0,0,w,h).data;
 probe.width=probe.height=0;
 const parts=Object.create(null);
 for(const [i,key] of motions.entries()){if(!poses.includes(key))continue;
  const col=i%10,row=Math.floor(i/10);
  const x0=Math.round(w*col/10),x1=Math.round(w*(col+1)/10);
  const y0=Math.round(h*row/6),y1=Math.round(h*(row+1)/6);
  let l=x1,t=y1,r=x0,b=y0;
  for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){
   if(pixels[4*(y*w+x)+3]<128)continue;
   if(x<l)l=x;if(y<t)t=y;if(x>=r)r=x+1;if(y>=b)b=y+1
  }
  if(r-l<40||b-t<35||l<=x0||r>=x1||t<=y0||b>=y1)throw Error('しぐさの輪郭 '+key);
  // 毛先に余白を確保し、足元は不透明な部分に固定。顔の縦横比を保つ。
  const [L,T,R,B]=art[key][0];
  const unit=Math.sqrt((R-L)*(B-T)/((r-l)*(b-t)));
  const left=Math.max(x0,l-4),top=Math.max(y0,t-4);
  parts[key]={source:[left*k,top*k,(Math.min(x1,r+4)-left)*k,(Math.min(y1,b+4)-top)*k],
   cx:((l+r)/2-left)*k,feet:(b-top)*k,unit:unit/k,w:(r-l)*k,h:(b-t)*k}
 }
 return parts
}
const make=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
const paper='#fff6dc',ink='#513829',rust='#ad4736',gold='#ffcc63';
const seasons=[
 ['春','#dfa49e','#fce3c7','#d98a83','#aec28a','#dae6a3','#5e3b36','花の丘'],
 ['夏','#74bbbd','#b9e4e2','#438d81','#549886','#a8ca70','#194641','海風の丘'],
 ['秋','#d98942','#ffdfa2','#bd5835','#c9883a','#f0bc69','#6b3520','木の実の丘'],
 ['冬','#31587a','#244461','#1b5059','#97bdcd','#e6f2ef',paper,'星降る丘']
];
const gifts=['四つ葉','ひまわり','どんぐり','お星さま'];
function oval(c,x,y,w,h,col,r=0){
 c.fillStyle=col;c.beginPath();c.ellipse(x,y,w,h,r,0,Math.PI*2);c.fill()
}
function path(c,d,col){c.fillStyle=col;c.fill(new Path2D(d))}
function line(c,d,col,w){c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.stroke(new Path2D(d))}
function label(c,s,x,y,size,col=ink,max=470){
 c.fillStyle=col;c.font='bold '+size+'px '+(window.oaikoInk||(f=>f))('"Hiragino Maru Gothic ProN","Yu Gothic",sans-serif');c.textAlign='center';c.fillText(s,x,y,max)
}
function star(c,x,y,r,col){
 c.save();c.translate(x,y);c.scale(r,r);
 path(c,'M0 -1 Q.11 -.12  .82 0 Q.1 .12 0 1 Q-.1 .12 -.82 0 Q-.11 -.12 0 -1',col);c.restore()
}
function charm(c,k,x,y,r){
 c.save();c.translate(x,y);c.scale(r/35,r/35);c.rotate(-.19);
 if(k===0){
  line(c,'M0 0Q-2 22 -14 33','#305536',3);
  for(let i=0;i<4;i++){
   c.rotate(Math.PI/2);
   path(c,'M0 0C-29 -19 -10 -39 0 -26C11 -39 26 -19 0 0',i%2?'#428057':'#69994c');
   line(c,'M0 -4L0 -22','#c0d987',1.4)
  }
 }else if(k===1){
  for(let i=0;i<14;i++){c.rotate(Math.PI/7);oval(c,0,21,6,13,i%2?'#e99a16':'#ffca24')}
  oval(c,0,0,16,16,'#854623');
  for(let i=0;i<26;i++)oval(c,Math.cos(i*2.4)*Math.sqrt(i)*2.7,Math.sin(i*2.4)*Math.sqrt(i)*2.7,1.3,1.3,'#c98a41')
 }else if(k===2){
  line(c,'M0 -12Q-4 -24 8 -31','#67402b',5);
  path(c,'M-21 -6Q-24 19 0 31Q24 19 21 -6Z','#b46028');
  oval(c,-12,6,3,9,'#efaa59',-.29);
  path(c,'M-26 -5Q-24 -25 0 -23Q24 -25 26 -5Q0 5 -26 -5','#624235');
  for(let i=-2;i<3;i++)line(c,'M'+(i*8-2)+' -14l4 4','#b99262',2)
 }else{
  path(c,'M0 -34L10 -12L34 -9L17 8L21 32L0 20L-21 32L-17 8L-34 -9L-10 -12Z','#db8523');
  path(c,'M0 -34L10 -12L34 -9L15 5L18 26L0 16L-21 32L-17 8L-34 -9L-10 -12Z',gold);
  path(c,'M0 -34L0 0L-10 -12Z M0 0L34 -9L15 5Z M0 0L-21 32L-17 8Z',paper)
 }
 c.restore()
}
function envelope(c,x,y,w,k){
 c.save();c.translate(x,y);c.scale(w/200,w/200);
 c.shadowColor='#311d1955';c.shadowBlur=w*.09;c.shadowOffsetY=w*.04;c.fillStyle='#eed9ab';c.fillRect(-100,-62,200,124);
 c.shadowColor='transparent';
 path(c,'M-100 -62L0 4L100 -62V62H-100Z','#fae8c2');
 path(c,'M-100 62L0 -9L100 62','#edce95');
 path(c,'M-100 -62L0 14L100 -62',paper);
 oval(c,0,8,24,24,rust);oval(c,0,8,19,19,'#913624');charm(c,k,0,8,16);c.restore()
}
function scene(d,sealed=false){
 const a=make(1080,1350),c=a.getContext('2d');c.scale(2,2);
 let seed=325;
 const rnd=()=>((seed=seed*16807%2147483647)/2147483647);
 const [season,,sky,tree,far,near,type,place]=seasons[d.s],night=d.s===3;
 c.fillStyle=paper;c.fillRect(0,0,540,675);
 c.globalCompositeOperation='destination-out';
 for(let i=0;i<540;i+=15)for(const y of [0,675])oval(c,i+7.5,y,4,4,ink);
 for(let i=0;i<675;i+=15)for(const x of [0,540])oval(c,x,i+7.5,4,4,ink);
 c.globalCompositeOperation='source-over';c.save();c.beginPath();c.rect(17,17,506,535);c.clip();
 c.fillStyle=sky;c.fillRect(0,0,540,560);
 for(let i=0;i<46;i++){
  const x=rnd()*540,y=rnd()*335;
  if(y>65&&y<171&&x>40&&x<500)continue;
  if(night)star(c,x,y,1+rnd()*5,i%3?paper:gold);
  else oval(c,x,y,2+rnd()*2,6,d.s===0?'#fff9ef':paper,rnd()*3)
 }
 if(night){
  oval(c,425,215,37,37,'#ffe2a1');oval(c,411,203,34,34,sky)
 }else{
  oval(c,425,215,38,38,d.s===1?gold:'#fffae8');
  for(const x of [90,330])for(let i=0;i<5;i++)oval(c,x+i*18,212+x%30,20,7+12*Math.sin(i*.8),'#fff9eb')
 }
 path(c,'M0 301 Q122 211 291 293 Q459 228 540 266 V570H0',night?'#537794':far);
 path(c,'M0 335Q301 377 540 287V570H0',far);
 function plant(x,y,h){
  c.save();c.translate(x,y);c.scale(h/100,h/100);
  line(c,'M0 0V-77','#774730',6);
  if(night){
   for(let i=0;i<3;i++){
    c.translate(0,-22);path(c,'M-33 4Q-13 -17 0 -48Q12 -15 33 4Q0 10 -33 4',tree);
    path(c,'M-25 -5Q-12 -18 0 -48Q14 -18 25 -5L6 -14L0 -9L-7 -16',near)
   }
  }else{
   oval(c,0,-63,30,40,tree);oval(c,-18,-47,18,22,tree);
   for(let i=0;i<16;i++)oval(c,rnd()*40-20,-42-rnd()*44,2,3,d.s===0?paper:'#ffe191',.6)
  }
  c.restore()
 }
 for(let i=0;i<24;i++)plant(i*24,320+20*Math.cos(i),31+rnd()*37);
 for(const [x,y,w] of [[108,341,43],[170,329,28],[356,328,34]]){
  c.save();c.translate(x,y);c.scale(w/40,w/40);
  path(c,'M-24 0V-31L0 -49L24 -31V0','#bb6945');path(c,'M-31 -25L0 -56L32 -25L25 -25L0 -44L-25 -25',paper);
  c.fillStyle=night?'#ffe182':ink;c.fillRect(-14,-23,10,12);c.fillRect(6,-23,10,12);c.restore()
 }
 path(c,'M0 318Q192 314 315 355Q462 376 540 305V574H0',near);
 for(const [x,y,h] of [[38,400,182],[68,384,104],[460,385,148],[512,405,209]])plant(x,y,h);
 path(c,'M0 430Q102 370 297 404Q452 426 540 371V555H0',night?'#fffaf0':near);
 for(let i=0;i<95;i++){
  const x=rnd()*540,y=412+rnd()*138;
  if(x>112&&x<428&&y<515)continue;
  if(night)oval(c,x,y,2+rnd()*6,1.5,'#bdced7');
  else {line(c,'M'+x+' '+y+'l-3 -9','#72551a66',2);oval(c,x-3,y-10,3,4,i%2?paper:tree)}
 }
 for(const [x,y,r] of [[37,513,13],[57,488,7],[71,526,10],[502,512,12],[472,492,8],[466,527,6]])charm(c,d.s,x,y,r);
 label(c,local?place:place+'から',270,62,17,type,136);
 line(c,'M169 55h31 M340 55h31',type,1.3);
 label(c,sealed?tr('snapPost','小さなお届けもの'):lines[d.l][0],270,120,33,type,439);
 label(c,sealed?tr('forYou','きみに、わたしたくて。'):lines[d.l][1],270,160,23,type,445);
 c.restore();
 c.fillStyle='#5f4330';c.font='bold 22px sans-serif';c.textAlign='left';c.fillText(local?'Oaiko':'おあいこ',33,592);
 c.font='bold 16px sans-serif';c.fillText(breeds[d.b][1]+(local?'':' から'),33,619,189);
 c.font='bold 15px sans-serif';c.fillText('oaiko-hamu.com/nade/post/',33,646,195);
 c.strokeStyle=rust;c.lineWidth=2;c.setLineDash([4,4]);c.strokeRect(309,571,199,80);c.setLineDash([]);
 label(c,tr('number','お届け番号'),408,596,16,rust,182);label(c,format(d),408,634,30,rust);
 c.save();c.translate(267,614);c.rotate(-.24);
 for(const r of [31,36]){c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.stroke()}
 charm(c,d.g,0,0,24);c.restore();
 for(let i=0;i<15000;i++)oval(c,rnd()*528+6,rnd()*663+6,.65,.65,i%2?'#592c1612':'#fff6da19');
 return a
}


const breeds=Object.entries({kinkuma:'キンクマ',djungarian:'ジャンガリアン',robo:'ロボロフスキー',campbell:'キャンベル',longhair:'長毛',pearl:'パールホワイト',satin:'サテン',normal:'ノーマル',cream:'クリーム',black:'ブラック',panda:'パンダ'});
const meanings=['いいことが、ひとつ増えますように。','おひさまの色を、少しおすそわけ。','小さな秋を、ほっぺにしまってきたよ。','今夜の空で、いちばん明るいのを見つけたよ。'];
const lines=[
 ['今日も、おつかれさま。','あったかくしてね。'],['ありがとう。','うれしくて、ほっぺがいっぱい。'],
 ['元気にしてる？','ふと、顔が見たくなって。'],['おたんじょうび、おめでとう。','いいこと、たくさんありますように。'],
 ['なんでもない日だけど。','ちょっと、会いにきたよ。'],['ひと休みしよう。','今日は、ぼくもごろごろするよ。'],
 ['おやすみなさい。','夢のなかでも、いっしょに。'],['また、あそぼうね。','次は、何してあそぶ？'],
 ['ちゃんと、届いたよ。','ありがとう。大事にするね。'],['こっちからも、ひとつ。','おすそわけのおすそわけ。'],
 ['お顔が見られて、よかった。','またふらっと、寄ってね。'],['おやすみ、また明日。','そっちも、いい夢を。']
];
// v1 の品種・季節・贈り物・メッセージの添字は変えずに表示だけを差し替える。
if(local){
 const labels={kinkuma:'pairK',djungarian:'pairD',campbell:'pairC',robo:'pairR',satin:'pairS'};
 for(const b of breeds)b[1]=labels[b[0]]?tr(labels[b[0]]):local[b[0]]||window.oaikoAway.label(b[0],b[1]);
 ['spring','summer','fall','winter'].forEach((k,i)=>{seasons[i][0]=seasons[i][7]=local[k]});
 ['clover','sunflower','acorn','star'].forEach((k,i)=>{gifts[i]=local[k];meanings[i]=local['wish'+i]});
 lines.forEach((row,i)=>{row[0]=local['a'+i];row[1]=local['b'+i]});
}
// 4桁の組み合わせ番号を並べ替え、末尾の2桁で入力間違いを検出する。秘密情報は扱わない。
function code(d){
 const n=(((d.b*4+d.s)*4+d.g)*lines.length+d.l);
 const a=(n*2371+4153)%10000;
 return String(a).padStart(4,'0')+String((a+31)%97).padStart(2,'0')
}
function format(d){return code(d).replace(/^(...)/,'$1 ')}
const catalog=new Map();
for(let b=0;b<breeds.length;b++)for(let s=0;s<4;s++)for(let g=0;g<4;g++)for(let l=0;l<lines.length;l++)catalog.set(code({b,s,g,l}),{b,s,g,l});
const lookup=str=>catalog.get(str.normalize('NFKC').replace(/[\s-]/g,''));
const reduce=matchMedia('(prefers-reduced-motion: reduce)'),canvas=$('card'),c=canvas.getContext('2d');
// v1 の品種・定型文は並び順も含め固定。変更時には版を分ける。
const key='oaiko-post-v1',baseUrl='https://oaiko-hamu.com/nade/post/';
const link=d=>baseUrl+'#v1-'+code(d);
const inputCode=value=>{
 let text=value.trim().replace(/^ハムが小さなお届けものを持ってきました。\s*/,'');
 // 別の言語で共有された定型の前置きも受け取る。リンク自体の検査は共通。
 for(const dict of Object.values(mail||{})){
  if(text.startsWith(dict.arrival)){text=text.slice(dict.arrival.length).trim();break}
 }
 return text.startsWith(baseUrl+'#v1-')?catalog.get(text.slice((baseUrl+'#v1-').length)):lookup(text)
};
let draft={b:0,s:Math.floor((new Date().getMonth()+10)%12/3),g:3,l:0},current=draft,mode='edit',part='still',loaded=-1,images={},base,sealedBase,serial=0,frame=0,original=null,editingReply=false;
draft.g=draft.s;
draft.b=Math.max(0,breeds.findIndex(([id])=>id===initial));
let disposed=false,shareTimer,shareDone;
const retry=document.createElement('button');retry.id='retry';retry.hidden=true;retry.textContent=(local?ui('again'):'もう一度読み込む');
$('hint').after(retry);
function say(s){$('hint').textContent=s}
function describe(d){return breeds[d.b][1]+'・'+seasons[d.s][0]+'・'+gifts[d.g]+'　'+lines[d.l].join(' ')}
function paint(pose='peek3',x=270,y=469,scale=1,stage='card',t=0){
 c.clearRect(0,0,1080,1350);const closed=['shut','walk','arrived'].includes(stage);
 c.drawImage(closed?sealedBase:base,0,0);
 c.save();c.scale(2,2);
 if(stage==='shut'){
  oval(c,270,479,168,17,'#41241123');envelope(c,270,377,320,current.g);
  c.restore();return
 }
 const id=pose,cell=cells?.[id],im=cell?images.sheet:images[id];
 const [l,top,r,b]=art[id][0];
 const size=(/^(walk|turn)/.test(id)?.47:.49)*scale*([1,2,3,5].includes(current.b)?.88:1);
 oval(c,x,y,104*scale,13*scale,'#56331129');
 c.save();c.translate(x,y);
 if(cell){
  const u=cell.unit*size;
  c.drawImage(im,...cell.source,-cell.cx*u,-cell.feet*u,cell.source[2]*u,cell.source[3]*u)
 }else c.drawImage(im,-(l+r)*size/2,-b*size,im.width*size,im.height*size);
 c.restore();
 if(stage==='walk'){
  if(!reduce.matches){
   for(let i=0;i<10;i++){
    const fx=30+(i*127)%466+10*Math.sin(t*2+i),fy=175+(t*55+i*47)%323;
    if(fx>110&&fx<410)continue;
    if(current.s===3)oval(c,fx,fy,2.7,2.7,'#ffffffdf');
    else if(current.s===1)star(c,fx,fy,4+Math.sin(6*t+i)*3,paper);
    else oval(c,fx,fy,3,7,current.s===0?'#ff9c99':'#ac4b19',i+t*2)
   }
  }
  const u=Math.min(1,t/.52),j=u*u*(3-2*u);
  envelope(c,270+2*j,377+96*j,320-199*j,current.g);
 }
 if(stage==='card'||stage==='arrived')envelope(c,272,473,121,current.g);
 if(stage==='gift'){
  if(part==='pet'&&!reduce.matches){
   for(let i=0;i<3;i++){
    const u=Math.min(1,Math.max(0,(t-1-i*.24)/1.65));
    c.save();c.globalAlpha=Math.sin(u*Math.PI);c.translate(230+i*45,265-u*85+12*i);
    c.scale(.6+.35*u,.6+.35*u);path(c,'M0 13C-32 -7 -9 -23 0 -10C9 -23 32 -7 0 13',rust);c.restore()
   }
  }
  const v=Math.min(1,t/.58),j=1-(1-v)**3;
  envelope(c,272,473+20*j,121-35*j,current.g);
  const gx=272+118*j,gy=473-60*j-74*Math.sin(j*Math.PI);
  c.shadowColor='#4f350344';c.shadowBlur=8;
  charm(c,current.g,gx,gy,19+26*j);c.shadowBlur=0;
  for(let i=0;i<8;i++)star(c,gx+60*Math.cos(i*.785),gy+60*Math.sin(i*.785),6+4*Math.sin(5*t+i),i%2?gold:'#fff')
 }
 c.restore()
}
function play(kind){
 cancelAnimationFrame(frame);part=kind;
 const still=reduce.matches;
 const begin=performance.now();
 function tick(ms){
  const t=still?9:Math.max(0,(ms-begin)/1000);
  if(kind==='deliver'){
   const u=Math.min(1,Math.max(0,(t-.08)/1.6)),a=u*u*(3-2*u);
   const pose=t<.26?'turn1':t<1.56?'walk'+Math.floor((t-.26)*8)%4:t<1.78?'turn1':t<1.98?'turn2':t<2.15?'peek1':t<2.31?'peek2':'peek3';
   paint(pose,135+a*135,344+a*125,.45+.55*a,'walk',t);
   if(t>=2.35){part='arrived';reader();return}
  }else if(kind==='pet'){
   const poses=['peek2','rest0','rest1','rest2','rest3','rest3','rest3','rest2','rest1','rest0','peek2','peek1'];
   paint(poses[Math.min(11,Math.floor(t*5))],270,469,1,'gift',t+1);
   if(t>=2.4){part='opened';reader();return}
  }else{
   paint(t<.15?'peek2':t<.35?'peek1':'peek3',270,469,1,'gift',t);
   if(t>=1.1){part='opened';reader();return}
  }
  frame=requestAnimationFrame(tick)
 }
 tick(begin)
}
async function decode(src){const im=new Image();im.src=src;await im.decode();return im}
async function show(d,view){
 d={...d};
 if(disposed)return;retry.hidden=true;
 const n=++serial;cancelAnimationFrame(frame);
 current={...d};mode=view;part='loading';
 $('desk').hidden=view!=='edit';
 $('picture').disabled=true;$('preview').disabled=$('save').disabled=true;
 $('reader').inert=true;
 $('reader').hidden=true;
 if(view!=='edit'||loaded!==d.b){
  c.clearRect(0,0,1080,1350);
  $('thumb').getContext('2d').clearRect(0,0,216,270)
 }
 say((local?ui('wait'):'お届けの準備中…'));
 try{
  if(loaded!==d.b){
   const src=breedSheets[breeds[d.b][0]],batch={};
   let parts=null;
   if(typeof src==='string'){batch.sheet=await decode(src);parts=measureSheet(batch.sheet)}
   else await Promise.all(poses.map(async id=>{batch[id]=await decode(art[id][1])}));
   if(n!==serial)return;
   images=batch;cells=parts;loaded=d.b
  }
  base=scene(d);sealedBase=view==='edit'?null:scene(d,true);
  $('controls').disabled=$('picture').disabled=$('preview').disabled=$('save').disabled=false;$('reader').inert=false;
  if(view==='edit'){
   part='still';paint();
   const thumb=$('thumb'),tc=thumb.getContext('2d');
   tc.clearRect(0,0,216,270);tc.drawImage(canvas,0,0,216,270);
   say(tr('open','絵を押して、受け取りを体験'));
   $('picture').setAttribute('aria-label',describe(d)+(local?' · '+local.open:'。受け取るところを見る'));
  }else{
   $('reader').hidden=false;part='sealed';paint('peek1',270,469,1,'shut');reader()
  }
 }catch{
  if(n!==serial)return;
  retry.hidden=false;retry.onclick=()=>show(d,view);
  $('desk').hidden=false;$('reader').inert=false;$('breed').disabled=false;$('controls').disabled=false;
  $('preview').disabled=$('save').disabled=true;
  say((local?ui('failed'):'絵を読み込めませんでした。もう一度お試しください。'))
 }
}
function edit(){
 $('preview').disabled=$('save').disabled=false;
 $('breed').value=draft.b;
 for(const [id,v] of [['seasons',draft.s],['gifts',draft.g]])[...$(id).children].forEach((b,i)=>b.setAttribute('aria-pressed',i===v));
 if($('line').options.length!==(editingReply?lines.length:8)){
  $('line').replaceChildren();
  lines.forEach(([text],i)=>{if(editingReply||i<8)$('line').add(new Option(text,i))})
 }
 $('line').value=draft.l;
 $('cancelReply').hidden=!editingReply;
 $('desk').querySelector('h1').textContent=editingReply?tr('reply','お返事を書く'):tr('snapPost','ハムの小さなお届け便');
 if(app)root.querySelector('header b').textContent=editingReply?tr('reply','お返事'):tr('snapPost','お手紙');
 $('lead').textContent=editingReply?tr('reply','届いた季節の便せんで、ひとことお返し。'):tr('lead','あの人に、ひとこと届けてもらおう。');
 return show(draft,'edit')
}
function reader(){
 const sealed=part==='sealed',done=part==='opened',preview=mode==='preview';
 const text=sealed?tr('open','封を開ける'):done?tr('pet','ハムをなでる'):tr('receive','贈り物を受け取る');
 $('title').textContent=sealed?tr('arrival','お届けものです。'):done?gifts[current.g]+(local?' · '+local.arrival:'が届きました。'):tr('arrival','小さな配達員が来たよ。');
 $('detail').textContent=sealed?seasons[current.s][7]+(local?' · ':'から、')+breeds[current.b][1]+(local?'':'がやってきます。'):done?lines[current.l].join(' '):tr('message','封筒に、ひとこと入っています。');
 $('action').textContent=text;
 if(app)root.querySelector('header b').textContent=preview?(local?ui('preview'):'見本'):tr('snapPost','お届けもの');
 $('reply').textContent=tr('reply','同じ便せんでお返事を書く');
 $('picture').setAttribute('aria-label',text);
 $('picture').style.touchAction=done?'pan-y':'auto';
 $('visit').hidden=app||!done||preview;
 $('keep').hidden=$('reply').hidden=!done||preview;
 $('sendPreview').hidden=!done||!preview;
 $('again').hidden=!done;$('back').textContent=preview?tr('bkPrev','編集に戻る'):tr('create','自分も一通つくる');
 $('keep').textContent=readBox()?.includes(code(current))?tr('saved','文箱に保存済み'):tr('keep','文箱にしまう');
 say(done?meanings[current.g]:preview?(local?ui('preview'):'受け取りの見本です'):sealed?tr('open','絵を押しても開けられます'):tr('message','封筒を押すと、ひとことが届きます'))
}
$('picture').addEventListener('pointermove',ev=>{
 if(part!=='opened'||!ev.buttons||reduce.matches)return;
 const r=canvas.getBoundingClientRect(),x=(ev.clientX-r.left)/r.width,y=(ev.clientY-r.top)/r.height;
 if(x>.29&&x<.71&&y>.37&&y<.67)play('pet')
});
function act(){
 if(mode==='edit'&&part==='still')return openCard(draft,'preview');
 if(part==='loading')return;
 if(part==='sealed'){play('deliver');if(part==='deliver'){$('picture').setAttribute('aria-label',tr('skip','到着までとばす'));$('action').textContent=tr('skip','到着までとばす');say((local?local.arrival:'とことこ、お届け中…'))}}
 else if(part==='deliver'){cancelAnimationFrame(frame);paint('peek3',270,469,1,'arrived');part='arrived';reader()}
 else if(part==='arrived')play('gift');
 else if(part==='opened')play('pet')
}
async function openCard(d,v){
 $('modal').close();scrollTop();await show(d,v);if(!disposed&&mode===v)$('title').focus({preventScroll:true})
}
function resume(){edit();scrollTop();(app?$('breed'):$('desk').querySelector('h1')).focus({preventScroll:true})}
function item(tag,text,fn){
 const e=document.createElement(tag);e.textContent=text;if(fn)e.onclick=fn;$('body').append(e);return e
}
function resetShare(){
 clearTimeout(shareTimer);
 if(shareDone&&window.__oaikoCinemaDone===shareDone)delete window.__oaikoCinemaDone;
 shareDone=null
}
function dialog(title){
 resetShare();
 $('heading').textContent=title;$('body').replaceChildren();$('status').textContent='';
 if(!$('modal').open)$('modal').showModal()
}
$('modal').onclose=()=>{if(!$('modal').open){resetShare();$('body').replaceChildren()}};
$('close').onclick=()=>$('modal').close();
$('receive').onclick=()=>{
 dialog(tr('open','お届け便を開く'));
 const e=item('input','');e.autocomplete='off';e.inputMode='text';e.maxLength=96;e.placeholder='000 000';e.setAttribute('aria-label',tr('number','お届け番号またはリンク'));
 function check(){
  const d=inputCode(e.value);
  if(!d){$('status').textContent=tr('wrong','番号を確認してください。届いた画像の右下にある6桁です。');e.focus();return}
  openCard(d,'inbox')
 }
 item('button',tr('receive','受け取る'),check).className='primary';
 item('p',tr('paste','画像右下の6桁、または届いたリンクを貼り付けてください。アプリの引き継ぎコードとは別です。'));
 item('button',(local?ui('preview'):'見本を受け取ってみる'),()=>openCard({b:2,s:3,g:3,l:4},'inbox'));
 e.onkeydown=ev=>{if(ev.key==='Enter'&&!ev.isComposing&&ev.keyCode!==229)check()};e.focus()
};
function readBox(){
 try{
  const list=JSON.parse(localStorage.getItem(key)??'[]');
  if(!Array.isArray(list)||list.some(v=>!catalog.has(v)))return null;
  return [...new Set(list)]
 }catch{return null}
}
function put(list){
 try{localStorage.setItem(key,JSON.stringify(list));return true}catch{return false}
}
$('keep').onclick=()=>{
 const v=code(current),list=readBox();
 if(!list){say(tr('failed','文箱を読み込めませんでした。画像やリンクを残しておいてください。'));return}
 if(list.includes(v)){say(tr('saved','すでに文箱に入っています。'));return}
 if(list.length>=30){say(tr('full','文箱は30通までです。先に一通取り出してください。'));return}
 if(put([v,...list])){reader();say(tr('saved','このブラウザの文箱にしまいました。'))}
 else say(tr('failed','保存できません。届いた画像を残しておいてください。'))
};
$('box').onclick=()=>{
 dialog(tr('box','文箱'));
 const list=readBox();
 if(!list){item('p',tr('failed','文箱を読み込めませんでした。ブラウザの保存設定をご確認ください。'));return}
 item('p',list.length?tr('privacy','このブラウザにしまったお届け便。番号が同じものは一通にまとまります。'):tr('empty','まだ空っぽです。届いた贈り物を開いたあと、ここにしまえます。'));
 for(const v of list){
  const d=catalog.get(v);
  const entry=item('div','');entry.className='entry';
  const read=item('button',describe(d),()=>openCard(d,'inbox'));read.className='saved';
  const icon=make(96,96);charm(icon.getContext('2d'),d.g,48,48,38);read.prepend(icon);entry.append(read);
  const remove=item('button',(local?(local.remove||lang.shopText('remove')):'文箱から外す'),()=>{
   if(!remove.dataset.confirm){remove.dataset.confirm='1';remove.textContent=(local?(local.confirm||window.oaikoAway.label('confirm')):'もう一度押すと外れます');remove.setAttribute('aria-label',remove.textContent);return}
   const latest=readBox();
   if(!latest||!put(latest.filter(x=>x!==v))){$('status').textContent=tr('failed','取り出せませんでした。');return}
   $('box').click();$('close').focus()
  });entry.append(remove);remove.className='plain';remove.setAttribute('aria-label',format(d)+(local?' · '+(local.remove||lang.shopText('remove')):'を文箱から外す'))
 }
};
$('save').onclick=()=>{
 const d={...draft};
 dialog(tr('prepare','この一通を届ける'));
 const im=item('img','');im.alt=describe(d);
 if(mode==='preview'){cancelAnimationFrame(frame);paint()}
 try{im.src=canvas.toDataURL()}catch{im.remove()}
 if(mode==='preview'){part='opened';paint('peek3',270,469,1,'gift',1);reader()}
 item('strong',format(d)).className='code';
 const url=link(d);
 item('p',tr('public','リンクを開くとハムが歩いて届けます。アプリは不要です。リンクや番号を知っている人は誰でも開けます。画像には最初から言葉が入ります。'));
 const field=item('input','');field.className='url';field.readOnly=true;field.value=url;field.setAttribute('aria-label',tr('link','お届けリンク'));field.onclick=()=>field.select();
 const message=tr('arrival','ハムが小さなお届けものを持ってきました。');
 if(app||navigator.share)item('button',tr('send','リンクを送る'),async()=>{
  if(app){native({t:'share',text:message+'\n'+url});return}
  try{await navigator.share({text:message,url})}catch(e){if(e.name!=='AbortError')$('status').textContent=tr('copy','リンクをコピーしてお送りください。')}
 }).className='primary';
 item('button',tr('copy','リンクをコピー'),async()=>{
  try{await navigator.clipboard.writeText(url);if(field.isConnected)$('status').textContent=tr('postCopied','リンクをコピーしました。')}
  catch{if(field.isConnected){field.focus();field.select();$('status').textContent=tr('manual','選択したリンクを長押ししてコピーしてください。')}}
 });
 item('button',tr('copyCode','番号だけコピー'),async()=>{
  try{await navigator.clipboard.writeText(code(d));if(field.isConnected)$('status').textContent=tr('postCopied','お届け番号をコピーしました。')}
  catch{if(field.isConnected)$('status').textContent=tr('manual','上の6桁を長押ししてコピーしてください。')}
 });
 if(!im.isConnected){item('p',tr('noImage','画像の書き出しができませんでした。リンクから届けられます。'));return}
 if(app){
  const android=window.__oaikoCinemaOS==='android';
  const send=item('button',android?(local?ui('folder'):'画像の保存先を選ぶ'):(local?ui('save'):'画像を保存・共有'),()=>{
   if(send.disabled)return;
   send.disabled=true;const id=Date.now();
   shareDone=(value,ok)=>{
    if(value!==id||!send.isConnected)return;
    resetShare();send.disabled=false;
    $('status').textContent=ok?(android?(local?ui('saved'):'保存しました。'):''):tr('failed','保存・共有を完了できませんでした。')
   };
   window.__oaikoCinemaDone=shareDone;
   shareTimer=setTimeout(()=>shareDone?.(id,false),60000);
   native({t:'cinema',id,data:im.src})
  })
 }else{
  const a=item('a',(local?ui('save'):'画像を保存'));a.download='oaiko-'+code(d)+'.png';a.href=im.src;
  item('p',local?local.holdImage:'保存できない場合は画像を長押ししてください。').className='mini'
 }
};
$('sendPreview').onclick=()=>$('save').click();
breeds.forEach((v,i)=>$('breed').add(new Option(v[1],i)));
for(let i=0;i<4;i++){
 const s=document.createElement('button');s.textContent=seasons[i][0];s.style.setProperty('--swatch',seasons[i][1]);
 s.onclick=()=>{draft.s=i;edit()};$('seasons').append(s);
 const b=document.createElement('button'),a=make(96,96);charm(a.getContext('2d'),i,48,48,38);
 b.append(a,gifts[i]);b.onclick=()=>{draft.g=i;edit()};$('gifts').append(b)
}
$('breed').onchange=e=>{draft.b=+e.target.value;edit()};
$('line').onchange=e=>{draft.l=+e.target.value;edit()};
$('action').onclick=$('picture').onclick=$('preview').onclick=act;
$('again').onclick=()=>openCard(current,mode);
$('back').onclick=resume;
$('reply').onclick=()=>{
 if(!editingReply)original={...draft};
 editingReply=true;draft={...current,l:8,g:(current.g+1)%4};resume()
};
$('cancelReply').onclick=()=>{editingReply=false;draft=original;resume()};

function route(){
 if($('modal').open)$('modal').close();
 const hash=location.hash;
 if(!hash){edit();return}
 const d=/^#v1-[0-9]{6}$/.test(hash)&&catalog.get(hash.slice(4));
 if(d){openCard(d,'inbox');return}
 resume();$('receive').click();$('status').textContent=tr('wrong','このリンクは開けません。画像があれば右下の番号をお試しください。')
}
if(app)edit();
else{window.addEventListener('hashchange',route,opt);route()}
return ()=>{
 disposed=true;serial++;cancelAnimationFrame(frame);events.abort();resetShare();
 $('modal').onclose=null;if($('modal').open)$('modal').close();
 canvas.width=0;images={};cells=base=sealedBase=null;root.replaceChildren()
}
};
