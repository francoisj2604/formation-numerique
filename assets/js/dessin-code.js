/* « Dessiner avec du code » : l'écran de jeu (blocs à glisser ou à toucher, crayon animé, pas à pas).
   Moteur et niveaux : dessin-niveaux.js. Tout reste sur l'appareil (localStorage « fn-dessin »), rien n'est envoyé.
   En classe : ajouter ?tout à l'adresse ouvre tous les niveaux, sans rien enregistrer comme réussi. */
(function () {
  const DC = window.DessinCode; if (!DC) return;
  const { NIV, SERIES, ATELIER, COUL, T, executer, verifier, compter, boite } = DC;
  const CLE = 'fn-dessin', TOUT = /[?&]tout\b/.test(location.search);
  const lire = () => { try { return JSON.parse(localStorage.getItem(CLE)) || {}; } catch (e) { return {}; } };
  const etat = Object.assign({ niv: 0, fait: [], passe: [], progs: {}, libre: [], essais: {}, vit: 1 }, lire());
  const sauver = () => { try { localStorage.setItem(CLE, JSON.stringify(etat)); } catch (e) { } };
  const P = {
    av: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>', td: '<path d="m15 14 5-5-5-5"/><path d="M20 9H9.500A5.500 5.500 0 0 0 4 14.500V20"/>', tg: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.500a5.500 5.500 0 0 1 5.500 5.500V20"/>',
    co: '<path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.250a1.750 1.750 0 0 0-1.400 2.800l.300.400a1.750 1.750 0 0 1-1.400 2.800z"/><path d="M13.500 6.500h.01M17.500 10.500h.01M6.500 12.500h.01M8.500 7.500h.01"/>',
    lc: '<path d="M12 19V5"/><path d="m5 12 7-7 7 7"/>', pc: '<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>',
    rep: '<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
    mt: '<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>', aj: '<path d="M5 12h14M12 5v14"/>',
    check: '<path d="M20 6 9 17l-5-5"/>', lock: '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>', play: '<path d="M7 4.500v15l12-7.500z"/>', pas: '<path d="M5 4.500v15l10-7.500z"/><path d="M19 5v14"/>', stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>', idee: '<path d="M15 14c.2-1 .7-1.700 1.500-2.500A5.500 5.500 0 0 0 18 8 6 6 0 0 0 6 8c0 1.500.5 2.500 1.500 3.500.8.800 1.300 1.500 1.500 2.500"/><path d="M9 18h6M10 22h4"/>',
    trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
  };
  const ic = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[k]}</svg>`;
  /* réglages d'un nombre : pas, minimum, maximum, valeurs toutes prêtes (mêmes règles dans outils/dessin_test.mjs) */
  const REG = { av: [10, 10, 600, [20, 50, 100, 150, 200, 250]], td: [5, 5, 360, [30, 36, 45, 60, 72, 90, 120, 135, 144, 180]], rep: [1, 2, 40, [3, 4, 5, 6, 8, 10, 12, 20]], mt: [10, 0, 400, [20, 50, 100, 200]], aj: [5, 5, 100, [5, 10, 20, 50]] }; REG.tg = REG.td;
  const TXT = { av: ['avancer de', ''], td: ['tourner à droite', '°'], tg: ['tourner à gauche', '°'], co: ['couleur', ''], lc: ['lever le crayon', ''], pc: ['poser le crayon', ''], rep: ['répéter', 'fois'], mt: ['mettre taille à', ''], aj: ['ajouter', 'à taille'] };
  const FAM = { av: 'mv', td: 'mv', tg: 'mv', co: 'cr', lc: 'cr', pc: 'cr', rep: 'bo', mt: 'va', aj: 'va' };
  let uid = 1;
  const neuf = b => { const o = { t: b.t, id: uid++ }; if ('v' in b) o.v = b.v; if (b.fixe) o.fixe = true; if (b.t === 'rep') o.c = (b.c || []).map(neuf); return o; };
  const nomDe = b => `${TXT[b.t][0]} ${'v' in b ? b.v : ''}${TXT[b.t][1] === '°' ? '' : ' '}${TXT[b.t][1]}`.trim();

  function creer(zone, libre) {
    let prog = [], cur = null, sel = null, regle = null, marche = null, msg = null, indice = false, sur = false, brut = 0;
    const niv = () => NIV[etat.niv], max = () => libre ? ATELIER.max : niv().max;
    const charger = () => { const p = libre ? etat.libre : etat.progs[etat.niv]; prog = (p || []).map(neuf); cur = { c: null, i: prog.length }; sel = regle = msg = null; indice = false; arreter(); };
    const garder = () => { if (libre) etat.libre = prog; else etat.progs[etat.niv] = prog; sauver(); };
    const parent = (id, l = prog, c = null) => { for (let i = 0; i < l.length; i++) { if (l[i].id === id) return { l, i, c }; if (l[i].c) { const r = parent(id, l[i].c, l[i].id); if (r) return r; } } return null; };
    const bloc = id => { const p = parent(id); return p && p.l[p.i]; };
    const liste = c => c === null ? prog : (bloc(c) || { c: prog }).c;
    const contient = (b, id) => b.id === id || (b.c || []).some(x => contient(x, id));
    const ouvert = i => TOUT || i === 0 || etat.fait.includes(i) || etat.fait.includes(i - 1) || etat.passe.includes(i - 1);

    zone.innerHTML = `${libre ? '' : '<div class="dz-tete"></div>'}<div class="dz-jeu"><div class="dz-pal"><p class="dz-sous">Blocs</p><div class="dz-pal-l"></div></div>
      <div class="dz-prog"><p class="dz-sous">Mon programme <span class="dz-compte"></span></p><div class="dz-zone"></div><div class="dz-act"></div></div>
      <div class="dz-toile"><p class="dz-sous">Mon dessin <span class="dz-var" hidden></span></p><div class="dz-svg"></div><div class="dz-bas"><p class="dz-ech"></p><button type="button" class="tf-btn dz-vit" data-vit></button></div></div>
      <div class="dz-msg" aria-live="polite"></div></div><p class="dz-raz"></p>`;
    const q = s => zone.querySelector(s);

    /* ---------- affichage ---------- */
    function rTete() {
      if (libre) return;
      const n = niv(), S = SERIES[n.s], base = n.s * 6;
      q('.dz-tete').innerHTML = `<div class="dz-series" role="group" aria-label="Choisir une série">${SERIES.map((s, k) => {
        const nb = s.n.filter((_, i) => etat.fait.includes(k * 6 + i)).length;
        return `<button type="button" data-serie="${k}" aria-pressed="${k === n.s}"${ouvert(k * 6) ? '' : ' disabled'}>${nb === 6 ? ic('check') : ouvert(k * 6) ? '' : ic('lock')}<span>${s.t}${s.bonus ? ' <em>Bonus</em>' : ''}</span>${ouvert(k * 6) ? `<small>${nb}/6</small>` : ''}</button>`;
      }).join('')}</div>
      <div class="dz-but"><div class="dz-nums" role="group" aria-label="Choisir un niveau">${S.n.map((v, i) => { const k = base + i, ok = etat.fait.includes(k);
        return `<button type="button" data-niv="${k}" aria-pressed="${k === etat.niv}" class="${ok ? 'ok' : ''}"${ouvert(k) ? '' : ' disabled'} aria-label="Niveau ${i + 1} : ${v.t}${ok ? ', réussi' : ouvert(k) ? '' : ', verrouillé'}">${ok && k !== etat.niv ? ic('check') : ouvert(k) ? i + 1 : ic('lock')}</button>`; }).join('')}</div>
      <div class="dz-cons"><h3>${etat.niv - base + 1}. ${n.t}</h3><p>${n.o}</p>${etat.niv === base ? `<p class="dz-regle">${S.x}</p>` : ''}</div>
      <button type="button" class="tf-btn dz-ind-b" data-indice aria-expanded="${indice}">${ic('idee')}Indice</button></div>
      ${indice ? `<p class="dz-ind"><strong>Indice :</strong> ${n.i}</p>` : ''}`;
    }
    const puce = b => b.t === 'co' ? `<i class="dz-pastille" style="--p:${COUL[b.v]}"></i>${b.v}` : b.v;
    function visage(b, pal) {
      const [a, z] = TXT[b.t], v = 'v' in b ? (pal || b.fixe ? `<b class="dz-v fixe">${puce(b)}</b>` : `<button type="button" class="dz-v" data-v="${b.id}" aria-expanded="${regle === b.id}" aria-label="Changer : ${nomDe(b)}">${puce(b)}</button>`) : '';
      return `${ic(b.t)}<span>${a}</span>${v}${z ? `<span${z === '°' ? ' class="deg"' : ''}>${z}</span>` : ''}`;
    }
    function rPalette() {
      const p = libre ? ATELIER.p : niv().p, plein = compter(prog) >= max();
      q('.dz-pal-l').innerHTML = p.map((b, i) => `<button type="button" class="dz-b ${FAM[b.t]}" data-pal="${i}"${plein ? ' disabled' : ''} aria-label="Ajouter : ${nomDe(b)}">${visage(b, true)}</button>`).join('');
      q('.dz-pal').classList.toggle('plein', plein);
    }
    function panneau(b) {
      if (b.t === 'co') return `<div class="dz-reg" data-reg="${b.id}">${Object.keys(COUL).map(c => `<button type="button" class="dz-coul" data-mets="${c}" aria-pressed="${b.v === c}"><i class="dz-pastille" style="--p:${COUL[c]}"></i>${c}</button>`).join('')}</div>`;
      const [, , , l] = REG[b.t], va = b.t === 'av' && libre;
      return `<div class="dz-reg" data-reg="${b.id}"><span class="dz-pm"><button type="button" data-moins aria-label="Moins">−</button><output>${b.v}</output><button type="button" data-plus aria-label="Plus">+</button></span>${l.map(v => `<button type="button" data-mets="${v}" aria-pressed="${b.v === v}">${v}</button>`).join('')}${va ? `<button type="button" data-mets="${T}" aria-pressed="${b.v === T}">taille</button>` : ''}</div>`;
    }
    function rProg() {
      const fente = (c, i, seul) => `<i class="dz-fente${!marche && cur.c === c && cur.i === i ? ' ici' : ''}${seul ? ' seul' : ''}" data-c="${c === null ? '' : c}" data-i="${i}">${seul ? (c === null ? 'Touche un bloc ou glisse-le ici' : 'Mets des blocs ici') : ''}</i>`;
      const rendre = (l, c) => l.length ? fente(c, 0) + l.map((b, i) => {
        const cls = `${FAM[b.t]}${sel === b.id ? ' sel' : ''}`, t = `<div class="dz-b ${cls}" data-id="${b.id}" tabindex="0" role="group" aria-label="${nomDe(b)}">${visage(b)}${sel === b.id && !marche ? `<button type="button" class="dz-x" data-x="${b.id}" aria-label="Supprimer ce bloc">${ic('x')}</button>` : ''}</div>${regle === b.id ? panneau(b) : ''}`;
        return (b.c ? `<div class="dz-r">${t}<div class="dz-dans">${rendre(b.c, b.id)}</div><div class="dz-pied"></div></div>` : t) + fente(c, i + 1);
      }).join('') : fente(c, 0, true);
      q('.dz-zone').innerHTML = `<p class="dz-debut">${ic('play')}début</p>${rendre(prog, null)}${cur.c !== null && !marche ? '<button type="button" class="tf-btn dz-sortir" data-sortir>Sortir de la boucle</button>' : ''}`;
      const n = compter(prog), c = q('.dz-compte'); c.textContent = `${n} / ${max()} bloc${max() > 1 ? 's' : ''}`; c.classList.toggle('plein', n >= max());
      q('.dz-prog').classList.toggle('bloque', !!marche);
    }
    /* la toile */
    let vue = null;
    function rToile() {
      const M = libre ? [] : executer(niv().sol).segs, b = boite(libre ? [...executer(prog).segs, { x1: -150, y1: -150, x2: 150, y2: 150 }] : M), g = !libre && niv().s === 0 ? 100 : 50;
      const c = Math.max(b[2] - b[0], b[3] - b[1], 150) * 1.18 + 10, x = (b[0] + b[2]) / 2 - c / 2, y = (b[1] + b[3]) / 2 - c / 2; vue = { c };
      let l = ''; const pasG = libre && c > 900 ? 100 : g;
      for (let i = Math.ceil(x / pasG) * pasG; i <= x + c; i += pasG) l += `M${i} ${y}V${y + c}`;
      for (let i = Math.ceil(y / pasG) * pasG; i <= y + c; i += pasG) l += `M${x} ${i}H${x + c}`;
      const vus = new Set(), mod = M.filter(s => { const k = [s.x1, s.y1, s.x2, s.y2].map(v => Math.round(v)).join(); if (vus.has(k)) return false; vus.add(k); return true; });
      q('.dz-svg').innerHTML = `<svg viewBox="${x} ${y} ${c} ${c}" role="img" aria-label="${libre ? 'Ton dessin' : 'Le modèle en pointillés et ton dessin par-dessus'}"><path class="dz-grille" d="${l}"/>
        ${mod.map(s => `<line class="dz-mod" x1="${s.x1}" y1="${s.y1}" x2="${s.x2}" y2="${s.y2}" style="stroke:${COUL[s.c]}"/>`).join('')}<circle class="dz-dep" cx="0" cy="0" r="${c / 70}"/>
        <g class="dz-traits"></g><g class="dz-stylo"><g transform="scale(${c / 330})"><circle r="13"/><path d="M-4 -6 L4 0 L-4 6"/></g></g></svg>`;
      q('.dz-ech').textContent = `1 carreau = ${pasG} pas`; stylo({ x: 0, y: 0, a: 0, bas: true, taille: 0 });
    }
    function stylo(p) {
      const s = q('.dz-stylo'); s.setAttribute('transform', `translate(${p.x} ${p.y}) rotate(${p.a})`); s.classList.toggle('leve', !p.bas);
      const v = q('.dz-var'), a = JSON.stringify(prog).includes('"mt"') || JSON.stringify(prog).includes('"aj"'); v.hidden = !a; v.textContent = `taille = ${p.taille}`;
    }
    function rAct() {
      const vide = !prog.length, k = etat.niv, ok = msg && msg.ok;
      q('.dz-act').innerHTML = `<button type="button" class="btn" data-lance${vide ? ' disabled' : ''}>${marche && marche.auto ? ic('stop') + 'Arrêter' : ic('play') + 'Lancer'}</button>
        <button type="button" class="tf-btn" data-pas${vide || (marche && marche.auto) ? ' disabled' : ''}>${ic('pas')}Pas à pas</button>`;
      const w = ['lente', 'normale', 'rapide'][etat.vit], bv = q('.dz-vit'); bv.textContent = `Vitesse : ${w}`; bv.setAttribute('aria-label', `Vitesse : ${w}. Toucher pour changer`);
      q('.dz-msg').innerHTML = msg ? `<div class="cx-retour ${ok ? 'ok' : msg.info ? 'dz-info' : 'ko'}"><p>${msg.h}</p>${ok && !libre && k < NIV.length - 1 ? '<button type="button" class="btn" data-suiv>Niveau suivant <span aria-hidden="true">→</span></button>' : ''}${msg.passer ? '<button type="button" class="tf-btn" data-passer>Passer ce niveau</button>' : ''}</div>` : '';
      q('.dz-raz').innerHTML = `<button type="button" class="tf-btn" data-vider${vide ? ' disabled' : ''}>${ic('trash')}Effacer mon programme</button>${libre ? '' : `<button type="button" class="tf-btn" data-raztout>${sur ? 'Toucher encore pour tout effacer' : '↺ Réinitialiser tous les niveaux'}</button>`}`;
    }
    const tout = () => { rTete(); rPalette(); rProg(); rToile(); rAct(); };
    /* après chaque changement du programme : le dessin repart de zéro */
    function change() { arreter(); msg = null; garder(); rPalette(); rProg(); rToile(); rAct(); }

    /* ---------- exécution ---------- */
    function arreter() { cancelAnimationFrame(brut); marche = null; }
    const NS = 'http://www.w3.org/2000/svg';
    function trait(s, f = 1) { const l = document.createElementNS(NS, 'line'); l.setAttribute('x1', s.x1); l.setAttribute('y1', s.y1); l.setAttribute('x2', s.x1 + (s.x2 - s.x1) * f); l.setAttribute('y2', s.y1 + (s.y2 - s.y1) * f); l.style.stroke = COUL[s.c]; return l; }
    function allumer(id) { zone.querySelectorAll('.dz-zone .actif').forEach(e => e.classList.remove('actif')); const e = id && q(`.dz-zone [data-id="${id}"]`); if (e) { e.classList.add('actif'); const z = q('.dz-zone'), a = e.getBoundingClientRect(), b = z.getBoundingClientRect(); if (a.top < b.top || a.bottom > b.bottom) z.scrollTop += a.top - b.top - 60; } }
    function preparer(auto) { arreter(); msg = null; sel = regle = null; marche = { ...executer(prog), i: 0, f: 0, auto }; rProg(); rToile(); rAct(); }
    function finPas(p) { const g = q('.dz-traits'); g.querySelector('.encours')?.remove(); if (p.seg) g.append(trait(p.seg)); stylo(p); }
    function boucleAnim(t0) {
      const m = marche, n = m.pas.length, d = Math.max(4, Math.min(450, 10000 / n)) * [2.2, 1, .35][etat.vit]; let av = t0;
      const tic = t => {
        if (marche !== m) return;
        m.f += Math.min(200, t - av) / d; av = t;
        while (m.f >= 1 && m.i < n) { finPas(m.pas[m.i]); m.i++; m.f--; }
        if (m.i >= n) return fini();
        const p = m.pas[m.i], av0 = m.i ? m.pas[m.i - 1] : { x: 0, y: 0, a: 0, bas: true, taille: 0 }; allumer(p.id);
        const f = m.f, g = q('.dz-traits'); g.querySelector('.encours')?.remove();
        if (p.seg) { const l = trait(p.seg, f); l.classList.add('encours'); g.append(l); }
        let da = p.a - av0.a; if (da > 180) da -= 360; if (da < -180) da += 360;
        stylo({ ...p, x: av0.x + (p.x - av0.x) * f, y: av0.y + (p.y - av0.y) * f, a: av0.a + da * f });
        brut = requestAnimationFrame(tic);
      };
      brut = requestAnimationFrame(t => { av = t; tic(t); });
    }
    function unPas() {
      if (!marche) preparer(false);
      const m = marche; if (m.i >= m.pas.length) return fini();
      const p = m.pas[m.i++]; finPas(p); allumer(p.id); if (m.i >= m.pas.length) fini();
    }
    const RATE = {
      rien: 'Le crayon n’a rien tracé. Il manque un bloc « avancer ».', boucle: 'Une boucle est vide. Mets des blocs à l’intérieur de « répéter ».', trop: 'Ton programme est beaucoup trop long. Diminue le nombre de répétitions.',
      couleur: 'La forme est juste ! Regarde maintenant les couleurs.', miroir: 'La forme est juste, mais à l’envers. Tourne de l’autre côté.', petit: 'La forme est juste, mais trop petite. Augmente la longueur.', grand: 'La forme est juste, mais trop grande. Diminue la longueur.',
      manque: 'C’est un bon début : tous tes traits sont justes. Il en manque encore.', surplus: 'Il y a un trait en trop. Regarde le bloc entouré.', ecart: 'Il y a un bug. Au bloc entouré, le crayon quitte le modèle. Regarde aussi le bloc juste avant.',
    };
    function fini() {
      marche = null; const n = compter(prog); allumer(null);
      if (libre) { msg = { info: true, h: 'Voilà ton dessin ! Change un nombre, puis relance pour voir la différence.' }; rProg(); rAct(); return; }
      const r = verifier(prog, niv()), k = etat.niv;
      if (r.ok) {
        const der = k === NIV.length - 1, serie = !der && k % 6 === 5;
        if (!etat.fait.includes(k) && !(TOUT)) etat.fait.push(k);
        msg = { ok: true, h: `<strong>Bravo !</strong> ${der ? 'Tu as terminé le dernier niveau. Invente maintenant tes dessins dans l’atelier libre.' : serie ? `Série « ${SERIES[niv().s].t} » terminée.` : `C’est le bon dessin, avec ${n} bloc${n > 1 ? 's' : ''}.`}` };
      } else {
        const e = etat.essais[k] = (etat.essais[k] || 0) + 1; if (e >= 3) indice = true;
        msg = { h: `<strong>Pas encore.</strong> ${RATE[r.k]}`, passer: e >= 5 && k < NIV.length - 1 && !etat.fait.includes(k) };
      }
      sauver(); rTete(); rPalette(); rProg(); rAct();
      { const m = q('.dz-msg'), b = m.getBoundingClientRect(); if (b.bottom > innerHeight - 10) m.scrollIntoView({ block: 'end', behavior: 'smooth' }); }
      if (!r.ok && r.id) q(`.dz-zone [data-id="${r.id}"]`)?.classList.add('bug');
    }

    /* ---------- modifier le programme ---------- */
    function ajouter(b, ou) {
      if (compter(prog) >= max()) return; const n = neuf(b); liste(ou.c).splice(ou.i, 0, n);
      cur = n.c ? { c: n.id, i: 0 } : { c: ou.c, i: ou.i + 1 }; sel = null; regle = null; change();
    }
    function enlever(id) { const p = parent(id); if (!p) return; p.l.splice(p.i, 1); cur = { c: p.c, i: p.i }; sel = regle = null; change(); }
    function choisir(id) { const p = parent(id), b = p.l[p.i]; if (sel === id) sel = regle = null; else { sel = id; regle = null; } cur = b.c && sel ? { c: id, i: b.c.length } : { c: p.c, i: p.i + 1 }; if (marche || msg) change(); else { rProg(); } q(`.dz-zone [data-id="${id}"]`)?.focus({ preventScroll: true }); }
    function mettre(id, v) { const b = bloc(id); b.v = v; change(); }
    const aller = k => { etat.niv = k; sur = false; charger(); sauver(); tout(); };

    let glisse = null, bloqueClic = false;
    zone.addEventListener('click', e => {
      if (bloqueClic) { bloqueClic = false; e.preventDefault(); return; }
      const t = s => e.target.closest(s); let b;
      if ((b = t('[data-pal]')) && !b.disabled) return ajouter((libre ? ATELIER.p : niv().p)[b.dataset.pal], cur);
      if (b = t('[data-x]')) return enlever(+b.dataset.x);
      if (b = t('[data-v]')) { const id = +b.dataset.v; regle = regle === id ? null : id; sel = id; if (marche || msg) change(); else rProg(); q('.dz-reg button')?.focus({ preventScroll: true }); return; }
      if (b = t('.dz-reg')) {
        const id = +b.dataset.reg, x = bloc(id), m = t('[data-mets]');
        if (m) return mettre(id, x.t === 'co' || m.dataset.mets === T ? m.dataset.mets : +m.dataset.mets);
        const s = t('[data-plus]') ? 1 : t('[data-moins]') ? -1 : 0; if (!s) return; const [p, mi, ma] = REG[x.t], v = x.v === T ? 50 : x.v;
        mettre(id, Math.max(mi, Math.min(ma, s > 0 ? Math.floor(v / p) * p + p : Math.ceil(v / p) * p - p))); q(s > 0 ? '[data-plus]' : '[data-moins]')?.focus({ preventScroll: true }); return;
      }
      if (b = t('.dz-fente')) { cur = { c: b.dataset.c === '' ? null : +b.dataset.c, i: +b.dataset.i }; sel = regle = null; if (marche || msg) change(); else rProg(); return; }
      if (b = t('.dz-zone [data-id]')) return choisir(+b.dataset.id);
      if (t('[data-sortir]')) { const p = parent(cur.c); cur = { c: p.c, i: p.i + 1 }; rProg(); return; }
      if (t('[data-lance]')) { if (marche && marche.auto) { arreter(); rProg(); rToile(); rAct(); return; } if (marche && marche.i) { marche.auto = true; rAct(); boucleAnim(performance.now()); } else { preparer(true); boucleAnim(performance.now()); } return; }
      if (t('[data-pas]')) return unPas();
      if (t('[data-vit]')) { etat.vit = (etat.vit + 1) % 3; sauver(); rAct(); return; }
      if (t('[data-vider]')) { prog = []; cur = { c: null, i: 0 }; sel = regle = null; return change(); }
      if (b = t('[data-niv]')) return aller(+b.dataset.niv);
      if (b = t('[data-serie]')) { const k = +b.dataset.serie; let i = 0; while (i < 5 && etat.fait.includes(k * 6 + i) && ouvert(k * 6 + i + 1)) i++; return aller(k * 6 + i); }
      if (t('[data-indice]')) { indice = !indice; rTete(); return; }
      if (t('[data-suiv]')) { aller(etat.niv + 1); zone.scrollIntoView({ block: 'start', behavior: 'smooth' }); return; }
      if (t('[data-passer]')) { if (!etat.passe.includes(etat.niv)) etat.passe.push(etat.niv); return aller(etat.niv + 1); }
      if (t('[data-raztout]')) { if (!sur) { sur = true; rAct(); return; } Object.assign(etat, { niv: 0, fait: [], passe: [], progs: {}, essais: {} }); aller(0); }
    });
    zone.addEventListener('keydown', e => {
      const b = e.target.closest('.dz-zone .dz-b[data-id]'); if (!b || e.target !== b) return;
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choisir(+b.dataset.id); }
      if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); enlever(+b.dataset.id); }
    });

    /* glisser un bloc : depuis la liste vers le programme, dans le programme, ou dehors pour le supprimer */
    const dansZone = (x, y) => { const r = q('.dz-prog').getBoundingClientRect(); return x > r.left - 20 && x < r.right + 20 && y > r.top - 20 && y < r.bottom + 20; };
    function viser(x, y) {
      let m = null, d0 = 1e9; const mien = glisse.id && bloc(glisse.id);
      zone.querySelectorAll('.dz-fente').forEach(f => {
        if (mien && f.dataset.c !== '' && contient(mien, +f.dataset.c)) return;
        const r = f.getBoundingClientRect(), d = Math.abs(y - (r.top + r.height / 2)) + Math.abs(x - r.left) * .25; if (d < d0) { d0 = d; m = f; }
      }); return m;
    }
    zone.addEventListener('pointerdown', e => {
      if (e.button || e.target.closest('.dz-x, .dz-reg')) return;
      const pal = e.target.closest('[data-pal]'), bl = e.target.closest('.dz-zone .dz-b[data-id]'); bloqueClic = false;
      if ((!pal && !bl) || (pal && pal.disabled) || (marche && marche.auto)) return;
      glisse = { el: pal || (bl.parentElement.classList.contains('dz-r') ? bl.parentElement : bl), b: pal ? (libre ? ATELIER.p : niv().p)[pal.dataset.pal] : null, id: bl ? +bl.dataset.id : 0, x: e.clientX, y: e.clientY, p: e.pointerId, on: false };
      window.addEventListener('pointermove', bouge); window.addEventListener('pointerup', lache); window.addEventListener('pointercancel', lache);
    });
    function bouge(e) {
      const g = glisse; if (!g || e.pointerId !== g.p) return;
      if (!g.on) {
        if (Math.hypot(e.clientX - g.x, e.clientY - g.y) < 8) return;
        g.on = true; const r = g.el.getBoundingClientRect(); g.f = g.el.cloneNode(true); g.f.classList.add('dz-vol'); g.f.style.width = r.width + 'px'; g.dx = g.x - r.left; g.dy = g.y - r.top;
        g.hote = document.createElement('div'); g.hote.className = 'dz dz-hote'; g.hote.append(g.f); (zone.closest('main') || document.body).append(g.hote); g.el.classList.add('part'); zone.classList.add('glisse');
      }
      g.hote.style.transform = `translate(${e.clientX - g.dx}px, ${e.clientY - g.dy}px)`;
      zone.querySelectorAll('.dz-fente.vise').forEach(f => f.classList.remove('vise'));
      g.c = dansZone(e.clientX, e.clientY) ? viser(e.clientX, e.clientY) : null; if (g.c) g.c.classList.add('vise');
      q('.dz-pal').classList.toggle('jette', !!g.id && !g.c);
    }
    function lache(e) {
      const g = glisse; if (!g || e.pointerId !== g.p) return;
      window.removeEventListener('pointermove', bouge); window.removeEventListener('pointerup', lache); window.removeEventListener('pointercancel', lache); glisse = null;
      if (!g.on) return;
      bloqueClic = true; setTimeout(() => { bloqueClic = false; }, 60);
      g.hote.remove(); g.el.classList.remove('part'); zone.classList.remove('glisse'); q('.dz-pal').classList.remove('jette');
      const c = g.c && { c: g.c.dataset.c === '' ? null : +g.c.dataset.c, i: +g.c.dataset.i };
      zone.querySelectorAll('.dz-fente.vise').forEach(f => f.classList.remove('vise'));
      if (e.type === 'pointercancel') return;
      if (g.b) { if (c) ajouter(g.b, c); return; }
      if (!c) return enlever(g.id);
      const p = parent(g.id), b = p.l[p.i], cible = liste(c.c); p.l.splice(p.i, 1); if (cible === p.l && c.i > p.i) c.i--; cible.splice(c.i, 0, b);
      cur = { c: c.c, i: c.i + 1 }; sel = regle = null; change();
    }

    if (libre) {
      const ex = document.createElement('p'); ex.className = 'dz-exs'; ex.innerHTML = '<strong>Pour démarrer :</strong> ' + ATELIER.exemples.map((x, i) => `<button type="button" class="tf-btn" data-ex="${i}">${x.t}</button>`).join('');
      zone.prepend(ex); ex.addEventListener('click', e => { const b = e.target.closest('[data-ex]'); if (!b) return; prog = ATELIER.exemples[b.dataset.ex].c.map(neuf); cur = { c: null, i: prog.length }; sel = regle = null; change(); preparer(true); boucleAnim(performance.now()); });
    }
    if (!libre && !ouvert(etat.niv)) etat.niv = 0;
    charger(); tout();
  }
  const jeu = document.getElementById('dz-jeu'), at = document.getElementById('dz-atelier');
  if (jeu) creer(jeu, false); if (at) creer(at, true);

  /* ---------- « Tourner, ça veut dire quoi ? » : essayer un angle ---------- */
  const za = document.getElementById('dz-angle');
  if (za) {
    let a = 90, s = 1;
    const DIT = { 45: 'un huitième de tour', 60: 'un sixième de tour', 90: 'un quart de tour', 120: 'un tiers de tour', 180: 'un demi-tour : le crayon revient sur ses pas' };
    const rendre = () => {
      const r = a * s * Math.PI / 180, x = 90 * Math.cos(r), y = 90 * Math.sin(r), ax = 34 * Math.cos(r), ay = 34 * Math.sin(r);
      za.innerHTML = `<svg viewBox="-125 -112 250 224" role="img" aria-label="Le crayon avance, puis tourne de ${a} degrés vers la ${s > 0 ? 'droite' : 'gauche'}"><path class="dz-suite" d="M0 0H105"/><path class="dz-arc" d="M34 0A34 34 0 0 ${s > 0 ? 1 : 0} ${ax} ${ay}"/>
        <path class="dz-t1" d="M-105 0H0"/><path class="dz-t2" d="M0 0L${x} ${y}"/><g class="dz-stylo" transform="translate(${x} ${y}) rotate(${a * s})"><circle r="11"/><path d="M-3.500 -5L3.500 0L-3.500 5"/></g></svg>
        <div><p class="dz-dit"><strong>${a}°</strong> vers la ${s > 0 ? 'droite' : 'gauche'}, c’est ${DIT[a]}.</p><div class="dz-angs" role="group" aria-label="Choisir l’angle">${Object.keys(DIT).map(v => `<button type="button" data-a="${v}" aria-pressed="${+v === a}">${v}°</button>`).join('')}</div>
        <div class="dz-angs" role="group" aria-label="Choisir le côté"><button type="button" data-s="-1" aria-pressed="${s < 0}">À gauche</button><button type="button" data-s="1" aria-pressed="${s > 0}">À droite</button></div>
        <p class="dz-pt">Les pointillés montrent où irait le crayon s’il ne tournait pas. Droite et gauche, c’est toujours <strong>du point de vue du crayon</strong>.</p></div>`;
    };
    za.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.a) a = +b.dataset.a; else s = +b.dataset.s; const k = b.dataset.a ? `[data-a="${a}"]` : `[data-s="${s}"]`; rendre(); za.querySelector(k).focus({ preventScroll: true }); });
    rendre();
  }
})();
