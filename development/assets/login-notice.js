export function initLoginNotice(){
 const controls=document.querySelectorAll('.future-login');
 if(!controls.length)return;
 const dialog=document.createElement('dialog');
 dialog.id='login-notice';dialog.setAttribute('aria-labelledby','login-notice-title');
 dialog.innerHTML='<form method="dialog"><button class="dialog-close" autofocus>閉じる</button></form><p>MY FAMILY OFFICE</p><h2 id="login-notice-title">現在準備中です</h2>';
 document.body.append(dialog);
 for(const control of controls){
  control.setAttribute('role','button');control.tabIndex=0;
  control.setAttribute('aria-haspopup','dialog');control.setAttribute('aria-controls',dialog.id);
  control.addEventListener('click',()=>dialog.showModal());
  control.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();dialog.showModal();}});
 }
}
