(() => {
 const root = document.querySelector('.spotlight');
 if (!root) return;
 const slides = [...root.querySelectorAll('article')];
 const links = [...root.querySelectorAll('.spot-links button')];
 const play = root.querySelector('.spot-play');
 const reduced = matchMedia('(prefers-reduced-motion: reduce)');
 let visible = false, index = 0, paused = reduced.matches, timer, start;
 function schedule(){
   clearInterval(timer);
   play.textContent = paused ? '▶' : 'Ⅱ';
   play.setAttribute('aria-label',paused ? 'Play slides' : 'Pause slides');
   if (visible && !paused && !document.hidden) timer = setInterval(()=>show(index+1,false),6000);
 }
 function show(n,manual=true){
   index=(n+slides.length)%slides.length;
   slides.forEach((slide,i)=>{
     slide.classList.toggle('is-current',i===index);
     slide.inert=i!==index;
     slide.setAttribute('aria-hidden',String(i!==index));
     links[i].setAttribute('aria-pressed',String(i===index));
   });
   if(manual){paused=true;schedule();}
 }
 links.forEach((button,i)=>button.onclick=()=>show(i));
 root.querySelector('.spot-prev').onclick=()=>show(index-1);
 root.querySelector('.spot-next').onclick=()=>show(index+1);
 play.onclick=()=>{paused=!paused;schedule();};
 root.addEventListener('focusin',e=>{if(e.target.closest('article')){paused=true;schedule();}});
 root.addEventListener('keydown',e=>{
   if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
   e.preventDefault();show(index+(e.key==='ArrowLeft'?-1:1));links[index].focus();
 });
 root.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null;},{passive:true});
 root.addEventListener('touchend',e=>{
   if(!start)return;
   const end=e.changedTouches[0],dx=end.clientX-start.clientX;
   if(Math.abs(dx)>50 && Math.abs(dx)>Math.abs(end.clientY-start.clientY))show(index+(dx<0?1:-1));
   start=null;
 });
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()}).observe(root);
 document.addEventListener('visibilitychange',schedule);
 reduced.addEventListener('change',()=>{paused=reduced.matches;schedule();});
 schedule();
})();
