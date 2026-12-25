/* A brief, decorative green afterglow; the native pointer stays unchanged. */
(() => {
  const enabled = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  const layer = document.createElement('div');
  layer.className = 'cursor-glow';
  layer.setAttribute('aria-hidden', 'true');
  const spots = Array.from({ length: 4 }, (_, i) => {
    const spot = document.createElement('span');
    spot.style.setProperty('--glow-size', `${64 + i * 10}px`);
    layer.append(spot);
    return { element: spot, x: 0, y: 0 };
  });
  let frame = 0, lastMove = 0, visible = false, x = 0, y = 0;
  const stop = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    visible = false;
    layer.remove();
  };
  const draw = now => {
    const fade = Math.max(0, Math.min(1, 1 - (now - lastMove) / 850));
    if (!enabled.matches || fade === 0) { stop(); return; }
    let targetX = x, targetY = y;
    spots.forEach((spot, i) => {
      spot.x += (targetX - spot.x) * (i ? 0.22 : 0.42);
      spot.y += (targetY - spot.y) * (i ? 0.22 : 0.42);
      spot.element.style.transform = `translate3d(${spot.x}px, ${spot.y}px, 0) translate(-50%, -50%)`;
      spot.element.style.opacity = String(fade * (0.8 / (i + 1)));
      targetX = spot.x;
      targetY = spot.y;
    });
    frame = requestAnimationFrame(draw);
  };
  document.addEventListener('pointermove', event => {
    if (!enabled.matches || event.pointerType !== 'mouse') return;
    x = event.clientX; y = event.clientY; lastMove = performance.now();
    if (!visible) {
      spots.forEach(spot => { spot.x = x; spot.y = y; });
      document.body.append(layer);
      visible = true;
    }
    if (!frame) frame = requestAnimationFrame(draw);
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', stop);
  window.addEventListener('blur', stop);
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
  enabled.addEventListener('change', stop);
})();
