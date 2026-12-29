'use strict';
// 共有リンクは受け取った人の言葉で。個別の言語ページを選んだ場合は変更しない。
(()=>{
  const pick=(()=>{
  function pick(locale){
    const s=String(locale).toLowerCase().replaceAll('_','-'),lang=s.split('-')[0];
    if(lang==='zh'){
      if(s.includes('-hans'))return 'zh-Hans';
      return /-(hant|tw|hk|mo)\b/.test(s)?'zh-Hant':'zh-Hans'
    }
    if(lang==='pt')return 'pt-BR';
    if(lang==='in')return 'id';
    if(lang==='iw')return 'he';
    // パンジャーブ語版はグルムキー文字。別の文字を指定した人は次の候補へ。
    if(lang==='pa'&&(/-arab\b/.test(s)||(/-pk\b/.test(s)&&!/-guru\b/.test(s))))return '';
    if(['ms','nl','he','bn','gu','kn','ml','mr','or','pa','ta','te','ur'].includes(lang))return lang;
    return ['ja','en','ko','es','th','fr','de','it','id','vi','ar','hi'].includes(lang)?lang:''
  }
  return pick;
})();
  const lang=[...(navigator.languages||[]),navigator.language].map(pick).find(Boolean);
  if(lang&&lang!=='en'){
    const hash=/^#1-(kinkuma|djungarian|robo|campbell|longhair|pearl|satin|normal|cream|black|panda)-(sip|hand|nap)$/.test(location.hash)?location.hash:'';
    location.replace('/pause/'+lang+'/'+hash)
  }
})();
