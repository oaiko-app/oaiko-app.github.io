'use strict';
// 現在の部屋の子と、起きているかだけを使う。選ばれた言語を優先する。
(()=>{
  const button=document.getElementById('pause-door');
  if(!button)return;
  const labels={"ja":["ひと口飲むと、ハムもひと粒","今日はもう、のんびりしよ。","試してから、友だちにも贈れます。"],"en":["A sip for you, a seed for me","Let’s do nothing for a bit.","Try it, then send a break to a friend."],"ko":["한 모금 마시면 햄찌도 한 알","우리 잠깐 아무것도 하지 말아요.","직접 해 보고 친구에게도 선물해요."],"zh-Hant":["你喝一口，倉鼠吃一顆","一起放空一下吧。","自己試試，也能送給朋友。"],"es":["Tú das un sorbo y yo como una semilla","¿Y si no hacemos nada un ratito?","Pruébalo y regálale una pausa a alguien."],"pt-BR":["Um gole pra você, uma semente pra mim","Vamos ficar de bobeira um pouquinho?","Experimente e mande uma pausa a um amigo."],"th":["เธอจิบหนึ่งคำ เรากินหนึ่งเมล็ด","มานั่งเล่นเฉย ๆ ด้วยกันสักพักนะ","ลองพักแล้วส่งให้เพื่อนได้ด้วย"],"fr":["Une gorgée pour toi, une graine pour moi","Et si on ne faisait rien un instant ?","Essaie, puis offre une pause à un proche."],"de":["Ein Schluck für dich, ein Korn für mich","Lass uns kurz gar nichts tun.","Probier’s aus und schenk jemandem eine Pause."],"it":["Un sorso per te, un semino per me","E se per un po’ non facessimo nulla?","Prova e regala una pausa a chi vuoi."],"zh-Hans":["你喝一口，仓鼠吃一粒","一起发会儿呆吧。","自己试试，也能送给朋友。"],"id":["Kamu minum seteguk, aku makan sebiji","Yuk, santai sebentar tanpa ngapa-ngapain.","Coba dulu, lalu kirim ke teman."],"vi":["Bạn uống một ngụm, mình ăn một hạt","Cùng ngồi yên một lát nhé.","Thử rồi gửi tặng bạn bè nhé."],"ar":["رشفة لك وحبّة لي","لنمضِ لحظة من دون فعل شيء.","جرّبها ثم أهدِ صديقًا لحظة راحة."],"hi":["आप एक घूँट लें, मैं एक दाना खाऊँ","चलो, कुछ पल यूँ ही साथ बिताएँ।","पहले आज़माएँ, फिर किसी दोस्त को भी भेजें।"],"ms":["Seteguk untukmu, sebiji kuaci untukku","Jom berehat tanpa buat apa-apa.","Main percuma dalam pelayar."],"nl":["Een slokje voor jou, een pitje voor mij","Zullen we even niets doen?","Speel gratis in je browser."],"he":["לגימה בשבילך, גרעין בשבילי","אולי פשוט ננוח לרגע?","אפשר לשחק בחינם בדפדפן."],"bn":["তোমার এক চুমুক, আমার একটা দানা","চলো, একটু কিছুই না করি।","ব্রাউজারেই বিনামূল্যে খেলো।"],"gu":["તમારા માટે એક ઘૂંટ, મારા માટે એક દાણો","ચાલો, થોડી વાર કંઈ ન કરીએ.","બ્રાઉઝરમાં મફત રમો."],"kn":["ನಿನಗೊಂದು ಗುಟುಕು, ನನಗೊಂದು ಕಾಳು","ಸ್ವಲ್ಪ ಹೊತ್ತು ಏನೂ ಮಾಡದೆ ಇರೋಣವೇ?","ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಉಚಿತವಾಗಿ ಆಡು."],"ml":["നിനക്കൊരു കവിൾ, എനിക്കൊരു വിത്ത്","അൽപനേരം ഒന്നും ചെയ്യാതിരിക്കാം.","ബ്രൗസറിൽ സൗജന്യമായി കളിക്കൂ."],"mr":["तुझ्यासाठी एक घोट, माझ्यासाठी एक दाणा","चल, थोडा वेळ काहीच नको करूया.","ब्राउझरमध्ये मोफत खेळ."],"or":["ତୁମ ପାଇଁ ଢୋକେ, ମୋ ପାଇଁ ଗୋଟିଏ ମଞ୍ଜି","ଚାଲ, କିଛି ସମୟ କିଛି ନ କରିବା।","ବ୍ରାଉଜରରେ ମାଗଣାରେ ଖେଳ।"],"pa":["ਤੇਰੇ ਲਈ ਇੱਕ ਘੁੱਟ, ਮੇਰੇ ਲਈ ਇੱਕ ਦਾਣਾ","ਚੱਲ, ਕੁਝ ਚਿਰ ਕੁਝ ਵੀ ਨਾ ਕਰੀਏ।","ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਮੁਫ਼ਤ ਖੇਡ।"],"ta":["உனக்கு ஒரு மிடறு, எனக்கு ஒரு விதை","கொஞ்ச நேரம் எதுவும் செய்யாமல் இருப்போமா?","உலாவியில் இலவசமாக விளையாடு."],"te":["నీకు ఒక గుక్క, నాకు ఒక గింజ","కాసేపు ఏమీ చేయకుండా ఉందామా?","బ్రౌజర్‌లో ఉచితంగా ఆడు."],"ur":["آپ کے لیے ایک گھونٹ، میرے لیے ایک دانہ","چلیں کچھ دیر کچھ نہ کریں۔","براؤزر میں مفت کھیلیں۔"]};
  const pet=document.getElementById('pet');
  const jump=document.getElementById('ol');
  const languages=["ms","nl","he","bn","gu","kn","ml","mr","or","pa","ta","te","ur"];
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
  const names={"ja":"日本語","en":"English","ko":"한국어","zh-Hant":"繁體中文","es":"Español","pt-BR":"Português","th":"ไทย","fr":"Français","de":"Deutsch","it":"Italiano","zh-Hans":"简体中文","id":"Bahasa Indonesia","vi":"Tiếng Việt","ar":"العربية","hi":"हिन्दी","ms":"Bahasa Melayu","nl":"Nederlands","he":"עברית","bn":"বাংলা","gu":"ગુજરાતી","kn":"ಕನ್ನಡ","ml":"മലയാളം","mr":"मराठी","or":"ଓଡ଼ିଆ","pa":"ਪੰਜਾਬੀ","ta":"தமிழ்","te":"తెలుగు","ur":"اردو"},calls={"ja":["ハムをなでに行く","アプリなしで、無料で遊べます。"],"en":["Pet a hamster","Play for free in your browser."],"ko":["햄스터 쓰다듬기","앱 없이 무료로 즐겨요."],"zh-Hant":["去摸摸倉鼠","不用下載，直接免費玩。"],"es":["Acariciar a un hámster","Juega gratis, sin instalar nada."],"pt-BR":["Fazer carinho em um hamster","Brinque de graça, sem baixar nada."],"th":["ไปลูบแฮมสเตอร์","เล่นฟรีได้เลย ไม่ต้องติดตั้งแอป"],"fr":["Caresser un hamster","Joue gratuitement, sans rien installer."],"de":["Einen Hamster streicheln","Kostenlos im Browser spielen."],"it":["Accarezza un criceto","Gioca gratis, senza scaricare nulla."],"zh-Hans":["去摸摸仓鼠","不用下载，直接免费玩。"],"id":["Elus hamster","Main gratis tanpa mengunduh aplikasi."],"vi":["Vuốt ve bé hamster","Chơi miễn phí ngay trên trình duyệt."],"ar":["ملاطفة هامستر","العب مجانًا في المتصفح دون تنزيل تطبيق."],"hi":["हैम्स्टर को सहलाएँ","ऐप डाउनलोड किए बिना मुफ़्त में खेलें।"],"ms":["Rehat sekejap dengan hamster","Main percuma dalam pelayar.","Jaga hamster dan tulis diari bersama. Aplikasi tersedia dalam bahasa Inggeris, tetapi belum dalam bahasa Melayu."],"nl":["Even pauze met een hamster","Speel gratis in je browser.","Zorg voor een hamster en houd samen een dagboek bij. Je kunt de app in het Engels gebruiken. Nederlands is nog niet beschikbaar in de app."],"he":["הפסקה קטנה עם אוגר","אפשר לשחק בחינם בדפדפן.","אפשר לגדל אוגר ולכתוב יחד יומן. האפליקציה זמינה באנגלית. עברית עדיין לא זמינה באפליקציה."],"bn":["হ্যামস্টারের সঙ্গে একটু বিরতি","ব্রাউজারেই বিনামূল্যে খেলো।","একটি হ্যামস্টার পোষো আর ওর সঙ্গে ডায়েরি লেখো। অ্যাপটি ইংরেজিতে ব্যবহার করা যায়। অ্যাপে এখনও বাংলা নেই।"],"gu":["હેમ્સ્ટર સાથે થોડી નવરાશ","બ્રાઉઝરમાં મફત રમો.","હેમ્સ્ટરને ઉછેરો અને એની સાથે ડાયરી લખો. ઍપનો ઉપયોગ અંગ્રેજીમાં કરી શકો છો. ઍપમાં હજી ગુજરાતી ઉપલબ્ધ નથી."],"kn":["ಹ್ಯಾಮ್‌ಸ್ಟರ್ ಜೊತೆ ಪುಟ್ಟ ವಿರಾಮ","ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಉಚಿತವಾಗಿ ಆಡು.","ಹ್ಯಾಮ್‌ಸ್ಟರ್ ಸಾಕು ಮತ್ತು ಅದರ ಜೊತೆ ದಿನಚರಿ ಬರೆ. ಆ್ಯಪ್ ಅನ್ನು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಬಳಸಬಹುದು. ಆ್ಯಪ್‌ನಲ್ಲಿ ಇನ್ನೂ ಕನ್ನಡ ಲಭ್ಯವಿಲ್ಲ."],"ml":["ഹാംസ്റ്ററിനൊപ്പം ചെറിയൊരു ഇടവേള","ബ്രൗസറിൽ സൗജന്യമായി കളിക്കൂ.","ഹാംസ്റ്ററിനെ വളർത്തൂ, ഒപ്പം ഡയറിയും എഴുതൂ. ആപ്പ് ഇംഗ്ലീഷിൽ ഉപയോഗിക്കാം. ആപ്പിൽ ഇപ്പോൾ മലയാളം ലഭ്യമല്ല."],"mr":["हॅम्स्टरसोबत थोडी उसंत","ब्राउझरमध्ये मोफत खेळ.","हॅम्स्टर वाढव आणि त्याच्यासोबत रोजनिशी लिही. अ‍ॅप इंग्रजीत वापरता येतं. अ‍ॅपमध्ये सध्या मराठी उपलब्ध नाही."],"or":["ହାମ୍‌ଷ୍ଟର ସହ ଟିକେ ବିରତି","ବ୍ରାଉଜରରେ ମାଗଣାରେ ଖେଳ।","ହାମ୍‌ଷ୍ଟର ପାଳ ଓ ତା’ ସହ ଡାଏରୀ ଲେଖ। ଆପ୍ ଇଂରାଜୀରେ ବ୍ୟବହାର କରିପାରିବ। ଆପ୍‌ରେ ଏବେ ଓଡ଼ିଆ ଉପଲବ୍ଧ ନାହିଁ।"],"pa":["ਹੈਮਸਟਰ ਨਾਲ ਥੋੜ੍ਹਾ ਆਰਾਮ","ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਮੁਫ਼ਤ ਖੇਡ।","ਇੱਕ ਹੈਮਸਟਰ ਪਾਲ ਤੇ ਉਸ ਨਾਲ ਡਾਇਰੀ ਲਿਖ। ਐਪ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਵਰਤੀ ਜਾ ਸਕਦੀ ਹੈ। ਅਜੇ ਐਪ ਵਿੱਚ ਪੰਜਾਬੀ ਨਹੀਂ ਹੈ।"],"ta":["ஹாம்ஸ்டருடன் ஒரு சிறு இடைவேளை","உலாவியில் இலவசமாக விளையாடு.","ஹாம்ஸ்டரை வளர்த்து அதனுடன் சேர்ந்து நாட்குறிப்பு எழுது. செயலியை ஆங்கிலத்தில் பயன்படுத்தலாம். செயலியில் இன்னும் தமிழ் கிடையாது."],"te":["హ్యామ్‌స్టర్‌తో చిన్న విరామం","బ్రౌజర్‌లో ఉచితంగా ఆడు.","హ్యామ్‌స్టర్‌ను పెంచు. దానితో కలిసి డైరీ రాయి. యాప్‌ను ఆంగ్లంలో వాడవచ్చు. యాప్‌లో ఇంకా తెలుగు అందుబాటులో లేదు."],"ur":["ہیمسٹر کے ساتھ ذرا سا وقفہ","براؤزر میں مفت کھیلیں۔","ایک ہیمسٹر پالیں اور اس کے ساتھ ڈائری لکھیں۔ ایپ انگریزی میں استعمال کی جا سکتی ہے۔ ابھی ایپ میں اردو دستیاب نہیں۔"]};
  const device=pick(navigator.language)||'en';
  const supports=languages.includes(device);
  // 言語別のページや、部屋で選んだ言語は上書きしない。
  let recommend=supports&&(!!jump||document.documentElement.dataset.entry==='');
  if(!jump){
    try{if(localStorage.getItem('oaiko.room.locale.1'))recommend=false}catch{}
    document.getElementById('lang')?.addEventListener('change',()=>{recommend=false;update()});
  }
  if(jump){
    recommend=device!=='ja';
    const ribbon=document.getElementById('bar');
    // 同じ操作を二重に見せず、下にあるサポートや規約にもかぶせない。キーボード操作中はフォーカスを失わせない。
    if(ribbon&&window.IntersectionObserver){
      const visible=new Set();
      const watch=new IntersectionObserver(entries=>{
        for(const e of entries){
          if(e.isIntersecting)visible.add(e.target);
          else visible.delete(e.target);
        }
        ribbon.toggleAttribute('data-repeat',visible.size>0);
      });
      document.querySelectorAll('.ctas,footer').forEach(el=>watch.observe(el))
    }
  }
  if(!recommend&&jump)return;
  function tag(a,code){
    a.lang=code;
    if(a.tagName==='A')a.hreflang=code;
    a.dir=['ar','he','ur'].includes(code)?'rtl':'ltr';
  }
  if(jump){
    const [play,free,about]=calls[device];
    const visit=supports?'/pause/'+device+'/':'/nade/index.'+device+'.html';
    const top=supports?visit:'/world/'+device+'/';
    tag(jump,device);
    jump.textContent=names[device]+' · Oaiko';
    jump.setAttribute('href',top);
    function local(el,txt) {
      if(el){tag(el,device);el.textContent=txt}
    }
    // ストアの国を推定し直さず、元の選択先を残す。iPhone以外はその言葉で遊べる画面へ。
    for(const c of document.querySelectorAll('.ctas')){
      const web=c.querySelector('a[href="nade/"]');
      const store=c.querySelector('a[href^="/store/"],a[href^="https://apps.apple.com/"]');
      if(!web||!store)continue;
      tag(c,device);
      web.setAttribute('href',visit);
      local(web,play);
      const icon=store.querySelector('svg');
      store.textContent='App Store';
      if(icon){icon.setAttribute('aria-hidden','true');store.prepend(icon)}
      store.hreflang=supports?'en':device;
      local(c.querySelector('.free'),free);
      if(c.id==='cta'&&c.nextElementSibling?.matches('p.note')){
        const note=c.nextElementSibling;
        if(about)local(note,about);
        else note.hidden=true;
      }
    }
    const bar=document.getElementById('bar'),action=document.getElementById('barA');
    if(bar&&action){
      const browser=action.getAttribute('href')==='nade/';
      bar.dataset.intent=browser?'play':'store';
      tag(bar,device);
      bar.querySelector('b').textContent='Oaiko';
      bar.querySelector('small').textContent='';
      if(browser){
        const short={en:'Play free',ko:'무료로 놀기','zh-Hant':'免費玩玩看',es:'Jugar gratis','pt-BR':'Jogar grátis',th:'เล่นฟรี',fr:'Jouer gratuitement',de:'Gratis spielen',it:'Gioca gratis','zh-Hans':'免费玩玩看',id:'Main gratis',vi:'Chơi miễn phí',ar:'العب مجانًا',hi:'मुफ़्त खेलें',ms:'Main percuma',nl:'Speel gratis',he:'לשחק בחינם',bn:'বিনামূল্যে খেলো',gu:'મફત રમો',kn:'ಉಚಿತವಾಗಿ ಆಡು',ml:'സൗജന്യമായി കളിക്കൂ',mr:'मोफत खेळा',or:'ମାଗଣାରେ ଖେଳ',pa:'ਮੁਫ਼ਤ ਖੇਡੋ',ta:'இலவசமாக விளையாடு',te:'ఉచితంగా ఆడు',ur:'مفت کھیلیں'};
        action.setAttribute('href',visit);local(action,short[device]||play)
      }
      else {action.textContent='App Store';action.hreflang=supports?'en':device}
    }
  }
  function update(){
    const code=recommend?device:document.documentElement.lang;
    if(!Object.hasOwn(labels,code))return;
    let breed='kinkuma',nap=false;
    try{
      if(['kinkuma','pearl','robo','djungarian','campbell','longhair'].includes(data.breed))breed=data.breed;
      nap=!!sleep
    }catch{}
    tag(button,code);
    const [sip,rest,more]=labels[code];
    button.querySelector('b').textContent=nap?rest:sip;
    button.querySelector('small').textContent=more;
    const img=button.querySelector('img');
    const path=breed==='kinkuma'?(nap?'/nade/post/life/curl3.webp':'/nade/post/life/eat2.webp'):'/nade/post/welcome/'+breed+'.webp';
    if(img.getAttribute('src')!==path)img.src=path;
    button.setAttribute('href','/pause/'+code+'/#1-'+breed+'-'+(nap?'nap':'sip'))
  }
  update();
  if(jump)return;
  const observer=new MutationObserver(update);
  if(pet)observer.observe(pet,{attributes:true,attributeFilter:['aria-label']});
  observer.observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
})();
