(()=>{
 const name=document.querySelector('header .name');const reduce=matchMedia('(prefers-reduced-motion: reduce)');const fine=matchMedia('(hover:hover) and (pointer:fine)');
 // Alternating light and dark grounds, with coordinated high-contrast inks.
 const palettes=[
  {
    "paper": "#151515",
    "ink": "#eeff00"
  },
  {
    "paper": "#151515",
    "ink": "#ff86d4"
  },
  {
    "paper": "#bc0027",
    "ink": "#ffffff"
  },
  {
    "paper": "#bc0027",
    "ink": "#ffef00"
  },
  {
    "paper": "#5600b5",
    "ink": "#d8ff00"
  },
  {
    "paper": "#00e5f4",
    "ink": "#171052"
  },
  {
    "paper": "#ffed00",
    "ink": "#1710b5"
  },
  {
    "paper": "#ff77c7",
    "ink": "#111111"
  },
  {
    "paper": "#ffb7c8",
    "ink": "#012d62"
  },
  {
    "paper": "#00e5f4",
    "ink": "#560042"
  },
  {
    "paper": "#a8b8ff",
    "ink": "#6b0028"
  },
  {
    "paper": "#002d9d",
    "ink": "#65e5f2"
  },
  {
    "paper": "#002d9d",
    "ink": "#ff86d4"
  },
  {
    "paper": "#bc0027",
    "ink": "#eeff00"
  },
  {
    "paper": "#ffcfec",
    "ink": "#5e007f"
  },
  {
    "paper": "#ffcfec",
    "ink": "#111111"
  },
  {
    "paper": "#c6ff00",
    "ink": "#171052"
  },
  {
    "paper": "#c6ff00",
    "ink": "#6b0028"
  },
  {
    "paper": "#00e5f4",
    "ink": "#4b1800"
  },
  {
    "paper": "#00e5f4",
    "ink": "#5e007f"
  },
  {
    "paper": "#79002c",
    "ink": "#d8ff00"
  },
  {
    "paper": "#004d40",
    "ink": "#ff86d4"
  },
  {
    "paper": "#004d40",
    "ink": "#e0c2ff"
  },
  {
    "paper": "#a8b8ff",
    "ink": "#560042"
  },
  {
    "paper": "#a8b8ff",
    "ink": "#003c31"
  },
  {
    "paper": "#ffcfec",
    "ink": "#6b0028"
  },
  {
    "paper": "#ffcfec",
    "ink": "#4b1800"
  },
  {
    "paper": "#c6ff00",
    "ink": "#003c31"
  },
  {
    "paper": "#cbe8ff",
    "ink": "#1710b5"
  },
  {
    "paper": "#064d59",
    "ink": "#a9caff"
  },
  {
    "paper": "#064d59",
    "ink": "#e0c2ff"
  },
  {
    "paper": "#6c2100",
    "ink": "#ff86d4"
  },
  {
    "paper": "#6c2100",
    "ink": "#e0c2ff"
  },
  {
    "paper": "#ffed00",
    "ink": "#012d62"
  },
  {
    "paper": "#ffed00",
    "ink": "#591a23"
  },
  {
    "paper": "#ff5a00",
    "ink": "#560042"
  },
  {
    "paper": "#ffed00",
    "ink": "#111111"
  },
  {
    "paper": "#59ffdf",
    "ink": "#003c31"
  },
  {
    "paper": "#59ffdf",
    "ink": "#012d62"
  },
  {
    "paper": "#003f5c",
    "ink": "#e0c2ff"
  },
  {
    "paper": "#a8b8ff",
    "ink": "#012d62"
  },
  {
    "paper": "#a8b8ff",
    "ink": "#591a23"
  },
  {
    "paper": "#d5ffef",
    "ink": "#171052"
  },
  {
    "paper": "#f8ff6a",
    "ink": "#5e007f"
  },
  {
    "paper": "#f8ff6a",
    "ink": "#111111"
  },
  {
    "paper": "#ff9c80",
    "ink": "#4b1800"
  },
  {
    "paper": "#092532",
    "ink": "#fff3dc"
  },
  {
    "paper": "#064d59",
    "ink": "#d8ff00"
  },
  {
    "paper": "#79002c",
    "ink": "#a9caff"
  },
  {
    "paper": "#79002c",
    "ink": "#ffc489"
  },
  {
    "paper": "#18116a",
    "ink": "#00ffb3"
  },
  {
    "paper": "#18116a",
    "ink": "#a9caff"
  },
  {
    "paper": "#ff9d00",
    "ink": "#4b1800"
  },
  {
    "paper": "#ff9d00",
    "ink": "#5e007f"
  },
  {
    "paper": "#f8ff6a",
    "ink": "#003c31"
  },
  {
    "paper": "#c6ff00",
    "ink": "#5e007f"
  },
  {
    "paper": "#c6ff00",
    "ink": "#111111"
  },
  {
    "paper": "#f7a4f2",
    "ink": "#003c31"
  },
  {
    "paper": "#f7a4f2",
    "ink": "#012d62"
  },
  {
    "paper": "#7d1430",
    "ink": "#ffc489"
  },
  {
    "paper": "#cbe8ff",
    "ink": "#012d62"
  },
  {
    "paper": "#cbe8ff",
    "ink": "#6b0028"
  },
  {
    "paper": "#cbe8ff",
    "ink": "#4b1800"
  },
  {
    "paper": "#25116f",
    "ink": "#a9caff"
  },
  {
    "paper": "#25116f",
    "ink": "#ffc489"
  },
  {
    "paper": "#c7a5ff",
    "ink": "#1710b5"
  },
  {
    "paper": "#d6ff4b",
    "ink": "#111111"
  },
  {
    "paper": "#d6ff4b",
    "ink": "#171052"
  },
  {
    "paper": "#eb9aff",
    "ink": "#560042"
  },
  {
    "paper": "#eb9aff",
    "ink": "#003c31"
  },
  {
    "paper": "#31124d",
    "ink": "#a9caff"
  },
  {
    "paper": "#ffce00",
    "ink": "#012d62"
  },
  {
    "paper": "#ffce00",
    "ink": "#591a23"
  },
  {
    "paper": "#eb9aff",
    "ink": "#6b0028"
  },
  {
    "paper": "#ffe5c0",
    "ink": "#1710b5"
  },
  {
    "paper": "#ffe5c0",
    "ink": "#560042"
  },
  {
    "paper": "#31124d",
    "ink": "#eeff00"
  },
  {
    "paper": "#ffb7c8",
    "ink": "#560042"
  },
  {
    "paper": "#ffb7c8",
    "ink": "#111111"
  },
  {
    "paper": "#ffb7c8",
    "ink": "#171052"
  },
  {
    "paper": "#97ffe0",
    "ink": "#591a23"
  },
  {
    "paper": "#ffce00",
    "ink": "#6b0028"
  },
  {
    "paper": "#f7a4f2",
    "ink": "#171052"
  },
  {
    "paper": "#153c20",
    "ink": "#65e5f2"
  },
  {
    "paper": "#ffffff",
    "ink": "#591a23"
  },
  {
    "paper": "#ffffff",
    "ink": "#1710b5"
  },
  {
    "paper": "#ff77c7",
    "ink": "#1710b5"
  },
  {
    "paper": "#ff9d00",
    "ink": "#111111"
  },
  {
    "paper": "#ff9d00",
    "ink": "#171052"
  },
  {
    "paper": "#eb9aff",
    "ink": "#012d62"
  },
  {
    "paper": "#eb9aff",
    "ink": "#591a23"
  },
  {
    "paper": "#cbe8ff",
    "ink": "#111111"
  },
  {
    "paper": "#cbe8ff",
    "ink": "#171052"
  },
  {
    "paper": "#31124d",
    "ink": "#65e5f2"
  },
  {
    "paper": "#31124d",
    "ink": "#ff86d4"
  },
  {
    "paper": "#00f542",
    "ink": "#560042"
  },
  {
    "paper": "#00f542",
    "ink": "#003c31"
  },
  {
    "paper": "#151515",
    "ink": "#ffffff"
  },
  {
    "paper": "#00ffa6",
    "ink": "#012d62"
  },
  {
    "paper": "#ff9c80",
    "ink": "#591a23"
  },
  {
    "paper": "#ff9c80",
    "ink": "#1710b5"
  },
  {
    "paper": "#dad0ff",
    "ink": "#1710b5"
  },
  {
    "paper": "#dad0ff",
    "ink": "#560042"
  },
  {
    "paper": "#092532",
    "ink": "#00ffb3"
  },
  {
    "paper": "#092532",
    "ink": "#a9caff"
  },
  {
    "paper": "#342015",
    "ink": "#eeff00"
  },
  {
    "paper": "#342015",
    "ink": "#00ffb3"
  },
  {
    "paper": "#98edff",
    "ink": "#560042"
  },
  {
    "paper": "#ff9c80",
    "ink": "#111111"
  },
  {
    "paper": "#d5ffef",
    "ink": "#591a23"
  },
  {
    "paper": "#d5ffef",
    "ink": "#1710b5"
  },
  {
    "paper": "#ffcfec",
    "ink": "#1710b5"
  },
  {
    "paper": "#18116a",
    "ink": "#fff3dc"
  },
  {
    "paper": "#79002c",
    "ink": "#ffffff"
  },
  {
    "paper": "#79002c",
    "ink": "#eeff00"
  },
  {
    "paper": "#ff77c7",
    "ink": "#5e007f"
  },
  {
    "paper": "#ffe5c0",
    "ink": "#5e007f"
  },
  {
    "paper": "#18116a",
    "ink": "#ff86d4"
  },
  {
    "paper": "#97ffe0",
    "ink": "#4b1800"
  },
  {
    "paper": "#97ffe0",
    "ink": "#5e007f"
  }
];
 if(name){
  const original=name.textContent;
  name.setAttribute('aria-label',original);
  const line=document.createElement('span');
  line.className='color-name';line.setAttribute('aria-hidden','true');line.textContent=original;
  name.replaceChildren(line);
  bindPalette(name,p=>{name.style.backgroundColor=p.paper;line.style.color=p.ink;});
 }
 document.querySelectorAll('main h1').forEach(heading=>{
  if(!heading.querySelector(':scope > span')){const span=document.createElement('span');while(heading.firstChild)span.append(heading.firstChild);heading.append(span);}
  heading.classList.add('palette-heading');
  heading.tabIndex=0;
  bindPalette(heading,p=>{heading.querySelectorAll(':scope > span').forEach(span=>{span.style.backgroundColor=p.paper;span.style.color=p.ink;});},true);
 });
 function bindPalette(target,apply,allowTouch=false){
  let timer=null;let running=false;let bag=[];let lastPaper=null;
  function nextPalette(){
   if(!bag.length){bag=palettes.map((_,i)=>i);for(let i=bag.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[bag[i],bag[j]]=[bag[j],bag[i]];}}
   const distinct=bag.findIndex(index=>palettes[index].paper!==lastPaper);
   const index=bag.splice(distinct<0?0:distinct,1)[0];lastPaper=palettes[index].paper;return palettes[index];
  }
  function stop(){clearTimeout(timer);timer=null;running=false;}
  function tick(){apply(nextPalette());timer=setTimeout(tick,1150);}
  function start(){if(running||document.hidden)return;running=true;apply(nextPalette());if(!reduce.matches)timer=setTimeout(tick,1150);}
  target.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')start();});
  target.addEventListener('pointerleave',stop);target.addEventListener('focus',start);target.addEventListener('blur',stop);
  if(allowTouch)target.addEventListener('pointerup',e=>{if(e.pointerType==='touch'){stop();apply(nextPalette());}});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});reduce.addEventListener('change',stop);
 }
 document.querySelectorAll('.cover-frame').forEach(frame=>{
  const img=frame.querySelector('img');if(!img)return;
  function reset(){frame.classList.remove('is-moving');['x','y','rx','ry','rz'].forEach(k=>frame.style.removeProperty('--hover-'+k));}
  frame.addEventListener('pointermove',e=>{if(!fine.matches||reduce.matches||e.pointerType==='touch')return;const r=frame.getBoundingClientRect();const x=Math.max(-1,Math.min(1,(e.clientX-r.left)/r.width*2-1));const y=Math.max(-1,Math.min(1,(e.clientY-r.top)/r.height*2-1));frame.classList.add('is-moving');frame.style.setProperty('--hover-x',x*7+'px');frame.style.setProperty('--hover-y',y*5-3+'px');frame.style.setProperty('--hover-rx',-y*2+'deg');frame.style.setProperty('--hover-ry',x*3+'deg');frame.style.setProperty('--hover-rz',x*.65+'deg');});
  frame.addEventListener('pointerleave',reset);frame.closest('a')?.addEventListener('blur',reset);reduce.addEventListener('change',reset);
 });
})();

// Touch and keyboard users can pin the same supplementary view.
const workLabels={uk:'Робота',en:'Artwork',fr:'Œuvre'};
document.querySelectorAll('.detail-toggle').forEach(button=>button.addEventListener('click',()=>{const card=button.closest('.work');const on=button.getAttribute('aria-pressed')!=='true';button.setAttribute('aria-pressed',String(on));card.classList.toggle('detail-pinned',on);button.textContent=on?(workLabels[document.documentElement.lang]||workLabels.en):button.dataset.label;}));
