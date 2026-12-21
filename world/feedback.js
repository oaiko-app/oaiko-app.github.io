// 受付は既存の公式サイトと同じ形式。ローカル版では一切送信しない。
const live=location.origin==='https://oaiko-hamu.com';
const kinds=['wording','feature','bug'];
const places=['room','friends','days','card','postbox','neighbors','other'];
const emptyDraft=()=>({kind:'wording',place:'room',original:'',better:'',bug:'',feature:''});
let draft=emptyDraft(),receipt;
const drafts=new Map();
let draftLang=lang;
$('lang').addEventListener('change',()=>{
 const target=$('lang').value;
 drafts.set(draftLang,{draft,receipt});
 ({draft,receipt}=drafts.get(target)??{draft:emptyDraft()});
 draftLang=target;
});
const topics={wording:'こうなったらうれしい',feature:'こうなったらうれしい',bug:'ちょっと困った'};
function option(k,chosen){return '<option value="'+k+'" '+(k===chosen?'selected':'')+'>'+t(k)+'</option>'}
function form(){
 sheet(t('feedback'),'<div class="fb"><label>'+t('category')+'<select id="kind">'+kinds.map(k=>option(k,draft.kind)).join('')+'</select></label><label>'+t('place')+'<select id="place">'+places.map(k=>option(k,draft.place)).join('')+'</select></label><div id="fields"></div><output id="limit"></output><p>'+t('privacy')+'</p><button id="review">'+t('review')+'</button></div>');
 const check=()=>{
  const n=message().length, reserved=prefix().length;
  $('limit').textContent=n>200?t('overLimit',n-200):(n-reserved)+' / '+(200-reserved);
  $('limit').classList.toggle('over',n>200);
  $('review').disabled=n>200||!(draft.kind==='wording'?draft.original:draft[draft.kind]).trim();
 };
 function fields(){
  $('fields').replaceChildren();
  for(const k of draft.kind==='wording'?['original','better']:[draft.kind]){
   const label=document.createElement('label'),input=document.createElement('textarea');
   label.textContent=t(k==='bug'?'detail':k==='feature'?'idea':k);
   input.setAttribute('aria-describedby','limit');input.id='note-'+k;input.rows=2;input.maxLength=200;input.value=draft[k];
   input.oninput=()=>{draft[k]=input.value;check()};
   label.append(input);$('fields').append(label);
  }
  check();
 }
 $('kind').onchange=e=>{draft.kind=e.target.value;fields()};
 $('place').onchange=e=>{draft.place=e.target.value;check()};
 fields();$('review').onclick=review;
}
function prefix(){return '['+lang+' / '+draft.kind+' / '+draft.place+'] '}
function message(){
 const {kind,original,better}=draft;
 return prefix()+(kind==='wording'?original.trim()+(better.trim()?' → '+better.trim():''):draft[kind].trim());
}
async function copyText(btn,value){
 try{await navigator.clipboard.writeText(value);btn.textContent=t('copied')}
 catch{const node=btn.parentNode.querySelector('output,pre');if(node){const r=document.createRange();r.selectNodeContents(node);getSelection().removeAllRanges();getSelection().addRange(r)}}
}

