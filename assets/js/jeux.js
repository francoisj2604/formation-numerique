/* Moteur commun des exercices, dans des formats variés.
   ENTRAÎNEMENT : toutes les questions sont à l'écran, chacune corrigée dès la réponse (sauf relier et mots croisés, par groupe).
   ÉVALUATION : une question à la fois, sans correction.
   Formats.jouer(zone, c) avec c :
     id        nom de l'exercice (mélange : Melange, site.js)
     f         qcm (défaut) · cartes · banque · ecrire · cocher · relier · croises ; un item peut avoir son propre f
     items     [{ t question, o réponses, c numéro de la bonne, e explication, a autres réponses acceptées, m mot (croisés) }]
     cats      réponses communes à tous les items (cartes, relier)
     rep()     réponses déjà données { numéro : réponse } ; -1 = faux sans choix précis
     choisir(i, j)   enregistre la première réponse      fin(bons, n)   écran final
     refaire()       efface tout (l'appelant remet ses données à zéro)
     consigne        phrase au-dessus de la liste (entraînement)      depart   écran d'accueil (évaluation), avec un bouton data-fq="partir"
     noter(i, j)     envoie l'erreur à « Mes erreurs à revoir »
   Dans une phrase à compléter, « ___ » marque le trou.
   ÉPREUVE : un exercice qui compte pour un badge (= présent dans NOTIONS, notions.js) ne donne AUCUNE correction pendant l'essai.
   À la fin : les points, puis les notions maîtrisées et à revoir, jamais les bonnes réponses. */
