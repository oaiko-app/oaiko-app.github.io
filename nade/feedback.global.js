// 表示と日時の書式だけを扱う。ストアの国、通貨、価格や記録のキーには使わない。
window.oaikoLanguage=(()=>{
 const labels={ja:'日本語',en:'English',ko:'한국어','zh-Hant':'繁體中文',es:'Español','pt-BR':'Português (Brasil)',th:'ไทย'};
 const expanded={"locales":["fr","de","it","zh-Hans","id","vi","ar","hi"],"translations":{"wh_help":["Aide","Hilfe","Aiuto","帮助","Bantuan","Trợ giúp","المساعدة","मदद"],"wh_language":["Langue de l’aide","Sprache der Hilfe","Lingua della guida","帮助语言","Bahasa bantuan","Ngôn ngữ trợ giúp","لغة المساعدة","मदद की भाषा"],"wh_intro":["Accueil et premiers pas en français. Certaines pages restent en anglais ou japonais. La version web est séparée.","Einstieg und Startseite auf Deutsch. Einige Seiten sind auf Englisch oder Japanisch. Webdaten bleiben getrennt.","Inizio e home in italiano. Alcune pagine sono in inglese o giapponese. Dati web separati.","初次见面和主页提供简体中文，部分页面仍为英语或日语。网页版的记录单独保存。","Panduan awal dan beranda dalam bahasa Indonesia. Beberapa layar masih berbahasa Inggris atau Jepang. Data web terpisah.","Hướng dẫn ban đầu và trang chính có tiếng Việt. Một số trang vẫn dùng tiếng Anh hoặc tiếng Nhật. Dữ liệu web riêng biệt.","البداية والشاشة الرئيسية بالعربية. بعض الصفحات بالإنجليزية أو اليابانية. بيانات الويب منفصلة.","शुरुआत और होम स्क्रीन हिन्दी में हैं। कुछ पेज अंग्रेज़ी या जापानी में हैं। वेब के रिकॉर्ड अलग हैं।"],"wh_web":["Jouer en anglais sur le Web","Webversion auf Englisch","Gioca in inglese sul Web","打开英文网页版","Buka web dalam bahasa Inggris","Mở bản web tiếng Anh","افتح نسخة الويب الإنجليزية","अंग्रेज़ी में वेब संस्करण खोलें"],"wh_feedback":["Avis anonyme","Anonyme Rückmeldung","Feedback anonimo","匿名反馈","Masukan anonim","Góp ý ẩn danh","ملاحظات مجهولة","गुमनाम सुझाव"],"wh_bug":["Signaler un bug","Fehler melden","Segnala un errore","报告问题","Laporkan masalah","Báo lỗi","الإبلاغ عن خلل","गड़बड़ी बताएँ"],"wh_wording":["Traduction à revoir","Übersetzung verbessern","Traduzione da migliorare","翻译不自然","Terjemahan kurang pas","Bản dịch chưa tự nhiên","ترجمة غير طبيعية","अनुवाद सुधारें"],"wh_feature":["Suggérer une fonction","Funktion vorschlagen","Proponi una funzione","功能建议","Usulkan fitur","Đề xuất tính năng","اقتراح ميزة","नई सुविधा सुझाएँ"],"wh_problem":["Que s’est-il passé ?","Was ist passiert?","Cos’è successo?","发生了什么？","Apa yang terjadi?","Đã xảy ra chuyện gì?","ماذا حدث؟","क्या हुआ?"],"wh_idea":["Que souhaites-tu faire ?","Was möchtest du tun?","Cosa vorresti fare?","希望增加什么功能？","Apa yang ingin kamu lakukan?","Bạn muốn làm gì?","ماذا تريد أن تفعل؟","आप क्या करना चाहते हैं?"],"wh_phrase":["Quelle phrase améliorer ?","Welche Formulierung passt nicht?","Quale frase suona strana?","哪句话不自然？欢迎提供建议。","Kalimat mana yang kurang pas?","Câu nào chưa tự nhiên?","ما العبارة التي تحتاج إلى تحسين؟","कौन सा वाक्य अजीब लगा?"],"wh_like":["Ce que j’aime","Das mag ich","Cosa mi piace","喜欢的地方","Yang aku suka","Điều mình thích","ما يعجبني","जो पसंद आया"],"wh_other":["Autre chose","Etwas anderes","Altro","其他","Lainnya","Chuyện khác","شيء آخر","कुछ और"],"wh_love":["Qu’est-ce qui te plaît ?","Was gefällt dir?","Che cosa ti piace?","你喜欢哪里？","Apa yang kamu suka?","Bạn thích điều gì?","ما الذي أعجبك؟","आपको क्या अच्छा लगा?"],"wh_say":["Que veux-tu nous dire ?","Was möchtest du uns sagen?","Che cosa vuoi dirci?","想告诉我们什么？","Apa yang ingin kamu sampaikan?","Bạn muốn nói gì với chúng tôi?","ماذا تود أن تخبرنا؟","आप हमें क्या बताना चाहेंगे?"],"wh_privacy":["Langue, catégorie et message conservés 30 jours maximum. Sans données personnelles, ni réponse.","Sprache, Kategorie und Nachricht werden bis zu 30 Tage gespeichert. Keine persönlichen Daten eingeben. Keine Antwort.","Conserviamo lingua, categoria e messaggio per massimo 30 giorni. Evita dati personali. Nessuna risposta.","我们会保存语言、类别和内容，最多30天。请勿填写个人信息。匿名反馈不提供回复。","Bahasa, kategori, dan pesan disimpan maksimal 30 hari. Jangan sertakan data pribadi. Tanpa balasan.","Ngôn ngữ, danh mục và nội dung được lưu tối đa 30 ngày. Không ghi thông tin cá nhân. Không có phản hồi trực tiếp.","نحتفظ باللغة والفئة والرسالة لمدة لا تتجاوز 30 يومًا. لا تكتب معلومات شخصية. لن يصلك رد.","भाषा, श्रेणी और संदेश अधिकतम 30 दिन रखे जाते हैं। निजी जानकारी न लिखें। जवाब नहीं आएगा।"],"wh_close":["Fermer","Schließen","Chiudi","关闭","Tutup","Đóng","إغلاق","बंद करें"],"wh_send":["Envoyer","Senden","Invia","发送反馈","Kirim","Gửi","إرسال","भेजें"],"wh_thanks":["Merci, avis reçu.","Danke, erhalten!","Grazie, ricevuto!","收到了，谢谢！","Terima kasih, sudah diterima.","Đã nhận, cảm ơn bạn!","شكرًا، تلقينا رسالتك.","धन्यवाद, संदेश मिल गया।"],"wh_undo":["Retirer mon avis","Zurückziehen","Ritira il messaggio","撤回反馈","Tarik masukan","Rút góp ý","سحب الملاحظات","संदेश वापस लें"],"wh_removed":["Avis retiré.","Zurückgezogen.","Messaggio ritirato.","已撤回。","Masukan ditarik.","Đã rút góp ý.","تم السحب.","संदेश वापस लिया गया।"],"wh_retry":["Échec de confirmation. Réessaie.","Keine Bestätigung. Bitte erneut versuchen.","Conferma non riuscita. Riprova.","无法确认，请重试。","Belum terkonfirmasi. Coba lagi.","Chưa xác nhận được. Hãy thử lại.","لم نتأكد من النتيجة. حاول مجددًا.","पुष्टि नहीं हुई। फिर कोशिश करें।"],"wh_email":["Pour une réponse, écris-nous","Für eine Antwort schreib uns","Per una risposta, scrivici","如需回复，请发送邮件","Untuk balasan, kirim email","Cần trả lời? Hãy gửi email","للحصول على رد، راسلنا","जवाब के लिए ईमेल करें"]}};
 const names={fr:'Français',de:'Deutsch',it:'Italiano','zh-Hans':'简体中文',id:'Bahasa Indonesia',vi:'Tiếng Việt',ar:'العربية',hi:'हिन्दी'};
 for(const tag of expanded?.locales||[])labels[tag]=names[tag];
 const codes=Object.keys(labels);
 const translated=(id,lang)=>expanded?.translations[id]?.[expanded.locales.indexOf(lang)];
 const webCode=lang=>expanded?.locales.includes(lang)?'en':lang;
 function parse(value){
  if(typeof value!=='string')return;
  const raw=value.trim().replaceAll('_','-');
  try{return new Intl.Locale(raw)}catch{
   if(typeof Intl.Locale==='function'||!/^([a-z]{2,3})(-[a-z]{4})?(-[a-z]{2}|-\d{3})?$/i.test(raw))return;
   const [language,...parts]=raw.toLowerCase().split('-');
   return {language,script:parts.find(s=>s.length===4),region:parts.find(s=>s.length===2)?.toUpperCase(),baseName:raw}
  }
 }
 function match(locale){
  if(!locale)return;
  const {language,region}=locale,script=locale.script?.toLowerCase();
  if(language==='zh'){
   if(script==='hant'||(!script&&['TW','HK','MO'].includes(region)))return 'zh-Hant';
   if(expanded&&(!script||script==='hans'))return 'zh-Hans';
   return;
  }
  return codes.find(k=>k.split('-')[0]===language);
 }
 function detect(list){
  for(const value of Array.isArray(list)?list:[list]){
   const code=match(parse(value));if(code)return code
  }
  return 'en'
 }
 function format(code,list=navigator.languages){
  const values=Array.isArray(list)?list:[list];
  for(const value of values){
   const locale=parse(value);
   if(locale?.region&&match(locale)===code)return locale.baseName;
  }
  return codes.includes(code)?code:'en'
 }
 // 画面に出す日付と数字の書き方。並べ方は端末の地域に合わせ、年は西暦、数字は算用数字にそろえる（カレンダーや壁紙と同じ）。
 const dateTag=(code,list)=>code==='ja'?'ja-JP':format(code,list)+'-u-ca-gregory'+(code==='ar'?'-nu-latn':'');
 return {labels,codes,detect,format,dateTag,translated,webCode};
})();
// 公式アプリ用。購入・日記・名前・AIのデータを受け取らない独立した窓口。
(()=>{
 const {labels,codes,detect}=window.oaikoLanguage;
 const words={
 help:['ヘルプ','Help','도움말','說明','Ayuda','Ajuda','ช่วยเหลือ'],
 language:['案内の言語','Help language','도움말 언어','說明語言','Idioma de ayuda','Idioma da ajuda','ภาษาสำหรับความช่วยเหลือ'],
 intro:["アプリの表示言語を選べます。一部に日本語や英語が残ります。Web版の記録は別です。", "Choose your app language. Some text may still appear in Japanese or English. Web records are separate.", "앱 언어를 선택하세요. 일부 문구는 일본어나 영어로 표시됩니다. 웹 기록은 별도입니다.", "選擇應用程式語言。部分內容仍為日文或英文。網頁版紀錄分開儲存。", "Elige el idioma. Algunos textos siguen en japonés o inglés. Los registros web se guardan aparte.", "Escolha o idioma do app. Alguns textos ainda aparecem em japonês ou inglês. Os registros da web são separados.", "เลือกภาษาแอป ข้อความบางส่วนยังเป็นภาษาญี่ปุ่นหรืออังกฤษ บันทึกบนเว็บแยกต่างหาก"],
 web:['多言語Web版を開く','Play in English on the web','한국어로 웹에서 놀기','用繁體中文玩網頁版','Jugar en español en la web','Jogar em português na web','เล่นบนเว็บภาษาไทย'],
 feedback:['匿名でひとこと','Anonymous feedback','익명 의견 보내기','匿名回饋','Comentarios anónimos','Opinião anônima','ความคิดเห็นแบบไม่ระบุชื่อ'],
 bug:['不具合','Report a bug','오류 신고','回報問題','Informar de un error','Relatar um erro','แจ้งปัญหา'],
 wording:['不自然な表現','Awkward wording','어색한 표현','用詞不自然','Traducción poco natural','Tradução estranha','คำแปลไม่เป็นธรรมชาติ'],
 feature:['機能の要望','Request a feature','기능 제안','功能建議','Sugerir una función','Sugerir uma função','เสนอฟีเจอร์'],
 like:['ここが好き','What I like','마음에 드는 점','喜歡的地方','Lo que me gusta','O que eu gosto','สิ่งที่ชอบ'],
 other:['そのほか','Something else','기타','其他','Otra cosa','Outro assunto','อื่น ๆ'],
 love:['どこが好きですか？','What do you like about it?','어떤 점이 좋았나요?','你喜歡哪裡？','¿Qué es lo que te gusta?','Do que você gostou?','ชอบตรงไหน'],
 say:['伝えたいこと','What would you like to tell us?','어떤 이야기를 들려주시겠어요?','想告訴我們什麼？','¿Qué quieres contarnos?','O que você quer nos contar?','อยากบอกอะไรเรา'],
 problem:['何が起きましたか？','What happened?','무슨 일이 있었나요?','發生了什麼事？','¿Qué pasó?','O que aconteceu?','เกิดอะไรขึ้น'],
 idea:['どんな機能がほしいですか？','What would you like to do?','어떤 기능이 있으면 좋을까요?','希望能做什麼？','¿Qué te gustaría hacer?','O que você gostaria de fazer?','อยากให้ทำอะไรได้บ้าง'],
 phrase:['元の表現と、よければ言い換え案を','Which phrase sounds off? Suggestions welcome.','어색한 문구를 알려 주세요. 제안도 환영해요.','哪句話不自然？也歡迎提供建議。','¿Qué frase suena rara? Puedes sugerir un cambio.','Qual frase soa estranha? Sugestões são bem-vindas.','ข้อความไหนฟังดูแปลก แนะนำคำใหม่ได้เลย'],
 privacy:['言語・種類・入力文を送ります。個人情報は書かないでください。最長30日保存。返信はありません。','We receive your language, category and message. Leave out personal details. Stored for up to 30 days. No reply.','언어, 유형, 입력 내용이 전송돼요. 개인정보는 빼 주세요. 최대 30일 보관하며 답장은 없어요.','會傳送語言、類別與訊息。請勿填寫個資。最多保留 30 天，不會回覆。','Recibimos el idioma, la categoría y tu mensaje. Evita datos personales. Se guarda hasta 30 días. Sin respuesta.','Recebemos idioma, categoria e mensagem. Evite dados pessoais. Guardamos por até 30 dias. Sem resposta.','ส่งภาษา หมวดหมู่ และข้อความ โปรดงดข้อมูลส่วนตัว เก็บไว้ไม่เกิน 30 วัน ไม่มีการตอบกลับ'],
 close:['とじる','Close','닫기','關閉','Cerrar','Fechar','ปิด'],
 send:['送信する','Send feedback','보내기','送出','Enviar','Enviar','ส่ง'],
 thanks:['受け取りました。ありがとう。','Thank you! Feedback received.','고마워요. 의견을 받았어요.','收到了，謝謝你！','¡Gracias! Hemos recibido tu mensaje.','Obrigado! Recebemos sua mensagem.','ขอบคุณ ได้รับข้อความแล้ว'],
 undo:['送信を取り消す','Withdraw feedback','의견 취소','撤回回饋','Retirar comentario','Retirar opinião','ถอนความคิดเห็น'],
 removed:['取り消しました。','Feedback withdrawn.','취소했어요.','已撤回。','Comentario retirado.','Opinião retirada.','ถอนความคิดเห็นแล้ว'],
 retry:['確認できませんでした。もう一度お試しください。','Couldn’t confirm. Please try again.','확인하지 못했어요. 다시 시도해 주세요.','無法確認，請再試一次。','No se pudo confirmar. Inténtalo de nuevo.','Não foi possível confirmar. Tente novamente.','ยืนยันไม่ได้ โปรดลองอีกครั้ง'],
 email:['返信が必要なとき','For a reply, email us','답장이 필요하면 이메일로 연락해 주세요','需要回覆請寄信','Si necesitas respuesta, escríbenos','Para receber uma resposta, envie um e-mail','หากต้องการคำตอบ โปรดส่งอีเมล']
 };
 const detected=document.documentElement.lang;
 const tr=(key,lang)=>window.oaikoLanguage.translated('wh_'+key,lang)??words[key][codes.indexOf(lang)]??words[key][1];
 function open(trigger,feedbackOnly=false){
  if(document.getElementById('worldHelp'))return;
  const room=window.roomLanguage;
  let lang=room&&room.code!=='ja'?room.code:detected,kind='bug',busy=false;
  const drafts=new Map(),receipts=new Map();
  const dlg=document.createElement('dialog');
  dlg.id='worldHelp';dlg.setAttribute('aria-labelledby','whHeading');
  document.body.append(dlg);
  const get=id=>dlg.querySelector('#'+id);
  const t=key=>tr(key,lang);
  const draftKey=()=>lang+'/'+kind;
  const prefix=()=>'['+lang+' / '+kind+'] ';
  function renderHelp(){
   dlg.lang=lang;dlg.dir=lang==='ar'?'rtl':'ltr';
   const webLang=window.oaikoLanguage.webCode(lang);
   dlg.innerHTML=`<header><strong id="whHeading">${t('help')}</strong><button id="whClose">${t('close')}</button></header>
   <div class="whBody"><label>${t('language')}<select id="whLanguage">${codes.map(c=>`<option value="${c}">${labels[c]}</option>`).join('')}</select></label>
   <p>${t('intro')}</p>${room?'<button id="whApply" type="button"></button>':''}<a class="whWeb" href="https://oaiko-hamu.com/world/${webLang==='ja'?'':webLang+'/'}" rel="noreferrer">${t('web')}</a>
   <label>${t('feedback')}<select id="whKind">${['bug','wording','feature','like','other'].map(k=>`<option value="${k}">${t(k)}</option>`).join('')}</select></label>
   <label><span id="whPrompt"></span><textarea id="whNote" rows="3" dir="auto" autocomplete="off"></textarea></label>
   <output id="whCount"></output><p>${t('privacy')}</p><button id="whSend">${t('send')}</button>
   <p role="status" id="whStatus"></p><p>${t('email')}<br><a href="mailto:support@oaiko-hamu.com">support@oaiko-hamu.com</a></p></div>`;
   get('whClose').onclick=()=>dlg.close();
   if(room){
    const use=get('whApply');
    use.textContent=room.text('apply',lang);
    use.setAttribute('aria-pressed',String(room.code===lang));
    use.onclick=()=>{room.apply(lang);use.setAttribute('aria-pressed','true')};
   }
   get('whLanguage').value=lang;
   get('whLanguage').onchange=e=>{lang=e.target.value;renderHelp();get('whLanguage').focus()};
   get('whKind').value=kind;
   get('whKind').onchange=e=>{kind=e.target.value;load()};
   get('whSend').onclick=()=>send(false);
   load();
  if(feedbackOnly){
   dlg.style.marginBottom='0';
   dlg.style.paddingBottom='env(safe-area-inset-bottom)';
   get('whHeading').textContent=t('feedback');
   get('whLanguage').closest('label').hidden=true;
   dlg.querySelector('.whBody > p').hidden=true;
   get('whApply')?.remove();
   dlg.querySelector('.whWeb').remove();
  }
  }
  function load(){
   const field=get('whNote');
   field.maxLength=200-prefix().length;
   field.value=drafts.get(draftKey())||'';
   get('whPrompt').textContent=t({bug:'problem',wording:'phrase',feature:'idea',like:'love',other:'say'}[kind]);
   get('whStatus').textContent='';
   field.oninput=()=>{
    drafts.set(draftKey(),field.value);
    get('whCount').textContent=field.value.length+' / '+field.maxLength;
    get('whSend').disabled=!field.value.trim();
   };
   field.oninput();
  }
  async function send(removed){
   if(busy)return;
   // アプリが13歳未満と知らせたあとは、取り消しだけを送る
   if(!removed&&window.oaikoNoWrite?.()){dlg.close();return}
   const text=removed?'':get('whNote').value.trim();
   if(!removed&&(!text||text.length+prefix().length>200))return;
   busy=true;dlg.setAttribute('aria-busy','true');
   const abort=new AbortController(),timeout=setTimeout(()=>abort.abort(),9000);
   const lock=v=>dlg.querySelectorAll('button,select,textarea').forEach(node=>node.disabled=v);
   lock(true);
   try{
    const day=new Date(Date.now()+32400000).toISOString().slice(0,10);
    let receipt=receipts.get(draftKey());
    if(!removed&&(!receipt||receipt.day!==day)){
     receipt={day,token:Array.from(crypto.getRandomValues(new Uint8Array(32)),v=>v.toString(16).padStart(2,'0')).join(''),rev:0};receipts.set(draftKey(),receipt);
    }
    const body={source:'nade',area:'',topic:kind==='bug'?'ちょっと困った':kind==='like'?'ここが好き':'こうなったらうれしい',removed,text:removed?'':prefix()+text};
    const sig=JSON.stringify(body);
    if(receipt.sig!==sig){receipt.sig=sig;receipt.rev++}
    const {token,day:stamp,rev}=receipt;
    const res=await fetch('https://oaiko-ai.yukiya1013.workers.dev/feedback',{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',headers:{'content-type':'application/json'},signal:abort.signal,body:JSON.stringify({...body,token,day:stamp,rev})});
    const ack=await res.json();
    if(!res.ok||ack.feedbackSaved!==true||ack.removed!==removed||ack.rev!==rev)throw Error();
    if(removed){
     receipts.delete(draftKey());
     if(window.oaikoNoWrite?.()){dlg.querySelector('.whBody').innerHTML=`<p role="status">${t('removed')}</p>`;return}
     renderHelp();get('whStatus').textContent=t('removed');get('whStatus').scrollIntoView({block:'nearest'});
    }else{
     dlg.querySelector('.whBody').innerHTML=`<p role="status">${t('thanks')}</p><button id="whUndo">${t('undo')}</button><p id="whStatus" role="status"></p>`;
     get('whUndo').onclick=()=>send(true);
     get('whUndo').focus();
    }
   }catch{get('whStatus').textContent=t('retry');get('whStatus').scrollIntoView({block:'nearest'})}
   finally{clearTimeout(timeout);busy=false;lock(false);dlg.removeAttribute('aria-busy')}
  }
  dlg.oncancel=e=>{if(busy)e.preventDefault()};
  dlg.onclose=()=>{dlg.remove();trigger.focus({preventScroll:true})};
  renderHelp();
  dlg.showModal();get('whClose').focus();
 }
 window.oaikoWorldHelp={open,detected,feedbackLabel:lang=>tr('feedback',lang),labelFor:lang=>tr('help',lang)};
})();

document.addEventListener('click',e=>{const b=e.target.closest('[data-oaiko-feedback]');if(b){e.preventDefault();window.oaikoWorldHelp.open(b,true)}});