function review(){
 const text=message();
 sheet(t('review'),'<b>'+t(draft.kind)+' · '+t(draft.place)+'</b><pre></pre><p id="notice" role="status"></p><button id="send"></button><button class="soft" id="edit">'+t('edit')+'</button>');
 $('content').querySelector('pre').textContent=text;
 $('edit').onclick=form;
 $('send').textContent=t(live?'send':'copy');
 $('notice').textContent=live?t('privacy'):t('offline');
 if(!live){
  $('send').onclick=()=>copyText($('send'),text);
  const link=document.createElement('a');link.textContent='support@oaiko-hamu.com';
  link.href='mailto:support@oaiko-hamu.com?subject=Oaiko&body='+encodeURIComponent(text);
  $('content').append(link);return;
 }
 $('send').onclick=()=>deliver(false);
}
async function deliver(removed){
 const button=$('send'),note=$('notice');
 if(!live||button.disabled)return;
 const body={source:'site',topic:topics[draft.kind],area:'',text:removed?'':message(),removed};
 if(body.text.length>200)return;
 button.disabled=$('edit').disabled=$('close').disabled=true;
 dialog.oncancel=e=>e.preventDefault();
 const abort=new AbortController(),timer=setTimeout(()=>abort.abort(),9000);
 try{
  const day=new Date(Date.now()+32400000).toISOString().slice(0,10);
  if(receipt&&!receipt.saved&&receipt.day!==day&&receipt.day!==new Date(Date.now()+32400000-86400000).toISOString().slice(0,10))receipt=null;
  receipt??={day,token:Array.from(crypto.getRandomValues(new Uint8Array(32)),v=>v.toString(16).padStart(2,'0')).join(''),rev:0};
  if(receipt.signature!==JSON.stringify(body)){receipt.signature=JSON.stringify(body);receipt.rev++}
  const {token,rev}=receipt;
  const r=await fetch('https://oaiko-ai.yukiya1013.workers.dev/feedback',{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',headers:{'content-type':'application/json'},body:JSON.stringify({...body,token,rev,day:receipt.day}),signal:abort.signal});
  const ack=await r.json();
  if(!r.ok||ack.feedbackSaved!==true||ack.rev!==rev||ack.removed!==removed)throw Error();
  receipt.saved=true;
  note.textContent=t(removed?'removed':'sent');
  $('edit').hidden=true;
  button.hidden=removed;button.textContent=t('undo');button.onclick=()=>deliver(true);
  if(removed)$('content').querySelector('pre').textContent='';
  draft=emptyDraft();
  if(removed)receipt=null;
 }catch{note.textContent=t('problem')}
 finally{clearTimeout(timer);dialog.oncancel=null;button.disabled=$('edit').disabled=$('close').disabled=false}
}
function openFeedback(){
 if(receipt?.saved)receipt=null;
 form();
}
$('feedback').onclick=openFeedback;
 $('quickFeedback').onclick=()=>{
  draft.place='room';draft.kind='wording';
  draft.original=$('say').textContent;draft.better='';
  $('feedback').click();
 };
$('wish').onclick=()=>{draft.kind='feature';draft.place='other';draft.feature=t('wish');openFeedback()};


// 参加日だけを基準にする。活動履歴やフィードバックの受領番号は共有しない。
if(live){
 Object.assign(words,{
  studyTitle:['Help us count return visits','재방문 집계 참여','協助統計回訪','Ayúdanos a contar las visitas de regreso','Ajude a contar as visitas de retorno','ช่วยนับการกลับมาเล่น'],
  studyInfo:[
   'Optional. We send your language, local start date and a different random code for each event to Cloudflare for 45 days: joining, playing the next day and playing 7 days later. No names or messages. You can stop future reports anytime.',
   '선택 사항이에요. 참여 시와 다음 날, 7일 뒤에 놀 때 언어와 현지 참여일, 매번 다른 무작위 코드를 Cloudflare에 45일간 저장해요. 이름과 메시지는 보내지 않아요. 언제든 전송을 중단할 수 있어요.',
   '自由參加。參加時、隔天及第 7 天回來玩時，會將語言、當地參加日期及每次不同的隨機碼存放在 Cloudflare 45 天。不傳送姓名或訊息。隨時可停止傳送。',
   'Es opcional. Al participar y al jugar al día siguiente o 7 días después, guardamos en Cloudflare durante 45 días el idioma, la fecha local de inicio y un código aleatorio distinto por evento. Sin nombres ni mensajes. Puedes dejar de enviar datos cuando quieras.',
   'É opcional. Ao participar e ao brincar no dia seguinte ou 7 dias depois, guardamos na Cloudflare por 45 dias o idioma, a data local de início e um código aleatório diferente por evento. Sem nomes ou mensagens. Você pode interromper os envios quando quiser.',
   'เข้าร่วมหรือไม่ก็ได้ เมื่อเข้าร่วมและกลับมาเล่นในวันถัดไปหรืออีก 7 วัน เราจะเก็บภาษา วันที่เข้าร่วมตามเวลาท้องถิ่น และรหัสสุ่มที่ต่างกันแต่ละครั้งไว้ใน Cloudflare 45 วัน ไม่ส่งชื่อหรือข้อความ หยุดส่งได้ทุกเมื่อ'],
  studyJoin:['Join','참여하기','參加','Participar','Participar','เข้าร่วม'],
  studyStop:['Stop sharing visit data','재방문 정보 전송 중단','停止傳送回訪資料','Dejar de enviar datos de visitas','Parar de enviar dados de visitas','หยุดส่งข้อมูลการกลับมาเล่น']
 });
 const storage='world-study-v1';
 function read(){
  try{
   const s=JSON.parse(localStorage.getItem(storage));
   if(s&&validDate(s.day)&&locales.includes(s.lang)&&['start','return1','return7'].every(e=>typeof s[e]==='string'&&/^[a-f0-9]{32}$/.test(s[e])))return s;
  }catch{}
 }
 const label=()=>t(read()?'studyStop':'studyTitle');
 window.worldLabel=()=>{$('study').textContent=label()};
 $('study').hidden=false;
 window.worldLabel();
 window.addEventListener('storage',window.worldLabel);
 let busy=false;
 window.worldActivity=async()=>{
  const s=read();
  if(!s||busy)return;
  const age=(Date.parse(day())-Date.parse(s.day))/86400000;
  if(![0,1,7].includes(age))return;
  busy=true;
  try{
   for(const event of age?['start','return'+age]:['start']){
    if(s[event+'Sent'])continue;
    if(read()?.start!==s.start||(event==='start'&&age>1))return;
    const abort=new AbortController(),timeout=setTimeout(()=>abort.abort(),8000);
    try{
     const r=await fetch('https://oaiko-ai.yukiya1013.workers.dev/feedback/world',{
      method:'POST',credentials:'omit',referrerPolicy:'no-referrer',signal:abort.signal,
      headers:{'content-type':'application/json'},body:JSON.stringify({lang:s.lang,day:s.day,event,id:s[event]})
     });
     if(!r.ok||(await r.json()).saved!==true)return;
     const latest=read();
     if(latest?.start!==s.start)return;
     latest[event+'Sent']=true;
     localStorage.setItem(storage,JSON.stringify(latest));
    }finally{clearTimeout(timeout)}
   }
  }catch{}finally{busy=false}
 };
 $('study').onclick=()=>{
  const current=read();
  sheet(t('studyTitle'),'<p>'+t('studyInfo')+'</p><button id="studyToggle">'+t(current?'studyStop':'studyJoin')+'</button>');
  $('studyToggle').onclick=()=>{
   try{
    if(current)localStorage.removeItem(storage);
    else if(!read()){
     const id=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),v=>v.toString(16).padStart(2,'0')).join('');
     localStorage.setItem(storage,JSON.stringify({lang,day:day(),start:id(),return1:id(),return7:id()}));
     window.worldActivity();
    }
    window.worldLabel();dialog.close();
   }catch{sheet(t('studyTitle'),'<p>'+t('fail')+'</p>')}
  };
 };
}
