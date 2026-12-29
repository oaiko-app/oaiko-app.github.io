'use strict';
// 受け取る側にも同じ絵はがきを描く。リンクに入れるのは決まった品種としぐさだけ。
window.oaikoBreak=(()=>{
  const words={[document.documentElement.lang]:JSON.parse(document.getElementById('start').textContent).words};
  const breeds='kinkuma djungarian robo campbell longhair pearl satin normal cream black panda'.split(' ');
  const moves=['sip','hand','nap'];
  const poses=['eat2','rest3','curl3'];
  const message=(lang,i)=>text(lang)[moves[i]+'Msg'];
  const text=lang=>Object.hasOwn(words,lang)?words[lang]:words.en||words.ja;
  const token=(breed,i)=>{
    if(!breeds.includes(breed)||!Number.isInteger(i)||!moves[i])throw Error('ひと休みの組み合わせ');
    return '#1-'+breed+'-'+moves[i]
  };
  const url=(breed,i)=>'https://oaiko-hamu.com/pause/'+token(breed,i);
  function decode(hash){
    const [v,b,m,extra]=hash.split('-'),i=moves.indexOf(m);
    return v==='#1'&&extra===undefined&&breeds.includes(b)&&i!==-1?{breed:b,mode:i}:null
  }
  // 床材を覆わず、足の下と胴の下で影の濃さを変える。
  function floor(c,x,y,width){
    c.save();c.translate(x,y);
    for(const [w,h,offset,alpha] of [[.62,.13,-.068,.29],[.415,.048,-.017,.38]]){
      c.save();c.translate(-width*.015,offset*width);c.scale(width*w,width*h);
      const shade=c.createRadialGradient(0,0,0,0,0,1);
      shade.addColorStop(0,'rgba(58,29,9,'+alpha+')');
      shade.addColorStop(.52,'rgba(58,29,9,'+(alpha*.63)+')');
      shade.addColorStop(1,'rgba(58,29,9,0)');
      c.fillStyle=shade;c.fillRect(-1,-1,2,2);c.restore()
    }
    c.restore()
  }
  const paperInk=['#815025','#246052','#464b78'];
  // 紙のふち、切手のひまわりの種と消印。名前、日付、回数ははがきにも載せない。
  function postal(c,color){
    c.save();
    c.translate(946,1230);c.rotate(.09);
    c.strokeStyle=color;c.lineWidth=4;c.setLineDash([6,6]);c.strokeRect(-56,-64,112,128);c.setLineDash([]);
    c.lineWidth=3;c.strokeRect(-45,-53,90,106);
    c.beginPath();c.moveTo(16,-38);c.bezierCurveTo(-10,-19,-45,7,-19,30);
    c.bezierCurveTo(14,48,36,14,16,-38);c.closePath();
    c.stroke();c.beginPath();c.moveTo(11,-24);c.quadraticCurveTo(13,4,-9,26);c.stroke();
    c.globalAlpha=.56;c.translate(-33,2);c.rotate(-.19);
    for(const y of [-20,0,20]){
      c.beginPath();c.moveTo(-152,y);c.bezierCurveTo(-93,y-30,-70,y+30,0,y);c.stroke()
    }
    c.restore()
  }
  function card(canvas,scene,lang,mode){
    canvas.width=1080;canvas.height=1350;
    const c=canvas.getContext('2d',{alpha:false}),color=paperInk[mode];
    c.fillStyle='#fffaf0';c.fillRect(0,0,1080,1350);
    const side=Math.min(scene.width,scene.height);
    c.drawImage(scene,(scene.width-side)/2,(scene.height-side)*.54,side,side,42,42,996,996);
    c.textAlign='center';c.textBaseline='middle';c.direction=["ar","he","ur"].includes(lang)?'rtl':'ltr';
    const font=getComputedStyle(document.body).fontFamily||'sans-serif';
    const line=message(lang,mode);
    c.fillStyle='#38291e';
    for(let size=55;size>=32;size--){
      c.font='700 '+size+'px '+font;
      if(c.measureText(line).width<=950)break
    }
    c.fillText(line,540,1123,950);
    c.fillStyle=color;c.textAlign='left';c.direction='ltr';
    c.font='800 42px '+font;c.fillText(lang==='ja'?'おあいこ':'Oaiko',76,1235);
    c.font='500 33px '+font;c.fillText('oaiko-hamu.com',lang==='ja'?296:234,1235);
    postal(c,color);
    return canvas
  }
  return {text,moves,poses,breeds,url,decode,card,message,floor}
})();
