/* Robotique (U3) : carte micro:bit interactive + défi « trouve le composant », compteur des défis,
   robot humain, logigrammes, fiche de synthèse. Tout reste sur l'appareil (localStorage). */
(function () {
  const lire = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  const ecrire = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } };
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* =================== Carte micro:bit =================== */
  const app = $('#mb-app');
  if (app) {
    const D = JSON.parse($('#mb-data').textContent), C = {}; D.compos.forEach(c => { C[c.id] = c; });
    const VUS = 'fn-mb-vus';
    let vus = lire(VUS, []), face = 'avant', mode = 'libre';
    const fiche = $('#mb-fiche'), defi = $('#mb-carte');

    const montrerFace = f => {
      face = f;
      $$('.mb-svg', app).forEach(s => s.toggleAttribute('hidden', s.dataset.face !== f));
      $('.mb-tourner span', app).textContent = f === 'avant' ? 'Voir la face arrière' : 'Voir la face avant';
    };
    $('.mb-tourner', app).addEventListener('click', () => montrerFace(face === 'avant' ? 'arriere' : 'avant'));

    const surligner = id => $$('.mb-z', app).forEach(z => z.classList.toggle('on', z.dataset.c === id));
    const compter = () => {
      $('#mb-compte').textContent = `${vus.length} composant${vus.length > 1 ? 's' : ''} découvert${vus.length > 1 ? 's' : ''} sur ${D.compos.length}`;
      $('#mb-barre').style.width = (vus.length / D.compos.length * 100) + '%';
      $$('.mb-l', app).forEach(b => b.classList.toggle('vu', vus.includes(b.dataset.c)));
    };
    const ouvrir = id => {
      const c = C[id]; if (!c) return;
      if (c.face !== face) montrerFace(c.face);
      surligner(id);
      $$('.mb-l', app).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.c === id)));
      const [fn, col] = D.fam[c.fam];
      fiche.innerHTML = `<p class="mb-chip" style="--fam:${col}">${fn}</p><h4>${c.nom}</h4><p>${c.role}</p>${c.ex ? `<p class="mb-ex-t">Dans MakeCode :</p><div class="mk-prog">${c.ex}</div>` : ''}<p class="mb-face">Face ${c.face === 'avant' ? 'avant' : 'arrière'}</p>`;
      if (!vus.includes(id)) { vus.push(id); ecrire(VUS, vus); }
      compter();
    };

    /* ---------- Défi : retrouve le composant (entraînement, corrigé à chaque touche) ---------- */
    const QUESTIONS = [
      ['leds', 'Quel composant affiche des images et du texte ?'],
      ['accel', 'Quel composant sent que la carte est secouée ?'],
      ['processeur', 'Quel composant exécute ton programme ?'],
      ['antenne', 'Quel composant envoie des messages à une autre micro:bit ?'],
      ['piles', 'Où branches-tu les piles ?'],
      ['hp', 'Quel composant joue de la musique ?'],
      ['broches', 'Où branches-tu un moteur pour fabriquer un robot ?'],
      ['reset', 'Quel bouton redémarre ton programme ?'],
    ];
    const CLE = 'fn-mb-defi';
    let etat = lire(CLE, null); if (!etat || !Array.isArray(etat.rep)) etat = { i: 0, rep: [] };
    const sauver = () => ecrire(CLE, etat);
    let suite = Melange.questions('mb-carte', QUESTIONS.length, etat.i > 0 || etat.rep.length > 0);   // ordre nouveau à chaque essai
    const neuf = () => { etat = { i: 0, rep: [] }; Melange.neuf('mb-carte'); suite = Melange.questions('mb-carte', QUESTIONS.length); sauver(); question(); };
    const score = () => etat.rep.filter((r, k) => r === QUESTIONS[k][0]).length;
    const nom = id => C[id].nom[0].toLowerCase() + C[id].nom.slice(1);
    function question() {
      surligner(null);
      if (etat.i >= QUESTIONS.length) return bilan();
      const rang = etat.i, k = suite[rang], bon = QUESTIONS[k][0], r = etat.rep[k];
      const ok = r === bon, retour = !r ? '' : `<p class="cx-retour ${ok ? 'ok' : 'ko'}"><strong>${ok ? 'Bravo !' : 'Pas tout à fait.'}</strong> ${ok ? 'C’est bien' : `Tu as touché : ${nom(r)}. La bonne réponse :`} ${nom(bon)} (face ${C[bon].face === 'avant' ? 'avant' : 'arrière'}).</p>`;
      defi.innerHTML = `<div class="cx-jeu-haut"><span>Question ${rang + 1} / ${QUESTIONS.length}</span><span class="cx-score">${score() > 1 ? 'Bonnes réponses' : 'Bonne réponse'} : ${score()}</span></div>
        <div class="cx-barre" aria-hidden="true"><span style="width:${rang / QUESTIONS.length * 100}%"></span></div>
        <h3 class="cx-situation" tabindex="-1">${QUESTIONS[k][1]}</h3>
        ${r ? '' : '<p class="mi-aide">Touche le composant sur la carte. Pense à <strong>retourner</strong> la carte si besoin !</p>'}<div role="status">${retour}</div>
        ${r ? `<p class="cx-actions"><button type="button" class="btn" data-q="suiv">${rang + 1 < QUESTIONS.length ? 'Question suivante' : 'Terminer'} →</button></p>` : ''}`;
      if (!r) return;
      montrerFace(C[bon].face); surligner(bon);
      defi.querySelector('[data-q="suiv"]').addEventListener('click', () => { etat.i++; sauver(); question(); });
    }
    function repondre(id) {
      const k = suite[etat.i];
      if (etat.i >= QUESTIONS.length || etat.rep[k]) return;
      etat.rep[k] = id; sauver(); noter(k); question();
    }
    function noter(k) {
      const id = etat.rep[k], bon = QUESTIONS[k][0], o = [bon, ...(id !== bon ? [id] : []), ...Object.keys(C).filter(x => x !== bon && x !== id)].slice(0, 4);
      window.Revoir && Revoir.noter(defi, 'mb-carte', k, { x: 'Le défi : retrouve le composant', t: QUESTIONS[k][1], o: o.map(x => C[x].nom), c: 0, e: `C’est <strong>${nom(bon)}</strong> (face ${C[bon].face === 'avant' ? 'avant' : 'arrière'}).` }, o.indexOf(id));
    }
    function bilan() {
      const b = score(), n = QUESTIONS.length;
      defi.innerHTML = `<div class="fq-bilan"><p class="cx-final">${b} / ${n}</p><div><h4 tabindex="-1">${b === n ? 'Parfait ! Tu connais ta micro:bit par cœur.' : b >= n / 2 ? 'C’est un bon début.' : 'Explore encore la carte, puis réessaie.'}</h4><p>Tu peux recommencer tout de suite, autant de fois que tu veux.</p><p class="fq-actions"><button type="button" class="btn" data-q="refaire">Recommencer</button></p></div></div>`;
      defi.querySelector('[data-q="refaire"]').addEventListener('click', neuf);
    }
    function raz() { if (confirm('Recommencer le défi ? Tes réponses seront effacées.')) neuf(); }

    /* Réinitialiser : l'exploration ou le défi, selon le mode affiché */
    const VIDE = fiche.innerHTML;
    $('.mb-raz', app).addEventListener('click', () => {
      if (mode === 'defi') return raz();
      if (vus.length && !confirm('Recommencer l’exploration ? Les composants découverts seront effacés.')) return;
      vus = []; ecrire(VUS, vus); fiche.innerHTML = VIDE; surligner(null); montrerFace('avant');
      $$('.mb-l', app).forEach(b => b.setAttribute('aria-pressed', 'false'));
      compter();
    });

    const choisirMode = m => {
      mode = m;
      $$('[data-mode]', app).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mode === m)));
      $$('.mb-libre', app).forEach(e => { e.hidden = m !== 'libre'; }); defi.hidden = m !== 'defi';
      app.classList.toggle('en-defi', m === 'defi');
      surligner(null);
      if (m === 'defi') question();
    };
    $$('[data-mode]', app).forEach(b => b.addEventListener('click', () => choisirMode(b.dataset.mode)));

    $$('.mb-z', app).forEach(z => {
      z.addEventListener('click', () => mode === 'libre' ? ouvrir(z.dataset.c) : repondre(z.dataset.c));
    });
    $$('.mb-l', app).forEach(b => b.addEventListener('click', () => ouvrir(b.dataset.c)));
    compter();
  }

  /* =================== Défis : compteur =================== */
  const defis = $('.mb-defis');
  if (defis) {
    const maj = () => {
      const n = $$('input:checked', defis).length, t = $$('input', defis).length;
      $('#mb-defis-res').textContent = n === t ? 'Bravo, tous les défis sont relevés !' : `${n} défi${n > 1 ? 's' : ''} relevé${n > 1 ? 's' : ''} sur ${t}.`;
    };
    defis.addEventListener('change', maj);
    addEventListener('load', maj);
  }
  /* =================== Le robot humain : grille =================== */
  const grille = $('#rb-grille');
  if (grille) {
    const T = 6, DIRS = [[0, -1], [1, 0], [0, 1], [-1, 0]], NOMS = { A: 'Avance', G: 'Tourne à gauche', D: 'Tourne à droite' };
    // x, y, direction (0 haut, 1 droite, 2 bas, 3 gauche), arrivée, obstacles
    const NIVEAUX = [
      { d: [0, 5, 0], f: [0, 2], o: [] , txt: 'Amène le robot sur le drapeau.' },
      { d: [0, 5, 0], f: [3, 3], o: [[1, 5], [1, 4]], txt: 'Tourne au bon moment !' },
      { d: [0, 0, 1], f: [5, 5], o: [[0, 3], [1, 1], [2, 2], [3, 4], [4, 1], [4, 2]], txt: 'Évite tous les obstacles.' },
      { d: [5, 5, 3], f: [0, 0], o: [[4, 5], [3, 4], [3, 3], [3, 2], [1, 1], [1, 2], [0, 4], [5, 1]], txt: 'Le robot regarde vers la gauche : à toi de jouer !' },
    ];
    const KN = 'fn-rb-niveau';
    let niv = Math.min(lire(KN, 0), NIVEAUX.length - 1), prog = [], pos, enCours = false;
    const progEl = $('#rb-prog'), msg = $('#rb-msg');
    const dessiner = () => {
      const N = NIVEAUX[niv]; grille.innerHTML = '';
      for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) {
        const c = document.createElement('span'); c.className = 'rb-case';
        if (N.o.some(o => o[0] === x && o[1] === y)) c.classList.add('obs');
        if (N.f[0] === x && N.f[1] === y) c.classList.add('fin');
        grille.append(c);
      }
      const r = document.createElement('span'); r.className = 'rb-bot'; r.setAttribute('aria-hidden', 'true');
      r.innerHTML = '<svg viewBox="0 0 40 40"><rect x="6" y="9" width="28" height="25" rx="7" fill="#D0137F"/><circle cx="15" cy="20" r="3.5" fill="#fff"/><circle cx="25" cy="20" r="3.5" fill="#fff"/><path d="M20 1 13 9h14z" fill="#D0137F"/></svg>';
      grille.append(r); placer(N.d);
      $('#rb-niv').innerHTML = `<strong>Niveau ${niv + 1} / ${NIVEAUX.length}</strong> · ${N.txt}`;
    };
    const placer = p => {
      pos = p.slice(); const r = $('.rb-bot', grille);
      r.style.left = (pos[0] / T * 100) + '%'; r.style.top = (pos[1] / T * 100) + '%';
      r.style.transform = `rotate(${pos[2] * 90}deg)`; r.dataset.tour = pos[2] * 90;
    };
    const majProg = () => {
      progEl.innerHTML = prog.length ? prog.map((c, i) => `<li><button type="button" data-i="${i}" aria-label="Retirer la carte ${i + 1} : ${NOMS[c]}">${NOMS[c]}</button></li>`).join('') : '<li class="rb-vide">Aucune carte pour l’instant.</li>';
    };
    $$('.rb-c').forEach(b => b.addEventListener('click', () => { if (enCours || prog.length >= 20) return; prog.push(b.dataset.cmd); majProg(); msg.textContent = ''; }));
    progEl.addEventListener('click', e => { const b = e.target.closest('button[data-i]'); if (!b || enCours) return; prog.splice(+b.dataset.i, 1); majProg(); });
    $('#rb-eff').addEventListener('click', () => { if (enCours) return; prog = []; majProg(); placer(NIVEAUX[niv].d); msg.textContent = ''; });
    const lent = matchMedia('(prefers-reduced-motion: reduce)').matches ? 150 : 520;
    const pause = ms => new Promise(r => setTimeout(r, ms));
    $('#rb-go').addEventListener('click', async () => {
      if (enCours || !prog.length) { if (!prog.length) msg.textContent = 'Ajoute d’abord des cartes à ton programme.'; return; }
      enCours = true; grille.classList.remove('ok', 'ko'); const N = NIVEAUX[niv]; placer(N.d); msg.textContent = 'Le robot exécute ton programme…';
      const lis = $$('li', progEl); let rate = '';
      await pause(300);
      for (let i = 0; i < prog.length; i++) {
        lis.forEach((l, k) => l.classList.toggle('en-cours', k === i));
        const c = prog[i], p = pos.slice();
        if (c === 'G') p[2] = (p[2] + 3) % 4; else if (c === 'D') p[2] = (p[2] + 1) % 4;
        else { p[0] += DIRS[p[2]][0]; p[1] += DIRS[p[2]][1]; }
        if (p[0] < 0 || p[1] < 0 || p[0] >= T || p[1] >= T) { rate = `Carte ${i + 1} : le robot sortirait de la grille !`; break; }
        if (N.o.some(o => o[0] === p[0] && o[1] === p[1])) { rate = `Carte ${i + 1} : bing ! Le robot heurte un obstacle.`; break; }
        // rotation continue (évite le tour complet à l'envers)
        const r = $('.rb-bot', grille), avant = +r.dataset.tour;
        const tour = c === 'G' ? avant - 90 : c === 'D' ? avant + 90 : avant;
        pos = p; r.dataset.tour = tour;
        r.style.left = (p[0] / T * 100) + '%'; r.style.top = (p[1] / T * 100) + '%'; r.style.transform = `rotate(${tour}deg)`;
        await pause(lent);
      }
      lis.forEach(l => l.classList.remove('en-cours'));
      const arrive = !rate && pos[0] === N.f[0] && pos[1] === N.f[1];
      grille.classList.add(arrive ? 'ok' : 'ko');
      if (arrive) {
        msg.innerHTML = `<strong>Bravo !</strong> Le robot est arrivé avec ${prog.length} carte${prog.length > 1 ? 's' : ''}.` + (niv + 1 < NIVEAUX.length ? ' <button type="button" class="btn" id="rb-suiv">Niveau suivant →</button>' : ' Tu as terminé tous les niveaux !');
        if (niv + 1 < NIVEAUX.length && lire(KN, 0) < niv + 1) ecrire(KN, niv + 1);
        $('#rb-suiv')?.addEventListener('click', () => { niv++; prog = []; majProg(); grille.classList.remove('ok'); $('.rb-bot', grille)?.removeAttribute('data-tour'); dessiner(); msg.textContent = ''; });
      } else msg.textContent = rate || 'Le robot n’est pas sur le drapeau. Trouve le bug et relance !';
      enCours = false;
    });
    dessiner(); majProg();
  }

  /* =================== Logigrammes à compléter =================== */
  $$('.lg-exo').forEach(z => {
    const lg = $('.lg', z), sol = JSON.parse(lg.dataset.sol), res = $('.lg-res', z);
    $('.lg-verif', z).addEventListener('click', () => {
      let n = 0; const t = Object.keys(sol).length;
      for (const [id, v] of Object.entries(sol)) {
        const s = document.getElementById(id), ok = s.value === v; if (ok) n++;
        s.closest('.lg-trou').classList.toggle('ok', ok); s.closest('.lg-trou').classList.toggle('ko', !ok);
      }
      res.textContent = n === t ? 'Parfait, ton logigramme est complet !' : `${n} case${n > 1 ? 's' : ''} juste${n > 1 ? 's' : ''} sur ${t}. Corrige les cases en rouge.`;
    });
    z.addEventListener('change', e => { e.target.closest('.lg-trou')?.classList.remove('ok', 'ko'); res.textContent = ''; });
    $('[data-memo-reset]', z)?.addEventListener('click', () => setTimeout(() => { if (!$$('select', z).some(s => s.value)) { $$('.lg-trou', z).forEach(c => c.classList.remove('ok', 'ko')); res.textContent = ''; } }, 50));
  });

  /* =================== Fiche de synthèse : impression =================== */
  const imp = $('#rb-imprimer');
  if (imp) imp.addEventListener('click', () => {
    document.body.classList.add('rb-imprime');
    const fin = () => { document.body.classList.remove('rb-imprime'); removeEventListener('afterprint', fin); };
    addEventListener('afterprint', fin); window.print();
  });
})();
