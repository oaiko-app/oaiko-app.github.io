'use strict';
// 選択は端末のこのページだけ。共有を選ぶまで外に送らない。
(()=>{
 const names={ja:'日本語',en:'English',ko:'한국어','zh-Hant':'繁體中文',es:'Español','pt-BR':'Português',th:'ไทย',fr:'Français',de:'Deutsch',it:'Italiano','zh-Hans':'简体中文',id:'Bahasa Indonesia',vi:'Tiếng Việt',ar:'العربية',hi:'हिन्दी'};
 const select=document.getElementById('ftLang'),container=document.getElementById('fitRoom');
 for(const [key,name] of Object.entries(names)){
   const opt=new Option(name,key);opt.lang=key;select.append(opt)
 }
 function resolve(value){
   const s=value.toLowerCase().replaceAll('_','-'),first=s.split('-')[0];
   if(first==='zh')return /^zh-(hant|tw|hk|mo)\b/.test(s)?'zh-Hant':'zh-Hans';
   if(first==='pt')return 'pt-BR';
   return Object.hasOwn(names,first)?first:null
 }
 select.value=[...(navigator.languages||[]),navigator.language||''].map(resolve).find(Boolean)||'en';
 let current;
 function start(){
   current?.exit();
   const lang=select.value;
   document.documentElement.lang=lang;
   document.documentElement.dir=lang==='ar'?'rtl':'ltr';
   document.querySelector('.fitBrand b').textContent=lang==='ja'?'おあいこ':'Oaiko';
   current=window.oaikoFitting.mount({lang,container,hash:location.hash});
   select.setAttribute('aria-label',current.holder.dataset.chooser)
 }
 select.onchange=start;
 window.addEventListener('hashchange',start);
 start()
})();
