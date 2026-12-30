/* Présenter avec Keynote (U3) : la diapositive à réparer, la démonstration d'animations et le chronomètre.
   Tout est gardé sur l'appareil (fn-ky-*), rien n'est envoyé ni enregistré. Le quiz est dans ia.js. */
(function () {
  const $ = q => document.querySelector(q); if (!$('#ky-reparer')) return;
  const lire = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
  const ecrire = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } };
  const PHOTO = '<img src="../assets/img/lt/hamilton.webp" alt="Margaret Hamilton à côté d’une pile de dossiers aussi haute qu’elle">';

  /* ---------- 1. Répare la diapositive ---------- */
  (function () {
    const z = $('#ky-reparer'), K = 'fn-ky-reparer';
    const R = [['texte', 'Raccourcir le texte', 'Trois idées courtes : la classe les lit en quelques secondes, puis elle t’écoute.'],
      ['taille', 'Agrandir les lettres', 'Même l’élève assis au fond de la classe peut lire.'],
      ['couleur', 'Changer les couleurs', 'Texte foncé sur fond clair : le contraste est fort, les yeux se reposent.'],
      ['image', 'Choisir une image utile', 'Les décorations ne disaient rien du sujet. Cette photo montre la personne et le code de son équipe, imprimé.'],
      ['source', 'Citer la source', 'Tu respectes le travail des autres, et ton public peut vérifier.']];
    let e = lire(K, { f: [], d: '' });
    function voir() {
      const o = k => e.f.includes(k), n = e.f.length;
      const texte = o('texte') ? '<ul><li>Ingénieure en logiciel</li><li>Cheffe d’équipe du programme Apollo</li><li>Son code a aidé à atteindre la Lune</li></ul>'
        : '<p>Margaret Hamilton est une informaticienne américaine qui est née en 1936 et qui a dirigé l’équipe qui a écrit le logiciel de vol du programme Apollo, c’est-à-dire le programme de la NASA qui a permis d’envoyer des astronautes sur la Lune en 1969, et ce logiciel était très important parce qu’il devait fonctionner sans erreur et que les ordinateurs de l’époque avaient très peu de mémoire, donc il fallait tout vérifier plusieurs fois.</p>';
      z.innerHTML = `<div class="ky-atelier"><div class="ky-ecran ${e.f.map(x => 'ok-' + x).join(' ')}" role="img" aria-label="La diapositive, avec ${n} réparation${n > 1 ? 's' : ''} sur ${R.length}"><h4>Margaret Hamilton</h4><div class="ky-corps">${texte}</div><div class="ky-vis">${o('image') ? PHOTO : '<span>🎉</span><span>🐱</span><span>🌈</span>'}</div>${o('source') ? `<small>${o('image') ? 'Photo : Wikimedia Commons, restaurée par Adam Cuerden, domaine public. ' : ''}Texte : d’après Wikipédia</small>` : ''}</div>`
        + `<div class="ky-outils" role="group" aria-label="Les réparations">${R.map(([k, t]) => `<button type="button" data-k="${k}" aria-pressed="${o(k)}"><i aria-hidden="true">${o(k) ? '✓' : '+'}</i>${t}</button>`).join('')}</div></div>`
        + `<p class="tb-aide" role="status">${n === R.length ? '<strong>Diapositive réparée !</strong> Touche encore un bouton pour comparer avant et après.' : e.d ? `<strong>${n} / ${R.length}</strong> ${R.find(r => r[0] === e.d)[2]}` : `<strong>${n} / ${R.length}</strong> Cinq choses gênent la lecture. Touche un bouton et regarde ce qui change.`}</p>`;
      ecrire(K, e);
    }
    $('#ky-diapo').addEventListener('click', ev => {
      const b = ev.target.closest('button'); if (!b) return; const k = b.dataset.k;
      if (k) { if (e.f.includes(k)) { e.f = e.f.filter(x => x !== k); e.d = ''; } else { e.f.push(k); e.d = k; } } else if ('kyRaz' in b.dataset) e = { f: [], d: '' }; else return;
      voir(); const x = k && z.querySelector(`[data-k="${k}"]`); if (x) x.focus({ preventScroll: true });
    });
    voir();
  })();

  /* ---------- 2. Les animations ---------- */
  (function () {
    const z = $('#ky-animer'), L = ['Un ordinateur minuscule', 'Très peu de mémoire', 'Un logiciel sans erreur'];
    const M = { tout: ['Tout d’un coup', 'Tout est déjà là : la classe lit la fin pendant que tu expliques le début.'],
      point: ['Point par point', 'Une idée apparaît quand tu en parles. Tout le monde suit au même rythme.'],
      fou: ['Ça bouge partout', 'On regarde les lettres tourner… et on n’écoute plus. Un effet n’est pas une idée.'] };
    let m = 'tout', n = 3;
    function voir() {
      const fin = n >= L.length;
      z.innerHTML = `<div class="ky-atelier"><div class="ky-ecran ok-taille ok-couleur ky-anim a-${m}"><h4>Le défi d’Apollo</h4><div class="ky-corps"><ul>${L.map((t, i) => `<li class="${i < n ? (i === n - 1 || m !== 'point' ? 'neuf' : '') : 'cache'}">${t}</li>`).join('')}</ul></div></div>`
        + `<div class="ky-outils" role="group" aria-label="Type d’animation">${Object.keys(M).map(k => `<button type="button" data-m="${k}" aria-pressed="${k === m}"><i aria-hidden="true">${k === m ? '✓' : '▶'}</i>${M[k][0]}</button>`).join('')}`
        + (m === 'point' ? `<button type="button" class="ky-suite" data-n>${fin ? 'Revoir depuis le début' : 'Idée suivante →'}</button>` : '') + `</div></div><p class="tb-aide" role="status">${M[m][1]}</p>`;
    }
    z.addEventListener('click', ev => {
      const b = ev.target.closest('button'); if (!b) return; let f = '[data-n]';
      if (b.dataset.m) { m = b.dataset.m; n = m === 'point' ? 1 : 3; f = `[data-m="${m}"]`; } else n = n >= 3 ? 1 : n + 1;
      voir(); z.querySelector(f).focus({ preventScroll: true });
    });
    voir();
  })();

  /* ---------- 3. Le chronomètre ---------- */
  (function () {
    const z = $('#ky-chrono'), K = 'fn-ky-chrono', c = lire(K, { min: 3, d: 5 });
    let acquis = 0, debut = 0, t = 0;
    const s = () => Math.floor((acquis + (debut ? Date.now() - debut : 0)) / 1000), hh = x => `${Math.floor(x / 60)}:${String(x % 60).padStart(2, '0')}`;
    function peindre() {
      const x = s(), tot = c.min * 60, part = tot / c.d, k = Math.min(c.d, Math.floor(x / part) + 1), dep = x - tot;
      z.querySelector('.ky-temps').textContent = hh(x);
      z.querySelector('.ky-etat').innerHTML = !x && !debut ? `Environ <strong>${Math.round(part)} secondes</strong> par diapositive.` : dep >= 15 ? `<strong>Trop long de ${hh(dep)}.</strong> Que peux-tu enlever ?` : dep >= 0 ? '<strong>C’est la fin !</strong> Dis ta conclusion et remercie la classe.' : `Tu devrais être à la <strong>diapositive ${k}</strong> sur ${c.d}.`;
      z.querySelectorAll('.ky-piste i').forEach((i, n) => i.style.setProperty('--p', Math.max(0, Math.min(1, x / part - n)) * 100 + '%'));
    }
    function voir() {
      const pas = (l, k, u) => `<div class="ky-regle"><span>${l}</span><button type="button" data-p="${k},-1" aria-label="Moins : ${l}">−</button><b>${c[k]}${u}</b><button type="button" data-p="${k},1" aria-label="Plus : ${l}">+</button></div>`;
      z.innerHTML = `<div class="ky-chrono"><div class="ky-regles">${pas('Durée', 'min', ' min')}${pas('Diapositives', 'd', '')}</div><p class="ky-temps" role="timer"></p><div class="ky-piste" aria-hidden="true">${'<i></i>'.repeat(c.d)}</div><p class="ky-etat"></p>`
        + `<p class="sm-actions"><button type="button" class="btn" data-go2>${debut ? 'Pause' : acquis ? 'Reprendre' : 'Démarrer'}</button><button type="button" class="btn ghost" data-z>Remettre à zéro</button></p></div>`;
      peindre();
    }
    z.addEventListener('click', ev => {
      const b = ev.target.closest('button'); if (!b) return; let f;
      if (b.dataset.p) { const [k, d] = b.dataset.p.split(','), [a, y] = k === 'min' ? [1, 10] : [3, 10]; c[k] = Math.max(a, Math.min(y, c[k] + +d)); ecrire(K, c); f = `[data-p="${b.dataset.p}"]`; }
      else if ('go2' in b.dataset) { clearInterval(t); if (debut) { acquis += Date.now() - debut; debut = 0; } else { debut = Date.now(); t = setInterval(peindre, 500); } f = '[data-go2]'; }
      else { clearInterval(t); acquis = debut = 0; f = '[data-z]'; }
      voir(); z.querySelector(f).focus({ preventScroll: true });
    });
    voir();
  })();
})();
