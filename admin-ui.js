(function(){
const css=document.createElement('style');
css.textContent=`
#admIcon{position:fixed;left:12px;top:110px;z-index:9998;width:46px;height:46px;border-radius:50%;background:#7a1f3d;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 10px #0005}
.adm-login{position:fixed;inset:0;z-index:9999;overflow:auto;box-sizing:border-box;margin:0!important;max-width:none!important;padding:60px 28px!important;background:#20201c!important;color:#eee!important;direction:rtl;text-align:center}
.adm-login *{color:#eee}
.adm-login input,.adm-login button{display:block;box-sizing:border-box;width:100%;max-width:420px;margin:14px auto!important;padding:16px!important;border-radius:30px!important;font:inherit}
.adm-login input{background:#1b1b18!important;border:1px solid #555!important;text-align:right}
.adm-login button{background:#7a1f3d!important;border:0!important}
`;
document.head.appendChild(css);

if(!location.pathname.endsWith('admin.html')){
  const a=document.createElement('a');
  a.id='admIcon';a.href='admin.html';a.title='إدارة المتجر';
  a.innerHTML='<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l2-5h14l2 5M3 9c0 3 4.5 3 4.5 0 0 3 4.5 3 4.5 0 0 3 4.5 3 4.5 0 0 3 4.5 3 4.5 0M5 12v8h14v-8M10 20v-5h4v5"/></svg>';
  document.body.appendChild(a);
  return;
}

const pass=document.querySelector('input[type=password]');
let box=pass&&pass.parentElement;
while(box&&box!==document.body&&!box.querySelector('input[type=email]')) box=box.parentElement;
if(box&&box!==document.body) box.classList.add('adm-login');
})();
