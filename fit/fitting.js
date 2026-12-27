'use strict';
// 1は絵と並びの版。共有後にもずっと同じ2着が見えるよう、符号には追加のみ行う。
window.oaikoFitting=(()=>{
 const {language,words,make,button,art,sheet}=window.oaikoPocket;
 const book={"ja":{"title":"どっちが似合う？","entry":"2着を試して、友だちにも聞けます","hint":"好きな方をタップ。試着は無料で、おへやの服は変わりません。","change":"{side}を着替える","swap":"左右を交換","ask":"友だちに聞く","just":"自分だけで見る","preview":"送る前に","privacy":"名前や記録は送りません。リンクを転送された人も、同じ2着を見られます。","sendLink":"共有先を選ぶ","open":"好きな方を選ぶと、おじぎします。選ぶだけでは送信されません。","chosen":"こっちに、一票！","again":"もう一度くらべる","reply":"この姿で返す","photo":"返信用の写真","route":"まだ送っていません。写真を保存するか、共有画面で送ってくれた人を選んでね。","download":"写真を保存","myTurn":"わたしのハムでも試す","pick":"どの子で試す？","broken":"リンクを開けませんでした。自分の子を選んで遊べます。","imageError":"写真を読み込めませんでした。もう一度試せます。","copy":"リンクをコピー","copied":"コピーしました","store":"iPhoneでいっしょに暮らす","loading":"写真を用意しています","press":"長押ししてリンクをコピーできます","kinkuma":"キンクマ","djungarian":"ジャンガリアン","satin":"サテン","campbell":"キャンベル","robo":"ロボロフスキー","panda":"パンダ","longhair":"長毛","pearl":"パールホワイト","normal":"ノーマル","black":"ブラック","cream":"クリーム","kigurumi":"ひよこの着ぐるみ","mahou":"まほうつかいの帽子","crown":"おうかん","tuxedo":"タキシード","knit_hat":"ニット帽","scarf":"マフラー","apron":"エプロン","backpack":"リュック","language":"表示言語"},"en":{"title":"Which look suits me?","entry":"Try two looks and ask a friend.","hint":"Tap your favorite. Trying on is free and won’t change the outfit at home.","change":"Change {side}","swap":"Swap sides","ask":"Ask a friend","just":"Keep it to myself","preview":"Before you share","privacy":"No names or records are shared. Anyone with the link can see both looks.","sendLink":"Choose where to share","open":"Pick a look for a little bow. Your choice stays here unless you share it.","chosen":"My pick!","again":"Compare again","reply":"Reply with this look","photo":"Your reply photo","route":"Nothing sent yet. Save the photo or choose your friend on the share sheet.","download":"Save photo","myTurn":"Try it with my hamster","pick":"Pick a hamster","broken":"This link didn’t open. Pick a hamster to try it yourself.","imageError":"Couldn’t load the photo. Please try again.","copy":"Copy link","copied":"Copied","store":"Live together on iPhone","loading":"Getting the photo ready","press":"Press and hold the link to copy it.","kinkuma":"Golden","djungarian":"Winter white","satin":"Satin","campbell":"Campbell","robo":"Roborovski","panda":"Panda","longhair":"Longhair","pearl":"Pearl white","normal":"Classic","black":"Black","cream":"Cream","kigurumi":"Chick costume","mahou":"Wizard hat","crown":"Crown","tuxedo":"Tuxedo","knit_hat":"Knit hat","scarf":"Scarf","apron":"Apron","backpack":"Backpack","language":"Language"},"ko":{"title":"어느 쪽이 더 잘 어울려요?","entry":"두 벌을 입어 보고 친구에게도 물어봐요.","hint":"마음에 드는 쪽을 눌러 보세요. 무료로 입어 볼 수 있고 방에서 입은 옷은 그대로예요.","change":"{side} 옷 바꾸기","swap":"좌우 바꾸기","ask":"친구에게 물어보기","just":"혼자 즐기기","preview":"보내기 전에","privacy":"이름과 기록은 보내지 않아요. 링크를 전달받은 사람도 두 벌을 볼 수 있어요.","sendLink":"공유할 곳 선택","open":"옷을 고르면 꾸벅 인사해요. 고르기만 하면 전송되지 않아요.","chosen":"이쪽에 한 표!","again":"다시 비교","reply":"이 모습으로 답장","photo":"답장 사진","route":"아직 보내지 않았어요. 사진을 저장하거나 공유 화면에서 친구를 선택하세요.","download":"사진 저장","myTurn":"내 햄스터도 해 보기","pick":"어떤 햄스터로 해 볼까요?","broken":"링크를 열 수 없어요. 햄스터를 직접 골라 볼 수 있어요.","imageError":"사진을 불러오지 못했어요. 다시 시도해 주세요.","copy":"링크 복사","copied":"복사했어요","store":"iPhone에서 함께 살기","loading":"사진 준비 중","press":"링크를 길게 눌러 복사할 수 있어요.","kinkuma":"골든","djungarian":"정글리안","satin":"새틴","campbell":"캠벨","robo":"로보로브스키","panda":"판다","longhair":"장모","pearl":"펄 화이트","normal":"일반","black":"블랙","cream":"크림","kigurumi":"병아리 옷","mahou":"마법사 모자","crown":"왕관","tuxedo":"턱시도","knit_hat":"니트 모자","scarf":"목도리","apron":"앞치마","backpack":"배낭","language":"표시 언어"},"zh-Hant":{"title":"哪一套適合我？","entry":"試穿兩套衣服，也可以問問朋友。","hint":"點喜歡的那套。免費試穿，不會換掉房間裡穿的衣服。","change":"換掉 {side}","swap":"左右交換","ask":"問問朋友","just":"自己欣賞","preview":"分享前確認","privacy":"不會傳送名字或紀錄。收到轉傳連結的人也能看到這兩套。","sendLink":"選擇分享對象","open":"選喜歡的那套，牠會鞠躬。只選不會送出。","chosen":"我選這套！","again":"再比一次","reply":"用這個造型回覆","photo":"回覆用的照片","route":"尚未送出。可以儲存照片，或在分享畫面選擇朋友。","download":"儲存照片","myTurn":"換我的倉鼠試試","pick":"選哪一隻試穿？","broken":"無法開啟連結。你可以自己選一隻來玩。","imageError":"無法載入照片，請再試一次。","copy":"複製連結","copied":"已複製","store":"在 iPhone 上一起生活","loading":"正在準備照片","press":"長按連結即可複製。","kinkuma":"黃金鼠","djungarian":"三線鼠","satin":"緞毛鼠","campbell":"坎貝爾鼠","robo":"老公公鼠","panda":"熊貓色","longhair":"長毛","pearl":"珍珠白","normal":"原色","black":"黑色","cream":"奶油色","kigurumi":"小雞裝","mahou":"巫師帽","crown":"皇冠","tuxedo":"燕尾服","knit_hat":"毛線帽","scarf":"圍巾","apron":"圍裙","backpack":"背包","language":"顯示語言"},"es":{"title":"¿Cuál me queda mejor?","entry":"Prueba dos conjuntos y pregunta a un amigo.","hint":"Toca el que prefieras. Probar es gratis y no cambia la ropa de casa.","change":"Cambiar {side}","swap":"Intercambiar","ask":"Preguntar a un amigo","just":"Quedármelo para mí","preview":"Antes de compartir","privacy":"No se envían nombres ni registros. Quien reciba el enlace verá ambos conjuntos.","sendLink":"Elegir dónde compartir","open":"Elige un conjunto para ver una reverencia. Elegir no envía nada.","chosen":"¡Elijo este!","again":"Comparar otra vez","reply":"Responder con este conjunto","photo":"Foto de respuesta","route":"Aún no se ha enviado. Guarda la foto o elige a tu amigo al compartir.","download":"Guardar foto","myTurn":"Probar con mi hámster","pick":"Elige un hámster","broken":"El enlace no funciona. Elige un hámster para jugar.","imageError":"No se pudo cargar la foto. Inténtalo de nuevo.","copy":"Copiar enlace","copied":"Copiado","store":"Vivir juntos en iPhone","loading":"Preparando la foto","press":"Mantén pulsado el enlace para copiarlo.","kinkuma":"Dorado","djungarian":"Siberiano","satin":"Satinado","campbell":"Campbell","robo":"Roborovski","panda":"Panda","longhair":"Pelo largo","pearl":"Blanco perla","normal":"Clásico","black":"Negro","cream":"Crema","kigurumi":"Disfraz de pollito","mahou":"Sombrero de mago","crown":"Corona","tuxedo":"Esmoquin","knit_hat":"Gorro de punto","scarf":"Bufanda","apron":"Delantal","backpack":"Mochila","language":"Idioma"},"pt-BR":{"title":"Qual combina mais comigo?","entry":"Experimente duas roupas e peça uma opinião.","hint":"Toque na sua favorita. Experimentar é grátis e não muda a roupa no quarto.","change":"Trocar {side}","swap":"Inverter lados","ask":"Pedir uma opinião","just":"Só para mim","preview":"Antes de compartilhar","privacy":"Nomes e registros ficam de fora. Quem tiver o link poderá ver as duas roupas.","sendLink":"Escolher onde compartilhar","open":"Escolha uma roupa para ver uma reverência. Nada será enviado só por escolher.","chosen":"Meu voto vai para este!","again":"Comparar de novo","reply":"Responder com esta roupa","photo":"Foto de resposta","route":"Nada foi enviado. Salve a foto ou escolha a pessoa ao compartilhar.","download":"Salvar foto","myTurn":"Testar com meu hamster","pick":"Escolha um hamster","broken":"Não foi possível abrir o link. Escolha um hamster para brincar.","imageError":"Não foi possível carregar a foto. Tente de novo.","copy":"Copiar link","copied":"Copiado","store":"Viver juntos no iPhone","loading":"Preparando a foto","press":"Toque e segure o link para copiar.","kinkuma":"Dourado","djungarian":"Siberiano","satin":"Acetinado","campbell":"Campbell","robo":"Roborovski","panda":"Panda","longhair":"Pelo longo","pearl":"Branco pérola","normal":"Clássico","black":"Preto","cream":"Creme","kigurumi":"Fantasia de pintinho","mahou":"Chapéu de mago","crown":"Coroa","tuxedo":"Smoking","knit_hat":"Gorro de tricô","scarf":"Cachecol","apron":"Avental","backpack":"Mochila","language":"Idioma"},"th":{"title":"ชุดไหนเหมาะกับเรานะ","entry":"ลองสองชุดแล้วถามเพื่อนได้","hint":"แตะชุดที่ชอบ ลองได้ฟรี ชุดที่ห้องจะไม่เปลี่ยน","change":"เปลี่ยนชุด {side}","swap":"สลับข้าง","ask":"ถามเพื่อน","just":"ดูคนเดียว","preview":"ก่อนแชร์","privacy":"ไม่ส่งชื่อหรือบันทึก ทุกคนที่ได้รับลิงก์จะเห็นทั้งสองชุด","sendLink":"เลือกที่จะแชร์","open":"เลือกชุดที่ชอบแล้วน้องจะโค้งให้ แค่เลือกจะยังไม่ส่งอะไร","chosen":"โหวตให้ชุดนี้เลย","again":"เทียบอีกครั้ง","reply":"ตอบกลับด้วยชุดนี้","photo":"รูปสำหรับตอบกลับ","route":"ยังไม่ได้ส่ง บันทึกรูปหรือเลือกเพื่อนในหน้าจอแชร์ได้เลย","download":"บันทึกรูป","myTurn":"ลองกับแฮมสเตอร์ของฉัน","pick":"เลือกแฮมสเตอร์","broken":"เปิดลิงก์ไม่ได้ เลือกแฮมสเตอร์มาลองเล่นเองได้เลย","imageError":"โหลดรูปไม่ได้ ลองอีกครั้งนะ","copy":"คัดลอกลิงก์","copied":"คัดลอกแล้ว","store":"อยู่ด้วยกันบน iPhone","loading":"กำลังเตรียมรูป","press":"แตะลิงก์ค้างไว้เพื่อคัดลอก","kinkuma":"โกลเด้น","djungarian":"วินเทอร์ไวท์","satin":"ซาติน","campbell":"แคมป์เบลล์","robo":"โรโบรอฟสกี","panda":"แพนด้า","longhair":"ขนยาว","pearl":"ขาวมุก","normal":"ดั้งเดิม","black":"ดำ","cream":"ครีม","kigurumi":"ชุดลูกเจี๊ยบ","mahou":"หมวกพ่อมดแม่มด","crown":"มงกุฎ","tuxedo":"ทักซิโด้","knit_hat":"หมวกไหมพรม","scarf":"ผ้าพันคอ","apron":"ผ้ากันเปื้อน","backpack":"เป้","language":"ภาษา"},"fr":{"title":"Quelle tenue me va le mieux ?","entry":"Essaie deux tenues et demande l’avis d’un proche.","hint":"Touche ta préférée. L’essayage est gratuit et ne change pas la tenue à la maison.","change":"Changer {side}","swap":"Inverser","ask":"Demander un avis","just":"Garder pour moi","preview":"Avant de partager","privacy":"Aucun nom ni journal partagé. Toute personne ayant le lien verra les deux tenues.","sendLink":"Choisir où partager","open":"Choisis une tenue pour voir une petite révérence. Rien n’est envoyé tant que tu ne partages pas.","chosen":"Je vote pour celle-ci !","again":"Comparer à nouveau","reply":"Répondre avec cette tenue","photo":"Photo à envoyer","route":"Rien n’a été envoyé. Enregistre la photo ou choisis ton ami dans le menu de partage.","download":"Enregistrer la photo","myTurn":"Essayer avec mon hamster","pick":"Choisis un hamster","broken":"Ce lien ne fonctionne pas. Choisis un hamster pour jouer.","imageError":"Impossible de charger la photo. Réessaie.","copy":"Copier le lien","copied":"Copié","store":"Vivre ensemble sur iPhone","loading":"Préparation de la photo","press":"Appuie longuement sur le lien pour le copier.","kinkuma":"Doré","djungarian":"Russe","satin":"Satin","campbell":"Campbell","robo":"Roborovski","panda":"Panda","longhair":"Poil long","pearl":"Blanc perle","normal":"Classique","black":"Noir","cream":"Crème","kigurumi":"Costume de poussin","mahou":"Chapeau de magicien","crown":"Couronne","tuxedo":"Smoking","knit_hat":"Bonnet","scarf":"Écharpe","apron":"Tablier","backpack":"Sac à dos","language":"Langue"},"de":{"title":"Was steht mir besser?","entry":"Probiere zwei Looks und frag jemanden.","hint":"Tippe auf deinen Favoriten. Die Anprobe ist kostenlos. Im Zimmer bleibt alles, wie es ist.","change":"{side} wechseln","swap":"Seiten tauschen","ask":"Jemanden fragen","just":"Für mich behalten","preview":"Vor dem Teilen","privacy":"Namen und Einträge bleiben privat. Alle mit dem Link können beide Looks sehen.","sendLink":"Teilen mit …","open":"Wähle einen Look für eine kleine Verbeugung. Deine Wahl wird nicht automatisch verschickt.","chosen":"Das ist mein Favorit!","again":"Erneut vergleichen","reply":"Mit diesem Look antworten","photo":"Dein Antwortfoto","route":"Noch nichts gesendet. Speichere das Foto oder wähle beim Teilen den Kontakt aus.","download":"Foto speichern","myTurn":"Mit meinem Hamster ausprobieren","pick":"Wähle einen Hamster","broken":"Der Link funktioniert nicht. Wähle einen Hamster zum Spielen.","imageError":"Foto nicht geladen. Versuche es erneut.","copy":"Link kopieren","copied":"Kopiert","store":"Auf dem iPhone zusammenleben","loading":"Foto wird vorbereitet","press":"Zum Kopieren den Link gedrückt halten.","kinkuma":"Goldhamster","djungarian":"Dsungare","satin":"Satin","campbell":"Campbell","robo":"Roborowski","panda":"Panda","longhair":"Langhaar","pearl":"Perlweiß","normal":"Klassisch","black":"Schwarz","cream":"Creme","kigurumi":"Kükenkostüm","mahou":"Zauberhut","crown":"Krone","tuxedo":"Smoking","knit_hat":"Strickmütze","scarf":"Schal","apron":"Schürze","backpack":"Rucksack","language":"Sprache"},"it":{"title":"Come sto meglio?","entry":"Prova due look e chiedi un parere.","hint":"Tocca il look che preferisci. La prova è gratuita e non cambia il vestito a casa.","change":"Cambia {side}","swap":"Scambia","ask":"Chiedi un parere","just":"Lo tengo per me","preview":"Prima di condividere","privacy":"Nomi e appunti restano privati. Chi ha il link può vedere entrambi i look.","sendLink":"Scegli dove condividere","open":"Scegli un look per vedere un inchino. La scelta non invia nulla.","chosen":"Scelgo questo!","again":"Confronta ancora","reply":"Rispondi con questo look","photo":"Foto di risposta","route":"Non hai inviato nulla. Salva la foto o scegli a chi inviarla dal menu di condivisione.","download":"Salva foto","myTurn":"Prova con il mio criceto","pick":"Scegli un criceto","broken":"Il link non funziona. Scegli un criceto per giocare.","imageError":"Impossibile caricare la foto. Riprova.","copy":"Copia link","copied":"Copiato","store":"Vivete insieme su iPhone","loading":"Preparazione della foto","press":"Tieni premuto il link per copiarlo.","kinkuma":"Dorato","djungarian":"Siberiano","satin":"Satin","campbell":"Campbell","robo":"Roborovski","panda":"Panda","longhair":"Pelo lungo","pearl":"Bianco perla","normal":"Classico","black":"Nero","cream":"Crema","kigurumi":"Costume da pulcino","mahou":"Cappello da mago","crown":"Corona","tuxedo":"Smoking","knit_hat":"Berretto","scarf":"Sciarpa","apron":"Grembiule","backpack":"Zaino","language":"Lingua"},"zh-Hans":{"title":"哪一套更适合我？","entry":"试穿两套衣服，也可以问问朋友。","hint":"轻点喜欢的那套。免费试穿，不会换掉房间里穿的衣服。","change":"更换 {side}","swap":"左右互换","ask":"问问朋友","just":"自己看看","preview":"分享前确认","privacy":"不会发送名字或记录。收到转发链接的人也能看到这两套。","sendLink":"选择分享对象","open":"选喜欢的那套，它会鞠躬。只选不会发送。","chosen":"我选这套！","again":"再比一次","reply":"用这个造型回复","photo":"回复用的照片","route":"尚未发送。可以保存照片，或在分享页面选择好友。","download":"保存照片","myTurn":"换我的仓鼠试试","pick":"选哪只试穿？","broken":"链接无法打开。你可以自己选一只来玩。","imageError":"照片加载失败，请重试。","copy":"复制链接","copied":"已复制","store":"在 iPhone 上一起生活","loading":"正在准备照片","press":"长按链接即可复制。","kinkuma":"金丝熊","djungarian":"三线仓鼠","satin":"缎毛仓鼠","campbell":"坎贝尔仓鼠","robo":"老公公仓鼠","panda":"熊猫色","longhair":"长毛","pearl":"珍珠白","normal":"原色","black":"黑色","cream":"奶油色","kigurumi":"小鸡装","mahou":"巫师帽","crown":"王冠","tuxedo":"燕尾服","knit_hat":"针织帽","scarf":"围巾","apron":"围裙","backpack":"背包","language":"显示语言"},"id":{"title":"Mana yang cocok buatku?","entry":"Coba dua gaya dan tanyakan ke teman.","hint":"Ketuk favoritmu. Mencoba itu gratis, pakaian di kamar tidak berubah.","change":"Ganti {side}","swap":"Tukar posisi","ask":"Tanya teman","just":"Nikmati sendiri","preview":"Sebelum berbagi","privacy":"Nama dan catatan tidak dibagikan. Siapa pun yang punya tautan bisa melihat keduanya.","sendLink":"Pilih tempat berbagi","open":"Pilih satu dan lihat dia membungkuk. Memilih saja tidak mengirim apa pun.","chosen":"Aku pilih ini!","again":"Bandingkan lagi","reply":"Balas dengan gaya ini","photo":"Foto balasan","route":"Belum dikirim. Simpan foto atau pilih teman di menu berbagi.","download":"Simpan foto","myTurn":"Coba dengan hamsterku","pick":"Pilih hamster","broken":"Tautan tidak bisa dibuka. Pilih hamster untuk bermain.","imageError":"Foto gagal dimuat. Coba lagi.","copy":"Salin tautan","copied":"Disalin","store":"Hidup bersama di iPhone","loading":"Menyiapkan foto","press":"Tekan lama tautan untuk menyalinnya.","kinkuma":"Emas","djungarian":"Winter White","satin":"Satin","campbell":"Campbell","robo":"Roborovski","panda":"Panda","longhair":"Bulu panjang","pearl":"Putih mutiara","normal":"Klasik","black":"Hitam","cream":"Krem","kigurumi":"Kostum anak ayam","mahou":"Topi penyihir","crown":"Mahkota","tuxedo":"Tuksedo","knit_hat":"Topi rajut","scarf":"Syal","apron":"Celemek","backpack":"Ransel","language":"Bahasa"},"vi":{"title":"Bộ nào hợp với mình hơn?","entry":"Thử hai bộ rồi hỏi ý bạn bè.","hint":"Chạm vào bộ bạn thích. Thử miễn phí, trang phục ở nhà vẫn giữ nguyên.","change":"Đổi bộ {side}","swap":"Đổi chỗ","ask":"Hỏi một người bạn","just":"Chỉ mình xem","preview":"Trước khi chia sẻ","privacy":"Tên và ghi chép không được gửi đi. Ai có liên kết cũng xem được cả hai bộ.","sendLink":"Chọn nơi chia sẻ","open":"Chọn một bộ để xem bé cúi chào. Chỉ chọn thôi sẽ không gửi gì cả.","chosen":"Mình chọn bộ này!","again":"So sánh lại","reply":"Trả lời bằng bộ này","photo":"Ảnh để trả lời","route":"Chưa gửi gì cả. Hãy lưu ảnh hoặc chọn bạn trong màn hình chia sẻ.","download":"Lưu ảnh","myTurn":"Thử với bé của mình","pick":"Chọn một bé hamster","broken":"Không mở được liên kết. Bạn có thể chọn một bé để chơi.","imageError":"Không tải được ảnh. Hãy thử lại.","copy":"Sao chép liên kết","copied":"Đã sao chép","store":"Sống cùng nhau trên iPhone","loading":"Đang chuẩn bị ảnh","press":"Nhấn giữ liên kết để sao chép.","kinkuma":"Vàng","djungarian":"Winter White","satin":"Satin","campbell":"Campbell","robo":"Roborovski","panda":"Gấu trúc","longhair":"Lông dài","pearl":"Trắng ngọc trai","normal":"Cổ điển","black":"Đen","cream":"Kem","kigurumi":"Đồ gà con","mahou":"Mũ phù thủy","crown":"Vương miện","tuxedo":"Lễ phục","knit_hat":"Mũ len","scarf":"Khăn quàng","apron":"Tạp dề","backpack":"Ba lô","language":"Ngôn ngữ"},"ar":{"title":"أيّهما يليق بي أكثر؟","entry":"جرّب زيّين واسأل صديقًا.","hint":"اضغط على الزي المفضّل. التجربة مجانية ولا تغيّر ملابس الهامستر في الغرفة.","change":"تغيير الزي {side}","swap":"تبديل الجانبين","ask":"اسأل صديقًا","just":"أحتفظ بها لنفسي","preview":"قبل المشاركة","privacy":"لن تُرسل الأسماء أو السجلات. يمكن لأي شخص لديه الرابط رؤية الزيّين.","sendLink":"اختيار وجهة المشاركة","open":"اختر زيًا لترى انحناءة صغيرة. لن يُرسل شيء بمجرد الاختيار.","chosen":"هذا اختياري!","again":"قارن مجددًا","reply":"الردّ بهذا الزي","photo":"صورة الردّ","route":"لم تُرسل الصورة بعد. احفظها أو اختر صديقك من قائمة المشاركة.","download":"حفظ الصورة","myTurn":"جرّب مع الهامستر الخاص بي","pick":"اختر هامستر","broken":"تعذّر فتح الرابط. اختر هامستر لتجرب بنفسك.","imageError":"تعذّر تحميل الصورة. حاول مجددًا.","copy":"نسخ الرابط","copied":"تم النسخ","store":"العيش معًا على iPhone","loading":"جارٍ تجهيز الصورة","press":"اضغط مطولًا على الرابط لنسخه.","kinkuma":"ذهبي","djungarian":"سيبيري","satin":"ساتان","campbell":"كامبل","robo":"روبوروفسكي","panda":"باندا","longhair":"طويل الشعر","pearl":"أبيض لؤلؤي","normal":"كلاسيكي","black":"أسود","cream":"كريمي","kigurumi":"زي كتكوت","mahou":"قبعة ساحر","crown":"تاج","tuxedo":"بدلة سهرة","knit_hat":"قبعة صوف","scarf":"وشاح","apron":"مئزر","backpack":"حقيبة ظهر","language":"اللغة"},"hi":{"title":"मुझ पर क्या ज़्यादा जँचता है?","entry":"दो पोशाकें आज़माएँ और किसी दोस्त से पूछें।","hint":"अपनी पसंद पर टैप करें। आज़माना मुफ़्त है, कमरे की पोशाक नहीं बदलेगी।","change":"{side} बदलें","swap":"जगह बदलें","ask":"दोस्त से पूछें","just":"खुद तक रखें","preview":"भेजने से पहले","privacy":"नाम या रिकॉर्ड साझा नहीं होंगे। लिंक आगे भेजने पर उसे पाने वाला भी दोनों पोशाकें देख सकेगा।","sendLink":"कहाँ भेजें, चुनें","open":"एक पोशाक चुनें, हैम्स्टर झुककर सलाम करेगा। सिर्फ़ चुनने से कुछ नहीं जाएगा।","chosen":"मेरी पसंद!","again":"फिर तुलना करें","reply":"इसी रूप में जवाब दें","photo":"जवाब की तस्वीर","route":"अभी कुछ नहीं भेजा। तस्वीर सहेजें या साझा करते समय अपना दोस्त चुनें।","download":"तस्वीर सहेजें","myTurn":"अपने हैम्स्टर पर आज़माएँ","pick":"हैम्स्टर चुनें","broken":"लिंक नहीं खुला। खेलने के लिए हैम्स्टर चुनें।","imageError":"तस्वीर लोड नहीं हुई। फिर कोशिश करें।","copy":"लिंक कॉपी करें","copied":"कॉपी हो गया","store":"iPhone पर साथ रहें","loading":"तस्वीर तैयार हो रही है","press":"कॉपी करने के लिए लिंक दबाकर रखें।","kinkuma":"सुनहरा","djungarian":"विंटर व्हाइट","satin":"सैटिन","campbell":"कैंपबेल","robo":"रोबोरोव्स्की","panda":"पांडा","longhair":"लंबे बाल","pearl":"मोती जैसा सफ़ेद","normal":"क्लासिक","black":"काला","cream":"क्रीम","kigurumi":"चूज़े की पोशाक","mahou":"जादूगर की टोपी","crown":"मुकुट","tuxedo":"टक्सीडो","knit_hat":"बुनी टोपी","scarf":"मफ़लर","apron":"एप्रन","backpack":"बैग","language":"भाषा"}};
 const breeds=['kinkuma','djungarian','robo','campbell','satin','longhair','pearl','normal','panda','cream','black'];
 const clothes=['kigurumi','mahou','knit_hat','scarf','apron','backpack','crown','tuxedo'];
 const list=breed=>breeds.indexOf(breed)>=7?[2,3,4,5]:[0,1,2,3,4,5,6,7];
 const code=(breed,pair)=>'#1-'+breeds.indexOf(breed).toString(36)+'-'+pair[0]+'-'+pair[1];
 function decode(hash){
   if(typeof hash!=='string'||hash.length!==8||!/^#1-[0-9a]-[0-7]-[0-7]$/.test(hash))return null;
   const breed=breeds[parseInt(hash[3],36)],pair=[Number(hash[5]),Number(hash[7])];
   return breed&&pair[0]!==pair[1]&&pair.every(k=>list(breed).includes(k))?{breed,pair}:null
 }
 const link=(breed,pair)=>'https://oaiko-hamu.com/fit/'+code(breed,pair);
 const faces=(a,b)=>[a,b].map(i=>clothes[i]);
 const src=(breed,item,web)=>web?'looks/'+breed+'-'+item+'.webp':
    'img/'+(breed==='kinkuma'?'':'variant/'+breed+'/')+'ham_wear_'+item+'.webp';
 function entry(trigger,breed,share){
   if(!breeds.includes(breed)||!trigger)return;
   const say=words(book),pair=list(breed),label=make('span'),photos=make('span',null,'ftMini');
   photos.setAttribute('aria-hidden','true');
   for(const k of faces(pair[0],pair[1]))photos.append(art(src(breed,k)));
   label.append(make('b',say('title')),make('span',say('entry')));
   const start=button('',b=>mount({initial:breed,share,trigger:b}),'ftEntry','fitStart');
   start.append(photos,label);trigger.append(start)
 }
 function mount({trigger,initial,lang=language(),share,container,hash}){
   const say=words(book,lang),web=!!container,invitation=web&&decode(hash);
   const page=sheet({id:'fitRoom',container,trigger,say,lang});
   if(!page)return;
   const {body,holder,sayNow}=page;
   if(web)holder.dataset.chooser=say("language");
   let breed=web?invitation?.breed:initial,pair=invitation?[...invitation.pair]:list(breed).slice(0,2);
   let host=!web,version=0;
   function view(title,back){
     ++version;page.page(say(title),back);
     holder.dataset.step=title
   }
   const safe=t=>page.opened()&&version===t;
   const note=x=>make('p',say(x),'opNote');
   const action=(id,handler,style='opPrimary')=>button(say(id),handler,style,'ft-'+id);
   // 絵が欠けたまま選んだり共有したりできないようにする。
   function checkPair(){
     const photos=body.querySelectorAll('.ftCol .ftMat img');
     const blocked=photos.length!==2||[...photos].some(p=>!p.complete||!p.naturalWidth);
     for(const b of body.querySelectorAll('.ftCol button[data-side],#ft-ask,#ft-sendLink,#ft-copy'))b.disabled=blocked;
   }
   function framed(who,item,side,label){
     const space=make('span',null,'ftMat'),photo=art(src(who,item,web)),stamp=version;
     const letter=side?make('span',side,'ftLetter'):null;
     let retry;
     photo.addEventListener('load',()=>{
       if(!safe(stamp)||!photo.isConnected)return;
       const tile=space.closest('button');if(tile)tile.disabled=false;
       if(space.closest('.ftCol'))checkPair();
       if(retry){
         // 読み込み中に別の操作へ移った場合は、フォーカスを奪わない。
         const restore=document.activeElement===retry;
         retry.remove();retry=null;
         if(restore){
           const next=tile&&!tile.disabled?tile:body.querySelector('[data-ft-retry],.ftUrl,.ftWinner+button:enabled');
           (next||page.title).focus()
         }
       }
     });
     photo.onerror=()=>{
       if(!safe(stamp)||!photo.isConnected)return;
       const tile=space.closest('button');
       if(tile)tile.disabled=true;
       const warn=make('span',say('imageError'),'opError');warn.setAttribute('role','alert');
       space.replaceChildren(warn);space.classList.add('ftMissing');space.removeAttribute('aria-hidden');
       if(retry){
         retry.removeAttribute('aria-busy');retry.removeAttribute('aria-disabled')
       }else{
         retry=button(say('retry'),()=>{
           if(retry.hasAttribute('aria-busy'))return;
           retry.setAttribute('aria-busy','true');retry.setAttribute('aria-disabled','true');
           space.classList.remove('ftMissing');space.setAttribute('aria-hidden','true');
           space.replaceChildren(photo);if(letter)space.append(letter);
           photo.src=src(who,item,web)
         },'opBare');
         retry.dataset.ftRetry='';
         retry.setAttribute('aria-label',[say('retry'),side,label||say(item)].filter(Boolean).join(' · '));
         (tile||space).after(retry)
       }
       if(space.closest('.ftCol'))checkPair()
     };
     space.setAttribute('aria-hidden','true');space.append(photo);
     if(letter)space.append(letter);
     return space
   }
   function card(who,item,side,fn,label){
     const el=fn?button('',fn,'ftCard'):make('div',null,'ftCard');
     el.dataset.look=item;
     el.append(framed(who,item,side,label),make('span',label||say(item),'ftLabel'));
     if(fn)el.disabled=!el.querySelector('img').naturalWidth;
     if(side&&fn)el.setAttribute('aria-label',side+' · '+say(item));
     return el
   }
   function pairGrid(preview){
     const grid=make('div',null,'ftPair');
     for(const [i,k] of pair.entries()){
       const side=i?'B':'A',col=make('div',null,'ftCol');
       const tile=card(breed,clothes[k],side,preview?null:()=>bow(i));
       tile.dataset.side=side;col.append(tile);
       if(!preview&&host){
         const change=button(say('change',{side}),()=>edit(i),'ftChange');change.id='ftChange'+side;col.append(change)
       }
       grid.append(col)
     }
     return grid
   }
   function compare(focus){
     view('title',web&&host?()=>pick(false):null);
     body.append(pairGrid(false),note(host?'hint':'open'));
     if(host){
       body.append(action('ask',preview));
       const bar=make('div',null,'opActions');
       bar.append(action('swap',()=>{
         pair.reverse();compare('#ft-swap');
         sayNow.textContent='A · '+say(clothes[pair[0]])+' ／ B · '+say(clothes[pair[1]])
       },'opBare'));
       if(!web)bar.append(action('just',()=>privateView(0),'opBare'));
       body.append(bar)
     }
     checkPair();
     if(focus)body.querySelector(focus)?.focus()
   }
   function privateView(i,shift=false){
     view('just',()=>compare('#ft-just'));
     const stage=card(breed,clothes[pair[i]],i?'B':'A');
     stage.classList.add('ftWinner');
     const img=stage.querySelector('img');
     const ready=()=>stage.classList.add('ftNod');img.onload=ready;
     if(img.complete&&img.naturalWidth)ready();
     const switches=make('div',null,'opActions');
     for(const [j,k] of pair.entries()){
       const toggle=button((j?'B':'A')+' · '+say(clothes[k]),()=>privateView(j,true),'','ftOption'+j);
       toggle.setAttribute('aria-pressed',String(i===j));switches.append(toggle)
     }
     body.append(stage,switches,action('close',page.exit));
     if(shift){switches.children[i].focus({preventScroll:true});sayNow.textContent=say(clothes[pair[i]])}
   }
   function edit(i){
     const side=i?'B':'A';
     const back=()=>compare('#ftChange'+side);
     ++version;page.page(say('change',{side}),back);holder.dataset.step='edit';
     const grid=make('div',null,'ftPair');
     for(const index of list(breed)){
       if(index===pair[1-i])continue;
       const el=card(breed,clothes[index],'',()=>{
         pair[i]=index;back();sayNow.textContent=side+' · '+say(clothes[index])
       });
       el.setAttribute('aria-pressed',String(pair[i]===index));
       grid.append(el)
     }
     body.append(grid)
   }
   function preview(){
     view('preview',()=>compare('#ft-ask'));
     const address=link(breed,pair),caption=say('title'),message=caption+'\n'+address;
     const messageBox=make('div',null,'opBlock'),url=make('textarea',null,'ftUrl');url.rows=2;url.spellcheck=false;
     url.readOnly=true;url.value=address;url.dir='ltr';url.setAttribute('aria-label',say('copy'));
     url.onclick=()=>url.select();
     messageBox.append(make('p',caption),url);
     body.append(pairGrid(true),messageBox,note('privacy'));
     const stamp=version;
     if(share||navigator.share)body.append(action('sendLink',async b=>{
       b.disabled=true;
       try{
         if(share)share(message);
         else await navigator.share({text:caption,url:address})
       }catch(e){if(safe(stamp)&&e?.name!=='AbortError'){url.select();sayNow.textContent=say('press')}}
       finally{if(b.isConnected)b.disabled=false}
     }));
     body.append(action('copy',async()=>{
       try{await navigator.clipboard.writeText(address);if(safe(stamp))sayNow.textContent=say('copied')}
       catch{if(safe(stamp)){url.focus();url.select();sayNow.textContent=say('press')}}
     },'opBare'));
     checkPair()
   }
   function guestLinks(){
     const store=make('a',say('store'),'opLink opBare');store.href='/store/?lang='+lang;
     body.append(action('myTurn',()=>pick(false),'opBare'),store)
   }
   function bow(i){
     const side=i?'B':'A',item=clothes[pair[i]];
     const back=()=>compare('[data-side='+side+']');
     view('chosen',back);
     const stage=card(breed,item,side);stage.classList.add('ftWinner');
     const image=stage.querySelector('img'),stamp=version;
     const ready=()=>{
       if(!safe(stamp))return;
       stage.classList.add('ftNod');
       const reply=body.querySelector('#ft-reply');
       if(reply)reply.disabled=false
     };
     image.onload=ready;
     body.append(stage);
     if(!host){
       const go=action('reply',()=>replyPhoto(i,image));go.disabled=true;body.append(go)
     }else body.append(action('ask',preview));
     if(image.complete&&image.naturalWidth)ready();
     body.append(action('again',back,''));
     if(web&&!host)guestLinks();
     if(!web)body.append(action('just',()=>privateView(i),'opBare'))
   }
   function pick(bad){
     view('pick',invitation?()=>{
       breed=invitation.breed;pair=[...invitation.pair];host=false;compare()
     }:null);
     if(bad)body.append(note('broken'));
     const grid=make('div',null,'ftPair');
     for(const who of breeds){
       const tile=card(who,'knit_hat','',()=>{
          breed=who;pair=list(who).slice(0,2);host=true;compare()
       },say(who));
       tile.dataset.breed=who;grid.append(tile)
     }
     body.append(grid)
   }
   function replyPhoto(i,image){
     const side=i?'B':'A',item=clothes[pair[i]],back=()=>bow(i);
     view('photo',back);
     const stamp=version;
     sayNow.textContent=say('loading');
     try{
       const c=document.createElement('canvas');c.width=720;c.height=810;
       const g=c.getContext('2d');
       g.fillStyle='#f4e9d6';g.fillRect(0,0,720,810);
       g.fillStyle='#fffcf5';g.fillRect(21,21,678,768);
       g.fillStyle='#f3e7d1';g.beginPath();g.arc(360,336,271,0,Math.PI*2);g.fill();
       g.fillStyle='#49311c20';g.beginPath();g.ellipse(360,600,178,21,0,0,2*Math.PI);g.fill();
       g.drawImage(image,72,52,576,576);
       g.fillStyle='#255747';g.beginPath();g.arc(108,99,46,0,Math.PI*2);g.fill();
       g.textAlign='center';g.textBaseline='middle';g.fillStyle='white';g.font='700 50px system-ui';g.fillText(side,108,97);
       g.fillStyle='#3f2c24';g.font='700 45px system-ui';g.direction=lang==='ar'?'rtl':'ltr';
       g.fillText(say('chosen'),360,680,612);
       g.fillStyle='#685541';g.font='700 30px system-ui';g.fillText(lang==='ja'?'おあいこ':'Oaiko',360,747);
       // 表示・保存・共有は同じ1枚。2回圧縮したり、端末の空き時間を待ったりしない。
       const data=c.toDataURL('image/png'),name='Oaiko-'+side+'.png';
       if(!safe(stamp))return;
       if(!data.startsWith('data:image/png;base64,'))throw Error('写真が作れません');
       const photo=art(data,side+' · '+say(item));photo.className='ftReply';
       sayNow.textContent='';body.append(photo,note('route'));
       const bar=make('div',null,'opActions');
       const save=make('a',say('download'),'opLink');save.download=name;save.href=data;
       bar.append(save);
       let files,supported=false;
       if(typeof File!=='undefined'&&navigator.share&&navigator.canShare)try{
         const raw=atob(data.slice(data.indexOf(',')+1));
         const bytes=new Uint8Array(raw.length);
         for(let j=0;j<raw.length;j++)bytes[j]=raw.charCodeAt(j);
         files=[new File([bytes],name,{type:'image/png'})];
         supported=navigator.canShare({files})
       }catch{}
       if(supported)bar.prepend(action('sendLink',async b=>{
         b.disabled=true;
         try{await navigator.share({files})}
         catch(e){if(safe(stamp)&&e?.name!=='AbortError'){save.focus();sayNow.textContent=say('download')}}
         finally{if(b.isConnected)b.disabled=false}
       }));
       body.append(bar);guestLinks()
     }catch{if(safe(stamp)){sayNow.textContent=say('imageError');body.append(action('retry',back))}}
   }
   if(web&&!invitation)pick(!!hash);
   else compare();
   return page
 }
 return {entry,mount,decode,link,breeds,clothes,list,title:()=>words(book)('title'),languages:Object.keys(book||{})}
})();
