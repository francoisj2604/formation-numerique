/* Les fiches mémo : choix de la fiche, réponses, notes, impression. Les notes sont gardées sur l'appareil par [data-memo] (site.js). */
(function () {
  const $ = q => document.querySelector(q), T = q => [...document.querySelectorAll(q)];
  if (!$('.mo-onglets')) return;
  let fiche = $('.mo-fiche:not([hidden])');
  const ajuster = () => { if (!CSS.supports('field-sizing', 'content')) fiche.querySelectorAll('textarea').forEach(t => { t.style.height = 'auto'; if (t.value) t.style.height = t.scrollHeight + 'px'; }); };
  const cle = k => { const b = $(`.mo-pages [data-fiche="${k}"]`) || $(`.mo-pages[data-unite="${k}"] button`); return b && b.dataset.fiche; };   /* une unité ou « outils » : sa première fiche */
  function montrer(k) {
    const b = $(`.mo-pages [data-fiche="${k}"]`); if (!b) return;
    const u = b.parentElement.dataset.unite;
    T('.mo-onglets button').forEach(x => x.setAttribute('aria-pressed', x.dataset.unite === u));
    T('.mo-pages').forEach(x => { x.hidden = x.dataset.unite !== u; });
    T('.mo-pages button').forEach(x => x.setAttribute('aria-pressed', x === b));
    T('.mo-fiche').forEach(x => { x.hidden = x.id !== 'fiche-' + k; });
    fiche = $('#fiche-' + k);
    $('#mo-pdf').href = `../assets/pdf/fiche-memo-${k}.pdf`;
    $('#mo-unite').href = b.dataset.page + '.html'; $('#mo-nom').textContent = b.textContent;
    ajuster();
  }
  const choisir = k => { montrer(k); history.replaceState(null, '', '#' + k); };
  T('.mo-onglets button').forEach(b => b.addEventListener('click', () => choisir(cle(b.dataset.unite))));
  T('.mo-pages button').forEach(b => b.addEventListener('click', () => choisir(b.dataset.fiche)));
  T('.mo-voir').forEach(b => b.addEventListener('click', () => {
    const p = b.nextElementSibling; p.hidden = !p.hidden;
    b.setAttribute('aria-expanded', !p.hidden); b.textContent = p.hidden ? 'Voir les réponses' : 'Cacher les réponses';
  }));
  document.addEventListener('input', e => { if (e.target.closest('.mo-fiche textarea')) ajuster(); });
  $('#mo-aller').addEventListener('click', () => { const n = fiche.querySelector('.mo-notes'); n.scrollIntoView({ block: 'start' }); n.querySelector('textarea').focus({ preventScroll: true }); });
  $('#mo-imprimer').addEventListener('click', async () => {
    await Promise.all([...fiche.querySelectorAll('img')].map(i => { i.loading = 'eager'; return i.decode().catch(() => { }); }));
    window.print();
  });
  const adresse = () => { const h = location.hash.slice(1), k = h && cle(CSS.escape(h)); if (k) { montrer(k); scrollTo(0, 0); } };
  window.addEventListener('hashchange', adresse); adresse();
})();
