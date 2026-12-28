(function(){
if(sessionStorage.getItem('introSeen')) return;
sessionStorage.setItem('introSeen','1');

const css=document.createElement('style');
css.textContent=`
#intro{position:fixed;inset:0;z-index:100000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;direction:rtl;text-align:center;background:radial-gradient(circle,#7a1f3d,#2a0813);color:#fff;transition:opacity .6s}
#intro img{width:180px;height:180px;border-radius:50%;border:3px solid #f4c65a;background:#fff;object-fit:contain;animation:inZoom 1s ease both}
#intro h1{margin:0;color:#f4c65a;font-size:30px;animation:inUp .8s .7s ease both}
#intro p{margin:0;animation:inUp .8s 1.2s ease both}
#intro span{position:absolute;top:8%;font-size:46px;transform-origin:top;animation:inSwing 1.5s ease-in-out infinite alternate}
#intro button{position:absolute;bottom:40px;background:none;border:1px solid #f4c65a;color:#f4c65a;border-radius:20px;padding:8px 22px;font:inherit}
@keyframes inZoom{from{opacity:0;transform:scale(.3) rotate(-20deg)}to{opacity:1;transform:none}}
@keyframes inUp{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:none}}
@keyframes inSwing{from{transform:rotate(-10deg)}to{transform:rotate(10deg)}}
`;
document.head.appendChild(css);

const d=document.createElement('div');
d.id='intro';
d.innerHTML=`<span style="right:12%">🏮</span><span style="left:12%">🏮</span>
<img src="icon-512.png" alt="عطارة سلسبيل">
<h1>نورت عطارة سلسبيل</h1>
<p>🌙 عطارة وتوابل لحد باب البيت</p>
<button type="button">تخطي</button>`;
document.body.appendChild(d);

const close=()=>{d.style.opacity='0';setTimeout(()=>d.remove(),600);};
d.querySelector('button').onclick=close;
setTimeout(close,3200);
})();
