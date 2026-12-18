(() => {
const modal=document.querySelector('[data-enquiry-modal]');
const drawer=document.querySelector('[data-enquiry-drawer]');
let previous=null,active=null;
function open(panel){previous=document.activeElement;active=panel;panel.hidden=false;document.body.classList.add('enquiry-open');panel.querySelector('input').focus();}
function dismiss(){if(!active)return;active.hidden=true;active=null;document.body.classList.remove('enquiry-open');if(previous)previous.focus();}
document.addEventListener('click',e=>{
 if(e.target.closest('[data-enquiry-drawer-open]'))open(drawer);
 else if(e.target.closest('[data-enquiry-open]'))open(modal);
 else if(e.target.closest('[data-enquiry-close],[data-drawer-close]'))dismiss();
});
for(const panel of [modal,drawer])if(panel)panel.addEventListener('click',e=>{if(e.target===panel)dismiss();});
document.addEventListener('keydown',e=>{
 if(!active)return;
 if(e.key==='Escape'){dismiss();return;}
 if(e.key==='Tab'){
  const items=[...active.querySelectorAll('button:not([disabled]),input:not([disabled]),select:not([disabled])')];
  if(!items.length)return;const first=items[0],last=items[items.length-1];
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
  else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
 }
});
})();