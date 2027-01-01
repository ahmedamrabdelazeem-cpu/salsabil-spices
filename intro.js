(function(){
if(window.top!==window || sessionStorage.getItem('introSeen')) return;
const music=new Audio('intro.mp3'); music.preload='auto';
const css=document.createElement('style');
css.textContent=`
#intro{position:fixed;inset:0;z-index:100000;overflow:hidden;direction:rtl;text-align:center;color:#fff;background:radial-gradient(circle at 50% 38%,#6b2347,#23092c 45%,#07030f);transition:clip-path 1.1s cubic-bezier(.7,0,.2,1),opacity 1.1s;clip-path:circle(150% at 50% 38%)}
#intro.open{clip-path:circle(0 at 50% 38%);opacity:.3}
#intro canvas{position:absolute;inset:0;width:100%;height:100%}
#intro .lan{position:absolute;top:0;transform-origin:50% 0;animation:drop .8s cubic-bezier(.3,1.5,.5,1) both,sway 2.6s 1.2s ease-in-out infinite alternate}
#intro .flags{position:absolute;top:0;left:0;width:100%;height:90px;animation:drop .9s both}
#intro .txt{position:absolute;left:0;right:0;top:calc(38% + min(120px,15vh) + 16px);padding:0 16px}
#intro h1{margin:0;font-size:38px;color:#f7d674;text-shadow:0 0 22px #f4b94a88;animation:up .5s 1.1s both}
#intro p{margin:10px 0;font-size:18px;animation:up .5s 1.3s both}
#intro .gun{position:absolute;bottom:18px;left:2%;width:170px;animation:roll .6s ease-out both}
#intro .barrel{animation:kick .5s .7s,kick .5s 2.1s}
#intro .skip{position:absolute;bottom:30px;right:20px;background:#0006;border:1px solid #f4c65a;color:#f4c65a;border-radius:20px;padding:8px 24px;font:inherit}
@keyframes drop{from{transform:translateY(-110%)}}
@keyframes sway{from{transform:rotate(0)}to{transform:rotate(6deg)}}
@keyframes up{from{opacity:0;transform:translateY(30px)}}
@keyframes roll{from{transform:translateX(-140%)}}
@keyframes kick{25%{transform:translate(-16px,8px)}}
`;
document.head.appendChild(css);

// فانوس نحاس بزجاج ملون
const lantern=(i,glass,h,pos,w)=>`<svg class="lan" style="${pos};width:${w}px;animation-delay:${i*.15}s,${1.2+i*.3}s" viewBox="0 0 80 ${h+150}">
<defs><linearGradient id="br${i}"><stop stop-color="#5a3a0c"/><stop offset=".35" stop-color="#ffe9a3"/><stop offset=".65" stop-color="#b5822a"/><stop offset="1" stop-color="#4a2e08"/></linearGradient>
<radialGradient id="gl${i}"><stop stop-color="#fffbe0"/><stop offset=".35" stop-color="#ffc34d"/><stop offset="1" stop-color="${glass}"/></radialGradient></defs>
<path d="M40 0V${h}" stroke="#c99a3b" stroke-width="3" stroke-dasharray="6 2"/>
<g transform="translate(0 ${h})" stroke="url(#br${i})" stroke-width="2.5"><circle cx="40" cy="7" r="6" fill="none"/>
<path d="M40 13C40 24 18 26 16 42H64C62 26 40 24 40 13Z" fill="url(#br${i})"/><rect x="12" y="42" width="56" height="8" rx="2" fill="url(#br${i})"/>
<path d="M16 50L7 76L20 116H60L73 76L64 50Z" fill="url(#gl${i})"/><path fill="none" d="M30 50L25 76L32 116M50 50L55 76L48 116M7 76H73M25 76Q40 52 55 76Q40 102 25 76"/>
<path d="M16 116H64L56 130H24Z" fill="url(#br${i})"/><path d="M28 130L40 148L52 130Z" fill="url(#br${i})"/></g></svg>`;
// زينة ورق خيامية
const flags=`<svg class="flags" viewBox="0 0 400 90" preserveAspectRatio="none"><path d="M0 4Q100 55 200 14T400 4" fill="none" stroke="#e8c77a"/>${Array.from({length:19},(_,k)=>{const t=(k%10)/10+.05,left=k<10,y=left?4*(1-t)**2+110*t*(1-t)+14*t*t:14*(1-t)**2-54*t*(1-t)+4*t*t,X=(left?0:200)+200*t;return `<path d="M${X-9} ${y}h18l-9 24z" fill="${['#c22b2b','#1f7a8c','#f2b63d','#3f7d3a'][k%4]}"/>`;}).join('')}</svg>`;
const wheel=(cx)=>`<g transform="translate(${cx} 98)"><circle r="27" fill="none" stroke="#8a5528" stroke-width="8"/><circle r="31" fill="none" stroke="#2b2b30" stroke-width="3"/><path d="M-26 0H26M0-26V26M-18-18L18 18M-18 18L18-18" stroke="#a96c34" stroke-width="4"/><circle r="7" fill="#d9a441"/></g>`;
const gun=`<svg class="gun" viewBox="0 0 190 135"><defs><linearGradient id="iron" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#9a9aa6"/><stop offset=".4" stop-color="#3b3b45"/><stop offset="1" stop-color="#101015"/></linearGradient></defs>
<g class="barrel"><g transform="rotate(-28 75 80)"><path d="M30 62Q20 78 30 96L165 88V70Z" fill="url(#iron)"/><rect x="160" y="66" width="16" height="26" rx="3" fill="url(#iron)"/><path d="M60 63V95M120 67V92" stroke="#d9a441" stroke-width="6"/></g></g>
<path d="M25 82H130L112 108H35Z" fill="#6e3f1d"/>${wheel(55)}${wheel(108)}</svg>`;

const d=document.createElement('div');
d.id='intro';
d.innerHTML=`<canvas></canvas>${flags}${lantern(0,'#a3122f',70,'left:3%',66)}${lantern(1,'#0f6e6a',20,'left:23%',46)}${lantern(2,'#5b2d8c',35,'right:23%',46)}${lantern(3,'#a3122f',90,'right:3%',66)}
<div class="txt"><h1>عطارة سلسبيل</h1><p>🌙 نورتنا.. ورمضان كريم مقدمًا</p><small class="hint" hidden>🔊 المس الشاشة لتشغيل الصوت</small></div>${gun}
<button type="button" class="skip">تخطي</button>`;
document.body.appendChild(d);

const c=d.querySelector('canvas'),x=c.getContext('2d');
const W=c.width=innerWidth,H=c.height=innerHeight,cx=W/2,cy=H*.38;
const stars=Array.from({length:90},()=>[Math.random()*W,Math.random()*H,Math.random()*1.5+.3,Math.random()*6]);
// خطوط اللوجو نفسها بتدخل في بعض
const logo=new Image(); let glow=null,parts=[],whole=null,on=true,t0=0;
const LH=Math.min(240,H*.3),LW=LH*125/180,LX=cx-LW/2,LY=cy-LH/2;
logo.onload=()=>{
  const w=logo.naturalWidth,h=logo.naturalHeight;
  const cv=()=>{const o=document.createElement('canvas');o.width=w;o.height=h;return o;};
  whole=cv(); const g=whole.getContext('2d'); g.drawImage(logo,0,0);
  let src; try{src=g.getImageData(0,0,w,h);}catch(e){return;}
  // كل خط متصل = قطعة لوحده
  const lab=new Int16Array(w*h),near=(i,fn)=>{const X=i%w,Y=i/w|0;for(let dy=-1;dy<2;dy++)for(let dx=-1;dx<2;dx++){const u=X+dx,v=Y+dy;if(u>=0&&v>=0&&u<w&&v<h)fn(v*w+u);}};
  let n=0,edge=[];
  for(let i=0;i<w*h;i++){ if(lab[i]||src.data[i*4+3]<=80) continue; lab[i]=++n; const q=[i];
    while(q.length){const k=q.pop();near(k,m=>{if(!lab[m]&&src.data[m*4+3]>80){lab[m]=n;q.push(m);}});} }
  for(let r=0;r<2;r++){const old=lab.slice();for(let i=0;i<w*h;i++) if(!old[i]&&src.data[i*4+3]) near(i,m=>{if(old[m])lab[i]=old[m];});}
  for(let l=1;l<=n;l++){
    const o=cv(),og=o.getContext('2d'),im=og.createImageData(w,h); let sx=0,sy=0,c=0;
    for(let i=0;i<w*h;i++) if(lab[i]===l){for(let k=0;k<4;k++)im.data[i*4+k]=src.data[i*4+k];sx+=i%w;sy+=i/w|0;c++;}
    og.putImageData(im,0,0);
    const ang=l*2.4; parts.push({o,mx:(sx/c/w-.5)*LW,my:(sy/c/h-.5)*LH,ang,size:c});
  }
  parts.sort((p,q)=>q.size-p.size); parts.forEach((p,i)=>p.d=.05+i*.02);
};
logo.src='img-70abcd31.png';
const drawLogo=(s)=>{
  if(!whole) return;
  if(s>1.35||!parts.length){ x.save(); x.globalAlpha=parts.length?1:Math.min(1,s/2); if(!glow){glow=document.createElement('canvas');glow.width=LW+60;glow.height=LH+60;const q=glow.getContext('2d');q.shadowColor='#f4c65a';q.shadowBlur=22;q.drawImage(whole,30,30,LW,LH);} x.drawImage(glow,LX-30,LY-30); x.restore(); return; }
  parts.forEach(p=>{
    // أثر ورا كل خط وهو داخل
    for(let g=2;g>=0;g--){
      const k=Math.min(1,Math.max(0,(s-p.d-g*.03)/.7)); if(!k) continue;
      const r=1-(1-k)**3,far=(1-r)*W*.8,turn=p.ang+(1-r)*3;
      x.save(); x.globalAlpha=g?.12*(1-r):Math.min(1,k*2);
      x.translate(cx+p.mx+Math.cos(turn)*far,cy+p.my+Math.sin(turn)*far); x.rotate((1-r)*(p.ang%2?3:-3)); x.scale(1+(1-r),1+(1-r));
      x.drawImage(p.o,-LW/2-p.mx,-LH/2-p.my,LW,LH); x.restore();
    }
  });
};
let sparks=[],smoke=[];
const fire=()=>{
  const g=d.querySelector('.gun').getBoundingClientRect(),mx=g.right-12,my=g.top+14;
  for(let i=0;i<9;i++) smoke.push({x:mx,y:my,vx:Math.random()*4,vy:-Math.random()*3,r:8+Math.random()*10,a:.6});
  const bx=W*(.35+Math.random()*.3),by=H*.2;
  for(let i=0;i<70;i++){const a=Math.random()*6.28,s=Math.random()*7+1,m=i<20;
    sparks.push({x:m?mx:bx,y:m?my:by,vx:m?Math.random()*11:Math.cos(a)*s,vy:m?-Math.random()*11:Math.sin(a)*s,a:1,c:['#ffe08a','#ff8a2a','#fff','#ff4d5e'][i%4]});}
  navigator.userActivation?.hasBeenActive && navigator.vibrate?.(80);
};
const draw=(t)=>{
  if(!on) return; t0=t0||t; const s=(t-t0)/1000;
  x.clearRect(0,0,W,H);
  stars.forEach(([a,b,r,p])=>{x.globalAlpha=.3+.7*Math.abs(Math.sin(t/600+p));x.fillStyle='#fff3c4';x.fillRect(a,b,r,r);});
  x.globalAlpha=1;
  drawLogo(s);
  smoke.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.r+=.7;p.a*=.96;x.fillStyle=`rgba(210,200,210,${p.a*.4})`;x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill();});
  sparks.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vx*=.97;p.vy=p.vy*.97+.1;p.a-=.012;if(p.a>0){x.globalAlpha=p.a;x.strokeStyle=p.c;x.lineWidth=2;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(p.x-p.vx*4,p.y-p.vy*4);x.stroke();}});
  x.globalAlpha=1; requestAnimationFrame(draw);
};
requestAnimationFrame(draw);

let done=false;
const timers=[setTimeout(fire,700),setTimeout(fire,2100)];
const close=()=>{if(done)return;done=true;timers.forEach(clearTimeout);d.classList.add('open');d.querySelector('.skip').remove();setTimeout(()=>{on=false;d.remove();},1100);};
sessionStorage.setItem('introSeen','1');
const start=Date.now(); timers.push(setTimeout(close,3800));
music.play().catch(()=>{
  const hint=d.querySelector('.hint'); hint.hidden=false;
  d.addEventListener('pointerup',(e)=>{
    if(done || e.target.classList.contains('skip')) return;
    music.currentTime=(Date.now()-start)/1000;
    music.play().then(()=>{hint.hidden=true;}).catch(()=>{});
  });
});
d.querySelector('.skip').onclick=()=>{ music.pause(); close(); };
})();
