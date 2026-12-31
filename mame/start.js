'use strict';
(()=>{
 const at=new URL('./',document.currentScript.src).href,v=new URL(document.currentScript.src).search;
 const breed=location.hash.slice(1);
 window.oaikoMamemaki(document.getElementById('mamemaki'),{
  breed:window.oaikoMamemaki.breeds.slice(0,6).includes(breed)?breed:'kinkuma',
  img:(pose,breed)=>at+'h/'+breed+'_'+pose+'.webp'+v,
  deco:{bg:at+'bg.webp'+v,mame:at+'mame.webp'+v,masu:at+'masu.webp'+v,font:at+'mamemaki.woff2'+v}
 });
})();
