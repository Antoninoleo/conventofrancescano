(() => {
  const fallback = `data:image/svg+xml,${encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 320"><rect width="480" height="320" fill="#e1ded5"/><text x="240" y="160" fill="#343630" text-anchor="middle" font-family="sans-serif" font-size="18">Image unavailable</text></svg>',
  )}`;
  function replaceMissingImage(img) {
    if (!(img instanceof HTMLImageElement) || img.classList.contains('image-unavailable')) return;
    img.closest('picture')?.querySelectorAll('source').forEach(source => source.remove());
    img.classList.add('image-unavailable');
    img.src = fallback;
  }
  document.addEventListener('error', e => replaceMissingImage(e.target), true);
  document.addEventListener('load', e => {
    if (e.target instanceof HTMLImageElement && e.target.getAttribute('src') !== fallback) {
      e.target.classList.remove('image-unavailable');
    }
  }, true);
  document.querySelectorAll('img[src]').forEach(img => {
    if (img.complete && !img.naturalWidth) replaceMissingImage(img);
  });

  const menu = document.querySelector('#mobile-nav');
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.m-menu');
  const page = document.querySelectorAll('main, footer');

  new MutationObserver(() => {
    page.forEach(region => { region.inert = !menu.hidden; });
  }).observe(menu, { attributes: true, attributeFilter: ['hidden'] });

  header.addEventListener('keydown', e => {
    if (e.key !== 'Tab' || menu.hidden) return;
    const items = [...header.querySelectorAll('a[href], button')].filter(el => el.getClientRects().length);
    const first = items[0];
    const last = items.at(-1);
    if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    } else if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    }
  });
  document.addEventListener('close', () => {
    if (document.activeElement === document.body && toggle.getClientRects().length) toggle.focus();
  }, true);
})();
