// Redesign 2027: menu, hero, floating works, reels, archive previews
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Full-screen menu
  const overlay = $('.rd-overlay');
  const openBtn = $('.rd-menu-btn');
  if (overlay && openBtn) {
    const close = $('.rd-overlay-close', overlay);
    const set = on => {
      overlay.classList.toggle('open', on);
      openBtn.setAttribute('aria-expanded', on);
      document.documentElement.style.overflow = on ? 'hidden' : '';
      if (on) close && close.focus(); else openBtn.focus();
    };
    openBtn.addEventListener('click', () => set(true));
    close && close.addEventListener('click', () => set(false));
    addEventListener('keydown', e => { if (e.key === 'Escape' && overlay.classList.contains('open')) set(false); });
  }

  // "Work" dropdown for touch / keyboard
  $$('.rd-work').forEach(w => {
    const b = $('button', w);
    b.addEventListener('click', () => { const on = !w.classList.contains('open'); w.classList.toggle('open', on); b.setAttribute('aria-expanded', on); });
    document.addEventListener('click', e => { if (!w.contains(e.target)) { w.classList.remove('open'); b.setAttribute('aria-expanded', false); } });
  });

  // Transparent header over the hero, solid after it
  const header = $('header.rd-header');
  const hero = $('.rd-hero');
  if (header && hero) {
    const onScroll = () => header.classList.toggle('rd-solid', scrollY > hero.offsetHeight - 90);
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }

  // Hero video: pick size, sound toggle
  const hv = $('.rd-hero video');
  if (hv) {
    if (reduce) { hv.removeAttribute('autoplay'); hv.pause(); }
  }

  // Floating cut-out works: drag anywhere in the hero
  $$('.rd-float').forEach(el => {
    let sx, sy, ox, oy, id = null;
    el.addEventListener('pointerdown', e => {
      id = e.pointerId; el.setPointerCapture(id); el.classList.add('dragging');
      const r = el.getBoundingClientRect(), p = el.offsetParent.getBoundingClientRect();
      ox = r.left - p.left; oy = r.top - p.top; sx = e.clientX; sy = e.clientY;
      el.style.left = ox + 'px'; el.style.top = oy + 'px'; el.style.right = 'auto'; el.style.bottom = 'auto';
      el.style.rotate = getComputedStyle(el).rotate; el.style.translate = '0 0';
    });
    el.addEventListener('pointermove', e => {
      if (e.pointerId !== id) return;
      el.style.left = ox + e.clientX - sx + 'px'; el.style.top = oy + e.clientY - sy + 'px';
    });
    const end = e => { if (e.pointerId !== id) return; id = null; el.classList.remove('dragging'); };
    el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
  });

  // Reels: play muted when in view, tap toggles sound
  const reels = $$('.rd-reel video');
  if (reels.length) {
    const io = new IntersectionObserver(es => es.forEach(en => {
      const v = en.target;
      if (en.isIntersecting && !reduce) { v.play().catch(() => {}); } else { v.pause(); }
    }), { threshold: .5 });
    reels.forEach(v => io.observe(v));
    $$('.rd-reel').forEach(fig => {
      const v = $('video', fig), b = $('.rd-reel-sound', fig);
      const toggle = () => {
        const unmute = v.muted;
        reels.forEach(o => { o.muted = true; const ob = o.parentElement.querySelector('.rd-reel-sound'); ob && (ob.textContent = ob.dataset.on); });
        v.muted = !unmute; if (unmute) { v.currentTime = 0; v.play().catch(() => {}); b.textContent = b.dataset.off; }
      };
      fig.addEventListener('click', toggle);
    });
  }

  // Archive: image follows the cursor
  const rows = $$('.table-row[data-img]');
  if (rows.length && matchMedia('(hover: hover)').matches) {
    const box = document.createElement('div'); box.className = 'rd-preview'; box.setAttribute('aria-hidden', 'true');
    const img = document.createElement('img'); img.alt = ''; box.append(img); document.body.append(box);
    let x = 0, y = 0, tx = 0, ty = 0, raf = 0;
    const loop = () => { x += (tx - x) * .18; y += (ty - y) * .18; box.style.left = x + 'px'; box.style.top = y + 'px'; raf = requestAnimationFrame(loop); };
    rows.forEach(r => {
      r.addEventListener('mouseenter', e => { img.src = r.dataset.img; tx = x = e.clientX + 200; ty = y = e.clientY; box.classList.add('on'); if (!raf) loop(); });
      r.addEventListener('mousemove', e => { tx = e.clientX + 200; ty = e.clientY; });
      r.addEventListener('mouseleave', () => { box.classList.remove('on'); });
    });
    // preload
    setTimeout(() => rows.forEach(r => { const i = new Image(); i.src = r.dataset.img; }), 1500);
  }
})();
