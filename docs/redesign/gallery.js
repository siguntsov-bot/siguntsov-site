const galleryCopy = {
  en: {close:'Close ×', photographs:'Project photographs', previous:'Previous photograph', next:'Next photograph'},
  uk: {close:'Закрити ×', photographs:'Фотографії проєкту', previous:'Попереднє фото', next:'Наступне фото'},
  fr: {close:'Fermer ×', photographs:'Photographies du projet', previous:'Photographie précédente', next:'Photographie suivante'}
}[document.documentElement.lang] || {close:'Close ×', photographs:'Project photographs', previous:'Previous photograph', next:'Next photograph'};
document.querySelectorAll('.enlarge').forEach(button => {
  button.addEventListener('click', () => {
    const series = button.closest('[data-gallery="editorial"], [data-gallery="sequence"]');
    if (series) {
      openSeries(series, button);
      return;
    }
    const dialog = document.createElement('dialog');
    const close = document.createElement('button');
    close.textContent = galleryCopy.close;
    const image = document.createElement('img');
    image.src = button.dataset.src;
    image.alt = button.dataset.alt;
    dialog.append(close, image);
    document.body.append(dialog);
    close.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener('close', () => { dialog.remove(); button.focus(); });
    dialog.showModal();
  });
});

function openSeries(series, opener) {
  const items = [...series.querySelectorAll('.enlarge')];
  let index = items.indexOf(opener);
  const dialog = document.createElement('dialog');
  dialog.className = 'gallery-viewer';
  dialog.setAttribute('aria-label', galleryCopy.photographs);
  const toolbar = document.createElement('div');
  toolbar.className = 'viewer-toolbar';
  const title = document.createElement('span');
  title.textContent = series.dataset.title || series.querySelector('h1').textContent;
  const close = document.createElement('button');
  close.className = 'viewer-close';
  close.textContent = galleryCopy.close;
  close.addEventListener('click', () => dialog.close());
  toolbar.append(title, close);
  const stage = document.createElement('div');
  stage.className = 'viewer-stage';
  const image = document.createElement('img');
  image.draggable = false;
  stage.append(image);
  const bottom = document.createElement('div');
  bottom.className = 'viewer-bottom';
  const caption = document.createElement('p');
  const controls = document.createElement('div');
  controls.className = 'viewer-controls';
  const previous = document.createElement('button');
  previous.textContent = '←';
  previous.setAttribute('aria-label', galleryCopy.previous);
  const next = document.createElement('button');
  next.textContent = '→';
  next.setAttribute('aria-label', galleryCopy.next);
  const counter = document.createElement('span');
  counter.setAttribute('role', 'status');
  counter.setAttribute('aria-live', 'polite');
  controls.append(previous, counter, next);
  bottom.append(caption, controls);
  dialog.append(toolbar, stage, bottom);
  const render = () => {
    image.src = items[index].dataset.src;
    image.alt = items[index].dataset.alt;
    caption.textContent = image.alt;
    counter.textContent = `${index + 1} / ${items.length}`;
  };
  const move = step => { index = (index + step + items.length) % items.length; render(); };
  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      move(event.key === 'ArrowRight' ? 1 : -1);
    }
    if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      index = event.key === 'Home' ? 0 : items.length - 1;
      render();
    }
  });
  let touch = null;
  stage.addEventListener('touchstart', event => {
    touch = event.touches.length === 1 ? {x:event.touches[0].clientX, y:event.touches[0].clientY} : null;
  }, {passive:true});
  stage.addEventListener('touchend', event => {
    if (!touch || event.touches.length || !event.changedTouches.length) { touch=null; return; }
    const dx = event.changedTouches[0].clientX - touch.x;
    const dy = event.changedTouches[0].clientY - touch.y;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy)*1.4) move(dx < 0 ? 1 : -1);
    touch = null;
  }, {passive:true});
  stage.addEventListener('touchcancel', () => { touch=null; }, {passive:true});
  dialog.addEventListener('close', () => {
    dialog.remove();
    opener.focus({preventScroll:true});
  });
  document.body.append(dialog);
  render();
  dialog.showModal();
  close.focus();
}
