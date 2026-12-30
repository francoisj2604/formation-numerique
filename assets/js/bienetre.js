/* Mon temps d'écran : remue-méninges, test « accro ? », journal et conseils.
   Tout reste sur l'iPad (localStorage) : aucune réponse n'est envoyée. */
(function () {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const lire = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  const ecrire = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } };
  const oter = k => { try { localStorage.removeItem(k); } catch (e) { } };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- Questions sur la vidéo « Réseaux sociaux, tous accros ? » : simple exercice ---------- */
  const vq = $('#be-video-quiz');
  if (vq) Formats.simple(vq, 'fn-ex-be-video', { id: 'be-video', parfait: 'Parfait ! Tu as tout compris.', items: [
    { t: 'La « FOMO », c’est la peur de…', o: ['rater quelque chose', 'perdre son téléphone', 'parler devant la classe'], c: 0, e: 'FOMO vient de l’anglais « fear of missing out ». Cette peur te pousse à rester connecté.' },
    { t: 'Pourquoi est-ce si difficile d’ignorer une notification ?', o: ['Le cerveau réagit vite aux sons et aux lumières', 'Une notification annonce toujours une urgence', 'L’appareil se bloque tant qu’on ne l’ouvre pas'], c: 0, e: 'C’est un réflexe très ancien, qui servait à repérer les dangers.' },
    { t: 'Que ressent ton cerveau quand tu reçois un like ?', o: ['Une petite récompense', 'Une grande fatigue', 'Rien du tout'], c: 0, e: 'Il produit de la dopamine, liée au plaisir. Il a alors envie de recommencer.' },
    { t: 'Pourquoi les réseaux veulent-ils garder ton attention ?', o: ['Pour montrer plus de publicités', 'Pour économiser de l’électricité', 'Pour t’aider à faire tes devoirs'], c: 0, e: 'Plus tu restes, plus ils gagnent d’argent. On parle d’« économie de l’attention ».' },
    { t: 'Quel geste t’aide à garder le contrôle ?', o: ['Couper les notifications la nuit', 'Répondre à chaque message tout de suite', 'Dormir avec le téléphone près de l’oreiller'], c: 0, e: 'Prévois aussi des moments sans écran, par exemple pendant les repas.' }
  ] });

  /* ---------- Remue-méninges en hexagones ---------- */
  const zm = $('#be-mots');
  if (zm) {
    const K = 'fn-be-mots';
    let M = Object.assign({ vue: [], ouie: [], corps: [] }, lire(K, {}));
    const maj = () => $$('.be-sens', zm).forEach(z => {
      const s = z.dataset.sens;
      $('.be-hexas', z).innerHTML = M[s].map((m, i) => `<li><button type="button" class="be-hexa" data-i="${i}" aria-label="Enlever ${esc(m)}"><span>${esc(m)}</span></button></li>`).join('');
      $$('.be-idees button', z).forEach(b => { b.hidden = M[s].includes(b.textContent); });
    });
    const ajoute = (s, m) => { m = m.trim(); if (m && !M[s].includes(m) && M[s].length < 12) { M[s].push(m); ecrire(K, M); maj(); } };
    zm.addEventListener('submit', e => { e.preventDefault(); const i = $('input', e.target); ajoute(e.target.closest('.be-sens').dataset.sens, i.value); i.value = ''; });
    zm.addEventListener('click', e => {
      const z = e.target.closest('.be-sens'), h = e.target.closest('.be-hexa');
      if (h) { M[z.dataset.sens].splice(+h.dataset.i, 1); ecrire(K, M); maj(); }
      else if (e.target.closest('.be-idees button')) ajoute(z.dataset.sens, e.target.textContent);
      else if (e.target.closest('[data-be-vider]') && confirm('Effacer tous tes mots ?')) { M = { vue: [], ouie: [], corps: [] }; oter(K); maj(); }
    });
    maj();
  }

  /* ---------- Le test ---------- */
  const D = {
    temps: 'Le temps', sommeil: 'Le sommeil', concentration: 'La concentration',
    manque: 'Le manque', autres: 'Les autres et les loisirs', controle: 'Le contrôle',
  };
  const Q = [
    ['temps', 'Je reste sur mon téléphone plus longtemps que prévu.'],
    ['sommeil', 'La nuit, mon téléphone reste allumé tout près de mon lit.'],
    ['concentration', 'Pendant mes devoirs, je regarde chaque message dès qu’il arrive.'],
    ['manque', 'Je me sens mal ou je m’énerve quand je ne peux pas utiliser mon téléphone.'],
    ['autres', 'Je regarde mon écran à table ou pendant que quelqu’un me parle.'],
    ['controle', 'J’ai déjà essayé de diminuer, mais je n’y arrive pas.'],
    ['temps', 'Quand je fais défiler des vidéos ou que je joue, je ne vois plus l’heure passer.'],
    ['sommeil', 'Je suis encore sur un écran alors que je devrais dormir.'],
    ['concentration', 'Je prends mon téléphone par réflexe, sans savoir ce que je cherche.'],
    ['manque', 'Si j’oublie mon téléphone ou s’il n’a plus de batterie, je ne pense plus qu’à ça.'],
    ['autres', 'J’abandonne une activité que j’aime (sport, sortie, lecture…) pour rester sur un écran.'],
    ['controle', 'Je continue même quand ça me cause des problèmes : fatigue, disputes, mauvais points.'],
  ];
  const REP = ['Jamais', 'Parfois', 'Souvent'], KT = 'fn-be-test';
  const zt = $('#be-test');
  const bilan = r => { const s = {}; Object.keys(D).forEach(d => { s[d] = 0; }); Q.forEach(([d], i) => { s[d] += r[i] || 0; }); return s; };
  const fini = r => r.length === Q.length && r.every(x => x === 0 || x === 1 || x === 2);
  function conseille() {
    const r = lire(KT, []), ok = Array.isArray(r) && fini(r), s = ok ? bilan(r) : {};
    const max = ok ? Math.max(...Object.values(s)) : 0;
    // au maximum 3 cartes « Pour toi », les plus hautes d'abord
    const top = Object.keys(D).filter(d => max >= 2 && s[d] >= Math.max(2, max - 1)).sort((a, b) => s[b] - s[a]).slice(0, 3);
    $$('.be-conseil').forEach(c => c.classList.toggle('pour-toi', top.includes(c.dataset.d)));
    const a = $('#be-avis'); if (a) a.textContent = ok ? (max >= 2 ? 'D’après ton test, commence par les cartes marquées « Pour toi ».' : 'Ton test ne montre pas de point difficile : choisis les conseils qui te plaisent.') : 'Fais d’abord le test : le site te montrera les conseils les plus utiles pour toi.';
  }
  if (zt) {
    let r = lire(KT, []); if (!Array.isArray(r)) r = [];
    let n = Math.min(r.length, Q.length);
    const question = foc => {
      zt.innerHTML = `<p class="be-num">Question ${n + 1} / ${Q.length}</p><div class="be-barre" aria-hidden="true"><i style="width:${n / Q.length * 100}%"></i></div>
        <h3 class="be-q" tabindex="-1">${Q[n][1]}</h3><div class="be-reps">${REP.map((t, i) => `<button type="button" data-r="${i}" aria-pressed="${r[n] === i}">${t}</button>`).join('')}</div>
        <p class="sm-actions">${n ? '<button type="button" class="btn ghost" data-prec>← Question précédente</button>' : ''}</p>`;
      if (foc) $('.be-q', zt).focus({ preventScroll: true });
    };
    const resultat = foc => {
      const s = bilan(r), t = Object.values(s).reduce((a, b) => a + b, 0), z = t <= 7 ? 0 : t <= 15 ? 1 : 2;
      const T = [
        ['Tu gardes l’équilibre', 'Ton téléphone est un outil parmi d’autres. Continue comme ça, et garde un œil sur les barres les plus longues.'],
        ['À surveiller', 'Ton téléphone prend parfois un peu trop de place. Un ou deux petits changements peuvent déjà t’aider.'],
        ['Ton téléphone prend beaucoup de place', 'Ce n’est pas une faute : les applis sont faites pour te retenir. Choisis quelques conseils et parles-en à un adulte de confiance.'],
      ][z];
      const alerte = z < 2 && (s.manque === 4 || s.controle === 4) ? '<p class="be-alerte">Tu as répondu « Souvent » partout pour le <strong>manque</strong> ou le <strong>contrôle</strong>. Parles-en à un adulte de confiance : à deux, c’est plus facile.</p>' : '';
      zt.innerHTML = `<div class="be-res z${z}"><p class="be-num">Ton résultat</p><h3 class="be-q" tabindex="-1">${T[0]}</h3><p>${T[1]}</p>
        <div class="be-jauge" role="img" aria-label="${t} points sur 24"><i style="left:${t / 24 * 100}%"></i></div><p class="be-reperes" aria-hidden="true"><span>Équilibre</span><span>À surveiller</span><span>Beaucoup de place</span></p>${alerte}</div>
        <h4 class="be-h4">Où ton téléphone prend-il le plus de place ?</h4>
        <ul class="be-doms">${Object.keys(D).map(d => `<li><span>${D[d]}</span><span class="be-dom" aria-hidden="true"><i style="width:${s[d] / 4 * 100}%"></i></span><b>${['jamais', 'un peu', 'parfois', 'souvent', 'très souvent'][s[d]]}</b></li>`).join('')}</ul>
        <p class="ar-quiz-actions"><button type="button" class="btn" data-vers-conseils>Voir les conseils pour moi →</button><button type="button" class="btn ghost" data-refaire>Refaire le test</button></p>`;
      if (foc) $('.be-q', zt).focus({ preventScroll: true });
    };
    const affiche = foc => { if (n >= Q.length && fini(r)) resultat(foc); else { n = Math.min(n, Q.length - 1); question(foc); } conseille(); };
    zt.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.r) { r[n] = +b.dataset.r; n++; ecrire(KT, r); affiche(true); }
      else if ('prec' in b.dataset) { n--; affiche(true); }
      else if ('refaire' in b.dataset) { r = []; n = 0; oter(KT); affiche(true); }
      else if ('versConseils' in b.dataset) $('[data-tab="conseils"]').click();
    });
    affiche(false);
  }

  /* ---------- Mon journal : total et répartition par catégorie ---------- */
  const zj = $('#be-journal');
  if (zj) {
    const maj = () => {
      const c = { p: 0, d: 0, x: 0 }; let sans = 0;
      $$('.be-ligne', zj).forEach(l => { const m = Math.max(0, Math.min(1440, parseInt($('[data-min]', l).value, 10) || 0)), k = $('[data-cat]', l).value; if (k) c[k] += m; else sans += m; });
      const t = c.p + c.d + c.x + sans, o = $('#be-total');
      const h = m => (m >= 60 ? Math.floor(m / 60) + ' h ' + (m % 60 ? String(m % 60).padStart(2, '0') : '') : m + ' min').trim();
      o.innerHTML = t ? `<p><strong>Total : ${h(t)}</strong></p><div class="be-part" aria-hidden="true"><i class="p" style="flex:${c.p}"></i><i class="d" style="flex:${c.d}"></i><i class="x" style="flex:${c.x}"></i><i class="s" style="flex:${sans}"></i></div>
        <p class="be-cles"><span class="p">Pédagogique : ${h(c.p)}</span><span class="d">Découverte et créativité : ${h(c.d)}</span><span class="x">Distraction : ${h(c.x)}</span></p>` : '';
    };
    zj.addEventListener('input', maj); zj.addEventListener('change', maj); window.addEventListener('load', maj);
    zj.addEventListener('click', e => { if (e.target.closest('[data-imprimer]')) window.print(); });
  }

  /* ---------- Mes conseils : le plan se remplit tout seul ---------- */
  const zc = $('#be-conseils');
  if (zc) {
    const maj = () => {
      const L = $$('.be-conseil input:checked', zc).map(i => i.closest('label').textContent.trim());
      $('#be-plan').innerHTML = L.length ? `<ol>${L.map(t => `<li>${esc(t)}</li>`).join('')}</ol>${L.length > 3 ? '<p class="tf-astuce">C’est beaucoup d’un coup ! Garde les <strong>3 plus utiles</strong> : tu tiendras plus facilement.</p>' : ''}` : '<p class="be-vide">Coche des conseils ci-dessus : ils s’ajoutent ici.</p>';
    };
    zc.addEventListener('change', maj); window.addEventListener('load', maj); maj();
    conseille();
  }
})();
