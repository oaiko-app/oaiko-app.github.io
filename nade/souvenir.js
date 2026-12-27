'use strict';
// アプリとWebの共通の仕上げ画面。公開に渡せる引数は画像だけ。個人宛の文はここで分ける。
window.oaikoPicture=(()=>{
  const labels={"ja":{"card":"見つけた一枚","open":"カードを見る・送る","save":"画像を保存","send":"友達に送る","post":"みんなのハムに載せる","safe":"匿名で載せられます。公開前に内容を確認できます。","sheet":"保存するときは、次の画面で「画像を保存」を選んでね。","caption":"友達に送る文（編集できます）","copy":"文をコピー","close":"とじる","again":"もう一度つくる","fail":"写真を作れませんでした。もう一度試してね。","loading":"写真を用意しています","shareFail":"この端末では画像を直接送れません。保存してから送ってね。","copied":"コピーしました","copyFail":"文を選んでコピーしてね","see":"画像を拡大・縮小","postFail":"投稿画面を開けませんでした。画像はそのままです。","publicOnly":"公開されるのは、この画像と、次の画面で自分で入力した公開名だけです。","tags":"#おあいこ #ハムスター"},"en":{"card":"A little discovery","open":"View or share card","save":"Save image","send":"Send to a friend","post":"Post to the gallery","safe":"Post just the image anonymously. Review it before it goes public.","sheet":"To keep a copy, choose Save Image on the next screen.","caption":"Message for a friend · editable","copy":"Copy message","close":"Close","again":"Try again","fail":"Couldn’t make the photo. Please try again.","loading":"Getting your photo ready","shareFail":"This device can’t share the image directly. Save it first, then send it.","copied":"Copied","copyFail":"Select the message to copy it.","see":"Zoom in or out","postFail":"Couldn’t open the gallery. Your photo is still here.","publicOnly":"Only this picture and any name you choose on the next screen will be public.","tags":"#Oaiko #hamster"},"ko":{"card":"발견한 한 장","open":"카드 보기·보내기","save":"이미지 저장","send":"친구에게 보내기","post":"갤러리에 올리기","safe":"이미지만 익명으로 올릴 수 있어요. 공개 전에 다시 확인해요.","sheet":"저장하려면 다음 화면에서 이미지 저장을 선택하세요.","caption":"친구에게 보낼 글 · 수정 가능","copy":"문구 복사","close":"닫기","again":"다시 만들기","fail":"사진을 만들지 못했어요. 다시 시도해 주세요.","loading":"사진을 준비하고 있어요","shareFail":"이 기기에서는 바로 보낼 수 없어요. 저장한 뒤 보내 주세요.","copied":"복사했어요","copyFail":"글을 선택해서 복사해 주세요","see":"사진 확대·축소","postFail":"게시 화면을 열지 못했어요. 사진은 그대로 있어요.","publicOnly":"이 사진과 다음 화면에서 직접 적은 공개 이름만 공개돼요.","tags":"#Oaiko #햄스터"},"zh-Hant":{"card":"發現的那一刻","open":"查看或分享卡片","save":"儲存圖片","send":"傳給朋友","post":"投稿到公開相簿","safe":"可以匿名只分享圖片。公開前會再次確認。","sheet":"要保留圖片，請在下一個畫面選擇「儲存圖片」。","caption":"給朋友的話（可編輯）","copy":"複製文字","close":"關閉","again":"重新製作","fail":"無法製作相片，請再試一次。","loading":"正在準備相片","shareFail":"這台裝置無法直接分享圖片，請先儲存再傳送。","copied":"已複製","copyFail":"請選取文字再複製","see":"放大或縮小","postFail":"無法開啟投稿畫面，相片還在這裡。","publicOnly":"只會公開這張圖片和你在下一步填寫的公開名稱。","tags":"#Oaiko #倉鼠"},"es":{"card":"Una sorpresa","open":"Ver o compartir tarjeta","save":"Guardar imagen","send":"Enviar a un amigo","post":"Publicar en la galería","safe":"Puedes publicar solo la imagen de forma anónima. Revísala antes de publicarla.","sheet":"Para guardarla, elige Guardar imagen en la siguiente pantalla.","caption":"Mensaje para un amigo · editable","copy":"Copiar texto","close":"Cerrar","again":"Volver a intentar","fail":"No se pudo crear la foto. Inténtalo de nuevo.","loading":"Preparando la foto","shareFail":"Este dispositivo no permite enviar la imagen directamente. Guárdala y luego envíala.","copied":"Copiado","copyFail":"Selecciona el texto para copiarlo.","see":"Ampliar o reducir","postFail":"No se pudo abrir la galería. La foto sigue aquí.","publicOnly":"Solo se publicarán la imagen y el nombre que elijas en el siguiente paso.","tags":"#Oaiko #hámster"},"pt-BR":{"card":"Uma descoberta","open":"Ver ou enviar cartão","save":"Salvar imagem","send":"Enviar a um amigo","post":"Publicar na galeria","safe":"Dá para publicar só a imagem, sem nome. Confira antes de torná-la pública.","sheet":"Para guardar uma cópia, escolha Salvar Imagem na próxima tela.","caption":"Mensagem para um amigo · editável","copy":"Copiar texto","close":"Fechar","again":"Tentar de novo","fail":"Não foi possível criar a foto. Tente de novo.","loading":"Preparando a foto","shareFail":"Este dispositivo não envia a imagem diretamente. Salve e envie depois.","copied":"Copiado","copyFail":"Selecione o texto para copiar.","see":"Ampliar ou reduzir","postFail":"Não foi possível abrir a galeria. Sua foto continua aqui.","publicOnly":"Só a imagem e o nome que você escolher na próxima tela serão públicos.","tags":"#Oaiko #hamster"},"th":{"card":"ภาพที่เพิ่งเจอ","open":"ดูหรือส่งการ์ด","save":"บันทึกรูป","send":"ส่งให้เพื่อน","post":"โพสต์ในแกลเลอรี","safe":"โพสต์เฉพาะรูปโดยไม่ระบุชื่อได้ ตรวจอีกครั้งก่อนเผยแพร่","sheet":"หากต้องการเก็บรูป ให้เลือกบันทึกรูปในหน้าถัดไป","caption":"ข้อความถึงเพื่อน (แก้ไขได้)","copy":"คัดลอกข้อความ","close":"ปิด","again":"ลองอีกครั้ง","fail":"สร้างรูปไม่ได้ ลองอีกครั้งนะ","loading":"กำลังเตรียมรูป","shareFail":"อุปกรณ์นี้ส่งรูปโดยตรงไม่ได้ ให้บันทึกรูปก่อนแล้วค่อยส่ง","copied":"คัดลอกแล้ว","copyFail":"เลือกข้อความแล้วคัดลอก","see":"ขยายหรือย่อรูป","postFail":"เปิดหน้าโพสต์ไม่ได้ รูปยังอยู่ที่นี่นะ","publicOnly":"จะเผยแพร่เฉพาะรูปนี้กับชื่อที่คุณเลือกใส่ในหน้าถัดไป","tags":"#Oaiko #แฮมสเตอร์"},"fr":{"card":"Une jolie découverte","open":"Voir ou envoyer la carte","save":"Enregistrer l’image","send":"Envoyer à un proche","post":"Publier dans la galerie","safe":"Vous pouvez publier l’image seule, sans nom. Vérifiez-la avant publication.","sheet":"Pour la garder, choisissez Enregistrer l’image à l’écran suivant.","caption":"Message à un proche · modifiable","copy":"Copier le texte","close":"Fermer","again":"Réessayer","fail":"Impossible de créer la photo. Réessayez.","loading":"Préparation de la photo","shareFail":"L’envoi direct est indisponible. Enregistrez l’image avant de l’envoyer.","copied":"Copié","copyFail":"Sélectionnez le texte pour le copier.","see":"Agrandir ou réduire","postFail":"La galerie ne s’ouvre pas. Votre photo est toujours là.","publicOnly":"Seuls cette image et le nom que vous choisirez ensuite seront publics.","tags":"#Oaiko #hamster"},"de":{"card":"Ein kleiner Fund","open":"Karte ansehen oder teilen","save":"Bild speichern","send":"An Freunde senden","post":"In der Galerie posten","safe":"Du kannst nur das Bild anonym posten. Prüfe es vor der Veröffentlichung.","sheet":"Wähle im nächsten Schritt „Bild sichern“, um eine Kopie zu behalten.","caption":"Nachricht an Freunde · änderbar","copy":"Text kopieren","close":"Schließen","again":"Erneut versuchen","fail":"Das Foto konnte nicht erstellt werden. Versuch es erneut.","loading":"Das Foto wird vorbereitet","shareFail":"Direktes Teilen ist nicht möglich. Speichere das Bild und sende es dann.","copied":"Kopiert","copyFail":"Markiere den Text, um ihn zu kopieren.","see":"Bild vergrößern oder verkleinern","postFail":"Die Galerie ließ sich nicht öffnen. Dein Foto ist noch da.","publicOnly":"Nur dieses Bild und der im nächsten Schritt eingetragene Name werden veröffentlicht.","tags":"#Oaiko #Hamster"},"it":{"card":"Una piccola scoperta","open":"Vedi o invia la cartolina","save":"Salva immagine","send":"Invia a un amico","post":"Pubblica in galleria","safe":"Puoi pubblicare solo l’immagine, senza nome. Controllala prima di renderla pubblica.","sheet":"Scegli Salva immagine nella schermata successiva per tenerne una copia.","caption":"Messaggio per un amico · modificabile","copy":"Copia testo","close":"Chiudi","again":"Riprova","fail":"Non è stato possibile creare la foto. Riprova.","loading":"Preparo la foto","shareFail":"L’invio diretto non è disponibile. Salva l’immagine e poi inviala.","copied":"Copiato","copyFail":"Seleziona il testo per copiarlo.","see":"Ingrandisci o riduci","postFail":"Non è stato possibile aprire la galleria. La foto è ancora qui.","publicOnly":"Saranno pubblici solo questa immagine e il nome che sceglierai dopo.","tags":"#Oaiko #criceto"},"zh-Hans":{"card":"发现的那一刻","open":"查看或分享卡片","save":"保存图片","send":"发给朋友","post":"发布到公开相册","safe":"可以匿名只分享图片。公开前会再次确认。","sheet":"要保留图片，请在下一屏选择“存储图像”。","caption":"给朋友的话（可编辑）","copy":"复制文字","close":"关闭","again":"重新制作","fail":"无法制作照片，请重试。","loading":"正在准备照片","shareFail":"这台设备不能直接分享图片，请先保存再发送。","copied":"已复制","copyFail":"请选中文字再复制","see":"放大或缩小","postFail":"无法打开投稿页面，照片还在这里。","publicOnly":"只会公开这张图片和你在下一步输入的公开名称。","tags":"#Oaiko #仓鼠"},"id":{"card":"Kejutan kecil","open":"Lihat atau kirim kartu","save":"Simpan gambar","send":"Kirim ke teman","post":"Posting ke galeri","safe":"Bisa unggah gambarnya saja tanpa nama. Periksa dulu sebelum dipublikasikan.","sheet":"Untuk menyimpan, pilih Simpan Gambar di layar berikutnya.","caption":"Pesan untuk teman · bisa diedit","copy":"Salin teks","close":"Tutup","again":"Coba lagi","fail":"Foto tidak bisa dibuat. Coba lagi.","loading":"Menyiapkan foto","shareFail":"Perangkat ini tidak bisa langsung berbagi gambar. Simpan dulu, lalu kirim.","copied":"Disalin","copyFail":"Pilih teks untuk menyalinnya.","see":"Perbesar atau perkecil","postFail":"Galeri tidak bisa dibuka. Fotomu masih di sini.","publicOnly":"Hanya gambar ini dan nama yang kamu pilih di layar berikutnya yang akan ditampilkan.","tags":"#Oaiko #hamster"},"vi":{"card":"Một khám phá nhỏ","open":"Xem hoặc gửi thiệp","save":"Lưu ảnh","send":"Gửi cho bạn bè","post":"Đăng lên thư viện","safe":"Bạn có thể chỉ đăng ảnh, không ghi tên. Hãy kiểm tra trước khi đăng công khai.","sheet":"Chọn Lưu hình ảnh ở màn hình tiếp theo để giữ ảnh.","caption":"Lời nhắn cho bạn bè · sửa được","copy":"Sao chép lời nhắn","close":"Đóng","again":"Thử lại","fail":"Không tạo được ảnh. Hãy thử lại.","loading":"Đang chuẩn bị ảnh","shareFail":"Thiết bị này không thể gửi ảnh trực tiếp. Hãy lưu ảnh rồi gửi.","copied":"Đã sao chép","copyFail":"Chọn lời nhắn để sao chép.","see":"Phóng to hoặc thu nhỏ","postFail":"Không mở được thư viện. Ảnh của bạn vẫn còn đây.","publicOnly":"Chỉ ảnh này và tên bạn nhập ở màn hình tiếp theo sẽ được công khai.","tags":"#Oaiko #hamster"},"ar":{"card":"اكتشاف صغير","open":"عرض البطاقة أو مشاركتها","save":"حفظ الصورة","send":"إرسال إلى صديق","post":"النشر في المعرض","safe":"يمكنك نشر الصورة وحدها دون اسم. راجعها قبل إتاحتها للجميع.","sheet":"للاحتفاظ بنسخة اختر حفظ الصورة في الشاشة التالية.","caption":"رسالة لصديق يمكنك تعديلها","copy":"نسخ النص","close":"إغلاق","again":"إعادة المحاولة","fail":"تعذّر إنشاء الصورة. حاول مجددًا.","loading":"جارٍ تحضير الصورة","shareFail":"لا يتيح هذا الجهاز مشاركة الصورة مباشرة. احفظها ثم أرسلها.","copied":"تم النسخ","copyFail":"حدّد النص لنسخه.","see":"تكبير الصورة أو تصغيرها","postFail":"تعذّر فتح المعرض. ما زالت صورتك هنا.","publicOnly":"لن تُنشر إلا هذه الصورة والاسم الذي تختاره في الشاشة التالية.","tags":"#Oaiko #hamster"},"hi":{"card":"एक छोटी सी खोज","open":"कार्ड देखें या भेजें","save":"तस्वीर सहेजें","send":"दोस्त को भेजें","post":"गैलरी में पोस्ट करें","safe":"सिर्फ़ तस्वीर बिना नाम के पोस्ट कर सकते हैं। सार्वजनिक करने से पहले फिर से देखें।","sheet":"अगली स्क्रीन पर तस्वीर सहेजने का विकल्प चुनें।","caption":"दोस्त के लिए संदेश · बदल सकते हैं","copy":"संदेश कॉपी करें","close":"बंद करें","again":"फिर कोशिश करें","fail":"तस्वीर नहीं बन सकी। फिर कोशिश करें।","loading":"तस्वीर तैयार हो रही है","shareFail":"इस डिवाइस से सीधे तस्वीर नहीं भेज सकते। पहले सहेजें और फिर भेजें।","copied":"कॉपी किया","copyFail":"कॉपी करने के लिए संदेश चुनें।","see":"तस्वीर बड़ी या छोटी करें","postFail":"गैलरी नहीं खुल सकी। तस्वीर अब भी यहाँ है।","publicOnly":"सिर्फ़ यह तस्वीर और अगली स्क्रीन पर चुना हुआ नाम सार्वजनिक होगा।","tags":"#Oaiko #hamster"}};
  const lang=()=>window.roomLanguage?.code||document.documentElement.lang||'ja';
  function t(k){
    return labels?.[lang()]?.[k]||labels?.ja?.[k]||({
      tags:'#おあいこ #ハムスター',card:'見つけた一枚',open:'カードを見る・送る',save:'画像を保存',send:'友達に送る',post:'みんなのハムに載せる',
      safe:'匿名で載せられます。公開前に内容を確認できます。',sheet:'保存するときは、次の画面で「画像を保存」を選んでね。',
      caption:'友達に送る文（編集できます）',copy:'文をコピー',close:'とじる',again:'もう一度つくる',loading:'写真を用意しています',
      fail:'写真を作れませんでした。もう一度試してね。',shareFail:'この端末では画像を直接送れません。保存してから送ってね。',
      copied:'コピーしました',copyFail:'文を選んでコピーしてね',see:'画像を拡大・縮小',postFail:'投稿画面を開けませんでした。画像はそのままです。'
    })[k]
  }
  const style=document.createElement('style');
  style.textContent=`
  dialog.pictureFrame{border:0;background:#fffaf2;color:#3d291f;overscroll-behavior:contain;box-sizing:border-box;width:min(446px,calc(100% - 20px));max-width:none;max-height:calc(100dvh - 24px - env(safe-area-inset-top) - env(safe-area-inset-bottom));padding:16px 18px 22px;border-radius:24px;font:inherit;overflow:auto;box-shadow:0 15px 48px #32170d38}
  dialog.pictureFrame::backdrop{background:#26170fc2}
  #pictureSheet{display:flex;flex-direction:column;flex:none;gap:12px;color:#412c20;font:inherit;text-align:start;letter-spacing:normal;line-height:1.5;overflow-wrap:anywhere}
  #pictureSheet *{box-sizing:border-box;min-width:0;flex-shrink:0}
  #pictureSheet [hidden]{display:none!important}
  #pictureSheet .picTop,#pictureSheet .picPair{display:flex;gap:8px;align-items:center}
  #pictureSheet .picPair{flex-wrap:wrap;align-items:stretch}
  #pictureSheet h2{color:#412c20;flex:1;margin:0;line-height:1.3;font:inherit;font-size:max(20px,1.18rem);font-weight:800}
  #pictureSheet button{position:static;text-align:center;display:flex;align-items:center;justify-content:center;gap:6px;min-height:46px;height:auto;width:auto;max-width:100%;white-space:normal;line-height:1.4;padding:10px 12px;border-radius:17px;box-shadow:none;background:#f2e7d9;color:#4b301f;font:inherit;font-weight:700;font-size:max(16px,1rem);border:0;cursor:pointer;overflow-wrap:anywhere}
  #pictureSheet .picTop button{padding:8px 14px;max-width:46%}
  #pictureSheet .picPair>*{flex:1 0 min(100%,7.2em)}
  #pictureSheet #scShare{background:#68402a;color:#fffaf2}
  #pictureSheet #scGallery{background:#28554a;color:#fffdf9;width:100%}
  #pictureSheet button:disabled{opacity:.58;cursor:default}
  #pictureSheet #picZoom{display:block;position:relative;flex:none;min-height:0;background:#ead7bd;border-radius:17px;overflow:hidden;box-shadow:0 3px 14px #56311824;width:min(100%,clamp(133px,34dvh,284px));padding:0;min-width:0;aspect-ratio:4/5;margin:0 auto}
  #pictureSheet #picZoom[aria-pressed=true]{width:100%}
  #pictureSheet #picZoom img{display:block;position:static;animation:none;object-fit:contain;border-radius:0;margin:0;width:100%;height:100%}
  #pictureSheet label,#pictureSheet p,#pictureSheet output{margin:0;display:block;font-size:max(15px,.94rem);font-weight:500;color:#644837;line-height:1.48;text-align:start}
  #pictureSheet output{color:#245547;font-weight:700}
  #pictureSheet #scT{border:1px solid #af9988;margin:0;width:100%;resize:none;color:#3e2a20;background:#fffefa;padding:11px 13px;border-radius:14px;letter-spacing:normal;max-height:none;min-height:70px;white-space:pre-wrap;overflow-wrap:anywhere;display:block;font:inherit;font-size:max(16px,1rem);line-height:1.45}
  #pictureSheet .picPublic{display:grid;gap:9px;border-top:1px solid #dfcebb;padding-top:13px}
  #pictureSheet .picWords{display:grid;gap:8px}
  #pictureSheet #scCopy{background:transparent;text-decoration:underline;text-underline-offset:4px;padding:6px;color:#584031}
  #pictureSheet #picTitle:focus{outline:0}
  #pictureSheet #picSafe{text-wrap:balance;line-break:strict}
  #pictureSheet:lang(ja) #picSafe{white-space:pre-line}
  #pictureSheet :is(button,textarea):focus-visible{outline:3px solid #985225;outline-offset:2px}
  #pictureSheet output:empty{display:none}
  #pictureSheet svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:1.9}
  @media(max-height:620px){#pictureSheet{gap:9px}#pictureSheet #picZoom{width:min(100%,29dvh)}#pictureSheet button{padding:9px}}
  `;
  document.head.appendChild(style);
  const add=(parent,tag,id='',text='')=>{
    const el=document.createElement(tag);
    if(id)el.id=id;
    if(tag==='button')el.type='button';
    if(text)el.textContent=text;
    parent.append(el);
    return el
  };
  const icon=(node,d)=>{
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('aria-hidden','true');svg.setAttribute('viewBox','0 0 24 24');
    const shape=document.createElementNS(svg.namespaceURI,'path');
    shape.setAttribute('d',d);svg.append(shape);node.prepend(svg)
  };
  function show({title,caption,alt,picture,native,post,mark,close,restore,after,host,prepare}){
    if(document.getElementById('pictureSheet')?.closest('dialog[open]'))return;
    const origin=document.activeElement;
    const frame=host||add(document.body,'dialog');
    if(!host){frame.className='pictureFrame';frame.setAttribute('aria-labelledby','picTitle')}
    const panel=add(frame,'div','pictureSheet');
    panel.lang=lang();panel.dir=lang()==='ar'?'rtl':'ltr';
    const bar=add(panel,'div');bar.className='picTop';
    const titleEl=add(bar,'h2','picTitle',title||t('card'));
    if(host)host.setAttribute('aria-labelledby',titleEl.id);
    titleEl.tabIndex=-1;
    const back=add(bar,'button',host?'mClose':'picClose',t('close'));
    const zoom=add(panel,'button','picZoom');zoom.className=host?'scard':'pictureArt';zoom.setAttribute('aria-label',t('see'));
    zoom.setAttribute('aria-pressed','false');zoom.hidden=true;
    const notice=add(panel,'output','picStatus',t('loading'));notice.setAttribute('aria-live','polite');
    const again=add(panel,'button','picAgain',t('again'));again.hidden=true;
    const row=add(panel,'div');row.className='picPair';
    const save=add(row,'button','scKeep',t('save')),send=add(row,'button','scShare',t('send'));
    icon(save,'M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4');
    icon(send,'M4 10 20 4l-6 16-3-7-7-3Zm7 3 9-9');
    const gal=add(panel,'div');gal.className='picPublic';gal.hidden=!post;
    const publish=add(gal,'button','scGallery',t('post'));
    add(gal,'p','picSafe',lang()==='ja'?t('safe').replace('。','。\n'):t('safe'));publish.setAttribute('aria-describedby','picSafe');
    const group=add(panel,'div');group.className='picWords';
    add(group,'label','',t('caption')).htmlFor='scT';
    const text=add(group,'textarea','scT');text.value=caption;text.rows=2;text.dir=lang()==='ar'?'rtl':'auto';
    send.setAttribute('aria-describedby',text.id);
    const copy=add(group,'button','scCopy',t('copy'));
    const key=e=>{if(e.key==='Escape'&&!e.isComposing&&e.keyCode!==229){e.preventDefault();e.stopPropagation();back.click()}};
    const fit=()=>{if(!panel.isConnected||!text.clientWidth)return;
      text.style.height='auto';text.style.height=Math.ceil(text.scrollHeight+text.offsetHeight-text.clientHeight+1)+'px'};
    let closed=false,rendering=false,url=null;
    const exit=backward=>{
      if(closed)return;
      closed=true;resize?.disconnect();
      if(!host){frame.close();frame.remove();if(origin?.isConnected)origin.focus({preventScroll:true})}
      else{panel.remove();close?.()}
      if(backward)after?.()
    };
    back.onclick=e=>{e.stopPropagation();exit(true)};
    frame.addEventListener('keydown',key);
    if(!host){frame.oncancel=e=>{e.preventDefault();exit(true)};frame.showModal()}
    titleEl.focus({preventScroll:true});text.oninput=fit;fit();
    let lastWidth=text.clientWidth;
    const resize=typeof ResizeObserver==='function'?new ResizeObserver(()=>{
      if(text.clientWidth!==lastWidth){lastWidth=text.clientWidth;fit()}
    }):null;
    resize?.observe(text);
    document.fonts?.ready.then(fit);
    const tell=s=>{notice.textContent=s;if(s)notice.scrollIntoView({block:'nearest'})};
    const disabled=b=>{for(const btn of [save,send,publish])btn.disabled=b};
    const build=async()=>{
      if(rendering||closed)return;
      disabled(true);again.hidden=true;rendering=true;notice.textContent=t('loading');
      try{
        const src=await picture();
        if(closed||!panel.isConnected)return;
        if(!src?.startsWith('data:image/png;base64,')||src.length>8000000)throw Error();
        const img=new Image();img.src=src;img.alt=alt||title||t('card');await img.decode();
        if(closed||!panel.isConnected)return;
        if(!img.naturalWidth)throw Error();
        url=src;zoom.style.aspectRatio=img.naturalWidth+' / '+img.naturalHeight;
        zoom.replaceChildren(img);zoom.hidden=false;notice.textContent='';
        zoom.setAttribute('aria-label',img.alt+' · '+t('see'));disabled(false);mark('ready');fit()
      }catch(_){if(!closed){tell(t('fail'));again.hidden=false}}
      finally{rendering=false}
    };
    again.onclick=build;build();
    zoom.onclick=()=>{zoom.setAttribute('aria-pressed',zoom.getAttribute('aria-pressed')==='true'?'false':'true');zoom.scrollIntoView({block:'nearest'})};
    copy.onclick=async()=>{try{await navigator.clipboard.writeText(text.value);tell(t('copied'))}
      catch(_){text.select();tell(t('copyFail'))}};
    save.onclick=()=>{
      if(!url||closed)return;
      mark('save');
      if(native){tell(t('sheet'));native(url,'');return}
      const link=add(panel,'a');link.download='oaiko.png';link.href=url;link.click();link.remove()
    };
    send.onclick=async()=>{
      if(!url||closed)return;
      mark('send');
      if(native){native(url,text.value);return}
      try{
        const data=atob(url.slice(url.indexOf(',')+1));
        const files=[new File([Uint8Array.from(data,c=>c.charCodeAt(0))],'oaiko.png',{type:'image/png'})];
        if(!navigator.share||navigator.canShare&&!navigator.canShare({files}))throw Error();
        await navigator.share({files,text:text.value})
      }catch(err){if(err.name!=='AbortError')tell(t('shareFail'))}
    };
    publish.onclick=async()=>{
      if(!url||!post||closed)return;
      mark('next');disabled(true);
      if(prepare){
        let timeout;
        tell(t('loading'));
        try{
          await Promise.race([prepare(),new Promise((_,fail)=>{timeout=setTimeout(fail,12000)})]);
        }catch(_){if(!closed){tell(t('postFail'));disabled(false)}return}
        finally{clearTimeout(timeout)}
        if(closed)return
      }
      const draft=text.value,src=url;
      exit(false);
      const reopen=()=>restore(src,draft);
      try{await post(src,reopen)}catch(_){reopen();const error=document.getElementById('picStatus');if(error)error.textContent=t('postFail')}
    }
  }
  return {show,t}
})();
