/* Page « Mon bien-être numérique » : choix d'une vidéo et des 30 activités. Rien n'est enregistré ni envoyé. */
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.bn-films').forEach(f => {
    const cadre = f.querySelector('iframe'), B = [...f.querySelectorAll('[data-film]')];
    B.forEach(b => b.addEventListener('click', () => {
      if (b.getAttribute('aria-pressed') === 'true') return;
      B.forEach(x => x.setAttribute('aria-pressed', x === b));
      const neuf = cadre.cloneNode(); /* un nouveau cadre : pas d'étape en plus pour le bouton « retour » */
      neuf.src = 'https://www.youtube-nocookie.com/embed/' + b.dataset.film + '?rel=0';
      neuf.title = 'Vidéo : ' + b.lastChild.textContent + ' (Athénée Royal de Nivelles)';
      f.querySelector('iframe').replaceWith(neuf);
    }));
  });
  const boite = document.getElementById('bn-activites'); if (!boite) return;
  const A = [...boite.querySelectorAll('.bn-act')], L = [...boite.querySelectorAll('.bn-liste li')], F = [...boite.querySelectorAll('[data-app]')];
  let actif = '1';
  const montrer = (n, aller) => {
    actif = String(n);
    A.forEach(a => { a.hidden = a.dataset.n !== actif; });
    L.forEach(l => { const b = l.firstElementChild; b.setAttribute('aria-pressed', b.dataset.act === actif); });
    if (aller) { const h = boite.querySelector('.bn-act:not([hidden]) h3'); h.focus({ preventScroll: true }); boite.querySelector('.bn-vue').scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
  };
  const visibles = () => L.filter(l => !l.hidden).map(l => l.firstElementChild.dataset.act);
  L.forEach(l => l.firstElementChild.addEventListener('click', () => montrer(l.firstElementChild.dataset.act, true)));
  F.forEach(f => f.addEventListener('click', () => {
    F.forEach(x => x.setAttribute('aria-pressed', x === f));
    L.forEach(l => { l.hidden = !!f.dataset.app && !l.dataset.apps.split(' ').includes(f.dataset.app); });
    const v = visibles(); if (!v.includes(actif)) montrer(v[0]);
  }));
  boite.querySelector('[data-hasard]').addEventListener('click', () => {
    const v = visibles(), w = v.length > 1 ? v.filter(n => n !== actif) : v;
    montrer(w[Math.floor(Math.random() * w.length)], true);
  });
});
