'use strict';
// 現在の部屋の子と、起きているかだけを使う。選ばれた言語を優先する。
(()=>{
  const button=document.getElementById('pause-door');
  if(!button)return;
  const labels={"ja":["ひと口飲むと、ハムもひと粒","今日はもう、のんびりしよ。","試してから、友だちにも贈れます。"],"en":["A sip for you, a seed for me","Let’s do nothing for a bit.","Try it, then send a break to a friend."],"ko":["한 모금 마시면 햄찌도 한 알","우리 잠깐 아무것도 하지 말아요.","직접 해 보고 친구에게도 선물해요."],"zh-Hant":["你喝一口，倉鼠吃一顆","一起放空一下吧。","自己試試，也能送給朋友。"],"es":["Tú das un sorbo y yo como una semilla","¿Y si no hacemos nada un ratito?","Pruébalo y regálale una pausa a alguien."],"pt-BR":["Um gole pra você, uma semente pra mim","Vamos ficar de bobeira um pouquinho?","Experimente e mande uma pausa a um amigo."],"th":["เธอจิบหนึ่งคำ เรากินหนึ่งเมล็ด","มานั่งเล่นเฉย ๆ ด้วยกันสักพักนะ","ลองพักแล้วส่งให้เพื่อนได้ด้วย"],"fr":["Une gorgée pour toi, une graine pour moi","Et si on ne faisait rien un instant ?","Essaie, puis offre une pause à un proche."],"de":["Ein Schluck für dich, ein Korn für mich","Lass uns kurz gar nichts tun.","Probier’s aus und schenk jemandem eine Pause."],"it":["Un sorso per te, un semino per me","E se per un po’ non facessimo nulla?","Prova e regala una pausa a chi vuoi."],"zh-Hans":["你喝一口，仓鼠吃一粒","一起发会儿呆吧。","自己试试，也能送给朋友。"],"id":["Kamu minum seteguk, aku makan sebiji","Yuk, santai sebentar tanpa ngapa-ngapain.","Coba dulu, lalu kirim ke teman."],"vi":["Bạn uống một ngụm, mình ăn một hạt","Cùng ngồi yên một lát nhé.","Thử rồi gửi tặng bạn bè nhé."],"ar":["رشفة لك وحبّة لي","لنمضِ لحظة من دون فعل شيء.","جرّبها ثم أهدِ صديقًا لحظة راحة."],"hi":["आप एक घूँट लें, मैं एक दाना खाऊँ","चलो, कुछ पल यूँ ही साथ बिताएँ।","पहले आज़माएँ, फिर किसी दोस्त को भी भेजें।"]};
  const pet=document.getElementById('pet');
  function update(){
    const code=document.documentElement.lang;
    if(!Object.hasOwn(labels,code))return;
    let breed='kinkuma',nap=false;
    try{
      if(['kinkuma','pearl','robo','djungarian','campbell','longhair'].includes(data.breed))breed=data.breed;
      nap=!!sleep
    }catch{}
    const [sip,rest,more]=labels[code];
    button.querySelector('b').textContent=nap?rest:sip;
    button.querySelector('small').textContent=more;
    const img=button.querySelector('img');
    const path=breed==='kinkuma'?(nap?'/nade/post/life/curl3.webp':'/nade/post/life/eat2.webp'):'/nade/post/welcome/'+breed+'.webp';
    if(img.getAttribute('src')!==path)img.src=path;
    button.setAttribute('href','/pause/'+code+'/#1-'+breed+'-'+(nap?'nap':'sip'))
  }
  update();
  const observer=new MutationObserver(update);
  if(pet)observer.observe(pet,{attributes:true,attributeFilter:['aria-label']});
  observer.observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
})();
