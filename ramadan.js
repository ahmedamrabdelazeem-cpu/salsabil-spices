(function(){
const START = new Date('2027-02-08T00:00:00+02:00'); // أول رمضان المتوقع
const WA = '201069784518'; // رقم واتساب المحل

const lantern=(x,h,c,d)=>`<div class="rm-l" style="right:${x}%;animation-delay:${d}s">
<svg width="34" height="${h+62}" viewBox="0 0 34 ${h+62}"><path d="M17 0V${h}" stroke="#c9a23a" stroke-width="1.5"/>
<g transform="translate(0 ${h})"><path d="M10 10Q17-2 24 10Z" fill="#c9a23a"/><path d="M8 10H26L31 28 25 48H9L3 28Z" fill="${c}" stroke="#c9a23a" stroke-width="2"/>
<ellipse cx="17" cy="29" rx="6" ry="11" fill="#ffd978"/><path d="M11 48H23L20 56H14Z" fill="#c9a23a"/></g></svg></div>`;

const css=document.createElement('style');
css.textContent=`
.rm-deco{position:relative;height:120px;overflow:hidden;border-top:2px solid #c9a23a}
.rm-l{position:absolute;top:0;transform-origin:top center;animation:rmSwing 3s ease-in-out infinite alternate;filter:drop-shadow(0 0 7px #ffd97899)}
@keyframes rmSwing{from{transform:rotate(-6deg)}to{transform:rotate(6deg)}}
.rm-s{position:absolute;color:#c9a23a;animation:rmBlink 2s infinite alternate}
@keyframes rmBlink{to{opacity:.25}}
.rm-ban{direction:rtl;margin:10px;padding:22px;border-radius:22px;color:#fff;background:linear-gradient(120deg,#3b0d1c,#7a1f3d);display:flex;flex-wrap:wrap;gap:16px;align-items:center;justify-content:space-around;text-align:center}
.rm-ban h2{margin:4px 0;color:#fff}
.rm-time{display:flex;gap:8px}
.rm-time div{border:1px solid #c9a23a88;background:#ffffff14;border-radius:14px;padding:8px;min-width:62px}
.rm-time b{display:block;font-size:28px;color:#ffd36e}
.rm-btn{background:#f4c65a;color:#3b0d1c;padding:13px 24px;border-radius:30px;font-weight:bold;text-decoration:none}
.rm-feat{direction:rtl;margin:10px;padding:14px;border-radius:18px;background:#fff;color:#2b1a1f;box-shadow:0 2px 12px #0001;display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px}
.rm-feat div{display:flex;gap:10px;align-items:center}
.rm-feat i{font-style:normal;font-size:24px;background:#f8ecef;border-radius:12px;padding:8px}
.rm-feat small{display:block;color:#777}
.rm-stick{position:sticky!important;top:0;z-index:999}
`;
document.head.appendChild(css);

const box=document.createElement('div');
box.innerHTML=`<div class="rm-deco">
${lantern(6,20,'#7a1f3d',0)}${lantern(22,42,'#1f6b4a',.6)}${lantern(70,42,'#1f4a7a',.3)}${lantern(86,20,'#7a1f3d',.9)}
<span class="rm-s" style="right:47%;top:12px;font-size:46px">☪</span>
<span class="rm-s" style="right:36%;top:55px">★</span><span class="rm-s" style="right:60%;top:70px">✦</span></div>
<div class="rm-ban"><div>🌙 رمضان ١٤٤٨<h2 id="rmTitle">فاضل على رمضان</h2>جهّز طلبات الشهر الكريم من دلوقتي</div>
<div class="rm-time" id="rmTime"></div>
<a class="rm-btn" target="_blank" href="https://wa.me/${WA}?text=${encodeURIComponent('عايز أطلب طلبات رمضان')}">اطلب طلبات رمضان دلوقتي</a></div>
<div class="rm-feat">${[['✅','جودة عالية','وأسعار مناسبة'],['🫙','تعبئة طازجة','أول بأول'],['🚚','توصيل للبيت','لحد باب البيت'],['💵','ادفع كاش','لما الطلب يوصلك'],['🏷️','عروض مستمرة','تابع الجديد'],['🌿','من الطبيعة','أعشاب وتوابل وزيوت']]
.map(f=>`<div><i>${f[0]}</i><span><b>${f[1]}</b><small>${f[2]}</small></span></div>`).join('')}</div>`;

// مكان الزينة: بعد صورة "تسوق الآن"
let hero=[...document.querySelectorAll('a,button')].find(e=>e.textContent.includes('تسوق الآن'));
while(hero && hero.parentElement!==document.body && hero.parentElement.offsetHeight<innerHeight*1.2) hero=hero.parentElement;
hero ? hero.after(box) : document.body.prepend(box);

function tick(){
  let s=Math.floor((START-Date.now())/1000);
  if(s<=0){rmTitle.textContent='رمضان كريم 🌙';rmTime.innerHTML='';return;}
  const v=[[Math.floor(s/86400),'يوم'],[Math.floor(s/3600)%24,'ساعة'],[Math.floor(s/60)%60,'دقيقة'],[s%60,'ثانية']];
  rmTime.innerHTML=v.map(x=>`<div><b>${x[0].toLocaleString('ar-EG')}</b>${x[1]}</div>`).join('');
}
tick();setInterval(tick,1000);

// تثبيت شريط "نورت عطارة سلسبيل"
const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
let n;
while((n=w.nextNode())){
  if(n.textContent.includes('نورت') && !n.parentElement.closest('script,style')){
    let bar=n.parentElement;
    while(bar.parentElement!==document.body && bar.parentElement.offsetHeight<90) bar=bar.parentElement;
    document.body.prepend(bar);bar.classList.add('rm-stick');break;
  }
}
})();
