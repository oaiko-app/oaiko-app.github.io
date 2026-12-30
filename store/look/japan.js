// 実際の端末画面を見てから、次の一歩を選べるようにする。
(()=>{
  const show=document.querySelector('.peekShow'),nav=show.querySelector('.peekNav');
  const tabs=Array.from(nav.querySelectorAll('[role=tab]'));
  for(const tab of tabs){
    const panel=document.getElementById(tab.getAttribute('aria-controls'));
    panel.setAttribute('role','tabpanel');
    panel.setAttribute('aria-labelledby',tab.id);
  }
  // 地域を未選択の人やブラウザで試す人の行き先は変えない。
  const install=document.getElementById('peekInstall');
  const base=install.getAttribute('href'),label=install.textContent;
  function choose(i,move){
    tabs.forEach((tab,n)=>{
      tab.tabIndex=i===n?0:-1;
      tab.setAttribute('aria-selected',String(i===n));
      document.getElementById(tab.getAttribute('aria-controls')).hidden=i!==n;
    });
    if(base==='https://apps.apple.com/jp/app/id6836835986'){
      const mood=tabs[i].id==='choose-mood';
      install.href=mood?base+'?ppid=31876f42-795f-41b0-a9a9-eef938fa761c':base;
      install.textContent=mood?'気分日記をApp Storeで見る':label;
    }
    if(move)tabs[i].focus({preventScroll:true});
  }
  choose(0,false);nav.hidden=false;
  tabs.forEach((b,i)=>{
    b.addEventListener('click',()=>choose(i,false));
    b.addEventListener('keydown',event=>{
      const n={ArrowLeft:(i+tabs.length-1)%tabs.length,ArrowRight:(i+1)%tabs.length,Home:0,End:tabs.length-1}[event.key];
      if(n!=null){event.preventDefault();choose(n,true)}
    })
  });
  // 読み込みに失敗した場合や古いブラウザでは、元の画像リンクのまま使える。
  const view=document.getElementById('jpView');
  const zoom=view.querySelector('.peekZoom'),holder=view.querySelector('.peekZoomArea'),photo=zoom.querySelector('img');
  let back;
  function magnify(on){
    zoom.setAttribute('aria-pressed',String(on));
    holder.scrollTop=0;holder.scrollLeft=0;
    view.querySelector('p').textContent=on?'画像を押すと全体に戻ります':'画像を押すと拡大します';
  }
  document.querySelectorAll('.peekOpen').forEach(link=>{
    link.addEventListener('click',e=>{
      if(!view.showModal||e.metaKey||e.ctrlKey||e.altKey||e.shiftKey||e.button!==0)return;
      const img=link.querySelector('img');
      if(img.complete&&!img.naturalWidth)return;
      e.preventDefault();
      back=link;
      document.getElementById('jpViewTitle').textContent=link.getAttribute('aria-label').replace(/を大きく見る$/,'');
      photo.alt=img.alt;photo.src=img.src;
      magnify(false);
      view.showModal();
    })
  });
  zoom.addEventListener('click',()=>magnify(zoom.getAttribute('aria-pressed')!=='true'));
  view.querySelector('.peekTop button').addEventListener('click',()=>view.close());
  view.addEventListener('click',e=>{if(e.target===view)view.close()});
  view.addEventListener('close',()=>{photo.removeAttribute('src');back?.focus({preventScroll:true})});
  // 表示地域だけで本人の契約条件は決めない。日本の金額には地域を添える。
  if(/^ja-JP(?:-|$)/i.test(navigator.language))document.getElementById('jpPrice').hidden=false;
  const flip=document.querySelectorAll('.zk');
  flip.forEach(b=>{
    const front=b.querySelector('.zf'),backFace=b.querySelector('.zb');
    front.querySelector('b').setAttribute('aria-hidden','true');
    backFace.querySelector('img').alt='';
    b.removeAttribute('aria-label');
    const sync=()=>{
      const open=b.classList.contains('open');
      b.setAttribute('aria-expanded',String(open));
      front.setAttribute('aria-hidden',String(open));
      backFace.setAttribute('aria-hidden',String(!open));
      b.setAttribute('aria-description',open?'元に戻す':'かくしハムをめくる');
    };
    sync();
    b.addEventListener('click',sync)
  });
  // マウスだけの遊びはキーボードからも使えるようにする。
  const action=(el,label)=>{
    if(!el)return;
    el.tabIndex=0;el.setAttribute('aria-label',label);el.setAttribute('role','button');
    el.addEventListener('keydown',e=>{
      if(e.key!=='Enter'&&e.key!==' ')return;
      e.preventDefault();if(!e.repeat)el.click();
    })
  };
  action(document.querySelector('.hero .tilt'),'ハムスターをなでる');
  document.querySelectorAll('.kin').forEach(k=>k.setAttribute('aria-hidden','true'));
})();
