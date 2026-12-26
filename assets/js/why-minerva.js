(()=>{
 const galleries={'programme-2.html':"<figure><video controls playsinline preload=\"none\" aria-label=\"Inside the Fine Arts studio, silent video\" poster=\"assets/media/fine-arts-studio.jpg\" src=\"assets/media/minerva-dehradun-fine-arts-studio.mp4\"></video><figcaption><small>0:40 &nbsp; / &nbsp; Silent film</small><h3>Inside the Fine Arts studio</h3><p>Watch a student add fine details to a portrait, surrounded by paintings on the studio wall.</p></figcaption></figure><figure><video controls playsinline preload=\"none\" aria-label=\"A tree across the corridor, silent video\" poster=\"assets/media/fine-arts-mural.jpg\" src=\"assets/media/minerva-dehradun-fine-arts-mural-painting.mp4\"></video>\n<figcaption><small>0:42 &nbsp; / &nbsp; Silent film</small><h3>A tree across the corridor</h3><p>Follow the branches to spot painted flowers, patterns and hanging ornaments.</p></figcaption></figure><figure><video controls playsinline preload=\"none\" aria-label=\"A figure in the hive, silent video\" poster=\"assets/media/fine-arts-bee.jpg\" src=\"assets/media/minerva-dehradun-fine-arts-bee-artwork.mp4\"></video>\n<figcaption><small>0:27 &nbsp; / &nbsp; Silent film</small><h3>A figure in the hive</h3><p>Watch the view widen from a swirl of colour to reveal wings, stripes and a honeycomb backdrop.</p></figcaption></figure>"}
 galleries['programme-1.html']=`<figure>
 <video controls playsinline preload="none" aria-label="At the pattern table at Minerva, Dehradun" poster="assets/media/minerva-dehradun-fashion-design-pattern-cutting.jpg" src="assets/media/minerva-dehradun-fashion-design-pattern-cutting.mp4"></video>
 <figcaption><small>0:51 &nbsp; / &nbsp; Fashion Designing</small><h3>At the pattern table</h3><p>See how paper patterns are laid out on fabric in the Minerva fashion studio.</p></figcaption>
</figure>
<figure>
 <video controls playsinline preload="none" aria-label="At the sewing machine at Minerva, Dehradun" poster="assets/media/minerva-dehradun-fashion-design-sewing-machine.jpg" src="assets/media/minerva-dehradun-fashion-design-sewing-machine.mp4"></video>
 <figcaption><small>0:28 &nbsp; / &nbsp; Fashion Designing</small><h3>At the sewing machine</h3><p>Join a Fashion Designing student at her workstation with a floral print ready to stitch.</p></figcaption>
</figure>
<figure>
  <video controls playsinline preload="none" aria-label="Fashion Design runway show at Minerva, Dehradun" poster="assets/media/minerva-dehradun-fashion-design-runway-show.jpg" src="assets/media/minerva-dehradun-fashion-design-runway-show.mp4"></video>
  <figcaption><small>0:14 &nbsp; / &nbsp; Fashion Designing</small>
   <h3>On the Minerva runway</h3>
   <p>Watch how the red butterflies on a flowing white dress move with each step down the runway.</p>
   <a href="programme-1.html#fashion-runway">Explore the runway gallery →</a>
  </figcaption>
 </figure>`
 const section=document.getElementById('why-minerva')
 const picker=section.querySelector('select'), grid=section.querySelector('.art-films'), soon=section.querySelector('.film-soon')
 const buttons=section.querySelectorAll('[data-film]')
 function show(course){
  picker.value=course
  buttons.forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.film===course)))
  grid.querySelectorAll('video').forEach(v=>v.pause())
  grid.innerHTML=galleries[course]||''
  grid.hidden=!galleries[course]
  soon.hidden=!grid.hidden
  soon.querySelector('p').textContent=picker.selectedOptions[0].text
  soon.querySelector('a').href=course
 }
 buttons.forEach(btn=>btn.onclick=()=>show(btn.dataset.film))
 picker.onchange=()=>show(picker.value)
 grid.addEventListener('play',e=>grid.querySelectorAll('video').forEach(v=>{if(v!==e.target)v.pause()}),true)
 show(picker.value)
})()