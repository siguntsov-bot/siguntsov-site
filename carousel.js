(() => {
 const track=document.querySelector('.carousel-track');
 if(!track)return;
 const items=[...track.querySelectorAll('.work')];
 const previous=document.querySelector('[data-step="-1"]');
 const next=document.querySelector('[data-step="1"]');
 const count=document.querySelector('.carousel-count');
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let current=0,frame=0;
 const leftOf=i=>items[i].getBoundingClientRect().left-track.getBoundingClientRect().left+track.scrollLeft;
 const update=()=>{
  current=items.reduce((best,item,i)=>Math.abs(leftOf(i)-track.scrollLeft)<Math.abs(leftOf(best)-track.scrollLeft)?i:best,0);
  count.textContent=`${String(current+1).padStart(2,'0')} / ${items.length}`;
  previous.disabled=current===0;
  next.disabled=current===items.length-1;
 };
 const go=i=>track.scrollTo({left:leftOf(Math.max(0,Math.min(items.length-1,i))),behavior:reduce.matches?'instant':'smooth'});
 previous.addEventListener('click',()=>go(current-1));
 next.addEventListener('click',()=>go(current+1));
 track.addEventListener('scroll',()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(update)},{passive:true});
 track.addEventListener('keydown',e=>{
  if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
  e.preventDefault();
  go(e.key==='Home'?0:e.key==='End'?items.length-1:current+(e.key==='ArrowRight'?1:-1));
 });
 track.addEventListener('focusin',e=>{
  const item=e.target.closest('.work');
  if(item)go(items.indexOf(item));
 });
 window.addEventListener('resize',()=>{track.scrollTo({left:leftOf(current),behavior:'instant'});update()});
 update();
})();
