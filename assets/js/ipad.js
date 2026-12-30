/* Comment utiliser mon iPad ? : onglets, tour de l'iPad, « ce que je sais faire », batterie, accessibilité.
   Tout reste sur l'appareil (localStorage). Les coches et le niveau de batterie sont mémorisés par site.js ([data-memo]). */
(function () {
  const racine = document.querySelector('.ip');
  if (!racine) return;
  const $ = s => racine.querySelector(s);
  const $$ = s => [...racine.querySelectorAll(s)];
  const lire = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  const ecrire = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } };
  const calme = matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- Onglets ---------- */
  function onglet(id) {
    racine.querySelectorAll(':scope > section').forEach(s => { s.hidden = s.id !== id; });
    $$('[data-tab]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.tab === id)));
  }
  const haut = () => { const t = $('.ar-tete'); window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 90, behavior: 'instant' }); };
  $$('[data-tab]').forEach(b => b.addEventListener('click', () => onglet(b.dataset.tab)));
  $$('[data-go]').forEach(b => b.addEventListener('click', () => { onglet(b.dataset.go); haut(); }));
  const depuisAdresse = () => {
    const id = location.hash.slice(1);
    if (racine.querySelector(`[data-tab="${id}"]`)) { onglet(id); setTimeout(haut, 120); }
    else if (id.startsWith('k-') && document.getElementById(id)) voir(id);
  };
  window.addEventListener('hashchange', depuisAdresse);
  if (location.hash) window.addEventListener('load', depuisAdresse);

  /* Aller à une compétence de la liste et l'ouvrir */
  function voir(id) {
    const k = document.getElementById(id);
    if (!k) return;
    onglet('jesais');
    if (window.Volets) Volets.ouvrir(k);
    filtrer('tout');
    plier(k.closest('.ip-cat'), true);
    k.querySelector('details').open = true;
    setTimeout(() => window.scrollTo({ top: k.getBoundingClientRect().top + window.scrollY - 110, behavior: 'instant' }), 60);
  }
  racine.addEventListener('click', e => { const b = e.target.closest('[data-voir]'); if (b) voir(b.dataset.voir); });

  /* Animations des gestes : en pause si l'élève préfère moins de mouvement */
  const anims = () => $$('svg.ip-geste').forEach(s => { if (s.pauseAnimations) calme.matches ? s.pauseAnimations() : s.unpauseAnimations(); });
  anims(); calme.addEventListener?.('change', anims);

  /* ---------- Mon modèle d'iPad ('9' = 8e ou 9e génération, '10' = 10e ou 11e) ---------- */
  let modele = lire('fn-ipad-modele', '9');
  function choisirModele(m) {
    modele = m === '10' ? '10' : '9';
    racine.dataset.modele = modele;
    $$('button[data-modele]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.modele === modele)));
    ecrire('fn-ipad-modele', modele);
    montrer('');
  }
  $$('button[data-modele]').forEach(b => b.addEventListener('click', () => choisirModele(b.dataset.modele)));

  /* ---------- Tour de l'iPad ---------- */
  const infos = $$('.ip-info');
  const pts = () => $$(`.ip-ipad[data-m="${modele}"] .ip-pt`);
  const ordre = () => pts().map(p => p.dataset.z);
  let vus = lire('fn-ipad-tour', []), actuel = '';
  const suiv = $('[data-tour="suiv"]'), prec = $('[data-tour="prec"]');
  function montrer(z) {
    actuel = z;
    infos.forEach(i => { i.hidden = i.dataset.zone !== z || (!!z && i.dataset.m !== modele); });
    pts().forEach(p => { p.classList.toggle('actif', p.dataset.z === z); p.setAttribute('aria-pressed', String(p.dataset.z === z)); });
    const cle = modele + ':' + z;
    if (z && !vus.includes(cle)) { vus.push(cle); ecrire('fn-ipad-tour', vus); }
    majTour();
  }
  function majTour() {
    const o = ordre();
    pts().forEach(p => p.classList.toggle('vu', vus.includes(modele + ':' + p.dataset.z)));
    const i = o.indexOf(actuel);
    prec.hidden = i <= 0;
    suiv.textContent = i < 0 ? 'Visite guidée →' : i === o.length - 1 ? 'Recommencer ↺' : 'Suivant →';
    const n = o.filter(z => vus.includes(modele + ':' + z)).length;
    $('#ip-vu').innerHTML = n === o.length ? '<strong>Bravo !</strong> Tu as découvert toutes les parties de ton iPad.'
      : `Tu as découvert <strong>${n}</strong> partie${n > 1 ? 's' : ''} sur ${o.length}.`;
  }
  $$('.ip-pt').forEach(p => p.addEventListener('click', () => montrer(p.dataset.z)));
  suiv.addEventListener('click', () => { const o = ordre(), i = o.indexOf(actuel); montrer(o[i === o.length - 1 ? 0 : i + 1]); });
  prec.addEventListener('click', () => { const o = ordre(), i = o.indexOf(actuel); if (i > 0) montrer(o[i - 1]); });
  choisirModele(modele);

  /* ---------- Ce que je sais faire ---------- */
  const ks = $$('.ip-k'), total = ks.length;
  let filtre = 'tout';
  /* Catégories repliables : chacune s'ouvre et se ferme seule, plusieurs peuvent rester ouvertes */
  const cats = $$('.ip-cat');
  function plier(c, ouvrir) {
    c.classList.toggle('pliee', !ouvrir);
    c.querySelector('.ip-cat-btn').setAttribute('aria-expanded', String(ouvrir));
  }
  cats.forEach(c => {
    const h = c.querySelector('h3'), b = document.createElement('button'), l = c.querySelector('.ip-ks');
    b.type = 'button'; b.className = 'ip-cat-btn'; b.textContent = h.textContent;
    l.id = l.id || 'ip-ks-' + c.dataset.cat; b.setAttribute('aria-controls', l.id);
    h.textContent = ''; h.append(b);
    b.addEventListener('click', () => plier(c, c.classList.contains('pliee')));
  });
  cats.forEach((c, i) => plier(c, i === 0));   // à l'arrivée : la première seulement
  function filtrer(f) {
    filtre = f;
    $$('[data-filtre]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filtre === f)));
    ks.forEach(k => { const ok = k.classList.contains('fait'); k.hidden = (f === 'sais' && !ok) || (f === 'apprendre' && ok); });
    $$('.ip-cat').forEach(c => { c.hidden = !c.querySelector('.ip-k:not([hidden])'); });
    /* la catégorie ouverte est vide avec ce filtre : on ouvre la première qui reste */
    const reste = cats.filter(c => !c.hidden);
    if (reste.length && !reste.some(c => !c.classList.contains('pliee'))) plier(reste[0], true);
  }
  $$('[data-filtre]').forEach(b => b.addEventListener('click', () => filtrer(b.dataset.filtre)));
  const message = (n, p) => n === 0 ? 'Commence par les bases : touche « Comment faire ? » et essaie sur ton iPad.'
    : p === 1 ? 'Bravo, tu maîtrises ton iPad !' : p >= .7 ? 'Super, tu es presque autonome !'
    : p >= .35 ? 'Bien joué, tu progresses !' : 'C’est parti ! Continue à cocher ce que tu sais faire.';
  function bilan() {
    let n = 0;
    ks.forEach(k => { const ok = k.querySelector('input').checked; k.classList.toggle('fait', ok); if (ok) n++; });
    $$('.ip-cat').forEach(c => {
      const l = [...c.querySelectorAll('.ip-k')], f = l.filter(k => k.classList.contains('fait')).length;
      const b = c.querySelector('.ip-cat-n'); b.textContent = `${f} / ${l.length}`; b.classList.toggle('complet', f === l.length);
      c.querySelector('.ip-cat-barre i').style.width = (l.length ? f / l.length * 100 : 0) + '%';
      c.classList.toggle('complete', f === l.length);
    });
    const p = total ? n / total : 0;
    $('#ip-n').textContent = n;
    $('#ip-pct').textContent = Math.round(p * 100) + ' %';
    $('.ip-anneau .val').setAttribute('stroke-dasharray', `${(p * 100).toFixed(1)} 100`);
    $('.ip-anneau .val').style.opacity = n ? 1 : 0;
    $('#ip-msg').textContent = message(n, p);
    $('#ip-bravo').hidden = n !== total;
    if (filtre !== 'tout') filtrer(filtre);
  }
  $('.ip-sais').addEventListener('change', e => { if (e.target.matches('.ip-coche input')) bilan(); });
  document.addEventListener('DOMContentLoaded', bilan);   // après la restauration des coches par site.js
  bilan();

  /* ---------- Ma batterie : niveau du matin ---------- */
  const rg = $('#ip-niveau');
  function niveau() {
    const v = Number(rg.value);
    const c = v >= 80 ? 'ok' : v >= 50 ? 'moyen' : v >= 20 ? 'bas' : 'vide';
    const T = {
      ok: ['Parfait !', 'Tu peux attaquer la journée de cours sereinement.'],
      moyen: ['Ça peut aller…', 'Tu risques d’être juste en fin de journée. Pense à baisser la luminosité, et recharge bien ce soir.'],
      bas: ['Attention !', 'Ta batterie ne tiendra sans doute pas la journée. Baisse la luminosité, préviens ton professeur et active le mode économie d’énergie dès que tu passes sous 20 %.'],
      vide: ['Batterie presque vide !', 'Active tout de suite le mode économie d’énergie et demande où recharger. Ce soir : branche ton iPad !'],
    }[c];
    $('#ip-pile-v').style.width = v + '%';
    $('.ip-pile').dataset.c = c;
    $('#ip-pile-txt').textContent = v + ' %';
    $('#ip-niveau-o').textContent = v + ' %';
    rg.style.setProperty('--v', v + '%');
    $('#ip-niveau-msg').innerHTML = `<strong>${T[0]}</strong> ${T[1]}`;
    $('#ip-niveau-msg').dataset.c = c;
  }
  rg.addEventListener('input', niveau); rg.addEventListener('change', niveau);
  niveau();

  /* ---------- Vrai ou faux (une question à la fois, jeux.js) ---------- */
  const vf = $('#ip-vfs');
  if (vf) {
    const z = document.createElement('div'), items = [...vf.children].map(li => {
      const q = li.querySelector('.ip-vf-q').cloneNode(true); q.querySelector('span').remove();
      return { t: q.innerHTML, c: li.dataset.bon === 'v' ? 0 : 1, e: li.querySelector('.ip-vf-r').innerHTML };
    });
    $('#ip-vf-score').remove(); $('#ip-vf-raz').closest('p').remove(); z.id = 'ip-vf-jeu'; vf.replaceWith(z);
    Formats.simple(z, 'fn-ex-ip-vf', { id: 'ip-vf', cats: ['Vrai', 'Faux'], items, parfait: 'Bravo, expert de la batterie !' });
  }

  /* ---------- Accessibilité : filtre par besoin ---------- */
  const besoins = $$('.ip-besoin'), acs = $$('.ip-ac');
  function besoin(b) {
    besoins.forEach(x => x.setAttribute('aria-pressed', String(x.dataset.besoin === b)));
    acs.forEach(a => { a.hidden = !!b && a.dataset.besoin !== b; });
    ecrire('fn-ipad-besoin', b);
  }
  /* Chaque réglage se déplie à la demande, un seul à la fois */
  const acOuvrir = a => acs.forEach(x => { const o = x === a; x.classList.toggle('ouvert', o); x.querySelector('.ip-ac-b').setAttribute('aria-expanded', String(o)); });
  acs.forEach(a => {
    const h = a.querySelector('h3'), b = document.createElement('button');
    b.type = 'button'; b.className = 'ip-ac-b'; b.append(...h.childNodes); h.append(b);
    b.addEventListener('click', () => {
      acOuvrir(a.classList.contains('ouvert') ? null : a);
      const y = a.getBoundingClientRect().top;
      if (y < 90 || y > innerHeight * .6) window.scrollTo({ top: y + window.scrollY - 110, behavior: 'instant' });
    });
  });
  if (acs.length) { acs[0].parentElement.classList.add('repli'); acOuvrir(null); }
  besoins.forEach(x => x.addEventListener('click', () => { acOuvrir(null); besoin(x.dataset.besoin); }));
  besoin(lire('fn-ipad-besoin', ''));
})();

/* Agrandir une capture d'écran (fiches d'accessibilité) */
document.addEventListener('click', e => {
  const b = e.target.closest('.ip-zoom');
  if (!b) return;
  const img = b.querySelector('img');
  const layer = document.createElement('div');
  layer.className = 'ip-zoom-layer'; layer.setAttribute('role', 'dialog'); layer.setAttribute('aria-label', img.alt);
  layer.innerHTML = `<img src="${img.src}" alt="${img.alt}">`;
  const fermer = () => { layer.remove(); document.removeEventListener('keydown', esc); b.focus(); };
  const esc = ev => { if (ev.key === 'Escape') fermer(); };
  layer.addEventListener('click', fermer); document.addEventListener('keydown', esc);
  document.body.appendChild(layer);
});
