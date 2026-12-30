'use strict';
window.oaikoFeedback=function(source){
 if(document.getElementById('feedbackHost'))return;
 const host=document.createElement('div');host.id='feedbackHost';
 const root=host.attachShadow({mode:'open'}),$=k=>root.getElementById(k);
 const base=source==='app'?'img/':'/img/';
 root.innerHTML=`<style>
*{box-sizing:border-box}body{margin:0;background:#f0e8da;color:#483122;font:17px/1.55 "Hiragino Maru Gothic ProN","Yu Gothic",sans-serif}
main{width:min(100%,460px);margin:0 auto;background:#fffaf1;min-height:100dvh;padding:16px 19px 30px}
header,footer,.row{display:flex;gap:10px;align-items:center;justify-content:space-between}
button,textarea{font:inherit;color:inherit}button{cursor:pointer;min-height:46px;padding:9px 14px;border:0;border-radius:16px;background:#f1e7d6;font-weight:650;touch-action:manipulation}
button:focus-visible,textarea:focus-visible{outline:3px solid #186c67;outline-offset:2px}
h1,h2{font-size:23px;margin:0;line-height:1.4}p{margin:8px 0 15px}small,header,footer{font-size:15px;color:#73523b}
img{width:100px;height:110px;object-fit:contain}.row{justify-content:start;margin:14px 0}
.choice button,.send{width:100%;margin-bottom:10px}.choice button{background:#fff;border:1px solid #dfcfb7;display:flex;align-items:center;justify-content:space-between;text-align:left;padding:15px}
.choice button:after{content:'›';color:#866447}.choice button:first-child,.send{background:#235c4e;color:white}.choice button:first-child:after{color:white}
details{margin:7px 0 18px}summary{cursor:pointer;padding:10px 0;font-weight:650;color:#805020}
textarea{display:block;width:100%;min-height:110px;border:1px solid #b69e84;border-radius:15px;padding:12px;background:white}
#tags{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}#tags button{font-size:16px}
[aria-pressed=true]{background:#235c4e;color:white}footer{margin-top:18px;border-top:1px solid #e4d6c4;padding-top:14px;flex-wrap:wrap}
a{color:#246152}#done{text-align:center;padding:28px 0}#done img{width:158px;height:170px}
#notice{color:#8d3d21}button:disabled{opacity:.65} [hidden]{display:none!important}
@media(max-width:350px){main{padding:12px}img{width:74px}h1,h2{font-size:20px}}

 :host{font:17px/1.55 "Hiragino Maru Gothic ProN","Yu Gothic",sans-serif}
 dialog{border:0;padding:0;background:#fffaf1;color:#483122;width:min(100%,460px);max-width:100%;max-height:94dvh;overflow:auto;overscroll-behavior:contain;border-radius:24px;margin:auto}
 dialog::backdrop{background:#39231185}
 main{min-height:0}header{position:sticky;top:0;background:#fffaf1;z-index:1;padding:4px 0}
 [hidden]{display:none!important}#receipt{overflow-wrap:anywhere;white-space:pre-wrap}#undo{margin-top:10px}
 </style><dialog aria-label="ひとこと送る"><main><header>ひとこと送る<button id="back">閉じる</button></header><section id="form">
<div class="row"><img src="${base}${source==='app'?'ham_13_sniff':'ham_p_wave'}.webp" alt=""><h1 tabindex="-1" id="heading">使ってみて、<br>どうだった？</h1></div>
<p id="intro">押すとそのまま送れます。<br>メールアドレスはいりません。</p>
<div class="choice" id="choices"><button>ここが好き</button><button>ちょっと困った</button><button>こうなったらうれしい</button></div>
<details id="more"><summary>もう少し伝える（任意）</summary>
<div id="tags" role="group" aria-label="どこについて？"></div>
<textarea id="note" aria-label="伝えたいこと" placeholder="ここにひとこと。空欄でも大丈夫です。" maxlength="200"></textarea>
<small>名前や連絡先は書かないでください。<br><span id="count">0</span> / 200文字</small>
</details>
<p id="notice" role="status"></p>
<button id="submit" class="send" hidden>この内容で送る</button>
<small id="privacy">日記や名前は自動で送りません。</small>
<footer>返信が必要なときはメールへ<a href="mailto:support@oaiko-hamu.com">support@oaiko-hamu.com</a></footer>
</section>
<section id="done" hidden><img src="${base}ham_p_wave.webp" alt=""><h2 tabindex="-1" id="thanks">教えてくれて、ありがとう。</h2><p id="receipt"></p><p role="status" id="result"></p><button id="edit" class="send">もう少し伝える</button><button id="undo">取り消す</button> <button id="finish">とじる</button></section>
</main></dialog>`;
 document.body.append(host);
 const dlg=root.querySelector('dialog');
 const tags=['ホーム','なでる','おでかけ','きもち','おはなし','そのほか'];
 let token='',day='',rev=0,topic='',tag='',busy=false,previous='',sent=false;
 const here=source==='app'?'アプリ':source==='nade'?'なでるWeb版':'公式サイト';
 function page(done){
  $('form').hidden=done;$('done').hidden=!done;
  $('back').textContent=!done&&topic?'戻る':'閉じる';
  dlg.scrollTop=0;
  $(done?'thanks':'heading').focus({preventScroll:true})
 }
 function select(t){
  topic=t;$('heading').textContent=t||'使ってみて、どうだった？';
  $('choices').hidden=!!t;$('submit').hidden=!t;
  $('intro').textContent=t?'ひとことだけでも送れます。':here+'の感想を選ぶと運営に送信します。メール不要・最長30日保存。';
  if(t)$('more').open=true;
  $('notice').textContent='';page(false)
 }
 for(const name of tags){
  const b=document.createElement('button');b.textContent=name;b.setAttribute('aria-pressed','false');
  b.onclick=()=>{tag=tag===name?'':name;for(const e of $('tags').children)e.setAttribute('aria-pressed',e.textContent===tag)};
  $('tags').append(b)
 }
 function lock(v){
  busy=v;
  for(const e of root.querySelectorAll('button,textarea'))e.disabled=v;
  dlg.setAttribute('aria-busy',String(v))
 }
 async function send(removed=false){
  if(busy)return;
  // アプリが13歳未満と知らせたあとは、取り消しだけを送る
  if(!removed&&window.oaikoNoWrite?.()){dlg.close();return}
  const text=$('note').value.trim();
  const msg=$('done').hidden?$('notice'):$('result');
  lock(true);msg.textContent=removed?'取り消しています…':'送っています…';
  const ac=new AbortController(),timer=setTimeout(()=>ac.abort(),9000);
  try{
   if(!token){
    token=Array.from(crypto.getRandomValues(new Uint8Array(32)),v=>v.toString(16).padStart(2,'0')).join('');
    day=new Date(Date.now()+9*3600e3).toISOString().slice(0,10)
   }
   const body={source,topic,area:removed?'':tag,text:removed?'':text,removed};
   const signature=JSON.stringify(body);
   if(previous!==signature){rev++;previous=signature}
   const r=await fetch('https://oaiko-ai.yukiya1013.workers.dev/feedback',{
    method:'POST',credentials:'omit',referrerPolicy:'no-referrer',signal:ac.signal,
    headers:{'content-type':'application/json'},body:JSON.stringify({...body,day,token,rev})
   });
   const ack=await r.json();
   if(!r.ok||ack.feedbackSaved!==true||ack.rev!==rev||ack.removed!==removed)throw Error();
   msg.textContent='';
   if(removed){
    token=previous='';rev=0;sent=false;
    if(window.oaikoNoWrite?.()){$('receipt').textContent='取り消しました。';$('undo').hidden=true;$('thanks').focus({preventScroll:true});return}
    select(topic);$('notice').textContent='取り消しました。内容を直して送れます。'
   }else{
    sent=true;$('receipt').textContent=[topic,tag,text].filter(Boolean).join('　／　');page(true)
   }
  }catch{
   if(!removed)select(topic);
   (removed?msg:$('notice')).textContent=removed?'取り消しを確認できません。もう一度お試しください。':'送信を確認できません。入力は残っています。もう一度お試しください。'
  }finally{clearTimeout(timer);lock(false)}
 }
 for(const b of $('choices').children)b.onclick=()=>{
  topic=b.textContent;
  if(sent||$('more').open||tag||$('note').value.trim())select(topic);else send()
 };
 $('note').oninput=()=>$('count').textContent=$('note').value.length;
 $('submit').onclick=()=>send();
 $('edit').onclick=()=>{select(topic);$('notice').textContent='同じ感想を更新します。'};
 $('undo').onclick=()=>send(true);
 $('finish').onclick=()=>dlg.close();
 $('back').onclick=()=>{if($('form').hidden||!topic)dlg.close();else if(sent)page(true);else select('')};
 $('privacy').textContent=here+'から選択内容と入力した文を運営に送ります。運営のAIも確認し、Slackに通知します。最長30日保存。日記や名前は自動で送りません。';
 dlg.oncancel=e=>{if(busy)e.preventDefault()};
 dlg.onclose=()=>host.remove();
 dlg.showModal();select('')
};
document.addEventListener('click',e=>{
 const link=e.target.closest?.('[data-oaiko-feedback]');
 if(link){e.preventDefault();window.oaikoFeedback(link.dataset.oaikoFeedback)}
});
