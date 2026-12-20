(()=>{
 const film=document.querySelector('.campus-film')
 const v=film.querySelector('video'), sound=film.querySelector('.film-audio'), play=film.querySelector('.film-play')
 let wanted=!matchMedia('(prefers-reduced-motion: reduce)').matches, visible=false
 function update(){
  play.textContent=v.paused?'▶':'Ⅱ'
  play.setAttribute('aria-label',v.paused?'Play campus video':'Pause campus video')
  sound.setAttribute('aria-label',v.muted?'Unmute campus video':'Mute campus video')
  sound.querySelector('path:last-child').setAttribute('d',v.muted?'M16 9l6 6m0-6-6 6':'M16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14')
 }
 function sync(){
  if(wanted&&visible&&!document.hidden)v.play().catch(update)
  else v.pause()
 }
 play.onclick=()=>{wanted=v.paused;sync()}
 sound.onclick=()=>{v.muted=!v.muted;update()}
 v.onplay=v.onpause=v.onvolumechange=update
 v.onerror=()=>{film.querySelector('.film-buttons').hidden=true}
 document.addEventListener('visibilitychange',sync)
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(film)
 update()
})()
