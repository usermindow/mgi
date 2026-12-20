(()=>{
 const key='mgi-theme'
 function apply(value){
  const theme=value==='blue'?'blue':'red'
  document.documentElement.dataset.theme=theme
  document.querySelectorAll('.theme-picker input').forEach(el=>el.checked=el.value===theme)
 }
 function restore(){try{apply(localStorage.getItem(key))}catch{apply('red')}}
 restore()
 document.addEventListener('DOMContentLoaded',restore)
 window.addEventListener('pageshow',restore)
 window.addEventListener('storage',e=>{if(e.key===key)restore()})
 document.addEventListener('change',e=>{
  if(!e.target.matches('.theme-picker input'))return
  apply(e.target.value)
  try{localStorage.setItem(key,e.target.value)}catch{}
 })
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&document.querySelector('.sidebar-opened')){
   document.querySelector('#sidebar__close-btn').click()
   document.querySelector('#sidebar-toggle').focus()
  }
 })
})()