window.Formats = (function () {
  'use strict';
  const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const OK = svg('<path d="M20 6 9 17l-5-5"/>'), KO = svg('<path d="M18 6 6 18"/><path d="m6 6 12 12"/>');
  const FL = svg('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>');
  const nu = h => String(h).replace(/<[^>]+>/g, '').trim();
  const ech = t => String(t).replace(/[&<>"]/g, x => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[x]));
  const norme = t => {
    t = nu(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/’/g, "'").replace(/[\s\u00a0\u202f]+/g, ' ').trim();
    if (/^=/.test(t)) t = t.replace(/ /g, '');
    if (/^[−-]?[\d ]+([.,]\d+)?$/.test(t)) t = String(parseFloat(t.replace(/ /g, '').replace('−', '-').replace(',', '.')));
    return t;
  };
  const pl = (n, m) => `${n} ${m}${n > 1 ? 's' : ''}`;

  function jouer(zone, c) {
    const n = c.items.length, F = c.f || 'qcm', E = !!(c.passeport && (window.NOTIONS || {})[c.id]);
    let sel = null, paires = {};                            // épreuve : choix en cours, pas encore validé
    let vue = null, saisie = '', coches = null;            // question affichée, texte tapé, cases cochées
    let ordre = Melange.questions(c.id, n, Object.keys(c.rep()).length > 0);
    zone.classList.add('fq');
    const rep = i => c.rep()[i], fait = i => rep(i) != null, opts = i => c.items[i].o || c.cats;
    const nbFaits = () => ordre.filter(fait).length, bons = () => ordre.filter(i => rep(i) === c.items[i].c).length;
    const haut = (mot, k, total, part) => `<div class="cx-jeu-haut"><span>${mot} ${k} sur ${total}</span><span class="cx-score">${E ? 'Résultat à la fin' : (bons() > 1 ? 'Bonnes réponses' : 'Bonne réponse') + ' : ' + bons()}</span></div><div class="cx-barre" aria-hidden="true"><span style="width:${part * 100}%"></span></div>`;
    const retour = (juste, texte) => `<p class="cx-retour ${juste ? 'ok' : 'ko'}"><strong>${juste ? 'Exact !' : 'Pas tout à fait.'}</strong> ${texte}</p>`;
    const cadrer = () => { const y = zone.getBoundingClientRect().top; if (y < 80) window.scrollTo({ top: y + window.scrollY - 100, behavior: 'instant' }); };
    const viser = s => { const e = zone.querySelector(s); if (e) e.focus({ preventScroll: true }); };
    const suite = libelle => `<p class="fq-actions"><button type="button" class="btn" data-fq="suite">${nbFaits() < n ? libelle : 'Voir mon score'} <span aria-hidden="true">→</span></button></p>`;

    /* Épreuve : rien n'est noté dans le passeport avant la dernière réponse */
    function enregistrer(i, j, x) {
      c.choisir(i, j, x);
      if (!E) { if (c.noter) c.noter(i, j); return; }
      if (ordre.every(fait)) { terminer(c.id, ordre.filter(k => rep(k) === c.items[k].c).length, n); if (c.noter) ordre.forEach(k => c.noter(k, rep(k))); }
    }
    const avancer = (pret, mot) => `<p class="fq-actions"><button type="button" class="btn" data-fq="valider"${pret ? '' : ' disabled'}>${mot} <span aria-hidden="true">→</span></button>${raz()}</p>`;
    const raz = () => E && nbFaits() && !zone.closest('.ex') ? '<button type="button" class="btn ghost" data-fq="annuler">Recommencer</button>' : '';

    /* ---------- Dessin d'une question ---------- */
    const DESSIN = {
      qcm(i, it, r) {
        const o = opts(i), ord = it.o && !MEME ? Melange.reponses(c.id, i, o) : [...o.keys()];
        const court = o.length === 2 && o.every(x => nu(x).length < 40);
        return `<div class="fq-q" tabindex="-1">${it.t}</div><div class="fq-opts${court ? ' deux' : ''}" role="group" aria-label="Réponses">${ord.map((j, p) => `<button type="button" class="fq-o${etat(j, it, r)}" data-j="${j}" aria-pressed="${(r ?? sel) === j}"${r != null ? ' disabled' : ''}><b aria-hidden="true">${MEME ? { ' juste': OK, ' faux': KO }[etat(j, it, r)] || '' : String.fromCharCode(65 + p)}</b><span>${o[j]}</span></button>`).join('')}</div>`;
      },
      cartes(i, it, r) {
        const o = opts(i), dedans = j => ordre.filter(k => fait(k) && (E ? rep(k) : c.items[k].c) === j).length, reste = n - nbFaits() - (r == null ? 1 : 0);
        return `<p class="fq-aide">Dans quelle boîte ranges-tu cette carte ?</p><div class="fq-pile${reste > 0 ? ' reste' : ''}"><div class="fq-carte${r == null ? '' : r === it.c ? ' juste' : ' faux'}" tabindex="-1">${it.t}</div></div>
          <div class="fq-bacs" style="--nb:${o.length}" role="group" aria-label="Boîtes">${o.map((x, j) => `<button type="button" class="fq-bac${etat(j, it, r)}" data-j="${j}" aria-pressed="${(r ?? sel) === j}"${r != null ? ' disabled' : ''}><span>${x}</span><i aria-label="${pl(dedans(j), 'carte')}">${dedans(j)}</i></button>`).join('')}</div>`;
      },
      banque(i, it, r) {
        const o = opts(i), mot = r != null ? o[it.c] : sel != null ? o[sel] : '';
        return `<p class="fq-aide">Touche le mot qui complète la phrase.</p><div class="fq-q fq-phrase" tabindex="-1">${it.t.replace('___', `<span class="fq-trou${r == null ? '' : r === it.c ? ' juste' : ' faux'}">${mot || '<span class="sr-only">mot à trouver</span>'}</span>`)}</div>
          <div class="fq-mots" role="group" aria-label="Mots">${(it.o ? Melange.reponses(c.id, i, o) : [...o.keys()]).map(j => `<button type="button" class="fq-mot${etat(j, it, r)}" data-j="${j}" aria-pressed="${(r ?? sel) === j}"${r != null ? ' disabled' : ''}>${o[j]}</button>`).join('')}</div>`;
      },
      ecrire(i, it, r) {
        const nombre = /^[−-]?\d+([.,]\d+)?$/.test(nu(opts(i)[it.c]).replace(/\s/g, '')), large = Math.max(5, nu(opts(i)[it.c]).length + 3);
        const champ = `<input class="fq-champ${r == null ? '' : r === it.c ? ' juste' : ' faux'}" style="width:${large}ch" type="text"${nombre ? ' inputmode="decimal"' : ''} autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" aria-label="Ta réponse" value="${ech(saisie)}"${r != null ? ' disabled' : ''}>`;
        const trou = it.t.includes('___');
        return `<form class="fq-ecrire" novalidate><div class="fq-q fq-phrase" tabindex="-1">${trou ? it.t.replace('___', champ) : it.t}</div>${trou ? '' : `<label class="fq-ligne"><span>Ta réponse :</span>${champ}</label>`}${r == null ? `<p class="fq-actions"><button type="submit" class="btn">${E ? suivante() + ' <span aria-hidden="true">→</span>' : 'Vérifier'}</button>${raz()}<span class="fq-info" role="status"></span></p>` : ''}</form>`;
      },
      cocher(i, it, r) {
        const etq = j => { if (r == null) return ''; const on = !!coches[j], v = !!it.v[j]; return on === v ? (v ? ' juste' : '') : v ? ' oubli' : ' faux'; };
        return `<p class="fq-aide">Plusieurs réponses sont possibles.</p><div class="fq-q" tabindex="-1">${it.t}</div><div class="fq-opts" role="group" aria-label="Réponses">${c.cols.map((x, j) => `<button type="button" class="fq-o fq-case${etq(j)}" data-k="${j}" aria-pressed="${!!coches[j]}"${r != null ? ' disabled' : ''}><b aria-hidden="true">${coches[j] ? OK : ''}</b><span>${MEME ? x.replace(/<br>/g, ' · ') : x}${etq(j) === ' oubli' ? ' <small>(à cocher aussi)</small>' : ''}</span></button>`).join('')}</div>${r == null ? '<p class="fq-actions"><button type="button" class="btn" data-fq="verifier">' + (E ? suivante() + ' <span aria-hidden="true">→</span>' : 'Vérifier') + '</button>' + raz() + '</p>' : ''}`;
      }
    };
    const etat = (j, it, r) => r == null ? '' : j === it.c ? ' juste' : j === r ? ' faux' : ' passe';
    const suivante = () => nbFaits() + 1 < n ? (F === 'cartes' ? 'Carte suivante' : 'Question suivante') : 'Terminer';
    function question() {
      if (vue == null) { vue = ordre.find(i => !fait(i)); sel = null; saisie = ''; coches = {}; }
      if (vue == null) return bilan();
      const it = c.items[vue], r = rep(vue), f = it.f || F, k = nbFaits() + (r == null ? 1 : 0);
      let txt = it.e || '';
      if (r != null && f === 'ecrire' && r !== it.c) txt = `Il fallait écrire <b>${opts(vue)[it.c]}</b>. ${txt}`;
      zone.innerHTML = haut(c.mot || (f === 'cartes' ? 'Carte' : 'Question'), k, n, nbFaits() / n) + DESSIN[f](vue, it, r) + `<div role="status">${r == null ? '' : retour(r === it.c, txt)}</div>` + (r != null ? suite(f === 'cartes' ? 'Carte suivante' : 'Question suivante') : E && !/ecrire|cocher/.test(f) ? avancer(sel != null, suivante()) : '');
      const form = zone.querySelector('form');
      if (form) form.addEventListener('submit', e => {
        e.preventDefault(); if (fait(vue)) return;
        saisie = form.querySelector('input').value;
        if (!saisie.trim()) { form.querySelector('.fq-info').textContent = 'Écris d’abord ta réponse.'; return; }
        const o = opts(vue), s = norme(saisie);
        donner([o[it.c], ...(it.a || [])].some(x => norme(x) === s) ? it.c : o.findIndex((x, j) => j !== it.c && norme(x) === s));
      });
    }
    function donner(j) { if (fait(vue)) return; enregistrer(vue, j, coches); if (E) { vue = null; question(); cadrer(); viser('.fq-q, .fq-carte, h4'); return; } question(); viser('[data-fq="suite"]'); }

    /* ---------- Relier : deux colonnes, par petits groupes ---------- */
    let lies = new Set(ordre.filter(fait)), manches = null, choisi = null, droite = null, dernier = null, groupe = null;
    function composer() {
      manches = []; const reste = [...ordre], max = Math.min(4, new Set(c.items.map(x => x.c)).size);
      while (reste.length) { const g = [], vus = new Set(); for (const i of [...reste]) if (g.length < max && !vus.has(c.items[i].c)) { g.push(i); vus.add(c.items[i].c); reste.splice(reste.indexOf(i), 1); } manches.push(g); }
      if (manches.length > 1 && manches[manches.length - 1].length === 1 && manches[0].length > 2) { /* pas de groupe d'une seule phrase */
        const seul = manches[manches.length - 1], donneur = manches.find(g => g.length > 2 && g.some(i => c.items[i].c !== c.items[seul[0]].c));
        if (donneur) seul.push(donneur.splice(donneur.findIndex(i => c.items[i].c !== c.items[seul[0]].c), 1)[0]);
      }
    }
    function colonne(g) { /* les bonnes réponses du groupe, plus un ou deux pièges */
      const l = g.map(i => c.items[i].c), but = Math.min(c.cats.length, Math.max(3, g.length + 1));
      for (const j of Melange.reponses(c.id, 'p' + g[0], c.cats)) if (l.length < but && !l.includes(j)) l.push(j);
      return Melange.reponses(c.id, 'd' + g[0], l.map(j => c.cats[j])).map(k => l[k]);
    }
    function relier() {
      if (!manches) composer();
      if (groupe == null) { groupe = manches.findIndex(g => g.some(i => !lies.has(i))); choisi = droite = dernier = null; paires = {}; }
      if (groupe < 0) return bilan();
      if (E) return relierEpreuve();
      const g = manches[groupe], fini = g.every(i => lies.has(i)), col = colonne(g), prise = j => g.find(i => lies.has(i) && c.items[i].c === j);
      zone.innerHTML = haut('Groupe', groupe + 1, manches.length, lies.size / n) + `<p class="fq-aide">Touche une phrase à gauche, puis sa réponse à droite.</p>
        <div class="fq-relier"><svg class="fq-fils" aria-hidden="true"></svg>
        <div class="fq-col" role="group" aria-label="Phrases">${g.map(i => `<button type="button" class="fq-g${lies.has(i) ? ' juste' : ''}" data-g="${i}" aria-pressed="${choisi === i}"${lies.has(i) ? ' disabled' : ''}>${c.items[i].t}</button>`).join('')}</div>
        <div class="fq-col" role="group" aria-label="Réponses">${col.map(j => { const p = prise(j); return `<button type="button" class="fq-d${p != null ? ' juste' : ''}" data-d="${j}" aria-pressed="${droite === j}"${p != null || fini ? ' disabled' : ''}>${c.cats[j]}</button>`; }).join('')}</div></div>
        <div role="status">${dernier || ''}</div>${fini ? suite('Groupe suivant') : ''}`;
      fils();
    }
    function relierEpreuve() { /* on relie, on change d'avis, puis on valide le groupe */
      const g = manches[groupe], pret = g.every(i => paires[i] != null), pris = j => g.some(i => paires[i] === j);
      zone.innerHTML = haut('Groupe', groupe + 1, manches.length, lies.size / n) + `<p class="fq-aide">Touche une phrase à gauche, puis sa réponse à droite. Tu peux changer d’avis.</p>
        <div class="fq-relier"><svg class="fq-fils" aria-hidden="true"></svg>
        <div class="fq-col" role="group" aria-label="Phrases">${g.map(i => `<button type="button" class="fq-g${paires[i] != null ? ' lie' : ''}" data-g="${i}" aria-pressed="${choisi === i}">${c.items[i].t}</button>`).join('')}</div>
        <div class="fq-col" role="group" aria-label="Réponses">${colonne(g).map(j => `<button type="button" class="fq-d${pris(j) ? ' lie' : ''}" data-d="${j}" aria-pressed="${droite === j}">${c.cats[j]}</button>`).join('')}</div></div>
        ${avancer(pret, groupe + 1 < manches.length ? 'Groupe suivant' : 'Terminer')}`;
      fils();
    }
    function fils() {
      const s = zone.querySelector('.fq-fils'); if (!s) return;
      const b = s.getBoundingClientRect(); if (!b.width) return;
      s.innerHTML = manches[groupe].filter(i => E ? paires[i] != null : lies.has(i)).map(i => {
        const a = zone.querySelector(`[data-g="${i}"]`).getBoundingClientRect(), d = zone.querySelector(`[data-d="${E ? paires[i] : c.items[i].c}"]`).getBoundingClientRect();
        const x1 = a.right - b.left, y1 = a.top + a.height / 2 - b.top, x2 = d.left - b.left, y2 = d.top + d.height / 2 - b.top, m = (x1 + x2) / 2;
        return `<path d="M${x1} ${y1}C${m} ${y1} ${m} ${y2} ${x2} ${y2}"/><circle cx="${x1}" cy="${y1}" r="5"/><circle cx="${x2}" cy="${y2}" r="5"/>`;
      }).join('');
    }
    function unir() {
      if (choisi == null || droite == null) return relier();
      const i = choisi, j = droite, juste = c.items[i].c === j, premier = !fait(i);
      if (E) { Object.keys(paires).forEach(k => { if (paires[k] === j) delete paires[k]; }); paires[i] = j; choisi = droite = null; relier(); viser(manches[groupe].every(k => paires[k] != null) ? '[data-fq="valider"]' : '.fq-g:not(.lie)'); return; }
      if (premier) enregistrer(i, j);
      choisi = droite = null;
      if (juste) { lies.add(i); dernier = retour(true, c.items[i].e || ''); } else { choisi = i; dernier = `<p class="cx-retour ko"><strong>Pas tout à fait.</strong> Relis la phrase et choisis une autre réponse.</p>`; }
      relier();
      if (juste) viser('[data-fq="suite"]');
      else { const e = zone.querySelector(`[data-d="${j}"]`); e.classList.add('faux'); setTimeout(() => e.classList.remove('faux'), 900); }
    }

    /* ---------- Mots croisés ---------- */
    let grille = null, lettres = {}, mot = null, pos = 0, trouves = null, info = '';
    const cases = p => [...p.m].map((l, k) => p.v ? [p.x, p.y + k, l] : [p.x + k, p.y, l]);
    function placer() { /* le plus long d'abord, puis le croisement qui garde la grille la plus compacte */
      const M = c.items.map((it, i) => ({ i, m: it.m })).sort((a, b) => b.m.length - a.m.length || a.i - b.i);
      let mieux = null;
      for (let dep = 0; dep < M.length; dep++) {
        const file = [M[dep], ...M.filter((x, k) => k !== dep)], mis = [{ ...file.shift(), x: 0, y: 0, v: false }], T = new Map();
        const poser = p => cases(p).forEach(([x, y, l]) => T.set(x + ',' + y, l)); poser(mis[0]);
        for (let tour = 0; file.length && tour < 40; tour++) {
          const w = file.shift(); let choix = null;
          mis.forEach(q => cases(q).forEach(([cx, cy, cl]) => [...w.m].forEach((l, k) => {
            if (l !== cl) return;
            const p = { ...w, v: !q.v, x: q.v ? cx - k : cx, y: q.v ? cy : cy - k }, L = cases(p), [dx, dy] = p.v ? [0, 1] : [1, 0];
            const libre = (x, y) => !T.has(x + ',' + y);
            if (!libre(L[0][0] - dx, L[0][1] - dy) || !libre(L[L.length - 1][0] + dx, L[L.length - 1][1] + dy)) return;
            let croix = 0;
            for (const [x, y, ll] of L) { const t = T.get(x + ',' + y); if (t) { if (t !== ll) return; croix++; } else if (!libre(x + dy, y + dx) || !libre(x - dy, y - dx)) return; }
            const tous = [...T.keys()].map(s => s.split(',').map(Number)).concat(L), xs = tous.map(a => a[0]), ys = tous.map(a => a[1]);
            const lg = Math.max(...xs) - Math.min(...xs) + 1, ht = Math.max(...ys) - Math.min(...ys) + 1, note = Math.max(lg, ht * 1.15) * 10 + lg * ht / 10 - croix * 12;
            if (!choix || note < choix.note) choix = { p, note };
          })));
          if (choix) { mis.push(choix.p); poser(choix.p); } else file.push(w);
        }
        if (file.length) continue;
        const P = [...T.keys()].map(s => s.split(',').map(Number)), x0 = Math.min(...P.map(a => a[0])), y0 = Math.min(...P.map(a => a[1]));
        const l = Math.max(...P.map(a => a[0])) - x0 + 1, h = Math.max(...P.map(a => a[1])) - y0 + 1, note = Math.max(l, h * 1.15) * 10 + l * h / 10;
        if (!mieux || note < mieux.note) mieux = { note, l, h, mots: mis.map(p => ({ ...p, x: p.x - x0, y: p.y - y0 })) };
      }
      if (!mieux) throw new Error('Mots croisés impossibles : ' + c.id);
      const dep = [...new Set(mieux.mots.map(p => p.y * 100 + p.x))].sort((a, b) => a - b);
      mieux.mots.forEach(p => { p.num = dep.indexOf(p.y * 100 + p.x) + 1; });
      mieux.mots.sort((a, b) => a.num - b.num || a.v - b.v);
      return mieux;
    }
    const cle = (x, y) => x + ',' + y;
    const figees = () => { const s = new Set(); grille.mots.forEach(p => { if (trouves.has(p.i)) cases(p).forEach(([x, y]) => s.add(cle(x, y))); }); return s; };
    const vide = (p, depuis = 0) => { const L = cases(p); for (let k = 0; k < L.length; k++) { const q = (depuis + k) % L.length; if (!lettres[cle(L[q][0], L[q][1])]) return q; } return -1; };
    function croises() {
      if (!grille) {
        grille = placer(); trouves = new Set(ordre.filter(fait)); lettres = {};
        grille.mots.forEach(p => { if (trouves.has(p.i)) cases(p).forEach(([x, y, l]) => { lettres[cle(x, y)] = l; }); });
        if (E && !trouves.size) try { lettres = JSON.parse(localStorage.getItem('fn-grille-' + c.id)) || {}; } catch (e) { }
      }
      const reste = grille.mots.filter(p => !trouves.has(p.i));
      if (!mot) { if (!reste.length) return bilan(); mot = reste[0]; pos = Math.max(0, vide(mot)); }
      const T = new Map(), actif = new Set(cases(mot).map(([x, y]) => cle(x, y))), fig = figees(), fini = trouves.has(mot.i);
      grille.mots.forEach(p => cases(p).forEach(([x, y], k) => { const o = T.get(cle(x, y)) || { x, y, num: '' }; if (!k) o.num = p.num; T.set(cle(x, y), o); }));
      const cur = cases(mot)[pos], plein = vide(mot) < 0;
      const touche = l => `<button type="button" class="fq-t" data-l="${l}">${l}</button>`;
      const pleins = grille.mots.filter(p => vide(p) < 0).length;
      zone.innerHTML = (E ? haut('Mot', grille.mots.indexOf(mot) + 1, n, pleins / n) : haut('Mot', Math.min(n, trouves.size + (fini ? 0 : 1)), n, trouves.size / n)) + `<div class="fq-croises"><div class="fq-grille" style="--l:${grille.l};--h:${grille.h}" role="group" aria-label="Grille de mots croisés">${[...T.values()].map(o => { const k = cle(o.x, o.y); return `<button type="button" tabindex="-1" class="fq-k${fig.has(k) ? ' juste' : ''}${actif.has(k) ? ' actif' : ''}${!fini && cur && cle(cur[0], cur[1]) === k ? ' ici' : ''}" style="grid-area:${o.y + 1}/${o.x + 1}" data-k="${k}" aria-label="Case ${lettres[k] || 'vide'}">${o.num ? `<i>${o.num}</i>` : ''}${lettres[k] || ''}</button>`; }).join('')}</div>
        <div class="fq-def"><p class="fq-sens">${mot.num}. ${mot.v ? 'Vertical ↓' : 'Horizontal →'} · ${mot.m.length} lettres</p><div class="fq-q" tabindex="-1">${c.items[mot.i].t}</div><div role="status">${info}</div>
        ${fini ? `<p class="fq-actions"><button type="button" class="btn" data-fq="mot">${reste.length ? 'Mot suivant' : 'Voir mon score'} <span aria-hidden="true">→</span></button></p>` : `<div class="fq-clavier" role="group" aria-label="Clavier">${['AZERTYUIOP', 'QSDFGHJKLM'].map(r => `<div>${[...r].map(touche).join('')}</div>`).join('')}<div>${[...'WXCVBN'].map(touche).join('')}<button type="button" class="fq-t large" data-l="<" aria-label="Effacer">⌫</button></div></div>
        ${E ? `<p class="fq-actions"><button type="button" class="btn${pleins === n ? ' ghost' : ''}" data-fq="autre">Mot suivant</button><button type="button" class="btn${pleins === n ? '' : ' ghost'}" data-fq="grille-ok">Terminer la grille</button></p><p class="fq-note">Sans accent ni trait d’union. Tu peux changer tes lettres jusqu’à la fin.</p>` : `<p class="fq-actions"><button type="button" class="btn" data-fq="mot-ok"${plein ? '' : ' disabled'}>Vérifier</button>${reste.length > 1 ? '<button type="button" class="btn ghost" data-fq="autre">Un autre mot</button>' : ''}<button type="button" class="btn ghost" data-fq="indice">Une lettre</button></p><p class="fq-note">Sans accent ni trait d’union. Si tu demandes une lettre, le mot ne rapporte pas de point.</p>`}`}</div></div>`;
    }
    function lettre(l) {
      if (!mot || trouves.has(mot.i)) return;
      const L = cases(mot), fig = figees(); info = '';
      if (l === '<') { let k = lettres[cle(L[pos][0], L[pos][1])] && !fig.has(cle(L[pos][0], L[pos][1])) ? pos : pos - 1; while (k >= 0 && fig.has(cle(L[k][0], L[k][1]))) k--; if (k >= 0) { delete lettres[cle(L[k][0], L[k][1])]; pos = k; } }
      else { if (!fig.has(cle(L[pos][0], L[pos][1]))) lettres[cle(L[pos][0], L[pos][1])] = l; const v = vide(mot, pos); if (v >= 0) pos = v; else if (E && pos < L.length - 1) pos++; }
      if (E) garderLettres();
      croises();
    }
    const garderLettres = () => { try { Object.keys(lettres).length ? localStorage.setItem('fn-grille-' + c.id, JSON.stringify(lettres)) : localStorage.removeItem('fn-grille-' + c.id); } catch (e) { } };
    function finirGrille() {
      const trous = grille.mots.filter(p => vide(p) >= 0).length;
      if (trous && !confirm(`${trous > 1 ? `${trous} mots ne sont pas complets` : 'Un mot n’est pas complet'}. Terminer quand même ?`)) return;
      grille.mots.forEach(p => { if (!fait(p.i)) enregistrer(p.i, cases(p).every(([x, y, l]) => lettres[cle(x, y)] === l) ? c.items[p.i].c : -1); });
      lettres = {}; garderLettres(); trouves = new Set(ordre); mot = null; croises(); cadrer(); viser('h4');
    }
    function verifierMot() {
      const L = cases(mot); if (vide(mot) >= 0) return;
      const juste = L.every(([x, y, l]) => lettres[cle(x, y)] === l), it = c.items[mot.i];
      if (!fait(mot.i)) enregistrer(mot.i, juste ? it.c : -1);
      if (juste) { trouves.add(mot.i); info = retour(true, it.e || ''); croises(); viser('[data-fq="mot"]'); }
      else { L.forEach(([x, y, l]) => { if (lettres[cle(x, y)] !== l) delete lettres[cle(x, y)]; }); pos = Math.max(0, vide(mot)); info = '<p class="cx-retour ko"><strong>Pas tout à fait.</strong> Les lettres fausses sont effacées. Essaie encore.</p>'; croises(); }
    }
    function indice() {
      const k = vide(mot); if (k < 0) return;
      const L = cases(mot); if (!fait(mot.i)) enregistrer(mot.i, -1);
      lettres[cle(L[k][0], L[k][1])] = L[k][2]; pos = Math.max(0, vide(mot)); info = ''; croises();
    }

    /* ---------- Écran final : le score, sans la liste des réponses ---------- */
    function bilan() {
      const b = bons(), faux = n - b;
      if (E) { zone.innerHTML = resultat(c.id, i => rep(i) === c.items[i].c, c.items, c.parfait); if (c.fin) c.fin(b, n); return; }
      const msg = b === n ? c.parfait || 'Bravo, tout est juste !' : b >= n * .75 ? 'Très bien !' : b >= n / 2 ? 'C’est un bon début.' : 'Relis cette partie de la page, puis réessaie.';
      zone.innerHTML = `<div class="fq-bilan"><p class="cx-final">${b} / ${n}</p><div><h4 tabindex="-1">${msg}</h4>${faux ? `<p>${faux > 1 ? `${faux} questions à revoir` : 'Une question à revoir'}. ${c.passeport ? `${faux > 1 ? 'Elles t’attendent' : 'Elle t’attend'} dans ton passeport.` : 'Tu peux recommencer quand tu veux.'}</p>` : ''}
        <p class="fq-actions"><button type="button" class="btn" data-fq="refaire">Recommencer</button>${faux && c.passeport ? '<a class="btn ghost" href="mon-passeport-jedi.html#erreurs">Mes erreurs à revoir</a>' : ''}</p></div></div>`;
      if (c.fin) c.fin(b, n);
    }

    /* ---------- Entraînement : toutes les questions à l'écran, chacune corrigée dès la réponse ---------- */
    const LISTE = !E && !/relier|croises/.test(F), brouillon = {};
    /* Mêmes choix à toutes les questions : une ligne par question, choix côte à côte, sans lettre et toujours dans le même ordre.
       « cote » = tableau à cocher, les choix en tête de colonne (téléphone : boutons sous la question) ; « dessous » = choix trop longs ou trop nombreux, sous la question ;
       « blocs » = grandes cartes (publication, image) : deux colonnes, choix sous la carte. */
    const MEME = LISTE && n > 1 && c.items.every(it => /^(qcm|cartes|cocher)$/.test(it.f || F)) && (F === 'cocher' ? c.cols : c.items.every(it => String(opts(c.items.indexOf(it))) === String(opts(0))) && opts(0));
    const LARGE = MEME ? Math.max(MEME.length < 3 ? 140 : 116, ...MEME.map(x => Math.max(...nu(x).split(/\s+/).map(m => m.length)) * 9 + 14)) : 0;   // colonne assez large pour le mot le plus long
    const tailles = MEME ? MEME.map(x => nu(x).length) : [];
    const GENRE = !MEME ? '' : c.items.some(it => /<article|<img|<figure|ia-conv/.test(it.t)) ? ' fq-meme blocs' : MEME.length <= 4 && Math.max(...tailles) <= 24 && tailles.reduce((a, b) => a + b, 0) <= 64 ? ' fq-meme cote' : ' fq-meme dessous';
    const ligne = i => zone.querySelector(`[data-i="${i}"]`);
    function dessinerLigne(i) {
      const it = c.items[i], r = rep(i), f = it.f || F, b = brouillon[i] = brouillon[i] || { coches: {}, saisie: '' };
      coches = b.coches; saisie = b.saisie; sel = null;
      let txt = it.e || '';
      if (r != null && f === 'ecrire' && r !== it.c) txt = `Il fallait écrire <b>${opts(i)[it.c]}</b>. ${txt}`;
      ligne(i).innerHTML = `<span class="fq-n" aria-hidden="true">${ordre.indexOf(i) + 1}</span><div>${DESSIN[f === 'cartes' ? 'qcm' : f](i, it, r)}<div role="status">${r == null ? '' : retour(r === it.c, txt)}</div></div>`;
    }
    const CONSIGNE = { cartes: 'Touche la bonne réponse pour chaque situation.', banque: 'Touche le mot qui complète chaque phrase.', ecrire: 'Écris ta réponse, puis touche « Vérifier ».', cocher: 'Plusieurs réponses sont possibles.' };
    function etatListe() {
      const k = nbFaits(), b = bons(), fini = k === n;
      zone.querySelector('.fq-tete').innerHTML = `<div class="cx-jeu-haut"><span>${k} réponse${k > 1 ? 's' : ''} sur ${n}</span><span class="cx-score">${b > 1 ? 'Bonnes réponses' : 'Bonne réponse'} : ${b}</span></div><div class="cx-barre" aria-hidden="true"><span style="width:${k / n * 100}%"></span></div>`;
      const msg = b === n ? c.parfait || 'Bravo, tout est juste !' : b >= n * .75 ? 'Très bien !' : b >= n / 2 ? 'C’est un bon début.' : 'Relis cette partie de la page, puis réessaie.';
      zone.querySelector('.fq-pied').innerHTML = (fini ? `<div class="fq-bilan"><p class="cx-final">${b} / ${n}</p><div><h4 tabindex="-1">${msg}</h4><p>Tu peux recommencer tout de suite, autant de fois que tu veux.</p></div></div>` : '')
        + (k ? `<p class="fq-actions"><button type="button" class="btn${fini ? '' : ' ghost'}" data-fq="refaire">Recommencer</button></p>` : '');
    }
    function liste() {
      zone.innerHTML = `<div class="fq-tete"></div><p class="fq-aide">${c.consigne || CONSIGNE[F] || 'Touche la bonne réponse.'} La correction arrive tout de suite.</p>${/cote/.test(GENRE) ? `<div class="fq-entete" aria-hidden="true" style="--nb:${MEME.length};--l:${LARGE}px"><i></i><i></i><div>${MEME.map(x => `<span>${x.replace(/<br>/g, ' · ')}</span>`).join('')}</div></div>` : ''}<ol class="fq-liste${GENRE}"${MEME ? ` style="--nb:${MEME.length};--l:${LARGE}px;--nbb:${MEME.length === 4 ? 2 : Math.min(MEME.length, 3)}"` : ''}>${ordre.map(i => `<li data-i="${i}"></li>`).join('')}</ol><div class="fq-pied" role="status"></div>`;
      ordre.forEach(dessinerLigne); etatListe();
    }
    function repondre(i, j) {
      if (fait(i)) return;
      enregistrer(i, j, brouillon[i].coches); dessinerLigne(i); etatListe();
      if (nbFaits() === n && c.fin) c.fin(bons(), n);
    }
    function toucher(i, d) {
      const it = c.items[i], b = brouillon[i];
      if (d.j != null) repondre(i, +d.j);
      else if (d.k != null) { b.coches[d.k] = !b.coches[d.k]; dessinerLigne(i); ligne(i).querySelector(`[data-k="${d.k}"]`).focus({ preventScroll: true }); }
      else if (d.fq === 'verifier') repondre(i, c.cols.every((x, j) => !!b.coches[j] === !!it.v[j]) ? 1 : 0);
    }
    if (LISTE) zone.addEventListener('submit', e => {
      const l = e.target.closest('[data-i]'); if (!l) return; e.preventDefault();
      const i = +l.dataset.i, it = c.items[i], t = brouillon[i].saisie = l.querySelector('input').value;
      if (!t.trim()) { l.querySelector('.fq-info').textContent = 'Écris d’abord ta réponse.'; return; }
      const o = opts(i), s = norme(t);
      repondre(i, [o[it.c], ...(it.a || [])].some(x => norme(x) === s) ? it.c : o.findIndex((x, j) => j !== it.c && norme(x) === s));
    });

    let parti = false; /* évaluation : l'écran d'accueil reste tant qu'aucune réponse n'est donnée */
    const JEU = { relier, croises }[F] || (LISTE ? liste : () => { if (E && c.depart && !parti && !nbFaits()) zone.innerHTML = c.depart; else question(); });
    function neuf() { Object.keys(brouillon).forEach(k => delete brouillon[k]); vue = null; sel = null; paires = {}; if (E && F === 'croises') { lettres = {}; garderLettres(); } lies = new Set(); manches = groupe = choisi = droite = dernier = null; grille = mot = null; info = ''; lettres = {}; ordre = Melange.questions(c.id, n); JEU(); }
    zone.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b || !zone.contains(b)) return;
      const d = b.dataset, l = LISTE && b.closest('[data-i]');
      if (l) toucher(+l.dataset.i, d);
      else if (d.fq === 'partir') { parti = true; JEU(); cadrer(); viser('.fq-q'); }
      else if (d.j != null && E) { sel = +d.j; question(); viser(`[data-j="${sel}"]`); }
      else if (d.fq === 'valider') { if (F !== 'relier') return donner(sel); manches[groupe].forEach(i => { lies.add(i); enregistrer(i, paires[i]); }); groupe = null; relier(); cadrer(); viser('.fq-g, h4'); }
      else if (d.fq === 'annuler') { if (confirm('Recommencer ? Tes réponses seront effacées.')) { c.refaire(); neuf(); cadrer(); } }
      else if (d.fq === 'grille-ok') finirGrille();
      else if (d.j != null) donner(+d.j);
      else if (d.k != null && F === 'croises') { /* toucher une case : on va au mot, un deuxième appui change de sens */
        const L = grille.mots.filter(p => cases(p).some(([x, y]) => cle(x, y) === d.k)), p = L.find(q => q !== mot && !trouves.has(q.i) && (L.length < 2 || !L.includes(mot) || cle(...cases(mot)[pos]) === d.k)) || (L.includes(mot) ? mot : null);
        if (!p || trouves.has(p.i)) return; if (p !== mot) info = ''; mot = p; pos = cases(p).findIndex(([x, y]) => cle(x, y) === d.k); croises();
      }
      else if (d.k != null) { coches[d.k] = !coches[d.k]; question(); viser(`[data-k="${d.k}"]`); }
      else if (d.g != null) { choisi = choisi === +d.g ? null : +d.g; if (droite == null) dernier = null; unir(); }
      else if (d.d != null) { droite = droite === +d.d ? null : +d.d; unir(); }
      else if (d.l) { const l = d.l; lettre(l); viser(`[data-l="${l}"]`); }
      else if (d.fq === 'verifier') donner(c.cols.every((x, j) => !!coches[j] === !!c.items[vue].v[j]) ? 1 : 0);
      else if (d.fq === 'suite') { vue = null; if (F === 'relier') groupe = null; JEU(); cadrer(); viser('.fq-q, .fq-carte, .fq-g:not(:disabled), h4'); }
      else if (d.fq === 'mot') { mot = null; info = ''; croises(); cadrer(); viser('.fq-q, h4'); }
      else if (d.fq === 'autre') { const L = grille.mots.filter(p => !trouves.has(p.i)); mot = L[(L.indexOf(mot) + 1) % L.length]; pos = Math.max(0, vide(mot)); info = ''; croises(); viser('.fq-q'); }
      else if (d.fq === 'mot-ok') verifierMot();
      else if (d.fq === 'indice') indice();
      else if (d.fq === 'refaire') { if (E && reste(c.id)) return; c.refaire(); neuf(); cadrer(); }
    });
    if (F === 'croises') zone.addEventListener('keydown', e => {
      if (e.metaKey || e.ctrlKey || e.altKey || !mot || trouves.has(mot.i)) return;
      const l = e.key.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase();
      if (/^[A-Z]$/.test(l)) { e.preventDefault(); lettre(l); viser('.fq-q'); }
      else if (e.key === 'Backspace') { e.preventDefault(); lettre('<'); viser('.fq-q'); }
      else if (e.key === 'Enter' && vide(mot) < 0) { e.preventDefault(); E ? zone.querySelector('[data-fq="autre"]').click() : verifierMot(); }
    });
    if (F === 'relier' && window.ResizeObserver) new ResizeObserver(fils).observe(zone);
    JEU();
    return { neuf };
  }

  /* ---------- Délai entre deux essais d'une épreuve ----------
     fn-attente { id: heure de fin }. Le délai part de la fin de l'essai ; un essai non terminé peut être effacé.
     Professeur connecté à sa page dans cet onglet : pas de délai, pour pouvoir tester. */
  const DELAI = 12 * 3600e3, ATT = 'fn-attente';
  const attentes = () => { try { return JSON.parse(localStorage.getItem(ATT)) || {}; } catch (e) { return {}; } };
  const prof = () => { try { return !!JSON.parse(sessionStorage.getItem('fn-prof-jeton')); } catch (e) { return false; } };
  function terminer(id, b, n, plus) {   // b points sur n
    const a = attentes(); a[id] = Object.assign({ t: Date.now() }, plus); try { localStorage.setItem(ATT, JSON.stringify(a)); } catch (e) { }
    compter(id, b, n); setTimeout(() => document.dispatchEvent(new Event('fn-ex-maj')), 0);
  }
  /* Tentatives terminées : fn-essais { a: appareil (tiré au hasard), q: { id: { n, b, t, d } } } ; b / t = premier essai, d = sa date.
     Chaque appareil compte les siennes, le tableau du professeur les additionne. */
  function compter(id, b, n) {
    let s; try { s = JSON.parse(localStorage.getItem('fn-essais')); } catch (e) { }
    if (!s || !s.a || !s.q) s = { a: Array.from(crypto.getRandomValues(new Uint8Array(8)), x => 'abcdefghijkmnpqrstuvwxyz23456789'[x % 32]).join(''), q: {} };
    if (s.q[id]) s.q[id].n++; else s.q[id] = { n: 1, b, t: n, d: Date.now() };
    try { localStorage.setItem('fn-essais', JSON.stringify(s)); } catch (e) { }
  }
  const essai = id => attentes()[id] || null;
  const reste = id => { const a = essai(id); return !a || prof() ? 0 : Math.max(0, Math.min(DELAI, a.t + DELAI - Date.now())); };
  function quand(id) {
    const d = new Date(Date.now() + reste(id) + 59e3), h = `${d.getHours()}\u00a0h\u00a0${String(d.getMinutes()).padStart(2, '0')}`;
    return `${d.toDateString() === new Date().toDateString() ? 'aujourd’hui' : 'demain'} à\u00a0${h}`;
  }
  const bouton = id => { const r = id && reste(id); return `<button type="button" class="btn" data-fq="refaire"${id ? ` data-att="${id}"` : ''}${r ? ' disabled' : ''}>Recommencer</button>`; };
  const avis = id => id && reste(id) ? `<p class="fq-attente" data-avis="${id}">Nouvel essai possible <strong>${quand(id)}</strong>. Profite de ce temps pour relire la page.</p>` : '';
  const debloquer = () => document.querySelectorAll('[data-att]').forEach(b => {
    if (reste(b.dataset.att)) return;
    b.disabled = false; document.querySelectorAll(`[data-avis="${b.dataset.att}"]`).forEach(p => p.remove());
  });
  setInterval(debloquer, 30000); document.addEventListener('visibilitychange', debloquer); window.addEventListener('pageshow', debloquer);

  /* ---------- Bilan d'une épreuve : les points, ce qui est maîtrisé, ce qui est à revoir ----------
     [notion, numéros, tab] : tab = partie de la page où s'entraîner (evaluations.js).
     NOTIONS[id] : 'une seule notion' · { cats: [une notion par réponse] } · [[notion, [numéros des questions]], …] */
  function notions(id, juste, items) {
    const N = (window.NOTIONS || {})[id], n = items.length;
    const L = typeof N === 'string' ? [[N, [...Array(n).keys()]]] : N.cats ? N.cats.map((t, j) => [t, items.map((it, i) => it.c === j ? i : -1).filter(i => i >= 0)]) : N;
    return L.filter(x => x[1].length).map(([t, l, tab]) => ({ t, tab, b: l.filter(juste).length, n: l.length }));
  }
  function resultat(id, juste, items, parfait) {
    const n = items.length, b = items.filter((it, i) => juste(i)).length;
    return feuille(b, n, notions(id, juste, items), parfait, id);
  }
  function feuille(b, n, L, parfait, id) {
    const su = L.filter(x => x.b / x.n >= .8), revoir = L.filter(x => x.b / x.n < .8).sort((x, y) => x.b / x.n - y.b / y.n);
    const msg = b === n ? parfait || 'Bravo, tout est juste !' : b >= n * .8 ? 'Très bien, tu maîtrises l’essentiel !' : b >= n / 2 ? 'Tu es en bonne voie.' : 'Ce n’est pas encore acquis.';
    const liste = (l, cl, titre, ic, vide) => `<div class="fq-bil ${cl}"><h5>${ic}${titre}</h5>${l.length ? `<ul>${l.map(x => `<li><span>${x.t}</span>${x.tab && cl === 'revoir' ? `<button type="button" class="btn ghost" data-ev-tab="${x.tab}" aria-label="S’entraîner : ${x.t}">S’entraîner</button>` : ''}<b>${x.b} / ${x.n}</b></li>`).join('')}</ul>` : `<p>${vide}</p>`}</div>`;
    return `<div class="fq-bilan"><p class="cx-final">${b} / ${n}<small>point${n > 1 ? 's' : ''}</small></p><div><h4 tabindex="-1">${msg}</h4>${b < n ? '<p>Relis les points à revoir dans la page avant ton prochain essai. Ton meilleur résultat est gardé.</p>' : ''}</div></div>
      <div class="fq-bils">${liste(su, 'su', 'Ce que tu maîtrises', OK, 'Rien pour l’instant : relis la page.')}${liste(revoir, 'revoir', 'À revoir', FL, 'Rien : tout est maîtrisé.')}</div>
      ${avis(id)}<p class="fq-actions">${bouton(id)}${b < n ? '<a class="btn ghost" href="mon-passeport-jedi.html#erreurs">Mes erreurs à revoir</a>' : ''}</p>`;
  }

  /* Réponses gardées sous une clé simple { numéro : réponse } : entraînements des pages. c.titre : les erreurs vont aussi dans « Mes erreurs à revoir » */
  function simple(zone, cleMemo, c) {
    let rep = {}; try { rep = JSON.parse(localStorage.getItem(cleMemo)) || {}; } catch (e) { }
    const garder = () => { try { Object.keys(rep).length ? localStorage.setItem(cleMemo, JSON.stringify(rep)) : localStorage.removeItem(cleMemo); } catch (e) { } };
    return jouer(zone, Object.assign({ noter: c.titre ? (i, j) => { const it = c.items[i]; window.Revoir && Revoir.noter(zone, c.id, i, { x: c.titre, t: it.t.replace('___', '…'), o: it.o || c.cats, c: it.c, e: it.e }, j); } : null, rep: () => rep, choisir(i, j) { rep[i] = j; garder(); }, refaire() { rep = {}; garder(); Melange.neuf(c.id); } }, c));
  }

  /* Une liste déjà écrite dans la page, montrée ligne par ligne */
  function pas(liste) {
    const L = [...liste.children], nav = document.createElement('div'); let i = 0;
    nav.className = 'fq-pas'; liste.after(nav);
    const montrer = () => { L.forEach((l, k) => { l.hidden = k !== i; }); nav.innerHTML = `<button type="button" class="btn ghost" data-p="-1"${i ? '' : ' disabled'}><span aria-hidden="true">←</span> Précédent</button><span>${i + 1} sur ${L.length}</span><button type="button" class="btn ghost" data-p="1"${i < L.length - 1 ? '' : ' disabled'}>Suivant <span aria-hidden="true">→</span></button>`; };
    nav.addEventListener('click', e => { const b = e.target.closest('[data-p]'); if (b) { i += +b.dataset.p; montrer(); } });
    montrer();
  }

  /* « Quel compte pour quoi faire ? » (Mes identifiants) : la liste à boutons radio devient une question à la fois */
  const id = document.querySelector('[data-memo="ident-cle"] .ch-liste');
  if (id) {
    const boite = id.closest('.ch-jeu'), items = [...id.children].map(li => {
      const q = li.querySelector('.ch-q').cloneNode(true), ins = [...li.querySelectorAll('input')], e = li.querySelector('.ch-ok span').cloneNode(true);
      q.querySelector('.com-num')?.remove(); e.querySelector('strong')?.remove();
      return { t: q.innerHTML, o: ins.map(x => li.querySelector(`label[for="${x.id}"]`).innerHTML), c: ins.findIndex(x => x.hasAttribute('data-ok')), e: e.innerHTML.trim() };
    });
    const z = document.createElement('div'); id.replaceWith(z); boite.querySelector('.ch-bas')?.remove();
    simple(z, 'fn-ex-ident-cle', { id: 'ident-cle', items: items.map(x => ({ ...x, c: x.c, o: undefined })), cats: items[0].o });
  }

  return { jouer, simple, pas, resultat, feuille, terminer, essai, reste, epreuve: id => !!(window.NOTIONS || {})[id] };
})();
