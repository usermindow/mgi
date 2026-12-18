(() => {
const modal=document.querySelector('[data-enquiry-modal]');
if(!modal)return;
const close=modal.querySelector('[data-enquiry-close]');
let previous=null;
function open(){previous=document.activeElement;modal.hidden=false;document.body.classList.add('enquiry-open');modal.querySelector('input').focus();}
function dismiss(){modal.hidden=true;document.body.classList.remove('enquiry-open');if(previous)previous.focus();}
document.addEventListener('click',e=>{if(e.target.closest('[data-enquiry-open]'))open();if(e.target.closest('[data-enquiry-close]'))dismiss();});
modal.addEventListener('click',e=>{if(e.target===modal)dismiss();});
document.addEventListener('keydown',e=>{if(modal.hidden)return;if(e.key==='Escape'){dismiss();return;}if(e.key==='Tab'){const items=[...modal.querySelectorAll('button:not([disabled]),input:not([disabled]),select:not([disabled])')];if(!items.length)return;const first=items[0],last=items[items.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}});
})();