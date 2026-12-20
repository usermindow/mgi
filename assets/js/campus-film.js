(()=>{
 const film=document.querySelector('.campus-film')
 const v=film.querySelector('video'), sound=film.querySelector('.film-audio'), play=film.querySelector('.film-play')
 let wanted=!matchMedia('(prefers-reduced-motion: reduce)').matches, visible=false
 function update(){
  play.textContent=v.paused?'▶':'Ⅱ'
  play.setAttribute('aria-label',v.paused?'Play campus video':'Pause campus video')
  sound.textContent=v.muted?'♫  Music on':'♫  Mute'
 }
 function sync(){
  if(wanted&&visible&&!document.hidden)v.play().catch(update)
  else v.pause()
 }
 play.onclick=()=>{wanted=v.paused;sync()}
 sound.onclick=()=>{v.muted=!v.muted;if(!v.muted){wanted=true;sync()}update()}
 v.onplay=v.onpause=v.onvolumechange=update
 v.onerror=()=>{film.querySelector('.film-buttons').hidden=true}
 document.addEventListener('visibilitychange',sync)
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(film)
 update()
})()
