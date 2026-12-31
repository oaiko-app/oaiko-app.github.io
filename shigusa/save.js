// 絵と本文はこのページだけで合成する。
const dialog = document.querySelector('dialog');
if (/iPhone/i.test(navigator.userAgent)) {
  document.querySelector('#store').setAttribute('href','https://apps.apple.com/jp/app/id6836835986');
}
function lines(ctx, text, size) {
  ctx.font = 'bold ' + size + 'px ' + (size > 51 ? 'Book, ' : '') + 'system-ui, sans-serif';
  const parts = globalThis.Intl?.Segmenter
    ? Array.from(new Intl.Segmenter(document.documentElement.lang).segment(text), s => s.segment)
    : Array.from(text);
  const rows = [];
  let row = '';
  for (const part of parts) {
    if (ctx.measureText(row + part).width > 940) {
      const space = row.lastIndexOf(' ');
      const cut = space > row.length / 2 ? space + 1 : row.length;
      rows.push(row.slice(0,cut).trim());
      row = row.slice(cut);
    }
    row += part;
  }
  return rows.concat(row.trim());
}
async function save(article) {
  const img = article.querySelector('img');
  await Promise.all([img.decode(),document.fonts.ready]);
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#fff8e9';
  ctx.fillRect(0,0,1080,1350);
  ctx.textAlign = 'center';
  ctx.direction = document.documentElement.dir === 'rtl' ? 'rtl' : 'ltr';
  ctx.fillStyle = '#874125';
  ctx.font = 'bold 48px Book, system-ui';
  ctx.fillText('Oaiko   /   ' + article.querySelector('.number').textContent,540,96);
  const scale = Math.min(920/img.naturalWidth,680/img.naturalHeight);
  const w = img.naturalWidth*scale, h = img.naturalHeight*scale;
  ctx.drawImage(img,(1080-w)/2,432-h/2,w,h);
  let y = 850;
  for (const {selector,start,color} of [{selector:'h2',start:74,color:'#412d21'},{selector:'.why',start:51,color:'#395b42'}]) {
    const text = article.querySelector(selector).textContent;
    let size = start, rows = lines(ctx,text,size);
    while (rows.length*size*1.4 > 220) rows = lines(ctx,text,--size);
    ctx.fillStyle = color;
    for (const line of rows) {
      ctx.fillText(line,540,y);
      y += size*1.4;
    }
    y += 24;
  }
  canvas.toBlob(blob => {
    if (!blob) return;
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'oaiko-' + article.id + '.png';
    dialog.querySelector('img').src = a.href;
    dialog.onclose = () => URL.revokeObjectURL(a.href);
    dialog.showModal();
    a.click();
  });
}
for (const button of document.querySelectorAll('article button')) {
  if (!(button instanceof HTMLButtonElement)) continue;
  button.hidden = false;
  button.onclick = () => save(button.closest('article'));
}
