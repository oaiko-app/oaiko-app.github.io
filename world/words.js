'use strict';
// 言語名は表示用。保存・記録・画像の識別には従来の品種IDを使う。
const locales=['en','ko','zh-Hant','es','pt-BR','th'];
const localeKey='oaiko.room.locale.1';
const words={
 days:['My days','함께한 날','相處日記',"Mis días", "Meus dias", "วันของเรา"],
 about:['About Oaiko','오아이코 소개','關於 Oaiko',"Sobre Oaiko", "Sobre o Oaiko", "เกี่ยวกับ Oaiko"],
 room:['Hamster room','햄스터의 방','倉鼠的小窩',"El rincón de tu hámster", "Cantinho do hamster", "ห้องแฮมสเตอร์"],
 actions:['Spend time together','함께하기','一起玩',"Tiempo juntos", "Tempo juntos", "ใช้เวลาด้วยกัน"],
 close:['Close','닫기','關閉',"Cerrar", "Fechar", "ปิด"],
 pause:['Pause motion','움직임 멈추기','暫停動作',"Pausar", "Pausar", "หยุดภาพ"],
 play:['Play motion','움직임 재생','播放動作',"Reanudar", "Continuar", "เล่นต่อ"],
 pet:['Stroke or tap to pet','살짝 쓰다듬어 봐요','用手指摸摸，或輕點一下',"Acaríciame", "Faça carinho", "ลองลูบเบา ๆ"],
 food:['Give a seed','씨앗 주기','餵瓜子',"Dar semilla", "Dar semente", "ให้เมล็ด"],
 water:['Take a sip','물 한 모금','喝口水',"Beber agua", "Beber água", "จิบน้ำ"],
 rest:['Rest a bit','잠깐 쉬기','休息一下',"Descansar", "Descansar", "พักสักนิด"],
 wake:['Wake up','깨우기','叫醒牠',"Despertar", "Acordar", "ปลุก"],
 friends:['Meet the others','다른 친구들','認識其他夥伴',"Más amigos", "Mais amigos", "เจอเพื่อน ๆ"],
 card:['Postcard','엽서 만들기','做明信片',"Postal", "Cartão", "โปสการ์ด"],
 save:['How to come back','다시 만나려면','下次怎麼回來？',"Cómo volver", "Como voltar", "กลับมาเล่นอีก"],
 storage:['Visits can’t be saved here. You can still play.','저장할 수 없어도 함께 놀 수 있어요.','這裡無法儲存紀錄，還是可以一起玩。',"Puedes jugar, pero no se guardará la visita.", "Você pode brincar, mas a visita não será salva.", "ยังเล่นได้ แต่บันทึกครั้งนี้ไม่ได้"],
 kinkuma:['Mugi','무기','小麥',"Mugi", "Mugi", "มูกิ"],pearl:['Yuki','유키','小雪',"Yuki", "Yuki", "ยูกิ"],robo:['Pip','핍','皮皮',"Pip", "Pip", "ปิ๊ป"],
 hello:['Meet {n}.','{n}, 안녕!','嗨，{n}！',"¡Hola, {n}!", "Oi, {n}!", "สวัสดี {n}"],
 intro:['No chores, no streaks. Just a little time together.','오늘은 아무것도 안 해도 돼. 잠깐 같이 있자.','今天什麼都不用做，陪我坐一會兒吧。',"No hay tareas ni rachas. Solo un ratito juntos.", "Sem tarefas nem metas. Só um tempinho juntos.", "ไม่ต้องทำอะไรเลย แค่อยู่ด้วยกันสักพักก็พอ"],
 back:['Hi again, {n}!','{n}, 또 만났네!','又見面了，{n}！',"¡Hola de nuevo, {n}!", "Oi de novo, {n}!", "เจอกันอีกแล้ว {n}"],
 return:['I saved you a cozy spot.','네 자리도 따뜻하게 데워 뒀어.','我幫你留了個暖呼呼的位子。',"Te guardé un lugar cómodo.", "Guardei um cantinho pra você.", "เก็บที่นุ่ม ๆ ไว้ให้แล้วนะ"],
 together:['You & {n}','{n} 곁에서','和{n}一起',"Tú y {n}", "Você e {n}", "คุณกับ{n}"],
 petReply:['A little closer… right there.','귀 뒤쪽도 살살… 응, 거기야.','耳朵後面也摸一下……對，就是那裡。',"Un poquito más cerca… ahí.", "Um pouquinho mais perto… aí mesmo.", "ใกล้อีกนิด… ตรงนั้นเลย"],
 petAgain:['That feels so nice.','으음, 눈이 스르르 감겨.','好舒服，眼睛都快閉起來了。',"Qué bien se siente.", "Que carinho gostoso.", "สบายจังเลย"],
 foodReply:['One tiny seed. Two very roomy cheeks.','작은 씨앗 하나, 빵빵한 두 볼.','小小一顆瓜子，兩頰都鼓起來了。',"Una semillita y dos cachetes llenos.", "Uma sementinha e duas bochechas cheias.", "เมล็ดเดียว แก้มป่องสองข้าง"],
 waterReply:['One sip each. Take your time.','나 한 모금, 너 한 모금. 천천히 마시자.','你一口，我一口，慢慢喝。',"Un sorbito cada uno, sin prisa.", "Um gole pra cada um, sem pressa.", "คนละอึก ไม่ต้องรีบนะ"],
 restReply:['We can leave the rest for later.','나머지는 이따 하자. 지금은 같이 쉬자.','其他事等一下再說，一起休息吧。',"Lo demás puede esperar.", "O resto pode esperar.", "เรื่องอื่นเอาไว้ทีหลังก็ได้"],
 wakeReply:['A little stretch… hello again!','기지개 쭈욱… 잘 잤다!','伸個懶腰……睡得好飽！',"Me estiro… ¡hola!", "Que espreguiçada… oi!", "บิดขี้เกียจหน่อย… ตื่นแล้ว"],
 petMemory:['I remember that scratch behind my ears.','지난번에 귀 뒤를 살살 만져 준 거 기억나.','還記得上次你輕輕摸了我的耳朵後面。',"Me acuerdo de tus caricias detrás de las orejas.", "Lembro do carinho atrás das orelhas.", "ยังจำตอนที่ลูบหลังหูได้เลย"],
 foodMemory:['I saved that seed you gave me.','네가 준 씨앗, 잘 간직하고 있어.','上次你給我的瓜子，我還留著呢。',"Guardé la semillita que me diste.", "Guardei a sementinha que você me deu.", "เก็บเมล็ดที่ให้ไว้แล้วนะ"],
 waterMemory:['Another sip together, like last time?','지난번처럼 같이 물 한 모금 마실까?','跟上次一樣，一起喝口水嗎？',"¿Otro sorbito juntos como la otra vez?", "Vamos beber água juntos de novo?", "มาจิบน้ำด้วยกันอีกไหม"],
 restMemory:['We rested together last time. Shall we slow down again?','지난번처럼 오늘도 쉬어 갈까?','上次我們一起休息了。今天也慢慢來吧。',"¿Descansamos juntos otra vez?", "Vamos descansar juntos de novo?", "มาพักด้วยกันอีกไหม"],
 here:['Here','함께 있어요','陪著你',"Aquí", "Aqui", "อยู่ที่นี่"],visit:['Visit','만나기','去看看',"Visitar", "Visitar", "ไปหา"],
 daysInfo:['The last seven days you played, saved in this browser.','이 브라우저에 함께 놀았던 최근 일곱 날을 저장해요.','這個瀏覽器會記住最近一起玩的七天。',"Los últimos siete días que jugaste en este navegador.", "Os últimos sete dias em que você brincou neste navegador.", "เจ็ดวันล่าสุดที่เล่นในเบราว์เซอร์นี้"],
 empty:['Your first page is waiting. Try a gentle pat.','살짝 쓰다듬으면 첫 기록이 남아요.','輕輕摸一下，就有第一篇日記了。',"Prueba una caricia para empezar.", "Comece com um carinho.", "ลองลูบเบา ๆ เพื่อเริ่มบันทึก"],
 saved:['Bookmark this page. Return in the same browser on this device. Private browsing or clearing site data may erase visits.','이 페이지를 즐겨찾기에 추가하고 같은 기기의 같은 브라우저로 돌아오세요. 비공개 모드나 데이터 삭제로 기록이 사라질 수 있어요.','把這頁加入書籤，用同一台裝置和瀏覽器回來。私密瀏覽或清除網站資料可能讓紀錄消失。',"Guarda esta página en favoritos. Vuelve en este navegador y dispositivo. El modo privado o borrar datos puede eliminar tus visitas.", "Adicione aos favoritos e volte neste navegador e aparelho. O modo privado ou a limpeza de dados pode apagar as visitas.", "เพิ่มหน้านี้ในบุ๊กมาร์กแล้วกลับมาด้วยเบราว์เซอร์และเครื่องเดิม โหมดส่วนตัวหรือการล้างข้อมูลอาจทำให้บันทึกหาย"],
 info:['A little break with a hamster. Your visits stay in this browser. No account or tracking.','햄스터와 쉬어 가는 작은 방이에요. 가입이나 추적 없이 이 브라우저에만 기록을 남겨요.','和倉鼠一起休息的小房間。不用註冊、不追蹤，紀錄只留在這個瀏覽器。',"Tus momentos se guardan en este navegador, sin cuenta.", "Suas lembranças ficam neste navegador, sem cadastro.", "เก็บความทรงจำในเบราว์เซอร์นี้ ไม่ต้องสมัคร"],
 clear:['Clear history','기록 지우기','清除紀錄',"Borrar historial", "Limpar histórico", "ล้างประวัติ"],
 confirm:['Erase all three friends’ memories and settings here?','세 친구의 기록과 설정을 모두 지울까요?','要清除三位夥伴的紀錄和設定嗎？',"¿Borrar los recuerdos y ajustes de los tres amigos?", "Apagar as lembranças e os ajustes dos três amigos?", "ลบบันทึกและการตั้งค่าของเพื่อนทั้งสามไหม"],
 cancel:['Keep my days','그대로 두기','保留紀錄',"Conservar", "Manter", "เก็บไว้"],
 petCard:['A gentle stroke','살며시 쓰담쓰담','輕輕摸一下',"Una caricia", "Um carinho", "ลูบเบา ๆ"],
 foodCard:['One seed, two cheeks','한 알에 두 볼 가득','一顆瓜子，兩頰滿滿',"Una semillita", "Uma sementinha", "เมล็ดเล็ก ๆ"],
 waterCard:['A sip together','함께 마신 물 한 모금','一起喝口水',"Agua para dos", "Um gole juntos", "จิบน้ำด้วยกัน"],
 restCard:['Rest is enough','쉬어도 괜찮아','休息就好',"Descansar basta", "Só descansar", "พักก็พอ"],
 post:['Post','게시물','貼文',"Publicación", "Publicação", "โพสต์"],story:['Story','스토리','限時動態',"Historia", "Story", "สตอรี่"],
 download:['Save image','이미지 저장','儲存圖片',"Guardar imagen", "Salvar imagem", "บันทึกภาพ"],share:['Share image','이미지 공유','分享圖片',"Compartir imagen", "Compartilhar imagem", "แชร์ภาพ"],
 fail:['Try saving the image again.','이미지 저장을 다시 시도해 주세요.','請再試一次儲存圖片。',"Intenta guardar la imagen otra vez.", "Tente salvar a imagem de novo.", "ลองบันทึกอีกครั้ง"],
 making:['Making your postcard…','엽서를 만들고 있어요…','正在製作明信片……',"Creando tu postal…", "Criando seu cartão…", "กำลังทำโปสการ์ด…"],
 private:['Only the picture and the words shown are included.','보이는 사진과 문구만 담겨요.','只包含上方的照片和文字。',"Solo se incluyen la foto y el texto que ves.", "Só a foto e o texto acima vão no cartão.", "มีเฉพาะภาพและข้อความด้านบน"]
};
function choose(tag){
 if(/^es(-|$)/i.test(tag))return 'es';
 if(/^pt(-|$)/i.test(tag))return 'pt-BR';
 if(/^th(-|$)/i.test(tag))return 'th';
 if(/^ko(?:-|$)/i.test(tag))return 'ko';
 if(/^zh-(Hant|TW|HK|MO)(-|$)/i.test(tag))return 'zh-Hant';
 if(/^en(?:-|$)/i.test(tag))return 'en';
}
let preference;
try{preference=localStorage.getItem(localeKey)}catch{}
let lang=locales.includes(preference)?preference:(navigator.languages||[navigator.language]).map(choose).find(Boolean)||'en';
const entryLang=document.documentElement.dataset.entry;
if(locales.includes(entryLang))lang=entryLang;
const t=(id,n='')=>words[id][locales.indexOf(lang)].replace('{n}',n);
const pals={kinkuma:1,pearl:1,robo:1};
Object.assign(words,{
 category:['What’s this about?','어떤 의견인가요?','想回報什麼？','¿Sobre qué tema?','Qual é o assunto?','ต้องการแจ้งเรื่องอะไร'],
 overLimit:['Over the limit by {n}','{n}자 줄여 주세요','請再刪減 {n} 個字元','Exceso de caracteres: {n}','Caracteres a mais: {n}','โปรดลบอีก {n} ตัวอักษร'],
 feedback:['Feedback','의견 보내기','提供意見','Comentarios','Enviar opinião','ส่งความคิดเห็น'],
 wording:['Unnatural wording','어색한 표현','用詞不自然','Traducción poco natural','Tradução estranha','คำแปลไม่เป็นธรรมชาติ'],
 feature:['Suggest a feature','기능 제안','功能許願','Sugerir una función','Sugerir função','อยากได้ฟีเจอร์'],
 bug:['Report a bug','오류 신고','回報問題','Reportar un error','Relatar erro','แจ้งปัญหา'],
 place:['Where?','어느 화면인가요?','在哪個畫面？','¿En qué pantalla?','Em qual tela?','หน้าไหน'],
 detail:['What happened?','무슨 일이 있었나요?','發生了什麼事？','¿Qué pasó?','O que aconteceu?','เกิดอะไรขึ้น'],
 original:['Current phrase','지금 문구','原來的說法','Texto actual','Texto atual','ข้อความเดิม'],
 better:['Your suggestion (optional)','추천 표현 (선택)','建議說法（選填）','Tu sugerencia (opcional)','Sua sugestão (opcional)','คำแนะนำ (ไม่บังคับ)'],
 idea:['What would you like to do?','어떤 기능이 있으면 좋을까요?','希望可以做什麼？','¿Qué te gustaría hacer?','O que gostaria de fazer?','อยากให้ทำอะไรได้บ้าง'],
 privacy:['No email needed. Avoid personal details. Feedback is stored for 30 days.','이메일은 필요 없어요. 개인정보는 빼 주세요. 의견은 30일 동안 보관해요.','免填信箱，請勿提供個資。意見保留30天。','Sin correo. Evita datos personales. Se guarda 30 días.','Sem e-mail. Evite dados pessoais. Guardamos por 30 dias.','ไม่ต้องใส่อีเมล โปรดงดข้อมูลส่วนตัว เก็บความคิดเห็น 30 วัน'],
 review:['Review','내용 확인','確認內容','Revisar','Conferir','ตรวจสอบ'],
 send:['Send','보내기','送出','Enviar','Enviar','ส่ง'],
 edit:['Edit','수정','修改','Editar','Editar','แก้ไข'],
 sent:['Thank you! Feedback received.','고마워요! 의견이 도착했어요.','謝謝！已收到你的意見。','¡Gracias! Recibido.','Recebemos. Obrigado!','ขอบคุณ ได้รับแล้ว'],
 problem:['Not confirmed. Please retry.','확인되지 않았어요. 다시 시도해 주세요.','尚未確認，請重試。','Sin confirmar. Inténtalo de nuevo.','Sem confirmação. Tente de novo.','ยังไม่ยืนยัน โปรดลองอีกครั้ง'],
 offline:['Offline preview. Nothing sent. Copy to share manually.','오프라인 미리보기예요. 전송되지 않아요. 복사해 주세요.','離線預覽，尚未送出。可複製後自行分享。','Vista sin conexión. No se envió. Copia el texto.','Prévia offline. Nada enviado. Copie o texto.','ตัวอย่างออฟไลน์ ยังไม่ได้ส่ง คัดลอกข้อความได้'],
 copy:['Copy','복사','複製','Copiar','Copiar','คัดลอก'],
 copied:['Copied','복사했어요','已複製','Copiado','Copiado','คัดลอกแล้ว'],
 undo:['Withdraw','전송 취소','撤回','Retirar','Retirar','ถอนข้อความ'],
 removed:['Withdrawn','취소했어요','已撤回','Retirado','Retirado','ถอนแล้ว'],
 postbox:['Send a pat','쓰담 편지','摸摸信','Enviar caricias','Enviar carinho','ส่งลูบเบา ๆ'],
 how:['Tap the hamster up to four times. Share the six digits to replay your rhythm.','햄스터를 네 번까지 톡톡 눌러요. 여섯 자리 번호로 리듬을 전해요.','輕點倉鼠最多四次，分享六位數讓朋友重播。','Toca al hámster hasta cuatro veces. Comparte los seis dígitos para repetir tu ritmo.','Toque no hamster até quatro vezes. Compartilhe os seis dígitos para repetir seu ritmo.','แตะแฮมสเตอร์ได้ถึงสี่ครั้ง แชร์รหัสหกหลักเพื่อเล่นจังหวะซ้ำ'],
 code:['Six-digit code','여섯 자리 번호','六位數代碼','Código de seis cifras','Código de seis dígitos','รหัสหกหลัก'],
 bad:['Check the code','번호를 확인해 주세요','請確認代碼','Revisa el código','Confira o código','ตรวจสอบรหัส'],
 replay:['Replay','다시 보기','重播','Repetir','Repetir','เล่นซ้ำ'],
 reset:['Start over','다시 만들기','重來','Reiniciar','Recomeçar','เริ่มใหม่'],
 neighbors:['Little neighbors','작은 이웃들','小小鄰居','Vecinitos','Vizinhos','เพื่อนบ้านตัวน้อย'],
 togetherHint:['Pick a friend to start. Watch the others join in.','한 친구를 고르면 옆 친구도 따라 해요.','選一隻帶頭，看看誰會跟著做。','Elige quién empieza y mira cómo se unen los demás.','Escolha quem começa e veja os outros acompanharem.','เลือกตัวแรก แล้วดูเพื่อน ๆ ทำตาม'],
 wish:['I’d like this app in English','한국어 앱을 원해요','希望有繁體中文版','Quiero la app en español','Quero o app em português','อยากได้แอปภาษาไทย'],
 other:['Other','기타','其他','Otra','Outra','อื่น ๆ']
});
