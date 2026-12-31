'use strict';
// お正月の企画「ハムの年賀状」と「ハムみくじ」。公開サイト（/nenga/・/omikuji/）とアプリの日本語表示で共用する。
// 年賀状の番号に入れるのは、品種・ことば・なでた拍・あいさつの種類だけ。名前・記録・端末の情報は入れない。
window.oaikoNewYear=(()=>{
const BREEDS='kinkuma djungarian robo campbell longhair pearl normal cream black panda satin'.split(' ');
const NAMES=['キンクマ','ジャンガリアン','ロボロフスキー','キャンベル','長毛','パールホワイト','ノーマル','クリーム','ブラック','パンダ','サテン'];
const SHOWN=6; // 選べるのは前の6品種。あとの5品種は、前から飼っている人の子だけ
const WORDS=[
 ['今年もよろしくね','去年は、ありがとう','いい一年になりますように','ことしも、のんびりいこう','また会おうね','いつも、ありがとう','あったかくして、すごしてね','がんばった日も、だめだった日も、\nおあいこ'],
 ['あったかくして、すごしてね','いつも、ありがとう','また会おうね','むりせず、のんびりね','そばに、いるからね','へんじは、いらないよ','ゆっくり、休んでね','がんばった日も、だめだった日も、\nおあいこ']
];
const HEAD=[['あけまして','おめでとう'],['寒中お見舞い','申し上げます']];
const PINE=[0,627,1254,627]; // しめ飾りは winter_pine.webp の下半分
const SITE='https://oaiko-hamu.com/';
// 年賀状のことばは日本語でも、受け取る人のストアは別に選べるようにする。
function visitor(){
 let locale;
 try{locale=new Intl.Locale(navigator.language)}catch{}
 const code=locale?.language,region=locale?.region;
 const lang=code==='zh'?((locale.script==='Hant'||['TW','HK','MO'].includes(region))?'zh-Hant':'zh-Hans'):
  code==='pt'?'pt-BR':['ja','ko','es','th','fr','de','it','id','vi','ar','hi'].includes(code)?code:'en';
 const store=lang==='ja'&&region==='JP'?'https://apps.apple.com/jp/app/id6836835986':'/store/?lang='+lang;
 const room=lang==='ja'?'/nade/':'/nade/index.'+lang+'.html';
 return {store,pet:breed=>room+(breed>=0&&breed<SHOWN?'#visit-'+BREEDS[breed]:'')};
}

/* ---------- 番号：4けた＋たしかめの1けた ---------- */
const GAP=[140,200,270,350,450,580,760,1000];
const near=ms=>GAP.reduce((k,g,i)=>Math.abs(g-ms)<Math.abs(GAP[k]-ms)?i:k,0);
const check=s=>{let t=7;for(const c of s)t=(t*31+parseInt(c,36)+1)%36;return t.toString(36)};
function pack({breed=0,word=0,kind=0,beat=[]}){ // beat：なでた時刻の間（ミリ秒）。1回だけなでたときは [0]
 const n=Math.min(beat.length,4),q=beat.slice(1,4).map(near);
 const r=[0,1,2+q[0],10+q[0]*8+q[1],74+q[0]*64+q[1]*8+q[2]][n];
 const s=(((r*11+breed)*10+word)*2+kind).toString(36).padStart(4,'0');
 return s+check(s)
}
function unpack(code){
 const s=String(code||'').toLowerCase();
 if(!/^[0-9a-z]{5}$/.test(s)||check(s.slice(0,4))!==s[4])return null;
 let v=parseInt(s,36);v=Math.floor(v/36);
 const kind=v%2;v=(v-kind)/2;const word=v%10;v=(v-word)/10;const breed=v%11,r=(v-breed)/11;
 if(r>585||word>=WORDS[kind].length)return null;
 const q=r<1?null:r<2?[]:r<10?[r-2]:r<74?[r-10>>3,r-10&7]:[r-74>>6,r-74>>3&7,r-74&7];
 return {breed,word,kind,beat:q?[0,...q.map(i=>GAP[i])]:[]}
}

/* ---------- ハムみくじ：32枚。凶は入れない ---------- */
const RANK=['大吉','中吉','小吉','吉','末吉','ハム吉'];
const ITEM=['願いごと','待ち人','失せもの','食べもの','ねむり'];
const LOTS=[
 [0,'今日は、なにをしても、まるです。','なにもしなくても、まるです。','口に出すと、ちょっと近づきます','おやつの時間に来ます','ほおぶくろの中にあります','さいしょの一口が、いちばん','ふとんは、味方です'],
 [0,'いいことが、となりまで来ています。','戸を、少しだけ開けておきましょう。','かないます。思ったより、はやく','もう、そこに','さがすのをやめたころに','あたたかいものが吉','よい夢を、ひとつ'],
 [0,'ほおぶくろ、いっぱいの一年。','こぼれた分は、だれかにあげましょう。','ひとつずつ、入っていきます','たくさん来ます。ちょっと多いかも','奥のほうから出てきます','おかわり、よし','食べたら、ねむくなります'],
 [0,'まわし車が、かるくまわる日。','やりたかったことを、ひとつだけ。','走りだせば、かないます','同じほうへ走っています','前に見た場所に、まだあります','かりっとしたものが吉','走ったぶん、ぐっすり'],
 [0,'あなたがいるだけで、明るい日。','ハムも、そう思っています。','だれかも、いっしょに願っています','あなたを待っている人がいます','明るいところで見つかります','半分こが吉','灯りを消すのが、楽しみな夜'],
 [0,'ひなたを見つけるのが、うまい一年。','見つけたら、すわりましょう。','あたたまったころに、かないます','ひなたにいます','窓のそばを、さがしましょう','みかんは、二こまで','お昼寝、大吉'],
 [0,'去年の「まあいいか」が、実になります。','手ばなしたぶん、両手があいています。','新しいほうが、かないます','思っていたのと、ちがう人','手ばなして、よかったもの','はじめての味が吉','考えごとは、朝のあなたへ'],
 [0,'えらいです。','もう、えらいです。','ごほうびに、かないます','ほめに来ます','なくしたことに気づいて、えらい','すきなものを、どうぞ','ねるだけで、えらい'],
 [1,'いそがなければ、ぜんぶ間に合います。','いそいでも、だいたい間に合います。','七割かなって、ちょうどいい','少しおくれて来ます','上着のポケット','ゆっくりかむと、あまくなります','五分だけ早く、ふとんへ'],
 [1,'小さないいことが、三つ。','数えた人だけが、気づきます。','小さいのから、かないます','三人めです','三番めの引き出し','三時のおやつが吉','三つ数えるうちに'],
 [1,'くんくん。よい風のにおい。','いつもとちがう道が、吉です。','寄り道の先に','曲がり角にいます','帰り道で見つかります','においで選んで、正解','窓を、ちょっと開けてから'],
 [1,'だれかに、ひとこと伝えるとよい日。','「ありがとう」なら、まちがいなし。','伝えたぶんだけ','返事が来ます','聞けば、だれかが知っています','おすそわけが吉','言えた夜は、ぐっすり'],
 [1,'すきなことに、もぐってよい日。','ほった穴は、あとで役に立ちます。','ほりすすめば、あたります','同じ穴にいます','床ざいの下','かくしておいたお菓子','丸くなるのが吉'],
 [1,'半分でも、よくできました。','のこり半分は、あしたの楽しみに。','半分、もうかなっています','半分まで来ています','かたほうは見つかります','腹八分目。……ハムには、むりです','二度寝、中吉'],
 [1,'あなたの「ふつう」が、だれかの「うれしい」。','いつもどおりで、いきましょう。','いつもの場所で、かないます','いつもの人','いつもの場所','いつもの、あれ','いつもどおり、丸くなって'],
 [2,'ちょっとだけ、いいかんじです。','ちょっとが、いちばん長つづき。','ちょっとずつ','ちょっと、手をふってみましょう','ちょっと動かすと、出てきます','ちょっといいお茶','ちょっとだけ、早寝'],
 [2,'つまずいた所に、どんぐり。','ころんだら、ついでにひろいましょう。','まわり道で、かないます','起こしに来てくれます','足もと','木の実が吉','今日のことは、今日まで'],
 [2,'毛づくろいの日。','身のまわりを、ひとつだけととのえて。','かたづいた所に、来ます','玄関で待ちましょう','かたづけると、出てきます','湯気の立つもの','まくらを、ぽんぽんと'],
 [2,'きこえないふりも、知恵のうち。','耳を、ぺたんとたたみましょう。','小声で言うのが吉','しずかな人','かさかさ、と音がします','しずかに食べられるもの','耳をたたんで、おやすみ'],
 [2,'あなたの一歩は、ハムの三十歩。','小さくても、ちゃんと進んでいます。','歩いたぶんだけ、近づきます','のんびり歩いて来ます','一歩、うしろ','歩いたあとの、甘いもの','足を、のばして'],
 [2,'あわてて入れた種も、あとで役に立ちます。','むだなことは、ひとつもありませんでした。','わすれたころに、かないます','むかしの知り合い','去年のかばんの中','買いおきの中に、当たりあり','今日の心配は、半分むだです'],
 [3,'よい日です。ふつうに、よい日。','それが、いちばんむずかしい。','そのうち、ふつうに','ふつうに来ます','ふつうに、机の上','白いごはんが吉','すう、すう'],
 [3,'三日坊主、よし。','三日も、つづいたので。','四日めに、また始めれば','三日後','三日前の服','三日めの煮物が吉','三度寝は、ほどほどに'],
 [3,'だれかの分まで、がんばらない日。','自分の分だけで、おなかいっぱい。','自分の分から、どうぞ','自分のはやさで来ます','人に、貸しています','ひとりじめ、よし','スマホを、ふせて'],
 [3,'丸いものに、縁あり。','みかん。おもち。ハム。','丸く、おさまります','丸い人','ころがっていきました','丸いもの、ぜんぶ','丸くなって'],
 [3,'あくびが、うつる日。','みんな、ちょっとねむいのです。','起きてから、考えましょう','ねぼけて来ます','まくらの下','目のさめる、すっぱいもの','ふあ……'],
 [4,'いまは、まだつぼみ。','あせらず、水だけあげましょう。','これから、ふくらみます','春になれば','雪がとけたら、出てきます','豆が吉。芽が出ます','毛布を、一枚ふやして'],
 [4,'うまくいかない日も、あります。','だめな日も、おあいこです。','あしたのあなたに、あずけて','ハムなら、います','今日はさがさなくて、よし','つくらない日が、あってよし','はやめに、今日をおしまいに'],
 [4,'うしろ歩きも、たまにはよし。','来た道が、よく見えます。','少し前の願いを、もう一度','ふり返ると、います','来た道に','なつかしい味が吉','寝返り、三回まで'],
 [4,'かじりかけで、いいのです。','つづきは、いつでも食べられます。','途中から、かないます','途中で、のんびりしています','かじったあとが、目じるし','のこりものに、福あり','読みかけの本を、ひらいて'],
 [5,'ハムに、えらばれました。','理由はありません。すきなだけです。','ハムが、かわりに願っておきました','ハムです','ハムがかくしました。すみません','ハムに、ひとつあげましょう','ハムと、いっしょに'],
 [5,'ほおぶくろの、いちばん奥から出ました。','しまっておいた、とっておきです。','とっておいたかいが、あります','ずっと、あなたを待っていました','ほおぶくろの、いちばん奥','とっておきを、今日食べる','ほおを、ふくらませたまま']
];
const kanji=n=>{const d='〇一二三四五六七八九';return n<10?d[n]:n<20?'十'+(n%10?d[n%10]:''):d[n/10|0]+'十'+(n%10?d[n%10]:'')};
const year=y=>String(y).replace(/\d/g,d=>'〇一二三四五六七八九'[d]);
const dateText=k=>{const [y,m,d]=k.split('-').map(Number);return year(y)+'年 '+kanji(m)+'月'+kanji(d)+'日'};

/* ---------- 絵：和紙・日の丸・青海波・しめ飾り。画面と、保存する画像で同じものを使う ---------- */
const RED='#c7392b',DEEP='#8c2820',INK='#41261a',PAPER='#fdf7ea',GOLD='#dba94f',FACE='"Oaiko Decol","Kaisei Decol","Hiragino Mincho ProN","Yu Mincho",serif';
const canvas=(w,h)=>Object.assign(document.createElement('canvas'),{width:Math.round(w),height:Math.round(h)});
const random=seed=>()=>(seed=seed*16807%2147483647)/2147483647;
function paper(c,w,h,kind){ // 長い繊維と、金の切り箔を少し
 const u=w/100,r=random(kind?91:27);
 c.fillStyle=kind?'#f3f5f3':PAPER;c.fillRect(0,0,w,h);
 c.lineCap='round';
 for(let i=0;i<340;i++){
  const x=r()*w,y=r()*h,a=r()*6.3,l=(1.5+r()*6)*u;
  c.strokeStyle=i%3?(kind?'#c3d0d2':'#e2cfa9'):'#fff';c.globalAlpha=.16+r()*.2;c.lineWidth=(.12+r()*.16)*u;
  c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+Math.cos(a)*l*.5+(r()-.5)*2*u,y+Math.sin(a)*l*.5+(r()-.5)*2*u,x+Math.cos(a)*l,y+Math.sin(a)*l);c.stroke()
 }
 if(!kind)for(let i=0;i<46;i++){
  const s=(.35+r()*r()*2.1)*u,edge=i%2,x=edge?(r()<.5?r()*r()*22:100-r()*r()*22)*u:r()*w,y=edge?(40+r()*80)*u:r()*46*u;
  c.save();c.translate(x,y);c.rotate(r()*3);c.globalAlpha=.35+r()*.4;c.fillStyle=i%4?'#d9ab4e':'#efd08a';c.fillRect(-s/2,-s/2,s,s*(.5+r()*.5));c.restore()
 }
 c.globalAlpha=1
}
function sun(c,s,kind){ // 木版ずりのような、少しかすれた円
 const r=random(5),R=s/2;
 c.save();c.beginPath();c.arc(R,R,R*.992,0,7);c.clip();
 c.fillStyle=kind?'#a9c0c9':RED;c.fillRect(0,0,s,s);
 for(let i=0;i<260;i++){
  c.globalAlpha=.05+r()*.07;c.strokeStyle=i%2?(kind?'#eef4f5':'#ffb09a'):(kind?'#6f8f9d':'#7c1710');c.lineWidth=s*(.001+r()*.004);
  const y=r()*s,x=r()*s,l=s*(.05+r()*.3);c.beginPath();c.moveTo(x,y);c.lineTo(x+l,y+(r()-.5)*s*.012);c.stroke()
 }
 c.restore();c.globalAlpha=1
}
function night(c,w,h){ // 元日の明け方は、細くなりかけた月が残っている
 const u=w/100,r=random(33),g=c.createLinearGradient(0,0,0,122*u);
 g.addColorStop(0,'#0f1636');g.addColorStop(.45,'#1d2653');g.addColorStop(.78,'#4b4173');g.addColorStop(1,'#9a6472');c.fillStyle=g;c.fillRect(0,0,w,h);
 for(let i=0;i<90;i++){const y=r()*r()*104,s=(.12+r()*r()*.42)*u;c.globalAlpha=(.35+r()*.65)*(1-y/150);c.fillStyle=i%5?'#fff':'#ffe6b5';c.beginPath();c.arc(r()*w,y*u,s,0,7);c.fill()}
 c.globalAlpha=1;c.fillStyle='#fff3d2';c.shadowColor='#ffe9b0';c.shadowBlur=5*u;
 c.beginPath();c.arc(75*u,25*u,6.4*u,Math.PI*.42,Math.PI*1.58);c.quadraticCurveTo(70.6*u,25*u,75*u+6.4*u*Math.cos(Math.PI*.42),25*u+6.4*u*Math.sin(Math.PI*.42));c.fill();c.shadowBlur=0
}
function dawn(c,w,h,kind){
 const g=c.createLinearGradient(0,0,0,122*w/100);
 (kind?['#8fa6c8','#b9c4da','#e6d3dc','#fbe3d3']:['#7d86bd','#c99fbd','#f6b590','#ffe0a0']).forEach((x,i)=>g.addColorStop([0,.42,.76,1][i],x));c.fillStyle=g;c.fillRect(0,0,w,h)
}
function seal(c,u,kind){ // 落款
 c.save();c.translate(91*u,142*u);c.rotate(-.04);c.scale(.86,.86);c.strokeStyle=c.fillStyle=kind?'#d6e5e8':'#ffe2ae';c.globalAlpha=.88;c.lineWidth=.42*u;
 c.beginPath();c.roundRect?c.roundRect(-3.9*u,-3.9*u,7.8*u,7.8*u,1.1*u):c.rect(-3.9*u,-3.9*u,7.8*u,7.8*u);c.stroke();
 c.font=`${3*u}px ${FACE}`;c.textAlign='center';c.textBaseline='middle';
 [['お',1.62,-1.6],['あ',1.62,1.7],['い',-1.62,-1.6],['こ',-1.62,1.7]].forEach(([t,x,y])=>c.fillText(t,x*u,y*u));c.restore()
}
function ground(c,w,kind){ // 高さは27。まんなかが少し高い丘に、青海波
 const u=w/100;c.save();c.scale(u,u);
 const hill=new Path2D('M0 4.4Q50 -3 100 4.4V28H0Z');
 c.fillStyle=kind?'#31505f':DEEP;c.fill(hill);c.save();c.clip(hill);
 c.strokeStyle=kind?'#a9c4cc':GOLD;c.globalAlpha=.34;c.lineWidth=.3;
 for(let j=0;j<13;j++)for(let i=-1;i<12;i++)for(const q of [4.9,3.4,1.9]){
  c.beginPath();const x=i*10+(j%2?5:0),y=j*2.5;c.arc(x,y+1.6,q,Math.PI*1.03,Math.PI*1.97);c.stroke()
 }
 c.restore();c.globalAlpha=1;c.strokeStyle=kind?'#dfeaec':GOLD;c.lineWidth=.8;c.stroke(new Path2D('M-1 4.5Q50 -3 101 4.5'));c.restore()
}
function vertical(c,text,x,y,size,step){c.font=`${size}px ${FACE}`;c.textAlign='center';c.textBaseline='middle';[...text].forEach((s,i)=>c.fillText(s,x,y+step*(i+.5)))}
const wishSize=t=>{const n=Math.max(...t.split('\n').map(s=>s.length));return t.includes('\n')?Math.min(5.3,80/n):Math.min(7,78/n)};
// 文字の置き方。画面と画像で同じ数字を使う
const LAY={sun:[19.5,55.5,61],ground:121,ham:[17.5,64.6,65],pine:[-3,-7.5,106],head:[{size:13,step:13.4,r:[88,46.5],l:[12,52.5]},{size:12,step:12.9,r:[88,17],l:[12,28]}],wish:[134,131.9],from:142.9};
async function cardImage(o,d,w=1181){
 const h=Math.round(w*1.48),u=w/100,a=canvas(w,h),c=a.getContext('2d'),kind=d.kind;
 paper(c,w,h,kind);
 let k=canvas(LAY.sun[2]*u,LAY.sun[2]*u);sun(k.getContext('2d'),k.width,kind);c.drawImage(k,LAY.sun[0]*u,LAY.sun[1]*u);
 k=canvas(w,27*u);ground(k.getContext('2d'),w,kind);c.drawImage(k,0,LAY.ground*u);
 if(kind)snow(c,u);
 else{const im=await load(o.deco.pine),q=o.deco.pineCut||[0,0,im.naturalWidth,im.naturalHeight];c.drawImage(im,...q,LAY.pine[0]*u,LAY.pine[1]*u,LAY.pine[2]*u,LAY.pine[2]*u*q[3]/q[2])}
 const im=await load(o.img(finalPose(d),BREEDS[d.breed]));
 const g=c.createRadialGradient(0,0,0,0,0,22*u);g.addColorStop(0,'#2c0b07a8');g.addColorStop(.55,'#2c0b0755');g.addColorStop(1,'#2c0b0700');
 c.save();c.translate(50*u,124.2*u);c.scale(1,.15);c.fillStyle=g;c.fillRect(-24*u,-24*u,48*u,48*u);c.restore();
 c.imageSmoothingQuality='high';c.drawImage(im,LAY.ham[0]*u,LAY.ham[1]*u,LAY.ham[2]*u,LAY.ham[2]*u);
 c.fillStyle=kind?'#27414d':INK;const t=LAY.head[kind],s=HEAD[kind];
 vertical(c,s[0],t.r[0]*u,t.r[1]*u,t.size*u,t.step*u);vertical(c,s[1],t.l[0]*u,t.l[1]*u,t.size*u,t.step*u);
 const word=WORDS[kind][d.word],size=wishSize(word),line=word.split('\n');
 c.fillStyle='#fff6e2';c.font=`${size*u}px ${FACE}`;line.forEach((x,i)=>c.fillText(x,50*u,(LAY.wish[line.length-1]+(i-(line.length-1)/2)*size*1.22)*u));
 c.fillStyle=kind?'#d6e5e8':'#ffe2ae';c.font=`${3.7*u}px ${FACE}`;c.fillText(fromText(d),50*u,LAY.from*u);seal(c,u,kind);
 return a
}
function snow(c,u){const r=random(14);c.fillStyle='#fff';for(let i=0;i<60;i++){c.globalAlpha=.5+r()*.5;c.beginPath();c.arc(r()*100*u,r()*118*u,(.4+r()*1.1)*u,0,7);c.fill()}c.globalAlpha=1}
const finalPose=d=>d.kind?'08_welcome':d.breed<SHOWN?'wear_haori':'08_welcome';
const fromText=d=>(d.kind?year(YEAR)+'年 '+(d.month===2?'二月':'一月'):year(YEAR)+'年 元旦')+(d.name?'　'+d.name+' より':'');
let YEAR=2027;
const cache=new Map();
function load(src){
 if(!cache.has(src)){const im=new Image();im.decoding='async';im.src=src;const p=im.decode?im.decode().then(()=>im):new Promise((y,n)=>{im.onload=()=>y(im);im.onerror=n});p.catch(()=>cache.delete(src));cache.set(src,p)}
 return cache.get(src)
}
let faceReady;
function font(src){
 if(!src)return Promise.resolve();
 if(!faceReady){const f=new FontFace('Oaiko Decol',`url(${src}) format("woff2")`);faceReady=f.load().then(()=>document.fonts.add(f)).catch(()=>{faceReady=null})}
 return Promise.race([faceReady,new Promise(r=>setTimeout(r,4000))])
}

const CSS=`
:host{display:block;color:${INK};--red:${RED};--deep:${DEEP};--line:#dcc9a6;--text:var(--body,"Hiragino Maru Gothic ProN","Zen Maru Gothic","Yu Gothic UI",sans-serif);font:16px/1.7 var(--text);-webkit-text-size-adjust:100%}
*{box-sizing:border-box}[hidden]{display:none!important}
.all{position:relative;min-height:100%;overflow:hidden;overflow:clip;background:#f1e4cc}
.wrap{position:relative;margin:auto;max-width:480px;padding:0 18px calc(28px + env(safe-area-inset-bottom))}
h1,h2,.d{font-family:${FACE};font-weight:400;letter-spacing:.03em}
h1{font-size:25px;line-height:1.4;margin:0;text-align:center}h1:focus{outline:0}
.lead{margin:4px 0 0;text-align:center;font-size:15px;line-height:1.65}
.hint,.words button,.slip dd,.say span,h1,.lead,.sheet p{word-break:keep-all;overflow-wrap:anywhere;text-wrap:balance}
.hint{min-height:1.7em;margin:12px 0 0;text-align:center;font-family:${FACE};font-size:18px;letter-spacing:.03em}
:where(button,a.b){appearance:none;font:inherit;font-weight:700;color:inherit;border:1.5px solid var(--line);background:#fffaf0;border-radius:999px;min-height:48px;padding:9px 18px;cursor:pointer;text-align:center;text-decoration:none;display:block;width:100%;-webkit-tap-highlight-color:transparent}
button:focus-visible,a:focus-visible{outline:3px solid #2d5c50;outline-offset:3px}
button:active{transform:translateY(1px)}
.go{background:var(--red);border-color:var(--red);color:#fff8ea;font-family:${FACE};font-weight:400;font-size:19px;letter-spacing:.06em;min-height:56px;box-shadow:0 3px 0 #8c2820}
.go:active{box-shadow:0 1px 0 #8c2820}
.stack{display:grid;gap:11px;margin-top:18px}
.quiet{border-color:transparent;background:transparent;text-decoration:underline;text-underline-offset:5px;font-weight:600}
.two{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.two>#again:only-child{grid-column:1/-1}
.top{display:flex;align-items:center;justify-content:space-between;min-height:56px;padding-top:env(safe-area-inset-top)}
.top a,.top button{width:auto;border:0;background:transparent;font-weight:700;padding:8px 4px;min-height:44px;font-size:16px;text-decoration:none;display:flex;align-items:center}
.top a{font-family:${FACE};font-weight:400;font-size:20px;color:#9c3325}

/* はがき。--u は幅の100分の1 */
.stage{position:relative;margin:14px auto 0;width:min(100%,calc((100dvh - 236px)/1.48),400px);perspective:1500px;touch-action:none}
.own .stage{width:min(100%,clamp(236px,calc((100dvh - 306px - env(safe-area-inset-top) - env(safe-area-inset-bottom))/1.48),400px))}
.make .stage{width:min(60%,236px);touch-action:pan-y}
.flip{position:relative;width:100%;padding-top:148%;transform-style:preserve-3d;transition:transform .95s cubic-bezier(.3,.05,.2,1)}
.flip.back{transform:rotateY(180deg)}.flip.now{transition:none}
.card,.addr{position:absolute;inset:0;overflow:hidden;border-radius:calc(2.2*var(--u));backface-visibility:hidden;-webkit-backface-visibility:hidden;background:${PAPER};box-shadow:0 calc(1.6*var(--u)) calc(5*var(--u)) #5b35172e,0 1px 2px #5b351738;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
.flip .card{transform:rotateY(180deg)}.make .card{transform:none}
.card>*,.addr>*{position:absolute;pointer-events:none}
.card canvas{display:block}
.paper{inset:0;width:100%;height:100%}
.night,.dawn{inset:0;width:100%;height:100%;opacity:0;transition:opacity 1.1s}.seal{inset:0;width:100%;height:100%}
.sun{left:${LAY.sun[0]}%;width:${LAY.sun[2]}%;top:calc(${LAY.sun[1]}*var(--u));transition:transform 1.25s cubic-bezier(.22,.7,.25,1)}
.ground{left:0;width:100%;top:calc(${LAY.ground}*var(--u))}
.pine{left:${LAY.pine[0]}%;width:${LAY.pine[2]}%;top:calc(${LAY.pine[1]}*var(--u));transition:transform .9s cubic-bezier(.2,.9,.3,1.12),opacity .5s}
.flake{inset:0;width:100%;height:100%}
.shade{left:27%;top:calc(120.8*var(--u));width:46%;height:calc(7*var(--u));background:radial-gradient(closest-side,#2c0b07a8,#2c0b0755 55%,#2c0b0700)}
.ham{left:${LAY.ham[0]}%;top:calc(${LAY.ham[1]}*var(--u));width:${LAY.ham[2]}%;padding-top:${LAY.ham[2]}%;transform-origin:50% 91%}
.ham img{position:absolute;inset:0;width:100%;height:100%;opacity:0;transition:opacity .22s;transform-origin:50% 91%}
.ham img.on{opacity:1}
.v{margin:0;font-family:${FACE};color:${INK};text-align:center;line-height:1}
.v span{display:block;clip-path:inset(0 0 0 0);transition:clip-path .34s linear}
.cold .v{color:#27414d}
.wish,.from{left:0;right:0;margin:0;text-align:center;font-family:${FACE};transform:translateY(-50%);line-height:1.22;white-space:pre-line;color:#fff6e2}
.wish,.from,.seal{transition:opacity .7s}
.from{top:calc(${LAY.from}*var(--u));font-size:calc(3.7*var(--u));color:#ffe2ae}
.cold .from{color:#d6e5e8}
.dim{inset:0;background:#141a3a;-webkit-mask:linear-gradient(#0000 30%,#000 56%);mask:linear-gradient(#0000 30%,#000 56%);mix-blend-mode:multiply;opacity:0;transition:opacity 1.1s}
.card[data-s="0"] .night{opacity:1}.card[data-s="1"] .night{opacity:.62}.card[data-s="0"] .dawn,.card[data-s="1"] .dawn,.card[data-s="2"] .dawn{opacity:1}
.card[data-s="0"] .dim{opacity:.58}.card[data-s="1"] .dim{opacity:.34}.card[data-s="2"] .dim{opacity:.08}
.card[data-s="0"] .sun{transform:translateY(112%)}.card[data-s="1"] .sun{transform:translateY(74%)}.card[data-s="2"] .sun{transform:translateY(34%)}
.card[data-s="0"] .pine,.card[data-s="1"] .pine,.card[data-s="2"] .pine{transform:translateY(-105%);opacity:0}
.card[data-s="0"] .r span,.card[data-s="1"] .r span,.card[data-s="0"] .l span,.card[data-s="1"] .l span,.card[data-s="2"] .l span{clip-path:inset(0 0 100% 0)}
.card:not([data-s="4"]) .wish,.card:not([data-s="4"]) .from,.card:not([data-s="4"]) .seal{opacity:0}
.hit{position:absolute;inset:0;z-index:3;border:0;border-radius:12px;background:transparent;min-height:0;padding:0;width:100%;height:100%;touch-action:inherit;cursor:grab}
.hit:active{transform:none}
.hop img.on{animation:hop .42s cubic-bezier(.3,.7,.3,1)}
@keyframes hop{0%,100%{transform:none}28%{transform:scale(1.055,.93)}62%{transform:translateY(-2.4%) scale(.985,1.025)}}
.leaf{left:0;top:0;width:calc(var(--w)*var(--u));height:calc(var(--w)*var(--u)*var(--h));background:var(--c);border-radius:var(--q);animation:leaf var(--t) cubic-bezier(.25,.6,.45,1) var(--e) both;z-index:2}
@keyframes leaf{0%{opacity:0;transform:translate(calc(var(--x)*var(--u)),calc(var(--y)*var(--u))) rotate(0)}12%{opacity:1}80%{opacity:1}100%{opacity:0;transform:translate(calc(var(--x2)*var(--u)),calc(var(--y2)*var(--u))) rotate(var(--r))}}

/* お年玉。ハムの手もとに出てくるポチ袋 */
.pochi{position:absolute;z-index:4;left:50%;top:calc(97.6*var(--u));width:calc(21.6*var(--u));height:calc(32.8*var(--u));margin-left:calc(-10.8*var(--u));padding:0;min-height:0;border:0;border-radius:calc(.8*var(--u));background:transparent;color:${INK};filter:drop-shadow(0 calc(1*var(--u)) calc(1.6*var(--u)) #2c0b0780);transform-origin:50% 100%;animation:pochi .62s cubic-bezier(.2,.9,.3,1.25) both,sway 2.6s ease-in-out .9s infinite}
.pochi svg{position:absolute;inset:0;width:100%;height:100%}
.pochi b{position:absolute;left:0;right:0;top:calc(11.1*var(--u));font:400 calc(5.9*var(--u))/1.1 ${FACE}}.pochi b span{display:block}
.pochi.open{animation:gone .5s cubic-bezier(.4,0,.7,.4) both;pointer-events:none}
@keyframes pochi{0%{opacity:0;transform:translateY(calc(12*var(--u))) scale(.3) rotate(-14deg)}40%{opacity:1}100%{transform:none}}
@keyframes sway{0%,64%,100%{transform:none}72%{transform:rotate(-3deg)}80%{transform:rotate(2.6deg)}88%{transform:rotate(-1.6deg)}}
@keyframes gone{30%{opacity:1;transform:translateY(calc(-3*var(--u))) scale(1.08)}100%{opacity:0;transform:translateY(calc(-26*var(--u))) scale(.5)}}
.leaf.seed{background:var(--c) center/contain no-repeat;border-radius:0}

/* あて名の面 */
.addr{color:${INK}}
.zip{right:6%;top:calc(6*var(--u));display:flex;gap:calc(1*var(--u))}
.zip b{display:grid;place-items:center;width:calc(6.2*var(--u));height:calc(8.6*var(--u));border:max(1px,calc(.32*var(--u))) solid #d6604c;font:400 calc(5.4*var(--u))/1 ${FACE}}
.zip b:nth-child(3){margin-right:calc(1.6*var(--u))}
.stamp{left:6.5%;top:calc(6*var(--u));width:calc(21*var(--u));height:calc(25.2*var(--u));filter:drop-shadow(0 calc(.2*var(--u)) calc(.4*var(--u)) #9c7a4c8c)}
.stamp>i{--d:calc(2.1*var(--u));position:absolute;inset:0;background:#fffef9;-webkit-mask:radial-gradient(circle calc(.62*var(--u)),#0000 94%,#000) calc(var(--d)/-2) calc(var(--d)/-2)/var(--d) var(--d),linear-gradient(#000 0 0) 50%/calc(100% - 1.5*var(--u)) calc(100% - 1.5*var(--u)) no-repeat}
.stamp u{position:absolute;inset:calc(1.9*var(--u));background:${RED};overflow:hidden;text-decoration:none}
.stamp u::before{content:"";position:absolute;left:12%;width:76%;top:8%;padding-top:76%;border-radius:50%;background:#f6e7c8}
.stamp img{position:absolute;left:-5%;width:110%;top:4%}
.stamp small{position:absolute;left:0;right:0;bottom:0;padding:calc(.75*var(--u)) 0;background:${DEEP};text-align:center;font:400 calc(2.7*var(--u))/1 ${FACE};color:#fff6e2;letter-spacing:.1em}
.post{left:19%;top:calc(15.5*var(--u));width:calc(20*var(--u));height:calc(20*var(--u));border:max(1px,calc(.5*var(--u))) solid #54433a;border-radius:50%;opacity:.55;transform:rotate(-13deg);display:grid;align-content:center;text-align:center;font:400 calc(3.1*var(--u))/1.35 ${FACE}}
.nen{left:11%;top:calc(34*var(--u));color:${RED};font:400 calc(5.6*var(--u))/1 ${FACE};letter-spacing:.12em}
.to{left:50%;top:calc(47*var(--u));transform:translateX(-50%);font:400 calc(14*var(--u))/1.12 ${FACE};text-align:center;margin:0}
.to span,.by span{display:block}
.by{left:11%;bottom:calc(27*var(--u));font:400 calc(5*var(--u))/1.14 ${FACE};text-align:center;margin:0}
.lot{left:0;right:0;bottom:0;height:calc(20*var(--u));background:#fbe9d2;border-top:max(1px,calc(.4*var(--u))) solid #d6604c;color:#b43a2b;font-family:${FACE};display:flex;align-items:center;justify-content:center;gap:calc(4*var(--u));font-size:calc(4.6*var(--u));letter-spacing:.05em}
.addr.cold{color:#27414d}.cold .stamp u{background:#6f93a3}.cold .stamp u::before{background:#e6eff1}.cold .stamp small{background:#31505f}
.cold .zip b{border-color:#8fa9b3}.cold .lot{background:#e3ebed;border-color:#8fa9b3;color:#31505f}
.lot b{font-weight:400;font-size:calc(6.6*var(--u));letter-spacing:.14em;color:${INK}}

/* つくる */
.label{display:flex;align-items:baseline;justify-content:space-between;margin:12px 0 7px;font-family:${FACE};font-size:18px}
.mid{align-items:center;margin-top:16px}
.label small{font:500 14px/1.5 var(--text);color:#6d4a34}
.kids{display:grid;grid-template-columns:repeat(6,1fr);gap:7px}
.kids.seven{grid-template-columns:repeat(7,1fr);gap:5px}
.kids button{position:relative;padding:0;min-height:0;aspect-ratio:1;border-radius:16px;overflow:hidden;background:#fbeed6}
.kids img{position:absolute;left:-30%;top:-14%;width:172%;max-width:none}
.words{display:flex;flex-wrap:wrap;gap:8px}
.words button{width:auto;min-height:44px;padding:7px 14px;font-family:${FACE};font-weight:400;font-size:16px;line-height:1.35;border-radius:14px}
[aria-pressed=true]{border-color:var(--red)!important;box-shadow:inset 0 0 0 1.5px var(--red);background:#fff!important}
.words [aria-pressed=true]{background:var(--red)!important;color:#fff8ea}
.kinds{display:flex;gap:2px;padding:3px;border-radius:999px;background:#e5d3b1}
.kinds button{border:0;background:transparent;width:auto;min-height:44px;padding:4px 13px;font-size:15px;white-space:nowrap}
.bar{position:sticky;bottom:0;z-index:4;margin:18px -18px 0;padding:14px 18px calc(14px + env(safe-area-inset-bottom));background:linear-gradient(#f1e4cc00,#f1e4cc 26%)}

.kinds [aria-pressed=true]{box-shadow:none;background:#fffaf0!important}
.beat{display:flex;gap:6px;align-items:center;justify-content:center;min-height:34px;margin:8px 0 0;font-size:15px;line-height:1.5;text-align:center}
.beat svg{width:20px;height:20px;flex:none;fill:#d9bfa0;transition:fill .15s,transform .2s}.beat svg.on{fill:var(--red)}.beat svg.now{transform:scale(1.35)}
.note{font-size:14px;line-height:1.7;margin:14px 0 0;text-align:center;color:#5d3f2c}
dialog{border:0;padding:0;margin:auto auto 0;width:min(100%,480px);max-width:none;max-height:92dvh;border-radius:26px 26px 0 0;background:#fdf6e7;color:inherit;overscroll-behavior:contain}
dialog::backdrop{background:#2d160dad}
.sheet{padding:22px 20px calc(22px + env(safe-area-inset-bottom))}
.sheet h2{font-size:23px;margin:0 0 4px;text-align:center}
.sheet p{margin:0;text-align:center;font-size:15px}
.line{background:#06a94d;border-color:#06a94d;color:#fff}
.url{user-select:text;-webkit-user-select:text;font-size:14px;background:#fffdf7;border:1px solid var(--line);border-radius:12px;padding:10px 12px;margin-top:12px!important}
.got{display:block;margin:14px auto 0;max-width:100%;max-height:46dvh;border-radius:8px;box-shadow:0 4px 16px #5b351733;-webkit-touch-callout:default;user-select:auto;-webkit-user-select:auto}
.app i{font-style:normal;display:inline-block}
.app{display:grid;grid-template-columns:64px 1fr;gap:2px 13px;align-items:center;margin-top:24px;padding:16px;border-radius:22px;background:#fffaf0}
.app img{width:64px;height:64px;align-self:center;object-fit:cover;grid-row:1/3;border-radius:18px;background:#f6dfb9}
.app b{font-family:${FACE};font-weight:400;font-size:18px;line-height:1.45}
.app small{font-size:14px;line-height:1.5;color:#5d3f2c}
.app a{grid-column:1/3;margin-top:8px}

/* みくじ */
.shrine{background:#d8e2e8}
.shrine .bg{position:absolute;inset:0;background-size:cover;background-position:50% 100%}
.shrine .bg::after{content:"";position:absolute;inset:0;background:linear-gradient(#f4f8fae6 0,#f4f8fa99 24%,#f4f8fa00 44%)}
.shrine .wrap{min-height:100dvh;display:flex;flex-direction:column}
.play{position:relative;flex:1;min-height:330px;touch-action:none}
.play .ham{position:absolute;left:50%;top:auto;bottom:0;width:min(94%,372px,52dvh);padding-top:0;aspect-ratio:1;transform:translate(-50%,7%)}
.play .ham img{filter:brightness(1.02) saturate(.95)}
.play .shade{position:absolute;left:50%;top:auto;bottom:calc(min(94vw,372px,52dvh)*.035 - 13px);width:min(66%,256px);height:28px;transform:translateX(-50%);background:radial-gradient(closest-side,#2a1409c4,#2a14096b 42%,#2a140900)}
.shrine .hint{align-self:center;min-height:0;margin:14px 0 6px;padding:7px 20px;border-radius:999px;background:#fffaf0e8;box-shadow:0 3px 12px #3b1c1226}
.pop{position:absolute;left:50%;bottom:48%;width:44px;height:92px;margin-left:-22px;background:linear-gradient(90deg,#fffdf4,#fff 45%,#f4ecd9);border:solid #fffdf4;border-width:3px 4px;outline:1.5px solid var(--red);outline-offset:-6px;border-radius:3px;display:grid;place-items:center;font:400 13px/1.18 ${FACE};color:var(--red);writing-mode:vertical-rl;letter-spacing:.04em;opacity:0;box-shadow:0 5px 12px #3b1c1240;pointer-events:none}
.pop.go2{animation:pop 1s cubic-bezier(.2,.8,.3,1) forwards}
@keyframes pop{0%{opacity:0;transform:translateY(46px) scale(.12) rotate(-30deg)}14%{opacity:1}60%{transform:translateY(-86px) scale(1.05) rotate(9deg);opacity:1}100%{transform:translateY(-118px) scale(1.25) rotate(0);opacity:0}}
.slip{position:relative;width:min(100%,336px);margin:16px auto 0;background:#fffcf3;border-radius:5px;padding:9px;box-shadow:0 10px 30px #3b1c1230;animation:roll .7s cubic-bezier(.25,.8,.3,1) both}
@keyframes roll{0%{clip-path:inset(0 0 100% 0)}100%{clip-path:inset(-40px)}}
.rain{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:2;--u:3.4px}.rain .leaf{position:absolute}
.slip>div{border:1.5px solid var(--red);border-radius:3px;padding:0 16px 16px}
.slip header{display:flex;justify-content:space-between;align-items:center;margin:0 -16px;padding:7px 14px;background:var(--red);color:#fff8ea;font-family:${FACE};font-size:16px;letter-spacing:.08em}
.rank{display:block;text-align:center;font-family:${FACE};font-size:76px;line-height:1.1;letter-spacing:.1em;padding-left:.1em;margin:16px 0 6px;color:var(--red)}
.rank.rare{font-size:62px}
.say{margin:0;text-align:center;font-family:${FACE};font-size:18px;line-height:1.75;text-wrap:balance}
.say span{display:block}
.slip dl{margin:14px 0 0;border-top:1px dashed #d9a596;padding-top:10px;display:grid;grid-template-columns:4.6em 1fr;gap:5px 8px;font-size:15px;line-height:1.6}
.slip dt{font-family:${FACE};color:#a93224}.slip dd{margin:0}
.all.inapp .top{min-height:52px}
@media (max-width:370px){.kids.seven{grid-template-columns:repeat(4,1fr)}}
@media (max-width:350px){h1{font-size:22px}.kids{grid-template-columns:repeat(3,1fr)}.kids button{aspect-ratio:1.5}.kids img{left:-10%;top:-30%;width:120%}.kids.seven{grid-template-columns:repeat(4,1fr)}.kids.seven button{aspect-ratio:1.2}.rank{font-size:64px}}
@media (min-width:760px){.wrap{max-width:520px}.make .wrap{max-width:900px;display:grid;grid-template-columns:350px 1fr;gap:0 52px;align-items:start}.make .top,.make .head{grid-column:1/3}.make .left{grid-row:span 2}.make .bar{grid-column:2;position:static;margin:0;padding:14px 0 0}.make .left{position:sticky;top:18px}.make .stage{width:320px}.kids,.kids.seven{gap:10px}.stage{width:min(100%,calc((100dvh - 236px)/1.48),420px)}
 .shrine{background:linear-gradient(#e3eaee,#d5cdc3 46%,#a28b78)}.shrine .bg{left:calc(50% - 380px);right:auto;width:760px;background-position:50% 56%;-webkit-mask:linear-gradient(90deg,#0000,#000 16%,#000 84%,#0000)}}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-delay:0s!important;transition-duration:.01ms!important}.leaf{display:none}}
`;
// 梅結びの水引をかけた、白いポチ袋
const POCHI=(()=>{
 const ring=(r,w,c)=>[0,1,2,3,4].map(i=>{const a=(i*72-90)*Math.PI/180;return `<circle cx="${(Math.cos(a)*4.5).toFixed(2)}" cy="${(Math.sin(a)*4.5).toFixed(2)}" r="${r}" fill="none" stroke="${c}" stroke-width="${w}"/>`}).join('');
 return `<svg viewBox="0 0 81 123" aria-hidden="true"><rect width="81" height="123" rx="2.4" fill="#fffdf6"/><path d="M0 2.4Q0 0 2.4 0H78.6Q81 0 81 2.4V19L40.5 25 0 19Z" fill="#fbf1dc"/><path d="M0 19 40.5 25 81 19" fill="none" stroke="#e3cfa8" stroke-width=".9"/><g transform="translate(40.5 23.5) scale(1.28)"><path d="M-31.6 -.9H-7M7 -.9H31.6M-31.6 1H-7M7 1H31.6" stroke="#c7392b" stroke-width="1"/><path d="M-31.6 .05H-7M7 .05H31.6" stroke="#dba94f" stroke-width=".7"/>${ring(3.7,1.5,'#c7392b')}${ring(3.7,.5,'#f2d28a')}<circle r="1.5" fill="#dba94f"/></g></svg>`
})();
const PAW='<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="16" rx="5.6" ry="4.6"/><ellipse cx="4.6" cy="11" rx="2.2" ry="2.9"/><ellipse cx="9.3" cy="6.6" rx="2.2" ry="3"/><ellipse cx="14.9" cy="6.6" rx="2.2" ry="3"/><ellipse cx="19.5" cy="11" rx="2.2" ry="2.9"/></svg>';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const wait=ms=>new Promise(r=>setTimeout(r,ms));

/* ---------- 画面の土台 ---------- */
function open(host,o){
 // o：mode（nenga・mikuji・gantan）、img(姿,品種)、deco{pine,pineCut,jinja,seed,font}、kind（はじめに選ぶあいさつ）、breed、name、code、today（年-月-日）、saved・save（きょうの番号）、native、go(mode)、close、gift、buzz、chime
 let root;const stop=new AbortController(),opt={signal:stop.signal},app=!!o.native;
 const ios=/iP(hone|ad|od)/.test(navigator.userAgent)||/Mac/.test(navigator.platform||'')&&navigator.maxTouchPoints>1;
 const today=o.today,md=Number(today.slice(5,7))*100+Number(today.slice(8));
 YEAR=Number(today.slice(0,4))+(md>=1101?1:0);
 const mine=Math.max(0,BREEDS.indexOf(o.breed||'kinkuma'));
 let live=null,size=null;
 const $=(s,r=root)=>r.querySelector(s);
 const put=(html,cls)=>{live?.();live=null;size?.disconnect();root.innerHTML=`<style>${CSS}</style><div class="all ${cls||''} ${app?'inapp':''}">${html}</div>`;host.scrollTop=0;if(!app)scrollTo(0,0)};
 const topBar=()=>`<div class="top">${app?'<button type="button" id="bye">‹ もどる</button>':`<a href="/">おあいこ</a>`}</div>`;
 const bye=()=>{const b=$('#bye');if(b)b.onclick=()=>o.close?.()};
 const buzz=ms=>{try{o.buzz?.(ms)}catch{}};

 /* はがきの絵の面 */
 function card(d,el){
  el.className='card'+(d.kind?' cold':'');
  const t=LAY.head[d.kind],[a,b]=HEAD[d.kind],word=WORDS[d.kind][d.word];
  const col=(s,p,c)=>`<p class="v ${c}" style="left:calc(${p[0]-t.size/2}*var(--u));width:calc(${t.size}*var(--u));top:calc(${p[1]}*var(--u));font-size:calc(${t.size}*var(--u))">${[...s].map((x,i)=>`<span style="height:calc(${t.step}*var(--u));line-height:calc(${t.step}*var(--u));transition-delay:${i*150}ms">${x}</span>`).join('')}</p>`;
  el.innerHTML=`<canvas class="paper"></canvas><canvas class="dawn"></canvas><canvas class="night"></canvas><canvas class="sun"></canvas><canvas class="ground"></canvas>${d.kind?'<canvas class="flake"></canvas>':'<canvas class="pine"></canvas>'}<i class="shade"></i><div class="ham"></div>${col(a,t.r,'r')}${col(b,t.l,'l')}<p class="wish" style="top:calc(${LAY.wish[word.split('\n').length-1]}*var(--u));font-size:calc(${wishSize(word)}*var(--u))">${esc(word)}</p><p class="from">${esc(fromText(d))}</p><canvas class="seal"></canvas><i class="dim"></i>`;
  const u=el.clientWidth/100,k=Math.min(devicePixelRatio||1,2.5),fit=(s,w,h,f)=>{const c=$(s,el);c.width=Math.round(w*u*k);c.height=Math.round(h*u*k);f(c.getContext('2d'),c.width,c.height)};
  fit('.paper',100,148,(c,w,h)=>paper(c,w,h,d.kind));fit('.sun',LAY.sun[2],LAY.sun[2],(c,w)=>sun(c,w,d.kind));fit('.ground',100,27,(c,w)=>ground(c,w,d.kind));fit('.night',100,148,night);fit('.dawn',100,148,(c,w,h)=>dawn(c,w,h,d.kind));fit('.seal',100,148,(c,w)=>seal(c,w/100,d.kind));
  if(d.kind)fit('.flake',100,148,(c,w)=>snow(c,w/100));
  else{const q=o.deco.pineCut;load(o.deco.pine).then(im=>{const r=q||[0,0,im.naturalWidth,im.naturalHeight];if(el.isConnected)fit('.pine',LAY.pine[2],LAY.pine[2]*r[3]/r[2],(c,w,h)=>c.drawImage(im,...r,0,0,w,h))}).catch(()=>{})}
  return el
 }
 async function pose(el,name,breed){ // 次の姿を読み終えてから入れ替える
  const box=$('.ham',el),src=o.img(name,BREEDS[breed]);let im=box.querySelector(`img[data-p="${name}"]`);
  if(!im){im=new Image();im.alt='';im.draggable=false;im.dataset.p=name;im.src=src;box.append(im)}
  // 通信が遅いとき、先に頼んだ寝姿で新しい姿を隠さない。次の絵が届かない間は今の姿を保つ。
  box.dataset.pose=name;
  const show=()=>{if(box.dataset.pose===name&&im.naturalWidth)for(const x of box.children)x.classList.toggle('on',x===im)};
  let timer;
  try{await Promise.race([im.decode().then(show,show),new Promise(r=>{timer=setTimeout(r,2200)})])}finally{clearTimeout(timer)}
 }
 const hop=el=>{const h=$('.ham',el);h.classList.remove('hop');void h.offsetWidth;h.classList.add('hop')};
 function leaves(el,cold,seed){ // 梅の花びらと金ぱくが、ひとしきり舞う。寒中お見舞いは雪、お年玉はひまわりの種
  const r=random(Math.floor(performance.now())+1);
  for(let i=0;i<22;i++){
   const x=r()*100,gold=!cold&&i%4===0,l=document.createElement('i');l.className=seed?'leaf seed':'leaf';
   const v={'--w':cold?1+r()*1.8:gold?1.7+r():2.4+r()*1.8,'--h':gold||cold?1:.82,'--c':cold?'#fff':gold?GOLD:i%2?'#fff':'#f2a7a8','--q':cold?'50%':gold?'0':'60% 40% 60% 40%/70% 60% 40% 30%','--t':2.6+r()*2.2+'s','--e':r()*.9+'s','--x':x,'--y':-6,'--x2':x+(r()-.5)*46,'--y2':70+r()*62,'--r':(r()*900-450)+'deg'};
   if(seed)Object.assign(v,{'--w':7+r()*3,'--h':1,'--c':`url("${seed}")`,'--t':1.5+r()*1.1+'s','--e':r()*.45+'s'});
   for(const [k,q] of Object.entries(v))l.style.setProperty(k,q);el.append(l);l.addEventListener('animationend',()=>l.remove(),{once:true})
  }
 }
 // なでる：指を少しすべらせるか、ふれて離すと1回。キーボードは Enter と Space
 function petting(hit,fn){
  let p=null;
  hit.addEventListener('pointerdown',e=>{if(e.button)return;p={id:e.pointerId,x:e.clientX,y:e.clientY,done:false};try{hit.setPointerCapture(e.pointerId)}catch{}},opt);
  hit.addEventListener('pointermove',e=>{if(!p||p.id!==e.pointerId)return;const d=Math.hypot(e.clientX-p.x,e.clientY-p.y);if(!p.done&&d>42){p.done=true;fn(e)}},opt);
  hit.addEventListener('pointerup',e=>{if(!p||p.id!==e.pointerId)return;if(!p.done)fn(e);p=null},opt);
  hit.addEventListener('pointercancel',()=>{p=null},opt);
  hit.addEventListener('click',e=>{if(e.detail===0)fn(e)},opt)
 }
 const measure=el=>{const f=()=>{if(el.clientWidth)el.parentElement.style.setProperty('--u',el.clientWidth/100+'px')};f();size?.disconnect();size=new ResizeObserver(f);size.observe(el)};
 const visit=app?null:visitor();
 // 元日からの1週間は、アプリのハムがお年玉（種50こ）をくれる。iPhoneの人への案内も、その間だけ替える
 const pochi=ios&&md>=101&&md<=107;
 const promo=breed=>app?'':`<div class="app"><img src="${o.img('05_cheeks',BREEDS[breed<SHOWN?breed:0])}" alt=""><b>${pochi?'<i>アプリのハムから、</i><i>お年玉。</i>':'明日も、ハムと。'}</b><small>${ios?(pochi?'<i>ひまわりの種を、50こ。</i><i>1月7日まで</i>':'<i>顔を洗ったら、</i><i>ハムも、くしくし。</i>')+'<br><i>iPhoneアプリ・基本無料</i>':'<i>ブラウザでも、</i><i>なでられます</i>'}</small><a class="b go" rel="noreferrer" href="${ios?visit.store:visit.pet(breed)}">${pochi?'お年玉をもらいに行く':ios?'iPhone版を見る':'ハムをなでる'}</a></div>`;

 /* ---------- 届いた年賀状 ---------- */
 function read(d,own,trial){ // own：アプリの元日。あて名の面はなく、自分のハムが起きる。trial：送る前の見本
  const said=own?['ねむっているみたい。なでて、起こしてね','もう少し、なでて','もうすぐ、初日の出','']:['ねむっているみたい。なでて、起こしてね','もう少し、なでて',d.kind?'もうすぐ、朝':'もうすぐ、初日の出',''];
  const who=NAMES[d.breed],code=pack(d),num=String(parseInt(code.slice(0,4),36)%90000+10000);
  put(`<div class="wrap read ${own?'own':''}">${topBar()}<h1 tabindex="-1">${own?'年が、あけました':(d.kind?'お便り':'年賀状')+'が、届いています'}</h1>
   <div class="stage"><div class="flip ${own?'back now':''}">${own?'':`<div class="addr ${d.kind?'cold':''}"><canvas class="paper"></canvas>
     <div class="zip">${[...String(YEAR)+(d.kind?'115':'101')].map(x=>`<b>${x}</b>`).join('')}</div>
     <div class="stamp"><i><u><img src="${o.img('05_cheeks',BREEDS[d.breed])}" alt=""><small>${YEAR}</small></u></i></div><div class="post"><span>${YEAR}</span><span>${d.kind?'寒中':'1. 1'}</span><span>おあいこ</span></div>${d.kind?'':'<div class="nen">年賀</div>'}
     <p class="to">${[...'あなたへ'].map(x=>`<span>${x}</span>`).join('')}</p><p class="by">${[...'ハムより'].map(x=>`<span>${x}</span>`).join('')}</p>
     <div class="lot"><span>${d.kind?'ゆっくり、どうぞ':'ハムみくじつき'}</span><b>${d.kind?'':num}</b></div></div>`}
    <div class="card"></div></div><button type="button" class="hit" aria-label="${own?'ハムをなでる':'はがきをなでて、めくる'}"></button></div>
   <p class="hint" role="status">${own?said[0]:'はがきを、なでてみて'}</p>
   <div class="beat" hidden></div><div class="after" hidden></div></div>`,'');
  bye();const flip=$('.flip'),el=$('.card'),hit=$('.hit'),hint=$('.hint'),stage=$('.stage');measure(flip);
  if(!own){const c=$('.addr .paper'),k=Math.min(devicePixelRatio||1,2.5);c.width=flip.clientWidth*k;c.height=c.width*1.48;paper(c.getContext('2d'),c.width,c.height,d.kind)}
  el.dataset.s=0;card(d,el); // 先に夜にしておく（あとからだと、できあがりの絵が一瞬見える）
  const poses=['25_doze','02_sit','20_kashige',finalPose(d)];pose(el,poses[0],d.breed);poses.slice(1).forEach(p=>load(o.img(p,BREEDS[d.breed])).catch(()=>{}));
  let step=own?0:-1,busy=false,gone=false,queued=false,started=0;
  live=()=>{gone=true;queued=false};
  const less=matchMedia('(prefers-reduced-motion: reduce)').matches;
  // 絵が動いている間の次のひとなでだけ、動き終わりに渡す。連打で何段も飛び越えさせない。
  function ready(){
   busy=false;
   if(queued&&!gone){queued=false;pet()}
  }
  async function pet(){
   if(gone||step>=3)return;
   if(busy){if(performance.now()-started>=180)queued=true;return}
   started=performance.now();busy=true;buzz(12);
   if(step<0){flip.classList.add('back');step=0;await wait(less?190:1000);if(gone)return;hint.textContent=said[0];hit.setAttribute('aria-label','ハムをなでる');ready();return}
   step++;el.dataset.s=step;await pose(el,poses[step],d.breed);if(gone)return;hop(el);
   if(step<3){hint.textContent=said[step];await wait(less?240:520);ready();return}
   hint.textContent='';hit.hidden=true;stage.style.touchAction='auto';leaves(el,d.kind);try{o.chime?.()}catch{}buzz(30);
   await wait(less?260:1500);if(gone)return;el.dataset.s=4;await wait(less?160:900);if(gone)return;finish()
  }
  async function finish(){
   const word=WORDS[d.kind][d.word].replace('\n','');hint.hidden=true;$('h1').textContent=own?'あけまして、おめでとう':d.kind?'ハムからの、お便り':'ハムからの、年賀状';
   const after=$('.after');after.hidden=false;
   after.innerHTML=own?`<div class="stack">${o.gift?'<button type="button" class="go" id="gift">お年玉をうけとる</button>':''}<button type="button" class="go" id="draw" ${o.gift?'hidden':''}>ハムみくじをひく</button><div class="two" ${o.gift?'hidden':''}><button type="button" id="write">年賀状をおくる</button><button type="button" id="home">おへやへ</button></div></div>`
    :trial?`<div class="stack"><button type="button" class="go" id="post">${d.kind?'このお便りをおくる':'この年賀状をおくる'}</button><button type="button" id="edit">もどって、えらびなおす</button></div>`
    :`<div class="stack"><button type="button" class="go" id="write">${d.kind?'お返事をつくる':'お返しの年賀状をつくる'}</button><div class="two"><button type="button" id="again">もう一度見る</button>${!d.kind?'<button type="button" id="draw">ハムみくじ</button>':ios?'<button type="button" id="pet">ハムをなでる</button>':''}</div></div>${promo(d.breed)}<p class="note">名前や連絡先は、届いていません。</p>`;
   const on=(s,f)=>{const b=$(s);if(b)b.onclick=f};
   on('#post',()=>send(d));on('#edit',()=>make({keep:d}));on('#again',()=>read(d,own));on('#write',()=>o.go?o.go('nenga'):make({breed:mine,kind:d.kind}));on('#draw',()=>o.go?o.go('mikuji'):location.assign('/omikuji/'));on('#pet',()=>location.assign(visit?.pet(d.breed)||'/nade/'));on('#home',()=>o.close?.());
   if(own&&o.gift){
    const p=document.createElement('button');p.type='button';p.className='pochi';p.tabIndex=-1;p.setAttribute('aria-hidden','true');
    p.innerHTML=`${POCHI}<b><span>お</span><span>年</span><span>玉</span></b>`;$('.stage').append(p);
    hint.hidden=false;hint.textContent='お年玉、どうぞ';let got=false;
    p.onclick=$('#gift').onclick=()=>{ // 1回だけ
     if(got)return;got=true;o.gift();buzz(24);p.classList.add('open');p.addEventListener('animationend',()=>p.remove(),{once:true});leaves(el,0,o.deco.seed);hop(el);
     hint.textContent='種を、50こもらいました';$('#gift').hidden=true;$('#draw').hidden=$('.two').hidden=false;$('#draw').focus({preventScroll:true})
    }
   }
   if(!own)$('h1').setAttribute('aria-label','ハムからのことば。'+HEAD[d.kind].join('')+'。'+word);
   if(d.beat.length&&!own){ // 送った人がなでた拍を、ハムがまねする
    const row=$('.beat');row.hidden=false;row.innerHTML=d.beat.map(()=>PAW).join('')+'<span>送った人が、なでた拍</span>';await wait(700);
    for(let i=0;i<d.beat.length&&!gone;i++){if(i)await wait(d.beat[i]);if(gone)return;hop(el);const s=row.children[i];s.classList.add('on','now');setTimeout(()=>s.classList.remove('now'),160)}
   }
  }
  petting(hit,pet);if(app||trial)$('h1').focus({preventScroll:true})
 }

 /* ---------- つくる ---------- */
 function make(init={}){ // init.keep：受けとるところを見たあと、選んだものを残して戻る
  const own=app&&mine>=SHOWN?[mine]:[];
  const d={breed:init.breed??mine,word:0,kind:init.kind||(md>=108&&md<=203?1:0),beat:[],name:'',month:md>=201&&md<=203?2:1};
  if(!app&&d.breed>=SHOWN)d.breed=0;
  if(init.keep)Object.assign(d,init.keep);
  put(`<div class="wrap">${topBar()}<div class="head"><h1 tabindex="-1">ハムの年賀状</h1><p class="lead">なでると、初日の出がのぼります。</p></div>
   <div class="left"><div class="stage"><div class="flip"><div class="card"></div></div><button type="button" class="hit" aria-label="ハムをなでて、拍をのせる"></button></div><div class="beat" role="status"></div></div>
   <div class="right"><div class="label"><span>届ける子</span><small id="who"></small></div><div class="kids ${own.length?'seven':''}" role="group" aria-label="届ける子">${[...own,...BREEDS.keys()].slice(0,own.length+SHOWN).map(i=>`<button type="button" data-b="${i}" aria-label="${NAMES[i]}"><img src="${o.img(i<SHOWN?'wear_haori':'08_welcome',BREEDS[i])}" alt="" loading="lazy"></button>`).join('')}</div>
   <div class="label mid"><span>ことば</span><div class="kinds" role="group" aria-label="あいさつ"><button type="button" data-k="0">年賀状</button><button type="button" data-k="1">寒中お見舞い</button></div></div><div class="words" role="group" aria-label="ことば"></div>
   <p class="note">無料・登録なし。名前や連絡先は、届きません。</p>${md>=1225||md<=115?'<button type="button" class="quiet" id="draw">ハムみくじをひく</button>':''}
   </div><div class="bar"><button type="button" class="go" id="send">この年賀状をおくる</button></div></div>`,'make');
  bye();const flip=$('.flip'),el=$('.card'),beat=$('.beat');measure(flip);
  const words=()=>{$('.words').innerHTML=WORDS[d.kind].map((w,i)=>`<button type="button" data-w="${i}" aria-pressed="${i===d.word}">${esc(w).replace('\n','')}</button>`).join('');for(const b of root.querySelectorAll('[data-w]'))b.onclick=()=>{d.word=+b.dataset.w;show()}};
  function show(){
   card(d,el);el.dataset.s=4;pose(el,finalPose(d),d.breed);$('#who').textContent=NAMES[d.breed];$('h1').textContent=d.kind?'ハムの寒中お見舞い':'ハムの年賀状';$('.lead').textContent=d.kind?'なでると、朝がきます。':'なでると、初日の出がのぼります。';$('#send').textContent=d.kind?'このお便りをおくる':'この年賀状をおくる';
   for(const b of root.querySelectorAll('[data-b]'))b.setAttribute('aria-pressed',+b.dataset.b===d.breed);
   for(const b of root.querySelectorAll('[data-k]'))b.setAttribute('aria-pressed',+b.dataset.k===d.kind);
   for(const b of root.querySelectorAll('[data-w]'))b.setAttribute('aria-pressed',+b.dataset.w===d.word)
  }
  function marks(){beat.innerHTML=d.beat.length?d.beat.map(()=>PAW.replace('<svg','<svg class="on"')).join('')+'<span>この拍も、届きます</span>':'<span>なでた拍も、いっしょに届きます</span>'}
  let last=0;
  petting($('.hit'),()=>{const t=performance.now();if(!last||t-last>1600||d.beat.length>=4)d.beat=[0];else d.beat.push(t-last);last=t;hop(el);buzz(10);marks()});
  for(const b of root.querySelectorAll('[data-b]'))b.onclick=()=>{d.breed=+b.dataset.b;show()};
  for(const b of root.querySelectorAll('[data-k]'))b.onclick=()=>{d.kind=+b.dataset.k;d.word=0;words();show()};
  $('#draw')?.addEventListener('click',()=>o.go?o.go('mikuji'):location.assign('/omikuji/'));
  $('#send').onclick=()=>send(d);
  words();show();marks();if(app)$('h1').focus({preventScroll:true})
 }

 /* ---------- おくる ---------- */
 function sheet(html){
  $('dialog')?.remove();const s=document.createElement('dialog');s.innerHTML=`<div class="sheet">${html}<div class="stack"><button type="button" class="quiet" id="shut">とじる</button></div></div>`;root.append(s);
  s.addEventListener('click',e=>{if(e.target===s)s.close()});s.addEventListener('close',()=>s.remove());s.showModal();$('#shut',s).onclick=()=>s.close();return s
 }
 function send(d){
  const url=SITE+(d.kind?'kanchu':'nenga')+'/?n='+pack(d),text=d.kind?'ハムから、お便りが届いています。なでて、めくってね。':'ハムから、年賀状が届いています。なでて、めくってね。',full=text+'\n'+url;
  if(app){
   const s=sheet(`<h2>できました</h2><p>なでると、${d.kind?'朝がきます':'初日の出がのぼります'}。</p><div class="stack"><button type="button" class="go" id="s1">LINEなどでおくる</button><button type="button" id="s2">はがきの画像を保存・印刷</button><button type="button" class="quiet" id="s5">受けとるところを見る</button></div>`);
   $('#s5',s).onclick=()=>{s.close();read(d,false,true)};
   $('#s1',s).onclick=()=>o.native({t:'share',text:full});
   $('#s2',s).onclick=e=>picture(e.currentTarget,()=>cardImage(o,{...d,name:o.name||''}),'');return
  }
  const s=sheet(`<h2>できました</h2><p>あの人に、おくりましょう。</p><div class="stack"><a class="b line" id="s1" href="https://line.me/R/share?text=${encodeURIComponent(full)}" target="_blank" rel="noopener">LINEでおくる</a>${navigator.share?'<button type="button" id="s3">ほかのアプリでおくる</button>':''}<button type="button" id="s4">リンクをコピー</button><button type="button" id="s2">はがきの画像を保存・印刷</button></div><p class="url">${esc(url).replace("?","<wbr>?")}</p><button type="button" class="quiet" id="s5" style="margin-top:8px">受けとるところを見る</button>`);
  $('#s5',s).onclick=()=>{s.close();read(d,false,true)};
  $('#s3',s)?.addEventListener('click',()=>navigator.share({text:full}).catch(()=>{}));
  $('#s4',s).onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(full);b.textContent='コピーしました'}catch{b.textContent='下のリンクを、長押しでコピーしてください'}};
  $('#s2',s).onclick=e=>picture(e.currentTarget,()=>cardImage(o,d),'nenga-hamu.jpg')
 }
 async function picture(b,draw,name,text=''){
  const label=b.textContent;b.disabled=true;b.textContent='用意しています';
  try{
   await font(o.deco.font);const a=await draw();
   if(app){o.native({t:'share',img:a.toDataURL('image/png'),text});return}
   const blob=await new Promise(r=>a.toBlob(r,'image/jpeg',.93)),file=new File([blob],name,{type:'image/jpeg'});
   const box=sheet(`<h2>画像ができました</h2><p>長押しでも、保存できます。</p><img class="got" alt="できあがった画像"><div class="stack">${navigator.canShare?.({files:[file]})?'<button type="button" class="go" id="p1">保存・共有する</button>':'<a class="b go" id="p2">保存する</a>'}</div>`);
   const link=URL.createObjectURL(blob);$('.got',box).src=link;box.addEventListener('close',()=>setTimeout(()=>URL.revokeObjectURL(link),4000));
   const p=$('#p1',box),q=$('#p2',box);if(p)p.onclick=()=>navigator.share(text?{files:[file],text}:{files:[file]}).catch(()=>{});if(q){q.href=link;q.download=name}
  }catch{b.textContent='もう一度、おためしください';await wait(1600)}finally{b.disabled=false;b.textContent=label}
 }

 /* ---------- ハムみくじ ---------- */
 function mikuji(){
  const turn=o.breed?mine:Math.abs(today.split('-').reduce((a,x)=>a*31+Number(x),7))%SHOWN,had=Number.isInteger(o.saved)&&LOTS[o.saved]?o.saved:null;
  put(`<div class="bg"></div><div class="wrap">${topBar()}<h1 tabindex="-1">ハムみくじ</h1><p class="lead">${dateText(today)}</p><div class="play"><i class="shade"></i><div class="ham"></div><i class="pop">ハムみくじ</i><button type="button" class="hit" aria-label="ハムをなでる"></button></div><p class="hint" role="status">ハムを、なでてみて</p></div>`,'shrine');
  bye();const bg=$('.bg');bg.style.backgroundImage=`url("${o.deco.jinja}")`;const play=$('.play'),hint=$('.hint');let n=0,busy=false,gone=false;live=()=>{gone=true};
  pose(play,'05_cheeks',turn);load(o.img('08_welcome',BREEDS[turn])).catch(()=>{});
  if(had!==null)return result(had,turn,true);
  petting($('.hit'),async()=>{
   if(busy)return;busy=true;n++;hop(play);buzz(12);
   if(n<3){hint.textContent=['','もぐ……','もぐもぐ……'][n];await wait(420);busy=false;return}
   hint.textContent='……ぽんっ';await pose(play,'08_welcome',turn);hop(play);$('.pop').classList.add('go2');buzz(30);
   const a=new Uint32Array(1);crypto.getRandomValues(a);const id=a[0]%LOTS.length;o.save?.(id);
   await wait(1050);if(!gone)result(id,turn,false)
  });
  if(app)$('h1').focus({preventScroll:true})
 }
 function result(id,turn,again){
  const [r,a,b,...x]=LOTS[id],rare=r===5;
  put(`<div class="bg"></div><div class="wrap">${topBar()}<h1 tabindex="-1">${again?'きょうの、ハムみくじ':'ハムみくじ'}</h1>
   <article class="slip"><i class="rain"></i><div><header><span>ハムみくじ</span><span>第${kanji(id+1)}番</span></header><b class="rank ${rare?'rare':''}">${RANK[r]}</b><p class="say"><span>${a}</span><span>${b}</span></p>
   <dl>${ITEM.map((t,i)=>`<dt>${t}</dt><dd>${x[i]}</dd>`).join('')}</dl></div></article>
   <div class="stack"><button type="button" class="go" id="s2">この結果をシェアする</button>${app?'':`<a class="b" id="tw" target="_blank" rel="noopener">Xにポストする</a>`}<button type="button" id="write">ハムの年賀状をおくる</button></div>
   <p class="note" style="color:#3b2a20">一日一回。凶は、入っていません。<br>つぎは、また明日。</p>${promo(turn)}</div>`,'shrine');
  bye();$('.bg').style.backgroundImage=`url("${o.deco.jinja}")`;
  const text=`きょうのハムみくじは【${RANK[r]}】\n「${a}${b}」\n#ハムみくじ #おあいこ`,url=SITE+'omikuji/';
  const tw=$('#tw');if(tw)tw.href='https://x.com/intent/post?text='+encodeURIComponent(text+' #ハムスター\n'+url);
  $('#s2').onclick=e=>picture(e.currentTarget,()=>slipImage(o,id,turn,today),'hamu-mikuji.jpg',text+'\n'+url);
  $('#write').onclick=()=>o.go?o.go('nenga'):location.assign('/nenga/');
  if(!again&&(r===0||rare))leaves($('.rain'));
  if(app||!again)$('h1').focus({preventScroll:true})
 }

 const start=()=>{root=host.shadowRoot||host.attachShadow({mode:'open'});const d=unpack(o.code);if(o.mode==='mikuji')mikuji();else if(o.mode==='gantan')read({breed:mine,word:0,kind:0,beat:[],name:o.name||''},true);else if(d)read(d);else make({kind:o.kind})};
 // 書体を待ってから出す。届かないときは、端末の明朝体で始める
 Promise.race([font(o.deco.font),wait(1500)]).then(()=>{if(!stop.signal.aborted)start()});
 return {stop(){live?.();size?.disconnect();stop.abort();if(root)root.innerHTML=''}}
}
async function slipImage(o,id,turn,today){ // 投稿用 1080×1350
 const [r,a,b,...x]=LOTS[id],w=1080,h=1350,k=canvas(w,h),c=k.getContext('2d');
 const bg=await load(o.deco.jinja),ham=await load(o.img('08_welcome',BREEDS[turn])),s=Math.max(w/bg.naturalWidth,h/bg.naturalHeight);
 c.imageSmoothingQuality='high';c.drawImage(bg,(w-bg.naturalWidth*s)/2,h-bg.naturalHeight*s+60,bg.naturalWidth*s,bg.naturalHeight*s);
 c.fillStyle='#f4f8fa66';c.fillRect(0,0,w,h);
 const X=92,Y=74,W=620,H=1202;c.save();c.shadowColor='#3b1c1266';c.shadowBlur=46;c.shadowOffsetY=18;c.fillStyle='#fffcf3';c.fillRect(X,Y,W,H);c.restore();
 c.strokeStyle=RED;c.lineWidth=4;c.strokeRect(X+18,Y+18,W-36,H-36);c.fillStyle=RED;c.fillRect(X+18,Y+18,W-36,74);
 const put=(t,px,py,size,col=INK,al='center',max=0)=>{c.fillStyle=col;c.font=`${size}px ${FACE}`;c.textAlign=al;c.textBaseline='middle';while(max&&c.measureText(t).width>max&&size>18){size-=1;c.font=`${size}px ${FACE}`}c.fillText(t,px,py)};
 put('ハムみくじ',X+44,Y+56,34,'#fff8ea','left');put('第'+kanji(id+1)+'番',X+W-44,Y+56,34,'#fff8ea','right');
 put(RANK[r],X+W/2,Y+226,r===5?158:186,RED);
 const say=[a,b].flatMap(t=>{ // 長い文は、読点のところで2行にする
  c.font=`38px ${FACE}`;if(c.measureText(t).width<=W-84)return [t];
  const cut=[...t.matchAll(/[、。]/g)].map(m=>m.index+1).filter(i=>i<t.length).sort((p,q)=>Math.abs(p-t.length/2)-Math.abs(q-t.length/2))[0]||Math.ceil(t.length/2);return [t.slice(0,cut),t.slice(cut)]
 }),gap=say.length>3?49:58;
 say.forEach((t,i)=>put(t,X+W/2,Y+(say.length>3?443:434)+(i-(say.length-1)/2)*gap,38,INK,'center',W-84));
 c.strokeStyle='#d9a596';c.lineWidth=2;c.setLineDash([9,8]);c.beginPath();c.moveTo(X+48,Y+552);c.lineTo(X+W-48,Y+552);c.stroke();c.setLineDash([]);
 ITEM.forEach((t,i)=>{const y=Y+604+i*104;put(t,X+52,y,29,'#a93224','left');put(x[i],X+52,y+44,33,INK,'left',W-104)});
 put(dateText(today),X+W/2,Y+H-54,25,'#6d4a34');
 const g=c.createRadialGradient(0,0,0,0,0,190);g.addColorStop(0,'#1f0d0799');g.addColorStop(1,'#1f0d0700');c.save();c.translate(850,1170);c.scale(1,.12);c.fillStyle=g;c.fillRect(-200,-200,400,400);c.restore();
 c.drawImage(ham,850-268,1184-496,536,536);
 c.save();c.shadowColor='#fff';c.shadowBlur=16;put('おあいこ',893,1258,42,INK);put('oaiko-hamu.com/omikuji',893,1305,25,INK);c.restore();
 return k
}
open.pack=pack;open.unpack=unpack;open.lots=LOTS;open.words=WORDS;open.ranks=RANK;open.breeds=BREEDS;open.cardImage=cardImage;open.slipImage=slipImage;open.font=font;open.pine=PINE;
return open
})();
