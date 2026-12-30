/* Le plan des unités : toucher une station, une ligne ou un trajet.
   Les données (stations, correspondances, trajets) sont dans la page, dans #plan-data. */
(function () {
  'use strict';
  const brut = document.getElementById('plan-data');
  if (!brut) return;
  const D = JSON.parse(brut.textContent);
  const NS = 'http://www.w3.org/2000/svg';
  const carte = document.querySelector('.pl-carte');
  const info = document.querySelector('.pl-info');
  const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const k = h => 'c-' + D.un[D.st[h].u].k;
  const vide = info.innerHTML;

  /* Épreuves Jedi réussies (B ou A) : station pleine, comme sur la ligne de chaque unité */
  let badges = {};
  try { badges = JSON.parse(localStorage.getItem('fn-jedi-badges') || '{}') || {}; } catch (e) {}
  const reussi = h => badges[h] && (badges[h].niveau === 'A' || badges[h].niveau === 'B');
  $$('.pl-st').forEach(a => { if (reussi(a.dataset.h)) a.classList.add('ok'); });

  const liens = h => D.co.filter(c => c[0] === h || c[1] === h).map(c => ({ h: c[0] === h ? c[1] : c[0], t: c[2], pied: c[3] }));

  /* Allume les stations de la liste (null = tout le réseau) */
  function allumer(liste, lignes, choisie, numeros) {
    carte.classList.toggle('filtre', !!liste);
    $$('.pl-st', carte).forEach(a => {
      const h = a.dataset.h, i = liste ? liste.indexOf(h) : -1;
      a.classList.toggle('vif', i >= 0);
      a.classList.toggle('choisie', h === choisie);
      a.classList.toggle('numero', !!numeros && i >= 0);
      a.querySelector('.pl-num').textContent = numeros && i >= 0 ? i + 1 : '';
    });
    $$('.pl-ligne, .pl-tete', carte).forEach(l => l.classList.toggle('vif', !!lignes && lignes.includes(l.dataset.u)));
    $$('.pl-corr', carte).forEach(c => c.classList.toggle('vif', !!liste && !numeros && (choisie ? c.dataset.a === choisie || c.dataset.b === choisie : liste.includes(c.dataset.a) || liste.includes(c.dataset.b))));
    $$('.pl-pied', carte).forEach(g => { g.textContent = ''; });
  }

  /* Trace un passage à pied (pointillés) entre deux stations éloignées */
  function pointilles(a, b) {
    $$('.plan-svg', carte).forEach(svg => {
      const p = [a, b].map(h => { const e = svg.querySelector('.pl-st[data-h="' + h + '"]'); return [+e.dataset.x, +e.dataset.y]; });
      const dx = p[1][0] - p[0][0], dy = p[1][1] - p[0][1];
      const mx = (p[0][0] + p[1][0]) / 2 - dy * .12, my = (p[0][1] + p[1][1]) / 2 + dx * .12;
      const t = document.createElementNS(NS, 'path');
      t.setAttribute('d', `M${p[0][0]} ${p[0][1]}Q${mx} ${my} ${p[1][0]} ${p[1][1]}`);
      svg.querySelector('.pl-pied').appendChild(t);
    });
  }

  const presser = (sel, b) => $$(sel).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  const boutonTout = document.querySelector('[data-ligne=""]');
  function montrer() { info.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'nearest' }); }

  function tout() {
    allumer(null); info.innerHTML = vide;
    presser('[data-ligne]', boutonTout); presser('[data-trajet]', null);
  }
  function station(h) {
    const s = D.st[h], u = D.un[s.u], L = liens(h);
    allumer([h].concat(L.map(x => x.h)), [s.u], h);
    L.filter(x => x.pied).forEach(x => pointilles(h, x.h));
    presser('[data-ligne]', null); presser('[data-trajet]', null);
    info.innerHTML = `<div class="pl-fiche ${k(h)}"><p class="pl-ou"><b>${s.u}</b> ${esc(u.t)}${reussi(h) ? ' <span class="pl-ok">Épreuve Jedi réussie</span>' : ''}</p><h3>${esc(s.t)}</h3><p>${s.d}</p><a class="btn" href="${h}.html">Ouvrir la page <span aria-hidden="true">→</span></a></div>`
      + `<div class="pl-corrs"><p class="pl-ou">En correspondance avec</p>${L.map(x => `<button type="button" class="pl-vers ${k(x.h)}" data-vers="${x.h}"><b>${D.st[x.h].u}</b><span><strong>${esc(D.st[x.h].t)}</strong><span>${esc(x.t)}</span></span></button>`).join('')}</div>`;
    montrer();
  }
  function ligne(c, b) {
    if (!c) return tout();
    const u = D.un[c], L = Object.keys(D.st).filter(h => D.st[h].u === c);
    allumer(L, [c]);
    presser('[data-ligne]', b); presser('[data-trajet]', null);
    info.innerHTML = `<div class="pl-fiche c-${u.k} seule"><p class="pl-ou"><b>${c}</b> ${L.length} stations</p><h3>${esc(u.t)}</h3><p>${u.d}</p><a class="btn" href="${u.h}.html">Ouvrir l’unité <span aria-hidden="true">→</span></a></div>`;
    montrer();
  }
  function trajet(i, b) {
    const t = D.tr[i];
    allumer(t.s, null, null, true);
    presser('[data-ligne]', null); presser('[data-trajet]', b);
    info.innerHTML = `<div class="pl-fiche seule"><p class="pl-ou">Trajet conseillé</p><h3>${esc(t.t)}</h3><p>${esc(t.d)}</p><ol class="pl-etapes">${t.s.map((h, n) => `<li class="${k(h)}"><a href="${h}.html"><b>${n + 1}</b><span>${esc(D.st[h].t)}</span></a></li>`).join('')}</ol></div>`;
    carte.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  }

  carte.addEventListener('click', e => {
    const s = e.target.closest('.pl-st'), t = e.target.closest('.pl-tete');
    if (s) { e.preventDefault(); station(s.dataset.h); }
    else if (t) { e.preventDefault(); ligne(t.dataset.u, document.querySelector('[data-ligne="' + t.dataset.u + '"]')); }
    else if (carte.classList.contains('filtre')) tout();
  });
  document.addEventListener('click', e => {
    const l = e.target.closest('[data-ligne]'), t = e.target.closest('[data-trajet]'), v = e.target.closest('[data-vers]');
    if (l) ligne(l.dataset.ligne, l);
    if (t) t.getAttribute('aria-pressed') === 'true' ? tout() : trajet(+t.dataset.trajet, t);
    if (v) station(v.dataset.vers);
  });

  /* plan-des-unites.html#u3 ou #canva… : la ligne ou la station est déjà choisie */
  const a = decodeURIComponent(location.hash.slice(1));
  if (D.st[a]) station(a);
  else if (D.un[a.toUpperCase()]) ligne(a.toUpperCase(), document.querySelector('[data-ligne="' + a.toUpperCase() + '"]'));
})();
