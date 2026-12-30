/* Pages d'unité : l'encadré « Les mots à connaître » est construit à partir du lexique (lexique-data.js),
   pour être toujours identique à la page Lexique. Aucun mot à recopier ici. */
(function () {
  'use strict';
  const zone = document.querySelector('[data-unite-mots]');
  if (!zone || !window.LX_MOTS) return;
  const u = zone.dataset.uniteMots;
  const TH = window.LX_THEMES, CON = window.LX_CONCEPTS || [];
  const dansU = th => (TH[th] || {}).cat === u;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const norm = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’]/g, "'");
  const slug = s => norm(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  let ok = [];
  try { ok = JSON.parse(localStorage.getItem('fn-lexique') || '{}').ok || []; } catch (e) {}

  /* Mots essentiels : les mots-clés des grands concepts liés à cette unité */
  const ESS = (window.LX_ESSENTIELS || {})[u];
  const essentiels = new Set(ESS ? ESS.map(norm) : CON.filter(c => c.th.some(dansU)).flatMap(c => c.cles.map(norm)));
  const mots = window.LX_MOTS.filter(w => dansU(w.th)).map(w => Object.assign({}, w, {
    id: 'mot-' + slug(w.m), cat: (TH[w.th] || {}).cat, ess: essentiels.has(norm(w.m))
  })).sort((a, b) => (b.ess - a.ess) || a.m.localeCompare(b.m, 'fr', { sensitivity: 'base' }));
  if (!mots.length) return;

  const themes = Object.keys(TH).filter(k => mots.some(w => w.th === k));
  const nbOk = mots.filter(w => ok.includes(w.id)).length;
  zone.innerHTML = `<p class="sm-intro"><b>${mots.length} mots</b> à maîtriser dans cette unité. Touche un mot pour voir sa définition.
      <span class="sm-legende"><i class="sm-etoile" aria-hidden="true">★</i> mot essentiel${nbOk ? ` · <i class="sm-v" aria-hidden="true">✓</i> ${nbOk} déjà maîtrisé${nbOk > 1 ? 's' : ''}` : ''}</span></p>` +
    themes.map(k => `<div class="sm-groupe c-${TH[k].cat}"><h3>${esc(TH[k].t)}</h3><div class="sm-puces">` +
      mots.filter(w => w.th === k).map(w => `<button type="button" class="sm-puce${w.ess ? ' ess' : ''}${ok.includes(w.id) ? ' ok' : ''}" aria-expanded="false" data-id="${w.id}">${w.ess ? '<i class="sm-etoile" aria-hidden="true">★</i>' : ''}${esc(w.m)}${ok.includes(w.id) ? '<i class="sm-v" aria-label="maîtrisé">✓</i>' : ''}</button>`).join('') +
      `</div><div class="sm-def" hidden></div></div>`).join('');

  zone.addEventListener('click', e => {
    const b = e.target.closest('.sm-puce');
    if (!b) return;
    const g = b.closest('.sm-groupe'), def = g.querySelector('.sm-def');
    const ouvert = b.getAttribute('aria-expanded') === 'true';
    zone.querySelectorAll('.sm-puce[aria-expanded="true"]').forEach(x => x.setAttribute('aria-expanded', 'false'));
    zone.querySelectorAll('.sm-def').forEach(d => { d.hidden = true; });
    if (ouvert) return;
    const w = mots.find(x => x.id === b.dataset.id);
    b.setAttribute('aria-expanded', 'true');
    def.innerHTML = `<p class="sm-def-mot">${esc(w.m)}</p><p>${esc(w.d)}</p>${w.ex ? `<p class="sm-def-ex"><b>Exemple :</b> ${esc(w.ex)}</p>` : ''}
      <p class="sm-def-liens">${w.p ? `<a href="${w.p}.html">Voir la page <span aria-hidden="true">→</span></a>` : ''}<a href="lexique.html?u=${u}#${w.id}">Dans mon lexique <span aria-hidden="true">→</span></a></p>`;
    def.hidden = false;
  });
})();
