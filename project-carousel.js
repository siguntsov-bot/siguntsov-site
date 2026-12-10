(() => {
 const copy={uk:{gallery:'Галерея проєкту',previous:'Попереднє',next:'Наступне'},en:{gallery:'Project gallery',previous:'Previous',next:'Next'},fr:{gallery:'Galerie du projet',previous:'Précédente',next:'Suivante'}}[document.documentElement.lang]||{gallery:'Project gallery',previous:'Previous',next:'Next'};
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 document.querySelectorAll('.study-panels').forEach(track=>{
  const context=track.closest('.project-study')?.querySelector('.study-context');
  context?.querySelectorAll(':scope > .project-image').forEach(image=>track.append(image));
  if(context)context.classList.add('gallery-text-context');
 });
 document.querySelectorAll('.project-gallery,.study-panels,.veselka-photo-track').forEach((track,number)=>{
  const slides=[...track.children].filter(el=>el.tagName==='FIGURE');if(!slides.length)return;
  const section=document.createElement('section');section.className='project-carousel';section.setAttribute('aria-label',copy.gallery);section.setAttribute('aria-roledescription','carousel');
  track.before(section);section.append(track);track.classList.add('project-carousel-track');track.tabIndex=0;track.id=track.id||`project-gallery-${number+1}`;track.setAttribute('aria-label',copy.gallery);
  track.dataset.gallery='sequence';track.dataset.title=document.querySelector('main h1')?.textContent||copy.gallery;
  slides.forEach((slide,i)=>{slide.classList.add('project-carousel-slide');slide.setAttribute('role','group');slide.setAttribute('aria-label',`${i+1} / ${slides.length}`);slide.querySelector('img')?.setAttribute('draggable','false');slide.querySelectorAll('figcaption > span').forEach(el=>{if(/^\s*\d+\s*\/\s*\d+\s*$/.test(el.textContent))el.hidden=true;});});
  const bar=document.createElement('div');bar.className='project-gallery-toolbar';
  const label=document.createElement('span');label.textContent=copy.gallery;
  const controls=document.createElement('div');controls.className='project-gallery-controls';
  const count=document.createElement('span');count.setAttribute('role','status');count.setAttribute('aria-live','polite');count.setAttribute('aria-atomic','true');
  const prev=document.createElement('button');const next=document.createElement('button');
  for(const button of [prev,next]){button.type='button';button.setAttribute('aria-controls',track.id);}
  prev.textContent='←';next.textContent='→';prev.setAttribute('aria-label',copy.previous);next.setAttribute('aria-label',copy.next);prev.className='project-gallery-prev';next.className='project-gallery-next';
  if(slides.length>1)controls.append(prev,count,next);else controls.append(count);bar.append(label,controls);section.prepend(bar);
  let current=0,frame=0;
  const leftOf=i=>slides[i].getBoundingClientRect().left-track.getBoundingClientRect().left+track.scrollLeft;
  function update(){current=slides.reduce((best,slide,i)=>Math.abs(leftOf(i)-track.scrollLeft)<Math.abs(leftOf(best)-track.scrollLeft)?i:best,0);count.textContent=`${current+1} / ${slides.length}`;prev.disabled=current===0;next.disabled=current===slides.length-1;}
  function go(i,instant=false){track.scrollTo({left:leftOf(Math.max(0,Math.min(slides.length-1,i))),behavior:instant||reduce.matches?'instant':'smooth'});}
  prev.addEventListener('click',()=>go(current-1));next.addEventListener('click',()=>go(current+1));
  track.addEventListener('scroll',()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(update);},{passive:true});
  track.addEventListener('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey)return;const targets={ArrowLeft:current-1,ArrowRight:current+1,Home:0,End:slides.length-1};if(!(e.key in targets))return;e.preventDefault();go(targets[e.key]);});
  track.addEventListener('focusin',e=>{const index=slides.indexOf(e.target.closest('.project-carousel-slide'));if(index>=0)go(index);});
  function sizeFrame(){const image=slides[0].querySelector('img');if(!image)return;const width=image.naturalWidth||Number(image.getAttribute('width'));const height=image.naturalHeight||Number(image.getAttribute('height'));if(!width||!height)return;const mobile=matchMedia('(max-width:850px)').matches;const cap=Math.min(mobile?560:760,Math.max(mobile?280:320,innerHeight*(mobile?.57:.66)));track.style.setProperty('--gallery-frame-height',Math.min(cap,Math.max(180,slides[0].clientWidth*height/width))+'px');}
  slides[0].querySelector('img')?.addEventListener('load',sizeFrame,{once:true});
  const observer=new ResizeObserver(()=>{sizeFrame();go(current,true);update();});observer.observe(track);sizeFrame();update();
 });
})();
