/* Page « Les algorithmes » (S1) : remettre des étapes dans l'ordre et programmer un robot.
   Les réponses restent sur l'appareil (localStorage) ; chaque activité a un bouton Réinitialiser. */
(function () {
  const lire = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  const ecrire = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const P = {
    check: '<path d="M20 6 9 17l-5-5"/>', x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    bot: '<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/>',
    star: '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',
    H: '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>', B: '<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>',
    G: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>', D: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    rep: '<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
    play: '<polygon points="6 3 20 12 6 21 6 3"/>', trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
    lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  };
  const ic = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[k]}</svg>`;

  /* =================== 1. Remets dans l'ordre =================== */
  const ORDRE = [
    { t: 'Se brosser les dents', e: ['Prendre sa brosse à dents', 'Mettre du dentifrice sur la brosse', 'Brosser toutes les dents pendant 2 minutes', 'Rincer sa bouche', 'Rincer et ranger la brosse'] },
    { t: 'Envoyer un message à ton professeur dans Teams', e: ['Ouvrir l’application Teams', 'Aller dans « Conversation »', 'Choisir le nom du professeur', 'Écrire le message', 'Relire le message', 'Toucher « Envoyer »'] },
    { t: 'Trouver la plus grande carte d’un paquet', e: ['Prendre la première carte et la garder en main', 'Regarder la carte suivante du paquet', 'SI elle est plus grande, la garder en main à la place', 'RÉPÉTER tant qu’il reste des cartes à regarder', 'La carte en main est la plus grande : c’est fini !'], astuce: 'Cet algorithme utilise une <strong>condition</strong> (SI) et une <strong>boucle</strong> (RÉPÉTER).' },
  ];
  const zoneO = document.getElementById('al-ordre');
  if (zoneO) {
    const CLE = 'fn-algo-ordre';
    let etat = lire(CLE, {});
    const pgcd = (a, b) => b ? pgcd(b, a % b) : a;
    const melange = n => { const k = [3, 2, 5, 7].find(v => pgcd(v, n) === 1); return [...Array(n).keys()].map(i => (i * k + 2) % n); };
    const dessine = () => {
      zoneO.innerHTML = ORDRE.map((p, k) => {
        const st = etat[k] || { pl: [], v: false }, pl = st.pl, reste = melange(p.e.length).filter(i => !pl.includes(i));
        const ok = st.v && pl.every((v, i) => v === i);
        return `<div class="mi-carte al-ord" data-k="${k}"><h3 class="mi-titre"><span class="mi-ic" aria-hidden="true">${ic('check')}</span>${k + 1}. ${esc(p.t)}</h3>
          <div class="al-ord-g"><div><p class="al-sous">Les étapes mélangées</p><div class="al-ord-choix">${reste.length ? reste.map(i => `<button type="button" data-a="${i}">${esc(p.e[i])}</button>`).join('') : '<p class="al-vide">Toutes les étapes sont placées.</p>'}</div></div>
          <div><p class="al-sous">Ton algorithme</p><ol class="al-ord-liste">${pl.map((v, i) => `<li class="${st.v ? (v === i ? 'ok' : 'ko') : ''}"><button type="button" data-r="${i}"${st.v ? ' disabled' : ''}><b>${i + 1}</b>${esc(p.e[v])}</button></li>`).join('')}${pl.length < p.e.length ? `<li class="al-ord-place"><b>${pl.length + 1}</b>Touche une étape…</li>` : ''}</ol></div></div>
          ${st.v ? `<p class="cx-retour ${ok ? 'ok' : 'ko'}"><strong>${ok ? 'Bravo !' : 'Pas encore.'}</strong> ${ok ? 'Toutes les étapes sont dans le bon ordre.' + (p.astuce ? ' ' + p.astuce : '') : 'Les étapes en rouge ne sont pas à la bonne place. Réessaie !'}</p>` : ''}
          <p class="cx-actions">${!st.v ? `<button type="button" class="btn" data-v${pl.length < p.e.length ? ' disabled' : ''}>Vérifier</button>` : (!ok ? '<button type="button" class="btn" data-corr>Corriger</button>' : '')}<button type="button" class="tf-btn" data-raz>↺ Réinitialiser</button></p></div>`;
      }).join('');
      zoneO.querySelectorAll('.al-ord').forEach(c => {
        const k = c.dataset.k, st = etat[k] || (etat[k] = { pl: [], v: false });
        const maj = () => { ecrire(CLE, etat); dessine(); };
        c.querySelectorAll('[data-a]').forEach(b => b.addEventListener('click', () => { st.pl.push(Number(b.dataset.a)); maj(); }));
        c.querySelectorAll('[data-r]').forEach(b => b.addEventListener('click', () => { st.pl.splice(Number(b.dataset.r), 1); maj(); }));
        c.querySelector('[data-v]')?.addEventListener('click', () => { st.v = true; maj(); });
        c.querySelector('[data-corr]')?.addEventListener('click', () => { st.v = false; const n = st.pl.findIndex((v, i) => v !== i); st.pl = st.pl.slice(0, n < 0 ? st.pl.length : n); maj(); });
        c.querySelector('[data-raz]').addEventListener('click', () => { etat[k] = { pl: [], v: false }; maj(); });
      });
    };
    dessine();
  }

  /* =================== 2. Programme le robot =================== */
  const NIV = [
    { t: 'Tout droit', but: 'Amène le robot jusqu’à l’étoile.', w: 6, h: 5, dep: [0, 2], arr: [5, 2], murs: [], max: 10 },
    { t: 'Le détour', but: 'Contourne les murs pour atteindre l’étoile.', w: 6, h: 5, dep: [0, 4], arr: [5, 0], murs: [[2, 4], [2, 3], [2, 2], [4, 0], [4, 1], [4, 2]], max: 16 },
    { t: 'L’escalier', but: 'Monte l’escalier avec <strong>4 blocs maximum</strong>. Astuce : utilise une boucle « Répète » !', w: 6, h: 5, dep: [0, 4], arr: [4, 0],
      murs: [[0, 0], [0, 1], [0, 2], [0, 3], [1, 0], [1, 1], [1, 2], [2, 0], [2, 1], [3, 0], [2, 4], [3, 4], [4, 4], [3, 3], [4, 3], [4, 2], [5, 0], [5, 1], [5, 2], [5, 3], [5, 4]], max: 4 },
    { t: 'Chasse au bug', but: 'Ce programme contient un <strong>bug</strong>. Lance-le, trouve l’erreur et corrige-la.', w: 6, h: 5, dep: [0, 0], arr: [5, 4],
      murs: [[1, 1], [2, 1], [4, 0], [4, 1], [4, 2], [4, 3], [1, 3], [2, 3]], max: 12, depart: ['D', 'D', 'D', 'D', 'B', 'B', 'B', 'B', 'D', 'D'] },
  ];
  const NOM = { H: 'Haut', B: 'Bas', G: 'Gauche', D: 'Droite' }, DEP = { H: [0, -1], B: [0, 1], G: [-1, 0], D: [1, 0] };
  const zoneR = document.getElementById('al-robot');
  if (zoneR) {
    const CLE = 'fn-algo-robot';
    let etat = lire(CLE, null);
    if (!etat || !etat.progs) etat = { niv: 0, fait: [], progs: {} };
    let ouvert = -1, anim = null, pos = null, trace = [], actif = null, msg = null;
    const prog = () => { const n = etat.niv; if (!etat.progs[n]) etat.progs[n] = NIV[n].depart ? [...NIV[n].depart] : []; return etat.progs[n]; };
    const nbBlocs = p => p.reduce((s, it) => s + (typeof it === 'string' ? 1 : 1 + it.c.length), 0);
    const sauver = () => ecrire(CLE, etat);
    const aplatir = p => { const o = []; p.forEach((it, i) => { if (typeof it === 'string') o.push({ d: it, ref: String(i) }); else for (let r = 0; r < it.n; r++) it.c.forEach((d, j) => o.push({ d, ref: i + '.' + j })); }); return o; };
    function stop() { if (anim) { clearInterval(anim); anim = null; } }
    function dessine() {
      const N = NIV[etat.niv], p = prog(), n = nbBlocs(p), plein = n >= N.max;
      const r = pos || N.dep, mur = (x, y) => N.murs.some(m => m[0] === x && m[1] === y);
      let grille = '';
      for (let y = 0; y < N.h; y++) for (let x = 0; x < N.w; x++) {
        const estR = r[0] === x && r[1] === y, estA = N.arr[0] === x && N.arr[1] === y, vu = trace.some(t => t[0] === x && t[1] === y);
        grille += `<span class="al-c${mur(x, y) ? ' mur' : ''}${vu ? ' vu' : ''}${estA ? ' arr' : ''}">${estA && !estR ? ic('star') : ''}${estR ? `<i class="al-bot${msg && msg.t === 'bug' ? ' boum' : ''}${msg && msg.t === 'ok' ? ' gagne' : ''}">${ic('bot')}</i>` : ''}</span>`;
      }
      const blocHTML = (d, ref) => `<button type="button" class="al-b ${d}${actif === ref ? ' actif' : ''}" data-del="${ref}" aria-label="${NOM[d]}, toucher pour retirer"${anim ? ' disabled' : ''}>${ic(d)}<span>${NOM[d]}</span></button>`;
      const progHTML = p.map((it, i) => typeof it === 'string' ? blocHTML(it, String(i))
        : `<div class="al-rep${ouvert === i ? ' ouvert' : ''}"><div class="al-rep-t"><button type="button" class="al-rep-n" data-n="${i}" aria-label="Nombre de répétitions : ${it.n}. Toucher pour changer"${anim ? ' disabled' : ''}>${ic('rep')}Répète <b>${it.n}</b> fois</button><button type="button" class="al-rep-x" data-delrep="${i}" aria-label="Retirer la boucle"${anim ? ' disabled' : ''}>${ic('x')}</button></div>
          <div class="al-rep-c">${it.c.map((d, j) => blocHTML(d, i + '.' + j)).join('') || '<span class="al-rep-vide">Ajoute des flèches ici</span>'}</div>
          ${ouvert === i ? `<button type="button" class="al-rep-fin" data-fin${anim ? ' disabled' : ''}>Fin de la boucle</button>` : ''}</div>`).join('');
      zoneR.innerHTML = `<div class="al-niv" role="group" aria-label="Choisir un niveau">${NIV.map((v, i) => {
        const dispo = i === 0 || etat.fait.includes(i - 1) || etat.fait.includes(i);
        return `<button type="button" data-niv="${i}" aria-pressed="${i === etat.niv}"${dispo && !anim ? '' : ' disabled'}>${etat.fait.includes(i) ? ic('check') : dispo ? '' : ic('lock')}Niveau ${i + 1}</button>`;
      }).join('')}</div>
      <div class="al-jeu">
        <div class="al-plateau"><p class="al-but"><strong>${N.t}.</strong> ${N.but}</p>
          <div class="al-grille" style="--w:${N.w};--h:${N.h}" role="img" aria-label="Plateau : le robot doit atteindre l’étoile en évitant les murs">${grille}</div>
          ${msg ? `<p class="cx-retour ${msg.t === 'ok' ? 'ok' : 'ko'}">${msg.h}</p>` : ''}</div>
        <div class="al-code"><p class="al-sous">Ajoute une instruction${ouvert >= 0 ? ' <em>(dans la boucle)</em>' : ''}</p>
          <div class="al-palette">${['H', 'B', 'G', 'D'].map(d => `<button type="button" class="al-b ${d}" data-add="${d}"${plein || anim ? ' disabled' : ''}>${ic(d)}<span>${NOM[d]}</span></button>`).join('')}
            <button type="button" class="al-b rep" data-boucle${plein || anim || ouvert >= 0 || n + 1 >= N.max ? ' disabled' : ''}>${ic('rep')}<span>Répète</span></button></div>
          <p class="al-sous">Ton programme <span class="al-compte${plein ? ' plein' : ''}">${n} / ${N.max} blocs</span></p>
          <div class="al-prog-r" aria-live="polite">${progHTML || '<p class="al-vide">Ton programme est vide : ajoute des flèches.</p>'}</div>
          <p class="cx-actions al-actions"><button type="button" class="btn" data-go-run${anim || !p.length ? ' disabled' : ''}>${ic('play')}Lancer</button>
            <button type="button" class="tf-btn" data-vider${anim ? ' disabled' : ''}>${ic('trash')}Effacer le programme</button>
            ${msg && msg.t === 'ok' && etat.niv < NIV.length - 1 ? '<button type="button" class="btn" data-suiv>Niveau suivant →</button>' : ''}</p></div>
      </div>
      <p class="al-raz-tout"><button type="button" class="tf-btn" data-raztout${anim ? ' disabled' : ''}>↺ Réinitialiser tous les niveaux</button></p>`;
      brancher();
    }
    function reinit() { stop(); pos = null; trace = []; actif = null; msg = null; }
    function brancher() {
      const p = prog();
      zoneR.querySelectorAll('[data-niv]').forEach(b => b.addEventListener('click', () => { etat.niv = Number(b.dataset.niv); ouvert = -1; reinit(); sauver(); dessine(); }));
      zoneR.querySelectorAll('[data-add]').forEach(b => b.addEventListener('click', () => {
        reinit(); if (ouvert >= 0 && typeof p[ouvert] === 'object') p[ouvert].c.push(b.dataset.add); else p.push(b.dataset.add); sauver(); dessine();
      }));
      zoneR.querySelector('[data-boucle]')?.addEventListener('click', () => { reinit(); p.push({ n: 2, c: [] }); ouvert = p.length - 1; sauver(); dessine(); });
      zoneR.querySelector('[data-fin]')?.addEventListener('click', () => { ouvert = -1; dessine(); });
      zoneR.querySelectorAll('[data-n]').forEach(b => b.addEventListener('click', () => { reinit(); const it = p[b.dataset.n]; it.n = it.n >= 6 ? 2 : it.n + 1; sauver(); dessine(); }));
      zoneR.querySelectorAll('[data-delrep]').forEach(b => b.addEventListener('click', () => { reinit(); p.splice(Number(b.dataset.delrep), 1); ouvert = -1; sauver(); dessine(); }));
      zoneR.querySelectorAll('[data-del]').forEach(b => b.addEventListener('click', () => {
        reinit(); const [i, j] = b.dataset.del.split('.').map(Number);
        if (j === undefined || isNaN(j)) { p.splice(i, 1); if (ouvert > i) ouvert--; } else p[i].c.splice(j, 1);
        sauver(); dessine();
      }));
      zoneR.querySelector('[data-vider]').addEventListener('click', () => { reinit(); etat.progs[etat.niv] = NIV[etat.niv].depart ? [...NIV[etat.niv].depart] : []; ouvert = -1; sauver(); dessine(); });
      zoneR.querySelector('[data-raztout]').addEventListener('click', () => {
        if (!confirm('Réinitialiser tous les niveaux ? Tes programmes seront effacés.')) return;
        reinit(); etat = { niv: 0, fait: [], progs: {} }; ouvert = -1; sauver(); dessine();
      });
      zoneR.querySelector('[data-suiv]')?.addEventListener('click', () => { etat.niv++; ouvert = -1; reinit(); sauver(); dessine(); });
      zoneR.querySelector('[data-go-run]')?.addEventListener('click', lancer);
    }
    function lancer() {
      const N = NIV[etat.niv], pas = aplatir(prog());
      reinit(); ouvert = -1; pos = [...N.dep]; trace = [[...N.dep]];
      let k = 0;
      const mur = (x, y) => N.murs.some(m => m[0] === x && m[1] === y);
      anim = setInterval(() => {
        if (k >= pas.length) {
          stop(); actif = null;
          msg = pos[0] === N.arr[0] && pos[1] === N.arr[1]
            ? { t: 'ok', h: `<strong>Bravo !</strong> Le robot a atteint l’étoile en ${pas.length} déplacement${pas.length > 1 ? 's' : ''}.` }
            : { t: 'ko', h: '<strong>Pas encore.</strong> Le robot s’est arrêté avant l’étoile : il manque des instructions.' };
          if (msg.t === 'ok' && !etat.fait.includes(etat.niv)) { etat.fait.push(etat.niv); sauver(); }
          dessine(); return;
        }
        const s = pas[k], d = DEP[s.d], x = pos[0] + d[0], y = pos[1] + d[1];
        actif = s.ref;
        if (x < 0 || y < 0 || x >= N.w || y >= N.h || mur(x, y)) {
          stop(); msg = { t: 'bug', h: `<strong>Bug !</strong> À l’instruction « ${NOM[s.d]} » (déplacement n° ${k + 1}), le robot se cogne ${mur(x, y) ? 'contre un mur' : 'au bord du plateau'}. Corrige ton programme et relance.` };
          dessine(); return;
        }
        pos = [x, y]; trace.push([x, y]); k++;
        if (pos[0] === N.arr[0] && pos[1] === N.arr[1] && k < pas.length) { /* continue : l'élève voit qu'il a trop d'instructions */ }
        dessine();
      }, 420);
      dessine();
    }
    dessine();
  }
})();
