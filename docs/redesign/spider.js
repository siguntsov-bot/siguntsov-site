(() => {
  const track = document.querySelector('.home .carousel-track');
  if (!track || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const language = document.documentElement.lang;
  const copy = language === 'uk'
    ? { pause: 'Пауза павука', resume: 'Продовжити', scan: 'ЗНАЙДЕНО', label: 'Павук досліджує обрані проєкти' }
    : language === 'fr'
      ? { pause: 'Pause araignée', resume: 'Reprendre', scan: 'REPÉRÉ', label: 'Araignée explorant les projets sélectionnés' }
      : { pause: 'Pause spider', resume: 'Resume', scan: 'FOUND', label: 'Spider exploring selected projects' };

  const layer = document.createElement('div');
  layer.className = 'home-crawler';
  layer.setAttribute('aria-hidden', 'true');
  layer.innerHTML = `<svg class="crawler-thread" viewBox="0 0 100 100" preserveAspectRatio="none"><path id="crawler-path"></path><g id="crawler-nodes"></g><circle id="crawler-target" r="7"></circle><g id="crawler-spider" viewBox="0 0 90 78">
    <path class="crawler-leg leg-a" d="M37 34 26 27 12 24 4 17"/><path class="crawler-leg leg-b" d="M34 38 21 38 9 43 2 51"/><path class="crawler-leg leg-c" d="M37 43 24 51 15 61 8 69"/><path class="crawler-leg leg-d" d="M41 45 34 58 31 69 27 76"/>
    <path class="crawler-leg leg-e" d="M53 34 64 27 78 24 86 17"/><path class="crawler-leg leg-f" d="M56 38 69 38 81 43 88 51"/><path class="crawler-leg leg-g" d="M53 43 66 51 75 61 82 69"/><path class="crawler-leg leg-h" d="M49 45 56 58 59 69 63 76"/>
    <path class="crawler-bodyline" d="M34 37 45 31 56 37 55 43 45 49 35 43Z"/><circle class="crawler-body" cx="45" cy="39" r="8"/><circle class="crawler-eye" cx="42" cy="37.5" r="1.15"/><circle class="crawler-eye" cx="48" cy="37.5" r="1.15"/><circle class="crawler-pupil" cx="42.25" cy="37.7" r=".48"/><circle class="crawler-pupil" cx="48.25" cy="37.7" r=".48"/><path class="crawler-smile" d="M42 40.3 Q45 43 48 40.3"/>
    </g></svg><div class="crawler-tag"><span>${copy.scan}</span><b></b><small></small></div>`;
  document.body.append(layer);

  const button = document.querySelector('[data-spider-toggle]');
  let paused = false, active = false, raf = 0, timer = 0, lastTarget = null;
  let x = 0, y = 0, route = [], currentNode = 0;
  const spider = layer.querySelector('#crawler-spider');
  const svg = layer.querySelector('.crawler-thread');
  const setViewBox = () => svg.setAttribute('viewBox', `0 0 ${innerWidth} ${innerHeight}`);
  setViewBox();
  const path = layer.querySelector('#crawler-path');
  const nodes = layer.querySelector('#crawler-nodes');
  const targetMark = layer.querySelector('#crawler-target');
  const tag = layer.querySelector('.crawler-tag');
  const tagTitle = tag.querySelector('b');
  const tagYear = tag.querySelector('small');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');

  const setButton = () => {
    if (!button) return;
    button.textContent = paused ? copy.resume : copy.pause;
    button.setAttribute('aria-label', paused ? copy.resume : copy.pause);
    button.setAttribute('aria-pressed', String(paused));
    layer.classList.toggle('is-paused', paused);
  };
  const visibleFrames = () => [...track.querySelectorAll('.cover-frame')].filter(frame => {
    const rect = frame.getBoundingClientRect();
    return rect.width > 80 && rect.height > 80 && rect.right > 0 && rect.left < innerWidth && rect.bottom > 0 && rect.top < innerHeight;
  });
  const drawRoute = () => {
    if (route.length < 2) return;
    const [first, ...rest] = route;
    let d = `M ${first.x} ${first.y}`;
    for (let i = 1; i < rest.length; i++) {
      const prev = route[i - 1], point = route[i];
      const mx = (prev.x + point.x) / 2, my = (prev.y + point.y) / 2;
      d += i === rest.length - 1 ? ` Q ${prev.x} ${prev.y} ${point.x} ${point.y}` : ` Q ${prev.x} ${prev.y} ${mx} ${my}`;
    }
    path.setAttribute('d', d);
    nodes.replaceChildren(...route.slice(1).map((point, index) => {
      const mark = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      mark.setAttribute('x', point.x - (index % 2 ? 3 : 2));
      mark.setAttribute('y', point.y - (index % 2 ? 3 : 2));
      mark.setAttribute('width', index % 2 ? 6 : 4);
      mark.setAttribute('height', index % 2 ? 6 : 4);
      mark.setAttribute('class', index % 3 === 1 ? 'crawler-node is-pink' : 'crawler-node');
      return mark;
    }));
  };
  const setTagPosition = () => {
    const width = Math.min(205, innerWidth - 24);
    const left = Math.max(12, Math.min(innerWidth - width - 12, x + 30));
    const top = Math.max(92, Math.min(innerHeight - 76, y - 10));
    tag.style.width = `${width}px`;
    tag.style.transform = `translate3d(${left}px,${top}px,0)`;
  };
  const schedule = delay => {
    clearTimeout(timer);
    timer = setTimeout(() => { timer = 0; planTarget(); }, delay);
  };
  const planTarget = () => {
    if (paused || !active || document.hidden) return;
    const frames = visibleFrames();
    if (!frames.length) { schedule(1500); return; }
    let frame = frames[Math.floor(Math.random() * frames.length)];
    if (frames.length > 1 && frame === lastTarget) frame = frames[(frames.indexOf(frame) + 1) % frames.length];
    lastTarget = frame;
    const rect = frame.getBoundingClientRect();
    const paddingX = Math.min(36, rect.width * .16), paddingY = Math.min(32, rect.height * .16);
    const next = {
      x: Math.max(45, Math.min(innerWidth - 45, rect.left + paddingX + Math.random() * Math.max(1, rect.width - 2 * paddingX))),
      y: Math.max(100, Math.min(innerHeight - 82, rect.top + paddingY + Math.random() * Math.max(1, rect.height - 2 * paddingY)))
    };
    const figure = frame.closest('.work');
    tagTitle.textContent = figure?.querySelector('figcaption span:first-child')?.textContent.trim() || '';
    tagYear.textContent = `${figure?.querySelector('figcaption span:last-child')?.textContent.trim() || ''} · ${figure?.querySelector('.caption')?.textContent.split('·')[0].trim() || ''}`;
    tag.classList.add('is-visible');
    targetMark.setAttribute('cx', next.x);
    targetMark.setAttribute('cy', next.y);
    const from = { x, y }, start = performance.now(), duration = 1750 + Math.random() * 950;
    const bend = (Math.random() - .5) * Math.min(140, innerHeight * .18);
    const move = now => {
      if (paused || !active || document.hidden) { raf = 0; return; }
      const t = Math.min(1, (now - start) / duration);
      const eased = t < .5 ? 4*t*t*t : 1 - Math.pow(-2*t + 2, 3) / 2;
      const curve = Math.sin(Math.PI * t) * bend;
      x = from.x + (next.x - from.x) * eased;
      y = from.y + (next.y - from.y) * eased + curve;
      spider.setAttribute('transform', `translate(${x - 45} ${y - 39})`);
      targetMark.setAttribute('opacity', String(.3 + .55 * Math.abs(Math.sin(now / 230))));
      setTagPosition();
      if (t < 1) raf = requestAnimationFrame(move);
      else {
        raf = 0;
        x = next.x; y = next.y;
        route.push({ x, y });
        if (route.length > 7) route.shift();
        drawRoute();
        schedule(1600 + Math.random() * 2200);
      }
    };
    raf = requestAnimationFrame(move);
  };
  const start = () => {
    if (paused || !active || document.hidden || reduce.matches || timer || raf) return;
    if (route.length === 0) {
      x = Math.max(60, innerWidth * .78);
      y = Math.max(130, innerHeight * .28);
      route.push({ x, y });
      spider.setAttribute('transform', `translate(${x - 45} ${y - 39})`);
      setTagPosition();
    }
    schedule(1400);
  };
  const stop = () => {
    clearTimeout(timer);
    timer = 0;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    tag.classList.remove('is-visible');
  };
  const observer = new IntersectionObserver(entries => {
    active = entries.some(entry => entry.isIntersecting);
    if (active) start(); else stop();
  }, { threshold: 0.08 });
  observer.observe(track);
  button?.addEventListener('click', () => {
    paused = !paused;
    setButton();
    if (paused) stop(); else start();
  });
  track.addEventListener('scroll', () => { if (active && !paused && !timer && !raf) start(); }, { passive: true });
  document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());
  window.addEventListener('resize', () => {
    setViewBox();
    if (!paused && active) {
      x = Math.min(innerWidth - 48, Math.max(48, x));
      y = Math.min(innerHeight - 84, Math.max(100, y));
      spider.setAttribute('transform', `translate(${x - 45} ${y - 39})`);
      setTagPosition();
    }
  }, { passive: true });
  reduce.addEventListener('change', () => {
    if (reduce.matches) { stop(); layer.remove(); button?.setAttribute('hidden', ''); }
    else { document.body.append(layer); button?.removeAttribute('hidden'); start(); }
  });
  setButton();
})();
