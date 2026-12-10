// Keep the current section and archive query when changing language.
(() => {
  const update = () => document.querySelectorAll('.language-switch a').forEach(link => {
    const destination = new URL(link.getAttribute('href'), location.origin);
    destination.search = location.search;
    destination.hash = location.hash;
    link.href = destination.pathname + destination.search + destination.hash;
  });
  update();
  addEventListener('hashchange', update);
  addEventListener('portfolio:querychange', update);
})();
