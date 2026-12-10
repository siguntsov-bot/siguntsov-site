(() => {
  const rail = document.querySelector('#photo-rail');
  if (!rail) return;
  const section = rail.closest('.project-photographs');
  const controls = section.querySelector('.photo-controls');
  const previous = section.querySelector('.photo-prev');
  const next = section.querySelector('.photo-next');
  const counter = section.querySelector('.photo-counter');
  const unavailable = section.querySelector('.photo-load-message');
  const retry = section.querySelector('.photo-retry');
  const reloaders = [];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const slides = () => [...rail.querySelectorAll('.photo-slide:not([hidden])')];
  const leftOf = slide => slide.getBoundingClientRect().left - rail.getBoundingClientRect().left + rail.scrollLeft;
  let updateTimer;
  let drag = null;

  function currentIndex(items) {
    if (!items.length || rail.scrollLeft <= 2) return 0;
    if (rail.scrollLeft >= rail.scrollWidth - rail.clientWidth - 2) return items.length - 1;
    return items.reduce((best, item, index) =>
      Math.abs(leftOf(item) - rail.scrollLeft) < Math.abs(leftOf(items[best]) - rail.scrollLeft) ? index : best, 0);
  }

  function update() {
    const items = slides();
    const index = currentIndex(items);
    counter.textContent = items.length ? `${String(index + 1).padStart(2, '0')} / ${items.length}` : '0 / 0';
    previous.disabled = index === 0 || items.length < 2;
    next.disabled = index === items.length - 1 || items.length < 2;
    controls.hidden = items.length === 0;
    rail.hidden = items.length === 0;
    unavailable.hidden = !rail.querySelector('.photo-slide[data-load-failed]');
  }

  function goTo(index) {
    const items = slides();
    const target = items[Math.max(0, Math.min(index, items.length - 1))];
    if (!target) return;
    rail.scrollTo({left: leftOf(target), behavior: reducedMotion.matches ? 'auto' : 'smooth'});
  }

  previous.addEventListener('click', () => goTo(currentIndex(slides()) - 1));
  next.addEventListener('click', () => goTo(currentIndex(slides()) + 1));
  rail.addEventListener('keydown', event => {
    if (event.target !== rail || event.altKey || event.ctrlKey || event.metaKey) return;
    const items = slides();
    const index = currentIndex(items);
    const targets = {ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: items.length - 1};
    if (!(event.key in targets)) return;
    event.preventDefault();
    goTo(targets[event.key]);
  });
  rail.addEventListener('scroll', () => {
    clearTimeout(updateTimer);
    updateTimer = setTimeout(update, 100);
  }, {passive: true});

  // Touch scrolling remains native. Mouse users can pull the whole strip.
  rail.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    drag = {id: event.pointerId, startX: event.clientX, startScroll: rail.scrollLeft, moved: false};
    rail.setPointerCapture(event.pointerId);
  });
  rail.addEventListener('pointermove', event => {
    if (!drag || drag.id !== event.pointerId) return;
    const distance = event.clientX - drag.startX;
    if (!drag.moved && Math.abs(distance) < 5) return;
    drag.moved = true;
    rail.classList.add('is-dragging');
    rail.scrollLeft = drag.startScroll - distance;
    event.preventDefault();
  });
  function finishDrag(event) {
    if (!drag || drag.id !== event.pointerId) return;
    const moved = drag.moved;
    drag = null;
    rail.classList.remove('is-dragging');
    if (rail.hasPointerCapture(event.pointerId)) rail.releasePointerCapture(event.pointerId);
    if (moved) goTo(currentIndex(slides()));
    update();
  }
  rail.addEventListener('pointerup', finishDrag);
  rail.addEventListener('pointercancel', finishDrag);
  rail.addEventListener('lostpointercapture', finishDrag);

  rail.querySelectorAll('img').forEach(img => {
    const slide = img.closest('.photo-slide');
    const candidates = [...new Set([img.getAttribute('src'), img.dataset.original, img.dataset.published].filter(Boolean))];
    let attempt = 0;
    function loaded() {
      slide.hidden = false;
      delete slide.dataset.loadFailed;
      // Use native CSS pixels so the archive images keep their intended display size.
      const nativeWidth = img.naturalWidth;
      img.style.maxWidth = `min(100%, ${nativeWidth}px)`;
      update();
    }
    function failed() {
      if (++attempt < candidates.length) {
        img.src = candidates[attempt];
        return;
      }
      slide.dataset.loadFailed = 'true';
      slide.hidden = true;
      update();
    }
    reloaders.push(() => {
      if (!slide.dataset.loadFailed) return;
      attempt = 0;
      slide.hidden = false;
      delete slide.dataset.loadFailed;
      img.loading = 'eager';
      img.src = candidates[0];
    });
    img.addEventListener('error', failed);
    img.addEventListener('load', loaded);
    // A deferred image may report complete with no pixels before it is requested.
    // Only actual error events advance the fallback chain.
    if (img.complete && img.naturalWidth) loaded();
  });
  retry.addEventListener('click', () => {
    reloaders.forEach(reload => reload());
    update();
  });
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(update).observe(rail);
  else window.addEventListener('resize', update, {passive: true});
  update();
})();
