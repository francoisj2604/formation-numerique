/* Passeport : « Mes erreurs à revoir ». Les questions ratées sont notées par window.Revoir (site.js), sur l'appareil seulement (fn-revoir).
   Une bonne réponse ici retire la question. Les badges ne changent pas. La vue garde son état quand jedi.js redessine le passeport. */
(function () {
  'use strict';
  const PAR_SERIE = 10, R = window.Revoir; if (!R) return;
  const noms = {}; (function lireNav(l) { l.forEach(x => { if (x.h) noms[x.h] = x.t.replace(/'/g, '’'); Object.values(x).forEach(v => { if (Array.isArray(v)) lireNav(v); }); }); })(window.NAV || []);
  const nom = p => noms[p] || 'Formation numérique', url = q => q.p + '.html' + (q.s ? '#' + q.s : '');
  const pl = (n, mot) => `${n} ${mot}${n > 1 ? 's' : ''}`;
  const IC = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const OK = IC('<path d="M20 6 9 17l-5-5"/>'), KO = IC('<path d="M18 6 6 18"/><path d="m6 6 12 12"/>');
  const sec = document.createElement('section');
  sec.className = 'card jd-carte rv-bloc'; sec.id = 'erreurs';
  let serie = null;   // { l: [[clé, question, ordre des réponses]], i, bons, rep }
  const listes = () => { const l = Object.entries(R.lire().q).sort((a, b) => a[1].d - b[1].d); return [l.filter(x => x[1].o), l.filter(x => !x[1].o)]; };
  const titre = n => `<h2 class="mi-titre" tabindex="-1"><span class="mi-ic" aria-hidden="true">${IC('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>')}</span>Mes erreurs à revoir <span class="jd-compte">${n}</span></h2>`;
  const cadrer = () => { sec.querySelector('h2, h3').focus({ preventScroll: true }); window.scrollTo({ top: sec.getBoundingClientRect().top + scrollY - 90, behavior: 'instant' }); };

  function accueil() {
    serie = null;
    const [qs, ex] = listes(), n = R.lire().n || 0, parPage = {};
    qs.forEach(([, q]) => { parPage[q.p] = (parPage[q.p] || 0) + 1; });
    const appris = n ? `<p class="rv-appris">${OK}<span>${n > 1 ? `<strong>${n} erreurs</strong> déjà comprises.` : '<strong>1 erreur</strong> déjà comprise.'} Bravo !</span></p>` : '';
    if (!qs.length && !ex.length) { sec.innerHTML = titre(0) + `<p class="jd-vide">Rien à revoir pour le moment. Quand tu te trompes dans un exercice, la question arrive ici toute seule.</p>` + appris; return; }
    sec.innerHTML = titre(qs.length + ex.length) + `<p class="etq etq-simple">${IC('<path d="M12 20h9"/><path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z"/>')}Entraînement</p><p class="jd-aide">Refais ici les questions que tu as ratées. Une bonne réponse, et la question quitte la liste. Tes badges ne changent pas : pour les améliorer, recommence l’exercice sur sa page. Cette liste reste sur cet appareil.</p>${appris}`
      + (qs.length ? `<p class="rv-actions"><button type="button" class="btn" data-rv="tout">Commencer : ${pl(Math.min(PAR_SERIE, qs.length), 'question')}</button></p><h3>Ou choisis une page</h3><ul class="rv-pages">${Object.entries(parPage).map(([p, k]) => `<li><button type="button" data-rv-page="${p}"><strong>${nom(p)}</strong><span>${pl(k, 'question')}</span><i aria-hidden="true">→</i></button></li>`).join('')}</ul>` : '')
      + (ex.length ? `<h3>À recommencer sur la page</h3><ul class="rv-pages">${ex.map(([, q]) => `<li><a href="${url(q)}"><strong>${q.x}</strong><span>${nom(q.p)}</span><i aria-hidden="true">→</i></a></li>`).join('')}</ul>` : '')
      + '<p class="rv-actions"><button type="button" class="btn ghost" data-rv="vider">Réinitialiser</button></p>';
  }
  function lancer(p) {
    const l = listes()[0].filter(([, q]) => !p || q.p === p).slice(0, PAR_SERIE);
    if (!l.length) return accueil();
    serie = { l: l.map(([k, q]) => [k, q, Melange.libre(q.o)]), i: 0, bons: 0, rep: null };
    question(); cadrer();
  }
  function question() {
    const { l, i, rep } = serie, [, q, ordre] = l[i], fini = rep != null, juste = rep === q.c;
    sec.innerHTML = `<div class="rv-haut"><span>Question ${i + 1} sur ${l.length}</span><span>${nom(q.p)}</span></div><div class="cx-barre" aria-hidden="true"><span style="width:${(i + (fini ? 1 : 0)) / l.length * 100}%"></span></div>
<h3 class="rv-ex" tabindex="-1">${q.x}</h3><div class="rv-q">${q.t}</div>
<div class="rv-opts" role="group" aria-label="Réponses">${ordre.map(j => `<button type="button" class="rv-o${fini && j === rep ? juste ? ' juste' : ' faux' : ''}" data-rv-rep="${j}" aria-pressed="${rep === j}"${fini ? ' disabled' : ''}>${q.o[j]}</button>`).join('')}</div>
<div class="rv-retour" role="status">${fini ? `<p class="ex-expl">${juste ? `<b class="ok">${OK}Exact, c’est compris !</b> ${q.e || ''}` : `<b class="ko">${KO}Pas encore.</b> Relis la page pour trouver la réponse. La question reste dans ta liste.`}</p>` : ''}</div>
<p class="rv-actions">${fini ? `<button type="button" class="btn" data-rv="suite">${i + 1 < l.length ? 'Question suivante' : 'Voir mon bilan'} <span aria-hidden="true">→</span></button>` : ''}${fini && !juste ? `<a class="btn ghost" href="${url(q)}">Relire la page <span aria-hidden="true">→</span></a>` : ''}<button type="button" class="btn ghost" data-rv="arret">Arrêter</button></p>`;
  }
  function bilan() {
    const { l, bons } = serie, reste = listes()[0].length;
    sec.innerHTML = titre(reste + listes()[1].length) + `<p class="rv-bilan"><strong>${bons} sur ${l.length}</strong>${bons === l.length ? 'Tout est compris. Bravo !' : bons ? 'Tu progresses. Les autres questions restent dans ta liste.' : 'Relis les pages, puis réessaie : les questions t’attendent ici.'}</p>
<p class="rv-actions">${reste ? '<button type="button" class="btn" data-rv="tout">Continuer</button>' : ''}<button type="button" class="btn ghost" data-rv="arret">${reste ? 'Voir ma liste' : 'Terminer'}</button></p>`;
    cadrer();
  }
  sec.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const d = b.dataset;
    if (d.rvPage) lancer(d.rvPage);
    else if (d.rvRep != null) {
      if (serie.rep != null) return;
      const [k, q] = serie.l[serie.i]; serie.rep = +d.rvRep;
      if (serie.rep === q.c) { serie.bons++; R.compris(k); } else R.encore(k);
      question(); sec.querySelector('[data-rv="suite"]').focus({ preventScroll: true });
    }
    else if (d.rv === 'tout') lancer();
    else if (d.rv === 'suite') { serie.i++; serie.rep = null; if (serie.i < serie.l.length) { question(); cadrer(); } else bilan(); }
    else if (d.rv === 'arret') { accueil(); cadrer(); }
    else if (d.rv === 'vider' && confirm('Vider la liste de tes erreurs ? Tes badges ne changent pas.')) { R.vider(); accueil(); cadrer(); }
  });
  accueil();
  window.RevoirVue = { placer(z) { if (z) { if (!serie) accueil(); z.replaceWith(sec); } } };
  window.addEventListener('pageshow', e => { if (e.persisted && !serie) accueil(); });
})();
