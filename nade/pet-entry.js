// 5つの入口の短い表示と、読み上げで聞ける詳しい名前。アイコンと操作はそのまま使う。
(()=>{
  const words={
    ja:['みんな','この子'],en:['Gallery','Profile'],ko:['갤러리','이 아이'],
    'zh-Hant':['相簿','這隻倉鼠'],'zh-Hans':['相册','这只仓鼠'],
    es:['Galería','Perfil'],'pt-BR':['Galeria','Perfil','Carinho'],
    th:['แกลเลอรี','น้องตัวนี้'],fr:['Galerie','Profil'],de:['Galerie','Profil','Kraulen','Ändern'],
    it:['Galleria','Profilo','Coccole'],id:['Galeri','Profil'],
    vi:['Thư viện','Bé này'],ar:['المعرض','ملفّه'],hi:['गैलरी','परिचय']
  }[document.documentElement.lang];
  const bar=document.getElementById('tabbar');
  if(!bar||!words)return;
  for(const [i,selector] of ['[data-tb=gal]','#bodyBtn','[data-tb=nade]','[data-tb=chg]'].entries()){
    const b=bar.querySelector(selector),label=words[i];
    if(!b||!label)continue;
    const node=Array.from(b.childNodes).find(n=>n.nodeType===Node.TEXT_NODE&&n.textContent.trim());
    if(!node)continue;
    const name=i===1?document.getElementById('bodySheet')?.getAttribute('aria-label'):null;
    const full=name||node.textContent.trim();
    node.textContent=label;
    b.title=full;
    b.setAttribute('aria-label',full.includes(label)?full:label+' · '+full)
  }
  function selected(){
    for(const b of bar.querySelectorAll('[data-tb]')){
      if(b.classList.contains('on'))b.setAttribute('aria-current','page');
      else b.removeAttribute('aria-current')
    }
  }
  selected();
  new MutationObserver(selected).observe(bar,{subtree:true,attributes:true,attributeFilter:['class']})
})();
