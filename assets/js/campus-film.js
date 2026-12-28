(()=>{
 const film=document.querySelector('.campus-film')
 const v=film.querySelector('video'), sound=film.querySelector('.film-audio'), play=film.querySelector('.film-play')
 let wanted=!matchMedia('(prefers-reduced-motion: reduce)').matches, visible=false
 function update(){
  play.textContent=v.paused?'\u25B6':'\u23F8'
  play.setAttribute('aria-label',v.paused?'Play campus video':'Pause campus video')
  sound.setAttribute('aria-label',v.muted?'Unmute campus video':'Mute campus video')
  sound.querySelector('path:last-child').setAttribute('d',v.muted?'M16 9l6 6m0-6-6 6':'M16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14')
 }
 let pendingSound=false, manualMute=false
 try{manualMute=sessionStorage.getItem('campus-muted')==='yes'}catch{}
 v.muted=manualMute
 async function sync(){
  if(!wanted||!visible||document.hidden){v.pause();return}
  try{await v.play()}
  catch(error){
   if(error.name==='NotAllowedError'&&!v.muted&&wanted&&visible&&!document.hidden){
    v.muted=true
    pendingSound=!manualMute
    try{await v.play()}catch{update()}
   }
   update()
  }
 }
 film.addEventListener('click',e=>{
  if(!pendingSound||manualMute||e.target.closest('a,button'))return
  pendingSound=false
  v.muted=false
  sync()
 })
 play.onclick=()=>{
  wanted=v.paused
  if(wanted&&pendingSound){pendingSound=false;v.muted=false}
  sync()
 }
 sound.onclick=()=>{
  pendingSound=false
  manualMute=v.muted=!v.muted
  try{sessionStorage.setItem('campus-muted',manualMute?'yes':'no')}catch{}
  if(!manualMute&&wanted)sync()
  update()
 }
 v.onplay=v.onpause=v.onvolumechange=update
 v.onerror=()=>{film.querySelector('.film-buttons').hidden=true}
 document.addEventListener('visibilitychange',sync)
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(film)
 update()
})()
