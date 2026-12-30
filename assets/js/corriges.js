/* Questions et corrections des évaluations, pour l'espace enseignant seulement (chargé par enseignant.js, après le mot de passe).
   Rien n'est recopié ici : tout est lu dans evaluations.js, donc la liste suit chaque changement.
   Nouveau format dans epreuve.js : ajouter sa correction dans F et son nom dans NOMS (sinon la question s'affiche avec ses réponses de secours, lues dans pts). */
(function () {
  'use strict';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  /* Texte sans balises ; « < 30 » dans un programme n'est pas une balise */
  const net = x => String(x == null ? '' : x).replace(/<i>(.*?)<\/i>/g, '($1) ').replace(/<\/small><b>|<\/b><small>|<\/span><small>/g, ' · ').replace(/<br>|<\/p><p>/g, ' ').replace(/<\/?(strong|p|br|img|b|i|small|span)\b[^>]*>/g, '').trim();
  const ok = x => `<b class="co-ok">✓ ${esc(net(x))}</b>`, non = x => `<span class="co-non">${esc(net(x))}</span>`, g = (x, b) => b ? ok(x) : non(x), fl = x => ` → ${ok(x)}`;
  const ul = l => `<ul>${l.map(x => `<li>${x}</li>`).join('')}</ul>`, p = t => `<p>${t}</p>`;
  const att = e => p('Un point par résultat :') + ul(e.attendu.map(ok)), choix = o => o.map((x, i) => g(x, !i)).join(' <i>/</i> ');
  const LAMPES = [128, 64, 32, 16, 8, 4, 2, 1];
  const PRISES = { hdmi: 'HDMI', rj45: 'RJ45', usbb: 'USB-B', vga: 'VGA', jack: 'jack', dp: 'DisplayPort', usba: 'USB-A', usbc: 'USB-C', c13: 'alimentation C13' };
  const cible = (e, n) => (e.reperes || [])[n] || (e.cibles ? e.cibles[n].replace(/^app:.*\|/, '').replace(/^cx:(.*)/, (m, c) => 'prise ' + (PRISES[c] || c.toUpperCase())) : 'repère ' + String.fromCharCode(65 + n));
  const F = {
    qcm: e => ul(e.pts[0][2].map((x, i) => g(x, !i))),
    ecrire: e => p('Réponses acceptées : ' + e.bon.map(ok).join(' ou ')) + '<p class="co-note">Majuscules, accents, espaces, points et tirets ne comptent pas.</p>',
    cocher: e => ul(e.o.map(x => g(x[0], x[1]))),
    trous: e => { let k = 0; return p(esc(net(e.texte)).replace(/___/g, () => ok(e.mots[k++]))) + p('Mots pièges : ' + e.pieges.map(non).join(', ')); },
    classer: e => ul(e.boites.map((b, j) => `<strong>${esc(net(b))}</strong>` + ul(e.cartes.filter(x => x[1] === j).map(x => ok(x[0]))))),
    ordre: e => `<ol class="co-ordre">${e.o.map(x => `<li>${esc(net(x))}</li>`).join('')}</ol>`,
    placer: e => ul(e.cartes.map(x => esc(net(x[0])) + fl(cible(e, x[1])))),
    bits: e => p('Lampes à allumer : ' + ok(LAMPES.filter(n => e.nombre & n).join(' + '))) + p('En binaire : ' + ok(e.nombre.toString(2).padStart(8, '0'))),
    stockage: e => ul(e.elements.map((x, i) => g(`${x[0]}, ${x[1]} (${x[3]})`, e.bons.includes(i)))) + att(e),
    exporter: att, robot: e => p(esc(e.desc)) + att(e),
    fichiers: e => ul(e.fichiers.map(x => `${esc(x.nom)}.${esc(x.ext)} : ${esc(net(x.c))}`)) + att(e),
    enquete: e => p('Tests utiles :') + ul(e.tests.map(x => `${g(x[0], x[2])} (${esc(x[1])})`)) + att(e),
    reperer: e => p('À toucher :') + ul(e.messages.map(x => g(x[0], x[1]))),
    messagerie: e => p('Messages reçus :') + ul(e.contacts[0].fil.map(x => esc(net(x)))) + p('Un point par bon geste :') + ul(['Ne pas répondre et ne pas se venger', 'Faire une capture avant de bloquer', 'Signaler et bloquer', 'Prévenir un adulte'].map(ok)),
    rediger: e => ul(e.champs.map(c => `<strong>${esc(c.l)}</strong> : ` + (c.o ? choix(c.o) : c.c.map(n => ok(e.contacts[n])).join(', ')))),
    boite: e => ul(e.mails.map(x => `<strong>${esc(x.de)}</strong> (${esc(x.adr)}), ${esc(net(x.objet))} : ${esc(net(x.corps))}${fl(e.actions[x.r])}`)),
    moderer: e => ul(e.posts.map(x => esc(net((x[0] + ' ' + x[1]).trim())) + fl(e.actions[x[2]]))),
    reglages: e => ul(e.lignes.map(x => { const v = n => x[4] ? x[4][n] : n ? 'activé' : 'coupé'; return `${esc(x[0])} : ` + (x[2] === x[3] ? `${esc(v(x[2]))} (à ne pas changer)` : esc(v(x[2])) + fl(v(x[3]))); })) + att(e),
    styler: e => ul(e.lignes.map(x => esc(net(x[0])) + fl(e.styles[x[1]]))),
    tableur: e => p('Départ : ' + esc(Object.entries(e.cellules).map(([a, t]) => `${a} = ${t}`).join(' ; '))) + ul(e.cibles.map(x => esc(x[0]) + fl(x[1]))) + '<p class="co-note">Toute formule qui donne le même résultat, même si les nombres changent, est acceptée.</p>',
    atelier: e => ul(e.champs.map(c => `<strong>${esc(c.l)}</strong> : ${choix(c.o)}`)),
    bug: e => `<ul class="co-prog">${e.lignes.map((x, i) => `<li style="--n:${x[2]}">${i === e.faute ? `<b class="co-faute">✗ ${esc(net(x[0]))}</b> (la ligne fautive)` : esc(net(x[0]))}</li>`).join('')}</ul>` + p('Correction : ' + choix(e.o)),
    blocs: e => `<ul class="co-prog">${e.lignes.map(x => `<li style="--n:${x[2]}">${esc(net(x[0])).replace('___', () => `[ ${choix(x[3])} ]`)}</li>`).join('')}</ul>`,
    page: e => (e.modele ? p(`${esc(e.modele.l || 'La vraie page')} : ${e.modele.z.map(x => esc(net(x[0]))).join(' / ')}`) : '') + p('À toucher :') + ul(e.zones.map(x => g(x[0], x[1]) + (x[1] === null ? ' (décor)' : ''))),
    motdepasse: e => p(`Profil de ${esc(e.qui)} : ${esc(e.fiche.map(x => x.join(' : ')).join(' · '))}`) + att(e),
    requete: e => p('Mots à garder :') + ul(e.mots.map(x => g(x[0], x[1]))),
    pegi: e => p(esc(e.jeu)) + ul(e.contenu.map(x => esc(net(x)))) + att(e)
  };
  const NOMS = { qcm: 'Choix multiple', ecrire: 'Réponse à écrire', cocher: 'Plusieurs bonnes réponses', trous: 'Texte à compléter', classer: 'Cartes à ranger', reperer: 'Éléments à repérer', ordre: 'À mettre dans l’ordre', placer: 'Étiquettes à placer', bits: 'Lampes à allumer' };
  const pt = n => `${n}\u00a0point${n > 1 ? 's' : ''}`, points = ev => ev.etapes.reduce((s, e) => s + e.pts.length, 0);
  function question(e, ev) {
    const f = F[e.f] || (x => x.pts.map(q => p(esc(net(q[1]))) + F.qcm({ pts: [q] })).join(''));
    const pq = new Map(); e.pts.forEach(q => { const t = ev.notions[q[0]].t; pq.set(t, (pq.get(t) || new Set()).add(net(q[3]))); });
    return `<li><p class="co-type">${NOMS[e.f] || 'Simulateur'} · ${pt(e.pts.length)}</p><h4>${esc(net(e.t || e.pts[0][1]).replace('___', '……'))}</h4>${e.t && e.q ? p(esc(net(e.q))) : ''}<div class="co-rep">${f(e)}</div><div class="co-pq">${[...pq].map(([t, l]) => p(`<em>${esc(t)}</em> : ${esc([...l].join(' '))}`)).join('')}</div></li>`;
  }
  const bareme = n => `${pt(n)} · B dès ${Math.ceil(n * .8 - 1e-9)} · C dès ${Math.ceil(n * .5)}`;
  const liste = ev => `<ol class="co-liste">${ev.etapes.map(e => question(e, ev)).join('')}</ol>`;

  function imprimer(titre, pages) {
    const f = document.createElement('section'); f.className = 'ens-fiche co-fiche';
    f.innerHTML = pages.map(x => `<article><header><p>Formation numérique · ${esc(titre)} · Document du professeur</p><h1>${esc(x.t)}</h1><p>${bareme(points(x.ev))}</p></header>${liste(x.ev)}</article>`).join('');
    document.querySelectorAll('.ens-fiche').forEach(x => x.remove()); document.body.append(f); document.body.classList.add('ens-imprime');
    window.addEventListener('afterprint', () => { document.body.classList.remove('ens-imprime'); f.remove(); }, { once: true });
    window.print();
  }
  /* zone : où dessiner ; o = { unites, unite, pages(unité) => [{h, t}], choisi(unité) } */
  function monter(zone, o) {
    let u = o.unite;
    const pages = () => o.pages(u).filter(x => window.EVALUATIONS[x.h]).map(x => ({ h: x.h, t: x.t, ev: window.EVALUATIONS[x.h] }));
    function dessiner() {
      const L = pages(), q = L.reduce((s, x) => s + x.ev.etapes.length, 0);
      zone.innerHTML = `<div class="ens-filtres"><div><span>Unité</span><div role="group" aria-label="Unité">${Object.keys(o.unites).map(k => `<button type="button" data-cu="${k}" aria-pressed="${k === u}">${k}</button>`).join('')}</div></div></div>
<p class="ens-sous">${u} · ${esc(o.unites[u].nom)} : ${L.length} évaluations, ${q} questions</p><div class="ens-btns"><button type="button" class="btn ghost" data-ci="">Imprimer toute l’unité</button></div>
${L.map((x, i) => `<details class="ens-tous co-page"><summary><span>${esc(x.t)}<small>${x.ev.etapes.length} questions · ${bareme(points(x.ev))}</small></span></summary><div class="ens-btns"><button type="button" class="btn ghost" data-ci="${i}">Imprimer cette liste</button><a class="btn ghost" href="${x.h}.html">Ouvrir la page</a></div><div class="co-corps" data-i="${i}"></div></details>`).join('')}`;
      zone.querySelectorAll('.co-page').forEach((d, i) => d.addEventListener('toggle', () => { const c = d.querySelector('.co-corps'); if (d.open && !c.firstChild) c.innerHTML = liste(L[i].ev); }));
    }
    zone.onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.cu) { u = b.dataset.cu; o.choisi(u); dessiner(); zone.querySelector(`[data-cu="${u}"]`).focus({ preventScroll: true }); }
      else if (b.dataset.ci != null) { const L = pages(); imprimer(`${u}, questions et corrections`, b.dataset.ci === '' ? L : [L[+b.dataset.ci]]); }
    };
    dessiner();
  }
  window.Corriges = { monter, formats: Object.keys(F) };
})();
