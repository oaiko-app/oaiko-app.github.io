'use strict';
(()=>{
 const at=new URL('./',document.currentScript.src).href,v=new URL(document.currentScript.src).search,html=document.documentElement;
 const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tokyo'}).format(new Date()),key='oaiko-mikuji';
 let saved=null;try{const x=JSON.parse(localStorage.getItem(key));if(x&&x.day===today)saved=x.id}catch{}
 window.oaikoNewYear(document.getElementById('newyear'),{
  mode:html.dataset.mode,kind:Number(html.dataset.kind||0),code:new URLSearchParams(location.search).get('n')||'',today,saved,
  save:id=>{try{localStorage.setItem(key,JSON.stringify({day:today,id}))}catch{}},
  img:(pose,breed)=>at+'h/'+breed+'_'+pose+'.webp'+v,
  deco:{pine:at+'pine.webp'+v,pineCut:[0,627,1254,627],jinja:at+'jinja.webp'+v,font:at+'newyear.woff2'+v}
 });
})();
