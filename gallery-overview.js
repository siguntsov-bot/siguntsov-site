(() => {
  const lang = document.documentElement.lang;
  const copy = ({uk:{all:'Усі фотографії',close:'Закрити',previous:'Попередня',next:'Наступна',photo:'Фотографія',grid:'Обрати фотографію',unavailable:'Не вдалося завантажити зображення.'},fr:{all:'Toutes les photos',close:'Fermer',previous:'Précédente',next:'Suivante',photo:'Photographie',grid:'Choisir une photographie',unavailable:'Impossible de charger cette image.'},en:{all:'All photos',close:'Close',previous:'Previous',next:'Next',photo:'Photograph',grid:'Choose a photograph',unavailable:'This image could not be loaded.'}})[lang] || {all:'All photos',close:'Close',previous:'Previous',next:'Next',photo:'Photograph',grid:'Choose a photograph',unavailable:'This image could not be loaded.'};
  let thumbnails;
  const loadThumbnails = () => thumbnails ||= fetch('/gallery-thumbnails.json?v=41').then(r=>r.ok?r.json():{}).catch(()=>({}));
  const make = (tag,cls,text) => {const el=document.createElement(tag);if(cls)el.className=cls;if(text)el.textContent=text;return el;};
  const tracks = document.querySelectorAll('.project-carousel-track,#photo-rail');
  tracks.forEach((track,number) => {
    const slides=[...track.children].filter(el=>el.tagName==='FIGURE'&&el.querySelector('img'));
    if(slides.length<2)return;
    const opener=make('button','gallery-overview-open',copy.all);opener.type='button';opener.setAttribute('aria-haspopup','dialog');
    const toolbar=track.closest('.project-carousel')?.querySelector('.project-gallery-controls')||track.closest('.project-photographs')?.querySelector('.photo-controls');
    if(!toolbar)return;
    toolbar.prepend(opener);
    opener.addEventListener('click',()=>openOverview(slides,track,opener,number));
  });
  function openOverview(slides,track,opener,number){
    const items=slides.map((slide,i)=>{const image=slide.querySelector('img');const button=slide.querySelector('.enlarge');const caption=slide.querySelector('figcaption');return {src:button?.dataset.src||image.currentSrc||image.src,alt:button?.dataset.alt||image.alt||`${copy.photo} ${i+1}`,caption:caption?.textContent.replace(/\s+\d+\s*\/\s*\d+\s*$/,'').trim()||image.alt||`${copy.photo} ${i+1}`,slide};});
    const dialog=make('dialog','gallery-overview');dialog.id=`gallery-overview-${number}`;opener.setAttribute('aria-controls',dialog.id);
    const title=make('h2','overview-title',document.querySelector('main h1')?.textContent||copy.all);title.id=dialog.id+'-title';dialog.setAttribute('aria-labelledby',title.id);
    const top=make('div','overview-top');const back=make('button','overview-back',copy.all);back.type='button';back.hidden=true;const close=make('button','overview-close',copy.close+' ×');close.type='button';top.append(title,back,close);
    const grid=make('div','overview-grid');grid.setAttribute('role','group');grid.setAttribute('aria-label',copy.grid);
    const detail=make('div','overview-detail');detail.hidden=true;
    const image=make('img','overview-image');image.draggable=false;const error=make('p','overview-error',copy.unavailable);error.hidden=true;error.setAttribute('role','status');
    const bottom=make('div','overview-bottom');const caption=make('p','overview-caption');const controls=make('div','overview-controls');const prev=make('button','overview-prev','←');prev.type='button';prev.setAttribute('aria-label',copy.previous);const next=make('button','overview-next','→');next.type='button';next.setAttribute('aria-label',copy.next);const count=make('span','overview-count');count.setAttribute('role','status');count.setAttribute('aria-live','polite');count.setAttribute('aria-atomic','true');controls.append(prev,count,next);bottom.append(caption,controls);detail.append(image,error,bottom);
    dialog.append(top,grid,detail);document.body.append(dialog);
    const trackLeft=track.getBoundingClientRect().left;
    let current=items.reduce((best,item,i)=>Math.abs(item.slide.getBoundingClientRect().left-trackLeft)<Math.abs(items[best].slide.getBoundingClientRect().left-trackLeft)?i:best,0),alive=true;
    const thumbs=items.map((item,i)=>{const button=make('button','overview-thumb');button.type='button';button.setAttribute('aria-label',`${i+1} / ${items.length} — ${item.alt}`);const img=make('img');img.alt='';img.width=320;img.height=220;img.loading='lazy';img.decoding='async';const label=make('span','overview-thumb-label',`${String(i+1).padStart(2,'0')} · ${item.caption}`);button.append(img,label);grid.append(button);button.addEventListener('click',()=>show(i));return button;});
    loadThumbnails().then(map=>{if(!alive)return;thumbs.forEach((button,i)=>{const item=items[i];const url=new URL(item.src,location.href);button.querySelector('img').src=map[url.pathname]||item.src;});});
    function show(index){current=Math.max(0,Math.min(items.length-1,index));const item=items[current];grid.hidden=true;detail.hidden=false;back.hidden=false;error.hidden=true;image.src=item.src;image.alt=item.alt;caption.textContent=item.caption;count.textContent=`${current+1} / ${items.length}`;prev.disabled=current===0;next.disabled=current===items.length-1;dialog.scrollTop=0;back.focus({preventScroll:true});}
    image.addEventListener('error',()=>{error.hidden=false;});image.addEventListener('load',()=>{error.hidden=true;});
    function showGrid(){detail.hidden=true;back.hidden=true;grid.hidden=false;thumbs[current].focus({preventScroll:true});thumbs[current].scrollIntoView({block:'center'});}
    back.addEventListener('click',showGrid);prev.addEventListener('click',()=>show(current-1));next.addEventListener('click',()=>show(current+1));close.addEventListener('click',()=>dialog.close());
    dialog.addEventListener('keydown',event=>{if(detail.hidden||event.altKey||event.ctrlKey||event.metaKey)return;const dest={ArrowLeft:current-1,ArrowRight:current+1,Home:0,End:items.length-1};if(event.key in dest){event.preventDefault();show(dest[event.key]);}});
    let touch;
    image.addEventListener('touchstart',event=>{touch=event.touches.length===1?{x:event.touches[0].clientX,y:event.touches[0].clientY}:null;},{passive:true});
    image.addEventListener('touchend',event=>{if(!touch||!event.changedTouches.length)return;const dx=event.changedTouches[0].clientX-touch.x,dy=event.changedTouches[0].clientY-touch.y;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.4)show(current+(dx<0?1:-1));touch=null;},{passive:true});
    dialog.addEventListener('close',()=>{alive=false;const slide=items[current].slide;track.scrollTo({left:slide.getBoundingClientRect().left-track.getBoundingClientRect().left+track.scrollLeft,behavior:'instant'});dialog.remove();opener.removeAttribute('aria-controls');opener.focus({preventScroll:true});});
    dialog.showModal();close.focus();
  }
})();
