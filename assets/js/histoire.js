/* Ligne du temps : une adresse #personnage ouvre la bonne époque, montre la carte et la fait clignoter. */
(function () {
  'use strict';
  function montrer() {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    const el = document.getElementById(id);
    if (!el || !el.classList.contains('lt-evt')) return;
    const sec = el.closest('main section[id]');
    if (sec && sec.hidden) {
      const b = document.querySelector('[data-tab="' + sec.id + '"]');
      if (b) b.click();
    }
    setTimeout(() => {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.classList.add('lt-flash');
      setTimeout(() => el.classList.remove('lt-flash'), 2600);
    }, 150);
  }
  window.addEventListener('hashchange', montrer);
  if (document.readyState === 'complete') montrer(); else window.addEventListener('load', montrer);
})();


/* Toucher une image l'ouvre en grand ; toucher à nouveau (ou Échap) la referme */
(function () {
  document.addEventListener('click', e => {
    const img = e.target.closest('.lt-img:not(.lt-pegi) img');
    if (!img) return;
    const layer = document.createElement('div');
    layer.className = 'zoom-layer';
    const g = document.createElement('img');
    g.src = img.src; g.alt = img.alt;
    layer.appendChild(g);
    layer.addEventListener('click', () => layer.remove());
    document.addEventListener('keydown', ev => { if (ev.key === 'Escape') layer.remove(); }, { once: true });
    document.body.appendChild(layer);
  });
})();
