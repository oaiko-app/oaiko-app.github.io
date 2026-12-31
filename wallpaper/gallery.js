'use strict';
const lang = document.documentElement.lang;
const iphone = /iPhone/.test(navigator.userAgent);
if (iphone) {
  const app = document.querySelector('#app');
  const japan = lang === 'ja' && /-JP$/i.test(navigator.language) &&
    Intl.DateTimeFormat().resolvedOptions().timeZone === 'Asia/Tokyo';
  app.href = japan ? 'https://apps.apple.com/jp/app/id6836835986' : '/store/?lang=' + lang;
  app.append(' · App Store');
}

const dialog = document.querySelector('dialog');
const photo = document.querySelector('#photo');
const save = document.querySelector('#save');
const hint = document.querySelector('#hint');
let pending;
let file;
let objectUrl;
function clearPreview() {
  pending?.abort();
  if (objectUrl) URL.revokeObjectURL(objectUrl);
  objectUrl = file = null;
  photo.removeAttribute('src');
}
dialog.querySelector('button').onclick = () => dialog.close();
dialog.onclose = () => { if (!dialog.open) clearPreview(); };
document.querySelectorAll('[aria-haspopup="dialog"]').forEach(link => {
  link.onclick = async event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !dialog.showModal) return;
    event.preventDefault();
    clearPreview();
    pending = new AbortController();
    const {signal} = pending;
    const thumb = link.querySelector('img');
    document.querySelector('#caption').textContent = thumb.alt;
    photo.alt = thumb.alt;
    photo.classList.toggle('landscape',link.classList.contains('wide'));
    save.href = link.href;
    save.download = 'oaiko-' + link.href.split('/').pop();
    hint.hidden = !iphone;
    dialog.showModal();
    dialog.scrollTop = 0;
    // 共有はボタンを押した瞬間に開始できるよう、選んだ原寸の一枚だけを先に読む。
    save.removeAttribute('href');
    save.setAttribute('aria-busy','true');
    try {
      const response = await fetch(link.href,{signal,mode:'same-origin',redirect:'error'});
      if (!response.ok) throw Error();
      const blob = await response.blob();
      if (signal.aborted) return;
      file = new File([blob],save.download,{type:'image/jpeg'});
      objectUrl = URL.createObjectURL(file);
      photo.src = objectUrl;
      if (!iphone || !navigator.share || !navigator.canShare?.({files:[file]})) file = null;
    } catch {
      if (signal.aborted) return;
      file = null;
      photo.src = link.href;
    } finally {
      if (!signal.aborted) save.href = objectUrl || link.href;
      if (!signal.aborted) save.removeAttribute('aria-busy');
    }
  };
});
save.onclick = async event => {
  if (!file) return;
  event.preventDefault();
  try {
    await navigator.share({files:[file]});
  } catch (error) {
    if (error.name !== 'AbortError') {
      file = null;
      hint.hidden = false;
    }
  }
};
const month = document.querySelector('#month');
const format = document.querySelector('#format');
const sample = document.querySelector('#sample');
function refreshCalendar() {
  const option = month.selectedOptions[0];
  const kind = format.value;
  const desktop = kind.startsWith('pc-');
  const stem = kind === 'plain' ? option.dataset.plain : 'calendar/' + month.value + '-' + kind;
  sample.href = '/wallpaper/' + stem + '.jpg';
  const img = sample.querySelector('img');
  img.src = '/wallpaper/' + stem + '.webp';
  img.alt = [option.text,option.dataset.alt,format.selectedOptions[0].text].join(' · ');
  sample.classList.toggle('wide',desktop);
  document.querySelector('#size').textContent = desktop ? '2560 × 1440' : '1290 × 2796';
}
const today = new Date();
month.selectedIndex = today.getFullYear() === 2027 ? today.getMonth() : 0;
month.onchange = format.onchange = refreshCalendar;
refreshCalendar();
document.querySelector('#calendar').hidden = false;
