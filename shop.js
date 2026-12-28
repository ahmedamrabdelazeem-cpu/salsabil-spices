(function(){
// صور الأصناف: 'اسم الصنف بالظبط':'اسم ملف الصورة'
const ITEMS={ /* 'كسبرة مطحونة':'kozbara.jpg', */ };
// صور الأقسام: 'اسم القسم بالظبط':'اسم ملف الصورة'
const CATS={ /* 'البخور':'bokhor.jpg', */ };

const css=document.createElement('style');
css.textContent=`
.sh-card img{width:100%!important;height:260px!important;object-fit:contain;background:#fff;border-radius:14px}
.sh-box{direction:rtl;display:grid;gap:8px;margin-top:8px;width:100%}
.sh-box select,.sh-box button{padding:11px;border-radius:25px;border:2px solid #7a1f3d;font:inherit;background:#fff;color:#7a1f3d}
.sh-row{display:flex;gap:6px;align-items:center}
.sh-row .sh-add{flex:1;background:#7a1f3d;color:#fff;font-weight:bold}
.sh-row span{min-width:24px;text-align:center}
.sh-cats{direction:rtl;display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;margin:12px}
.sh-cats div{display:flex;align-items:center;gap:10px;padding:10px;border-radius:14px;background:#fff;color:#2b1a1f;box-shadow:0 2px 10px #0001;cursor:pointer;font-weight:bold}
.sh-cats img,.sh-cats i{width:48px;height:48px;border-radius:10px;object-fit:cover;font-style:normal;font-size:28px;text-align:center}
#shToast{position:fixed;bottom:90px;left:50%;transform:translateX(-50%);background:#3b0d1c;color:#fff;padding:12px 20px;border-radius:25px;z-index:9999;display:none;direction:rtl}
`;
document.head.appendChild(css);

const toast=document.createElement('div');toast.id='shToast';document.body.appendChild(toast);
let timer;
function say(m){toast.textContent=m;toast.style.display='block';clearTimeout(timer);timer=setTimeout(()=>toast.style.display='none',2000);}

const kind=b=>{const t=b.textContent;return t.includes('ربع')?'q':t.includes('نص')?'h':t.includes('كيلو')?'k':null;};
const quarters=el=>[...el.querySelectorAll('button')].filter(b=>kind(b)==='q').length;

function cards(){
  document.querySelectorAll('button').forEach(q=>{
    if(kind(q)!=='q'||q.dataset.sh) return;
    let c=q.parentElement;
    while(c.parentElement&&!c.querySelector('h3,h4,h5,img')&&quarters(c.parentElement)===1) c=c.parentElement;
    const btn={};
    c.querySelectorAll('button').forEach(b=>{const k=kind(b);if(k)btn[k]=b;});
    if(!btn.q||!btn.h||!btn.k) return;
    Object.values(btn).forEach(b=>{b.dataset.sh=1;b.style.display='none';});
    c.classList.add('sh-card');
    const name=(c.querySelector('h3,h4,h5')||{}).textContent?.trim()||'';
    if(ITEMS[name]&&!c.querySelector('img')){const i=new Image();i.src=ITEMS[name];i.alt=name;c.prepend(i);}
    const box=document.createElement('div');box.className='sh-box';
    box.innerHTML=`<select><option value="">اختار الحجم</option><option value="q">ربع كيلو</option><option value="h">نص كيلو</option><option value="k">كيلو</option></select>
    <div class="sh-row"><button type="button" class="m">−</button><span>1</span><button type="button" class="p">+</button><button type="button" class="sh-add">إضافة إلى السلة</button></div>`;
    let n=1;const sel=box.querySelector('select'),num=box.querySelector('span');
    box.querySelector('.m').onclick=()=>num.textContent=n=Math.max(1,n-1);
    box.querySelector('.p').onclick=()=>num.textContent=++n;
    box.querySelector('.sh-add').onclick=()=>{
      if(!sel.value) return say('اختار الحجم الأول');
      for(let i=0;i<n;i++) btn[sel.value].click();
      say(`✔ ضفت ${n} × ${sel.selectedOptions[0].text} ${name}`);
      num.textContent=n=1;sel.value='';
    };
    btn.q.parentElement.after(box);
  });
}

let grid;
function cats(){
  const list=[];
  document.querySelectorAll('button,a').forEach(b=>{
    if(!b.textContent.includes('عرض المزيد')) return;
    let s=b.parentElement,h;
    while(s&&!(h=s.querySelector('h2,h3'))) s=s.parentElement;
    if(h&&!list.some(x=>x.name===h.textContent.trim())) list.push({name:h.textContent.trim(),el:h});
  });
  const key=list.map(x=>x.name).join();
  if(!list.length||(grid&&grid.dataset.key===key&&grid.isConnected)) return;
  grid?.remove();
  grid=document.createElement('div');grid.className='sh-cats';grid.dataset.key=key;
  list.forEach(x=>{
    const d=document.createElement('div');
    d.innerHTML=(CATS[x.name]?`<img src="${CATS[x.name]}">`:'<i>🌿</i>')+`<span></span>`;
    d.querySelector('span').textContent=x.name;
    d.onclick=()=>x.el.scrollIntoView({behavior:'smooth',block:'center'});
    grid.appendChild(d);
  });
  let top=list[0].el;
  while(top.parentElement!==document.body&&!top.parentElement.textContent.includes(list[1]?.name)) top=top.parentElement;
  top.before(grid);
}

let wait;
const run=()=>{cards();cats();};
new MutationObserver(()=>{clearTimeout(wait);wait=setTimeout(run,200);}).observe(document.body,{childList:true,subtree:true});
run();
})();
