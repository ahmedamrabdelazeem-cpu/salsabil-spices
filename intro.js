(function(){
if(window.top!==window || sessionStorage.getItem('introSeen')) return;
const music=new Audio('intro.mp3'); music.preload='auto';

const css=document.createElement('style');
css.textContent=`
#intro{position:fixed;inset:0;z-index:100000;overflow:hidden;direction:rtl;text-align:center;color:#fff}
#intro .door{position:absolute;top:0;bottom:0;width:50.5%;background:radial-gradient(circle,#f4c65a22 2px,transparent 3px) 0 0/34px 34px,linear-gradient(160deg,#4a0f24,#1b040c);transition:transform 1.1s cubic-bezier(.7,0,.2,1)}
#intro .l{left:0;border-right:3px solid #f4c65a}
#intro .r{right:0;border-left:3px solid #f4c65a}
#intro.open .l{transform:translateX(-101%)}
#intro.open .r{transform:translateX(101%)}
#intro canvas{position:absolute;inset:0;width:100%;height:100%}
#intro .mid{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;transition:.5s}
#intro.open .mid,#intro.open canvas{opacity:0;transform:scale(1.4)}
#intro .ring{width:200px;height:200px;border-radius:50%;padding:6px;position:relative;animation:pop 1s .3s cubic-bezier(.2,1.6,.4,1) both}
#intro .ring:before{content:'';position:absolute;inset:0;border-radius:50%;background:conic-gradient(#f4c65a,#7a1f3d,#fff3c4,#7a1f3d,#f4c65a);animation:spin 2s linear infinite;box-shadow:0 0 45px #f4c65a99}
#intro img{position:relative;width:100%;height:100%;border-radius:50%;object-fit:cover;background:#fff}
#intro h1{margin:0;font-size:36px;color:transparent;background:linear-gradient(100deg,#c9a23a 30%,#fff 50%,#c9a23a 70%) 0 0/200%;-webkit-background-clip:text;background-clip:text;animation:up .8s 1.1s both,shine 1.6s 1.6s linear infinite}
#intro p{margin:0;font-size:18px;animation:up .8s 1.6s both}
#intro .f{position:absolute;top:-5px;font-size:52px;transform-origin:top center;filter:drop-shadow(0 0 14px #ffd978);animation:swing 1.6s ease-in-out infinite alternate}
#intro .go{background:#f4c65a;color:#3a0b1b;border:0;border-radius:40px;padding:16px 40px;font:inherit;font-size:20px;font-weight:800;animation:pop .6s both}
#intro:not(.playing) .f,#intro:not(.playing) h1,#intro:not(.playing) p,#intro:not(.playing) .skip,#intro.playing .go{display:none}
#intro .skip{position:absolute;bottom:36px;left:50%;transform:translateX(-50%);background:none;border:1px solid #f4c65a;color:#f4c65a;border-radius:20px;padding:8px 24px;font:inherit}
@keyframes pop{from{opacity:0;transform:scale(0) rotate(-180deg)}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes up{from{opacity:0;transform:translateY(40px)}}
@keyframes shine{to{background-position:-200% 0}}
@keyframes swing{from{transform:rotate(-13deg)}to{transform:rotate(13deg)}}
`;
document.head.appendChild(css);

const d=document.createElement('div');
d.id='intro';
d.innerHTML=`<div class="door l"></div><div class="door r"></div><canvas></canvas>
<div class="mid"><span class="f" style="right:8%">🏮</span><span class="f" style="left:8%">🏮</span>
<div class="ring"><img src="icon-192.png" alt=""></div>
<h1>عطارة سلسبيل</h1><p>🌙 نورتنا.. ورمضان كريم مقدمًا</p><small class="hint" hidden>🔊 المس الشاشة لتشغيل الصوت</small></div>
<button type="button" class="skip">تخطي</button>`;
document.body.appendChild(d);

const c=d.querySelector('canvas'),x=c.getContext('2d');
const W=c.width=innerWidth,H=c.height=innerHeight;
const stars=Array.from({length:70},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2+.5,p:Math.random()*6}));
const colors=['#f4c65a','#d9541e','#c22b2b','#7fa33a','#fff3c4'];
let bits=[],on=true;
const burst=()=>{bits=Array.from({length:180},()=>{const a=Math.random()*6.28,s=Math.random()*9+2;
  return{x:W/2,y:H/2-50,vx:Math.cos(a)*s,vy:Math.sin(a)*s,r:Math.random()*4+1,c:colors[Math.random()*5|0]};});};
(function draw(t){
  if(!on) return;
  x.clearRect(0,0,W,H);
  stars.forEach(s=>{x.globalAlpha=.4+.6*Math.abs(Math.sin((t||0)/500+s.p));x.fillStyle='#fff3c4';x.beginPath();x.arc(s.x,s.y,s.r,0,7);x.fill();});
  x.globalAlpha=1;
  bits.forEach(b=>{b.x+=b.vx;b.y+=b.vy;b.vx*=.97;b.vy=b.vy*.97+.12;x.fillStyle=b.c;x.beginPath();x.arc(b.x,b.y,b.r,0,7);x.fill();});
  requestAnimationFrame(draw);
})();

let done=false;
const close=()=>{if(done)return;done=true;d.classList.add('open');d.querySelector('.skip').remove();
  setTimeout(()=>{on=false;d.remove();},1100);};
// الانترو والأغنية يبدأوا على طول. لو المتصفح منع الصوت، أول لمسة تشغله من نفس اللحظة
sessionStorage.setItem('introSeen','1');
d.classList.add('playing');
const start=Date.now();
setTimeout(burst,800); setTimeout(burst,3600);
const timer=setTimeout(close,5900);
music.play().catch(()=>{
  const hint=d.querySelector('.hint'); hint.hidden=false;
  d.addEventListener('pointerup',(e)=>{
    if(done || e.target.classList.contains('skip')) return;
    music.currentTime=(Date.now()-start)/1000;
    music.play().then(()=>{hint.hidden=true;}).catch(()=>{});
  });
});
d.querySelector('.skip').onclick=()=>{ clearTimeout(timer); music.pause(); close(); };
})();
