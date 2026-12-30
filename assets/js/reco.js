/* « Entraîne ton fil » : un mini-algorithme de recommandation. Rien n'est envoyé : la partie reste dans la page. */
(function () {
  const zone = document.getElementById('rco-jeu'); if (!zone) return;
  const S = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const T = {
    sport: ['Sport', '<circle cx="12" cy="12" r="10"/><path d="m12 7 4.500 3.300-1.700 5.300H9.200l-1.700-5.300z"/><path d="M12 2v5M21.500 9l-5 1.300M18 20l-3.200-4.400M6 20l3.200-4.400M2.500 9l5 1.300"/>', ['Le but de l’année', 'Un saut incroyable à skate', 'S’échauffer en 3 minutes', 'Un match de basket en fauteuil', 'Les plus beaux arrêts']],
    animaux: ['Animaux', '<circle cx="11" cy="4" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="20" cy="16" r="2"/><path d="M9 10a5 5 0 0 1 5 5v3.500a3.500 3.500 0 0 1-6.840 1.045Q6.520 17.480 4.460 16.840A3.500 3.500 0 0 1 5.500 10Z"/>', ['Un chaton découvre la neige', 'Le chien qui ouvre les portes', 'Une loutre et son caillou', 'Des bébés tortues vers la mer', 'Le perroquet qui danse']],
    jeux: ['Jeux vidéo', '<path d="M6 11h4M8 9v4M15 12h.01M18 10h.01"/><path d="M17.320 5H6.680a4 4 0 0 0-3.978 3.590C2.600 9.420 2 14.460 2 16a3 3 0 0 0 3 3c1 0 1.500-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.540-.6-6.580-.7-7.410A4 4 0 0 0 17.320 5z"/>', ['Construire un château en 5 minutes', 'Le niveau que personne ne réussit', 'Trois astuces pour débuter', 'Un jeu fait par des élèves', 'La course la plus rapide']],
    cuisine: ['Cuisine', '<path d="M17 21a1 1 0 0 0 1-1v-5.350c0-.457.316-.844.727-1.041a4 4 0 0 0-2.134-7.589 5 5 0 0 0-9.186 0 4 4 0 0 0-2.134 7.588c.411.198.727.585.727 1.041V20a1 1 0 0 0 1 1ZM6 17h12"/>', ['Des gaufres comme à Liège', 'Un gâteau sans four', 'Le secret des frites', 'Une pizza en forme d’étoile', 'Trois goûters faciles']],
    sciences: ['Sciences', '<path d="M14 2v6a2 2 0 0 0 .245.960l5.510 10.080A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.960l5.510-10.080A2 2 0 0 0 10 8V2M6.453 15h11.094M8.500 2h7"/>', ['Pourquoi le ciel est bleu ?', 'Un volcan filmé par un drone', 'Vivre dans une station spatiale', 'Un robot sous la mer', 'Comment naît un arc-en-ciel ?']]
  };
  const K = Object.keys(T), TOURS = 12;
  let poids, vus, tour, serie, cur;
  const debut = () => { poids = {}; vus = {}; K.forEach(k => { poids[k] = 1; vus[k] = 0; }); tour = 0; serie = []; suivante(); };
  /* Les 5 premières vidéos montrent chaque thème une fois ; ensuite, plus le poids est grand, plus le thème revient. */
  function suivante() {
    if (tour >= TOURS) return fin();
    if (tour < 5) cur = K.filter(k => !vus[k]).sort(() => Math.random() - .5)[0];
    else { let r = Math.random() * K.reduce((s, k) => s + poids[k], 0); cur = K.find(k => (r -= poids[k]) < 0) || K[0]; }
    const titre = T[cur][2][vus[cur] % 5]; vus[cur]++; serie.push(cur); tour++;
    dessine(`<div class="rco-video"><span class="rco-ic">${S(T[cur][1])}</span><p class="rco-theme">${T[cur][0]}</p><p class="rco-titre">${titre}</p></div>
      <div class="rco-choix"><button type="button" class="btn" data-g="oui">Je regarde jusqu’au bout</button><button type="button" class="btn ghost" data-g="non">Je passe</button></div>`,
      `Vidéo ${tour} sur ${TOURS}`);
  }
  const parts = () => { const s = K.reduce((a, k) => a + poids[k], 0); return K.map(k => [k, Math.round(poids[k] / s * 100)]); };
  function dessine(gauche, compte) {
    zone.innerHTML = `<p class="rco-aide">Voici 12 vidéos inventées. Réagis comme tu le ferais vraiment, et observe ce que l’algorithme retient de toi.</p>
      <div class="rco-g"><div><p class="rco-compte">${compte}</p>${gauche}</div>
      <div><p class="rco-compte">Ce que l’algorithme pense de toi</p><ul class="rco-barres">${parts().map(([k, n]) => `<li><span>${T[k][0]}</span><i aria-hidden="true"><b style="width:${n}%"></b></i><em>${n} %</em></li>`).join('')}</ul></div></div>`;
  }
  function fin() {
    const p = parts().sort((a, b) => b[1] - a[1]), rares = p.filter(x => x[1] < 10).map(x => T[x[0]][0].toLowerCase());
    const net = p[0][1] >= 30;
    dessine(`<div class="rco-fin"><p class="rco-titre">${net ? `Ton fil est devenu « ${T[p[0][0]][0]} »` : 'Ton fil reste varié'}</p>
      <p>${net ? `En 12 vidéos, ${p[0][1]} % de tes prochaines propositions porteraient sur ce thème.` : 'Tu n’as pas laissé un seul thème prendre toute la place.'}${rares.length ? ` Tu ne verrais presque plus : <strong>${rares.join(', ')}</strong>. C’est le début d’une bulle.` : ''}</p>
      <p>Imagine le résultat après des milliers de vidéos ! Rejoue en changeant tes choix : que devient ton fil ?</p></div>
      <div class="rco-choix"><button type="button" class="btn" data-g="raz">Recommencer</button></div>`, 'Résultat');
  }
  zone.addEventListener('click', e => {
    const b = e.target.closest('[data-g]'); if (!b) return;
    if (b.dataset.g === 'raz') debut();
    else { poids[cur] = b.dataset.g === 'oui' ? poids[cur] * 1.5 : Math.max(.3, poids[cur] / 1.5); suivante(); }
    const s = zone.querySelector('[data-g]'); if (s) s.focus({ preventScroll: true });
  });
  debut();
})();
