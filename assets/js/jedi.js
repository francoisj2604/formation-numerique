/* Académie Jedi du numérique — évaluation critériée (niveaux A-D, règles WBE), badges, épreuves, passeport.
   Tout reste sur l'appareil (localStorage), sauf si l'élève se connecte au suivi (SUIVI_URL dans site.js). */
(function () {
  'use strict';
  const lire = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  const ecrire = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- Grades ---------- */
  const NIV = {
    A: { grade: 'Maître Jedi', couleur: '#007AFF', clair: '#7cc0ff', etoiles: 4, devise: 'Je dépasse les attentes.', sens: 'Maîtrise dépassant l’attendu' },
    B: { grade: 'Chevalier Jedi', couleur: '#34C759', clair: '#9ff0b4', etoiles: 3, devise: 'Je maîtrise les compétences attendues.', sens: 'Maîtrise conforme à l’attendu' },
    C: { grade: 'Padawan', couleur: '#FFCC00', clair: '#fff0a0', etoiles: 2, devise: 'Je m’entraîne et je progresse.', sens: 'Maîtrise proche de l’attendu' },
    D: { grade: 'Novice', couleur: '#FF9500', clair: '#ffd08a', etoiles: 1, devise: 'Je découvre et je développe mes compétences.', sens: 'Maîtrise très en deçà de l’attendu' }
  };
  const etoiles = n => '★'.repeat(n) + '☆'.repeat(4 - n);

  /* ---------- Unités et critères (FMTT-N / grilles WBE) ---------- */
  const UNITES = {
    U1: { nom: 'Informations et données', crit: ['Repères techniques de base', 'Organisation et gestion des données', 'Réalisation de la tâche numérique', 'Communication de la démarche'] },
    U2: { nom: 'Communication et collaboration', crit: ['Choix et usage des outils de communication', 'Respect du cadre éthique, juridique et relationnel', 'Collaboration et efficacité de la communication', 'Explicitation de la démarche numérique'] },
    U3: { nom: 'Création de contenus', crit: ['Pertinence du choix de l’outil et des fonctions', 'Qualité de la production numérique', 'Démarche de création et algorithmique', 'Communication et justification'] },
    U4: { nom: 'Sécurité', crit: ['Repérage des risques et des informations sensibles', 'Comportements de protection', 'Réaction face aux situations problématiques', 'Communication et justification'] },
    U5: { nom: 'Intelligence artificielle', crit: ['Compréhension des repères liés à l’IA', 'Usage pertinent d’un outil d’IA', 'Regard critique et éthique', 'Communication de la démarche'] }
  };

  const SLUG_U = { U1: 'u1-informations-et-donnees', U2: 'u2-communication-et-collaboration', U3: 'u3-creation-de-contenus', U4: 'u4-securite', U5: 'u5-intelligence-artificielle' };

  /* ---------- Épreuves d'entraînement réalisables sur le site ---------- */
  const EPREUVES = {
    'comment-apprend-une-ia': { titre: 'Comment apprend une IA ?', u: 'U5', ev: true, quiz: [['ap-eval', 'L’évaluation', '#ap-eval']] },
    'ecrire-un-bon-prompt': { titre: 'Écrire un bon prompt', u: 'U5', ev: true, quiz: [['pr-eval', 'L’évaluation', '#pr-eval']] },
    'limites-de-lia': { titre: 'Les limites de l’IA', u: 'U5', ev: true, quiz: [['li-eval', 'L’évaluation', '#li-eval']] },
    'ia-et-mes-donnees': { titre: 'L’IA et mes données', u: 'U5', ev: true, quiz: [['do-eval', 'L’évaluation', '#do-eval']] },
    'maitriser-les-e-mails': { titre: 'Maîtriser les e-mails', u: 'U2', ev: true, quiz: [['ml-eval', 'L’évaluation', '#ml-eval']] },
    'ma-vie-privee': { titre: 'Ma vie privée en ligne', u: 'U4', ev: true, quiz: [['vp-eval', 'L’évaluation', '#vp-eval']] },
    'que-faire-si': { titre: 'Que faire si… ?', u: 'U4', ev: true, quiz: [['qf-eval', 'L’évaluation', '#qf-eval']] },
    'mon-temps-d-ecran': { titre: 'Mon temps d’écran', u: 'U4', ev: true, quiz: [['te-eval', 'L’évaluation', '#te-eval']] },
    'mes-mots-de-passe': { titre: 'Les hackers et la cybersécurité', u: 'U4', ev: true, quiz: [['mp-eval', 'L’évaluation', '#mp-eval']] },
    'pegi': { titre: 'Le code PEGI', u: 'U4', ev: true, quiz: [['pg-eval', 'L’évaluation', '#pg-eval']] },
    'gratuit-ou-payant': { titre: 'Gratuit ou payant ?', u: 'U4', ev: true, quiz: [['gp-eval', 'L’évaluation', '#gp-eval']] },
    'rechercher-et-verifier': { titre: 'Rechercher et vérifier une info', u: 'U4', ev: true, quiz: [['rc-eval', 'L’évaluation', '#rc-eval']] },
    'info-ou-intox': { titre: 'Info ou intox', u: 'U4', ev: true, quiz: [['ii-eval', 'L’évaluation', '#ii-eval']] },
    'impact-ecologique': { titre: 'L’impact écologique', u: 'U4', ev: true, quiz: [['ec-eval', 'L’évaluation', '#ec-eval']] },
    'architecture-de-lordinateur': { titre: 'Matériel, logiciels et mémoires', u: 'U1', ev: true, quiz: [['ar-eval', 'L’évaluation', '#ar-eval']] },
    'tailles-de-fichiers': { titre: 'Les tailles de fichiers', u: 'U1', ev: true, quiz: [['tf-eval', 'L’évaluation', '#tf-eval']] },
    'communiquer-a-lere-du-numerique': { titre: 'Communiquer en ligne', u: 'U2', ev: true, quiz: [['cm-eval', 'L’évaluation', '#cm-eval']] },
    'gerer-mes-fichiers': { titre: 'Gérer mes fichiers', u: 'U1', ev: true, quiz: [['fi-eval', 'L’évaluation', '#fi-eval']] },
    'travailler-a-plusieurs': { titre: 'Travailler à plusieurs', u: 'U2', ev: true, quiz: [['co-eval', 'L’évaluation', '#co-eval']] },
    'netiquette': { titre: 'La nétiquette', u: 'U2', ev: true, quiz: [['nt-eval', 'L’évaluation', '#nt-eval']] },
    'mes-droits-en-ligne': { titre: 'Mes droits en ligne', u: 'U2', ev: true, quiz: [['dr-eval', 'L’évaluation', '#dr-eval']] },
    'word-sur-ipad': { titre: 'Word sur iPad', u: 'U3', ev: true, quiz: [['wd-eval', 'L’évaluation', '#wd-eval']] },
    'premiers-pas-tableur': { titre: 'Premiers pas avec un tableur', u: 'U3', ev: true, quiz: [['tb-eval', 'L’évaluation', '#tb-eval']] },
    'presenter-avec-keynote': { titre: 'Présenter avec Keynote', u: 'U3', ev: true, quiz: [['ky-eval', 'L’évaluation', '#ky-eval']] },
    'les-algorithmes': { titre: 'Les algorithmes', u: 'U3', ev: true, quiz: [['al-eval', 'L’évaluation', '#al-eval']] },
    'programmer-la-microbit': { titre: 'Programmer la micro:bit', u: 'U3', ev: true, quiz: [['mb-eval', 'L’évaluation', '#mb-eval']] },
    'les-formats-de-fichiers': { titre: 'Formats et logiciels', u: 'U1', ev: true, quiz: [['fm-eval', 'L’évaluation', '#fm-eval']] },
    'explorateur-dinternet': { titre: 'Le réseau internet', u: 'U1', ev: true, quiz: [['xp-eval', 'L’évaluation', '#xp-eval']] }
  };
  /* Bonus : choix du professeur (28/12/2026, tailles-de-fichiers essentiel depuis le 01/01/2027). Tous les autres badges sont essentiels, y compris info/intox et la série IA.
     Même liste dans suivi-jedi/Code.gs. */
  const BONUS = ['travailler-a-plusieurs', 'impact-ecologique', 'premiers-pas-tableur', 'presenter-avec-keynote', 'gratuit-ou-payant'];
  BONUS.forEach(s => { EPREUVES[s].bonus = true; });
  const ETOILE = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>';
  const PLUS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
  const genre = e => e.bonus ? `<span class="jd-genre bonus">${PLUS}Bonus</span>` : `<span class="jd-genre">${ETOILE}Essentiel</span>`;
  const essentielsDabord = l => l.filter(([, e]) => !e.bonus).concat(l.filter(([, e]) => e.bonus));
  /* Anciennes adresses des épreuves : on reprend les badges déjà obtenus */
  (function () {
    const ANC = { 's5-maitriser-la-bureautique-essentielle': 'les-formats-de-fichiers', 's6-citoyennete-numerique': 'ma-vie-privee', 'u1-informations-et-donnees': 'les-formats-de-fichiers', 'u4-securite': 'ma-vie-privee' };
    const b = lire('fn-jedi-badges', null); if (!b) return; let maj = false;
    Object.entries(ANC).forEach(([a, n]) => { if (b[a]) { if (!b[n]) b[n] = b[a]; delete b[a]; maj = true; } });
    if (b['comment-utiliser-mon-ipad']) { delete b['comment-utiliser-mon-ipad']; maj = true; }   // badge « batterie » retiré le 28/12/2026
    Object.keys(b).forEach(k => { const e = EPREUVES[k]; if (e && b[k].type !== 'Mission' && b[k].unite !== e.u) { b[k].unite = e.u; maj = true; } });
    if (maj) ecrire('fn-jedi-badges', b);
  })();
  /* Quiz existants : ils signalent leur fin ici. On garde le MEILLEUR essai (recommencer ne l’efface pas). */
  const QZ = 'fn-jedi-quiz';
  window.JediQuiz = {
    fin(id, bons, total) {
      if (!Object.values(EPREUVES).some(e => (e.quiz || []).some(q => q[0] === id))) return; /* entraînement : rien à garder pour le badge */
      const t = lire(QZ, {}), a = t[id]; if (a && a.b / a.t >= bons / total) return; t[id] = { b: bons, t: total }; ecrire(QZ, t); document.dispatchEvent(new Event('fn-ex-maj')); },
    raz() { document.dispatchEvent(new Event('fn-ex-maj')); }
  };
  /* Seuils des niveaux d'entraînement (part des réponses justes, meilleur essai).
     Le site ne donne jamais A : seul l'enseignant l'attribue, dans son tableau de suivi. */
  const SEUILS = { B: 0.8, C: 0.5 };
  const niveauEntrainement = (bons, total) => bons / total >= SEUILS.B ? 'B' : bons / total >= SEUILS.C ? 'C' : 'D';

  /* ---------- Règles de validation globale d'une unité (grilles WBE) ----------
     Aucune règle n'est inventée : un cas non couvert est renvoyé « à valider ». */
  const V = { A: 4, B: 3, C: 2, D: 1 };
  function valider(c, unite) {
    if (!c || c.length < 4 || c.some(x => !V[x])) return { niv: null, statut: 'incomplet', raison: 'Encode les 4 critères.' };
    const [c1, c2, c3, c4] = c.map(x => V[x]);
    if (c2 === 1 || c3 === 1) return { niv: 'D', statut: 'ok', raison: 'Un critère incontournable (2 ou 3) est insuffisamment rencontré.' };
    if ((c2 === 4 || c3 === 4) && Math.min(c1, c2, c3, c4) >= 3) return { niv: 'A', statut: 'ok', raison: 'A à un critère incontournable, au moins B partout ailleurs.' };
    if (c2 >= 3 && c3 >= 3 && c1 >= 2 && c4 >= 2) return { niv: 'B', statut: 'ok', raison: 'Au moins B aux critères 2 et 3, au moins C aux critères 1 et 4.' };
    if (c2 >= 3 && c3 >= 3) return { niv: null, statut: 'a-valider', raison: 'Critères 2 et 3 réussis, mais critère 1 ou 4 au niveau D : cas non prévu par la grille.' };
    if (c2 === 2 && c3 === 2) return { niv: null, statut: 'a-valider', raison: 'Les deux critères incontournables sont au niveau C : Padawan ou Novice ? À décider.' };
    if (c1 >= 2 && c4 >= 2) return { niv: 'C', statut: 'ok', raison: 'Un critère incontournable reste au niveau C.' };
    return { niv: null, statut: 'a-valider', raison: 'Un incontournable au niveau C et une autre insuffisance (critère 1 ou 4 au niveau D)' + (unite === 'U1' ? ' : la grille U1 exclut alors Padawan.' : '.') };
  }

  const norm = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z]/g, '');

  /* ---------- Badges : médailles du prof (medaille-a à d), textes écrits dans les zones vides ---------- */
  const IMG = {};
  const racineSite = () => (document.body.dataset.root ?? '../');
  const urlImg = (k) => racineSite() + 'assets/img/jedi/' + k + '.webp';
  function dataURL(k) {
    if (!IMG[k]) IMG[k] = fetch(urlImg(k)).then(r => r.blob()).then(b => new Promise(ok => { const f = new FileReader(); f.onload = () => ok(f.result); f.readAsDataURL(b); }));
    return IMG[k];
  }
  const PERSO = { A: [412, 667], B: [272, 667], C: [402, 667], D: [285, 667] };
  function lignes(t, max) {
    const mots = String(t).split(/\s+/); const out = []; let l = '';
    for (const m of mots) { if ((l + ' ' + m).trim().length > max && l) { out.push(l); l = m; } else l = (l + ' ' + m).trim(); }
    if (l) out.push(l); return out.slice(0, 2);
  }
  const F = "'Avenir Next','Avenir','Helvetica Neue',Arial,sans-serif";
  // Corps de texte : réduit seulement quand le texte dépasserait la largeur disponible
  const corps = (txt, base, large) => Math.min(base, Math.floor(large / (Math.max(1, String(txt).length) * .6)));
  function badgeSVG(b, opt) {
    opt = opt || {};
    const n = NIV[b.niveau], k = b.niveau.toLowerCase();
    const nomBrut = ((b.prenom || '') + ' ' + (b.nom || '')).trim() || 'Prénom Nom', nomTxt = esc(nomBrut);
    const meta = [b.type || 'Entraînement', b.unite || '', b.date || ''].filter(Boolean).join(' · ') + (b.valide ? ' · ✓ validé' : '');
    const lab = `Badge ${esc(n.grade)} (niveau ${b.niveau}, ${n.etoiles} étoile${n.etoiles > 1 ? 's' : ''}) – ${esc(b.intitule)} – ${nomTxt}`;
    const href = opt.data || urlImg('medaille-' + k);
    const tl = lignes(b.intitule || '', Math.max(24, Math.ceil(String(b.intitule || '').length / 2) + 8)), deux = tl.length > 1;
    const fs = Math.min(...tl.map(l => corps(l, deux ? 40 : 52, 650)), 52);
    const t1 = tl.map((l, i) => `<text x="500" y="${(deux ? 625 : 640) + i * 39}" font-size="${fs}" font-weight="800" fill="#1d1d1f">${esc(l)}</text>`).join('');
    return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1000 1000" width="1000" height="1000" role="img" aria-label="${lab}">
<image href="${href}" xlink:href="${href}" x="0" y="0" width="1000" height="1000"/>
<g font-family="${F}" text-anchor="middle">
<text x="500" y="529" font-size="42" font-weight="800" fill="${b.niveau === 'A' ? '#fff' : '#1d1d1f'}">${b.niveau} · ${esc(n.grade)}</text>
${t1}
<text x="500" y="${deux ? 700 : 687}" font-size="${corps(nomBrut, deux ? 32 : 38, 640)}" font-weight="700" fill="#A80F66">${nomTxt}</text>
<text x="500" y="${deux ? 726 : 720}" font-size="${corps(meta, 21, 570)}" font-weight="700" fill="#5f5862">${esc(meta)}</text></g></svg>`;
  }

  async function svgVersPNG(b, nomFichier) {
    const svg = badgeSVG(b, { data: await dataURL('medaille-' + b.niveau.toLowerCase()) });
    return new Promise((ok, ko) => {
      const img = new Image();
      img.onload = () => {
        const c = document.createElement('canvas'); c.width = c.height = 1000;
        c.getContext('2d').drawImage(img, 0, 0, 1000, 1000);
        c.toBlob(async blob => {
          const f = new File([blob], nomFichier, { type: 'image/png' });
          if (navigator.canShare && navigator.canShare({ files: [f] }) && 'ontouchend' in document) {
            try { await navigator.share({ files: [f], title: nomFichier }); return ok(); } catch (e) { if (e.name === 'AbortError') return ok(); }
          }
          const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = nomFichier; document.body.append(a); a.click();
          setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500); ok();
        }, 'image/png');
      };
      img.onerror = ko;
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    });
  }
  const fichier = b => ('badge-' + norm(b.prenom) + '-' + norm(b.nom) + '-' + norm(b.intitule).slice(0, 30) + '.png').replace(/-+/g, '-');
  const aujourdhui = () => new Date().toLocaleDateString('fr-BE', { day: '2-digit', month: '2-digit', year: 'numeric' });
  const puce = (niv, extra) => niv ? `<span class="jd-puce" style="--c:${NIV[niv].couleur}"><b>${niv}</b>${NIV[niv].grade}<i aria-label="${NIV[niv].etoiles} étoile${NIV[niv].etoiles > 1 ? 's' : ''} sur 4">${etoiles(NIV[niv].etoiles)}</i>${extra || ''}</span>` : '';

  /* ---------- Élève (prénom, nom) partagé sur tout le site ---------- */
  const eleve = () => lire('fn-eleve', { prenom: '', nom: '' });
  const setEleve = (p, n) => ecrire('fn-eleve', { prenom: p.trim(), nom: n.trim() });
  const badges = () => lire('fn-jedi-badges', {});
  function enregistrer(id, b) {
    const t = badges(); const ancien = t[id];
    b.historique = ((ancien && ancien.historique) || []).concat([{ niveau: b.niveau, date: b.date }]).slice(-12);
    if (ancien && ancien.prof) { /* badge attribué dans le tableau du professeur : il reste, l'entraînement continue à côté */
      const e = b.niveau; b.ent = ancien.ent && ancien.ent < e ? ancien.ent : e; b.niveau = ancien.niveau; b.prof = b.valide = true; b.date = ancien.date;
    } else if (ancien && ancien.niveau === 'A' && ancien.valide) { b.niveau = 'A'; b.valide = true; }
    else if (ancien && 'BCD'.indexOf(ancien.niveau) > -1 && 'BCD'.indexOf(ancien.niveau) < 'BCD'.indexOf(b.niveau)) b.niveau = ancien.niveau; /* meilleur niveau conservé */
    t[id] = b; ecrire('fn-jedi-badges', t); planifier(); return b;
  }

  /* ---------- Résultats des exercices d'une page (meilleur essai conservé) ---------- */
  const EXB = 'fn-jedi-ex-best';
  function meilleur(id, r) {
    const t = lire(EXB, {}), a = t[id];
    if (r.fait && (!a || r.bons / r.total > a.b / a.t)) { t[id] = { b: r.bons, t: r.total }; ecrire(EXB, t); return r; }
    return a ? { titre: r.titre, fait: true, bons: a.b, total: a.t } : r;
  }
  function resultats(ep) {
    const out = [];
    const qz = lire(QZ, {});
    ((ep && ep.quiz) || []).forEach(([id, titre]) => { const r = qz[id]; out.push({ titre, fait: !!r, bons: r ? r.b : 0, total: r ? r.t : 1, quiz: true }); });
    if (!(ep && ep.ev)) document.querySelectorAll('.ex[data-ex]').forEach(ex => {
      const typ = ex.dataset.type; if (typ === 'auto') return;
      const d = JSON.parse(ex.querySelector('.ex-data').textContent), e = lire('fn-ex-' + ex.dataset.ex, null);
      const titre = ex.querySelector('h3').textContent;
      if (typ === 'choix') {
        const n = d.items.length, rep = e || {}; let f = 0, b = 0;
        d.items.forEach((it, i) => { if (rep[i] != null) { f++; if (rep[i] === it.c) b++; } });
        out.push(meilleur(ex.dataset.ex, { titre, fait: f === n, bons: b, total: n }));
      } else if (typ === 'ordre') {
        const n = d.items.length; out.push(meilleur(ex.dataset.ex, { titre, fait: !!(e && e.p != null), bons: e && e.p != null ? e.p : 0, total: n }));
      } else if (typ === 'grille') {
        const n = d.rows.length; let b = 0;
        if (e && e.v) d.rows.forEach((r, i) => { if (d.cols.every((c, j) => !!e.c[i + ':' + j] === !!r.v[j])) b++; });
        out.push(meilleur(ex.dataset.ex, { titre, fait: !!(e && e.v), bons: b, total: n }));
      }
    });
    return out.filter(x => !x.quiz).concat(out.filter(x => x.quiz));
  }


  /* ---------- Suivi en ligne (facultatif) ----------
     L'élève se connecte avec un code. On envoie seulement le code, les scores, le nombre de tentatives et les grades B, C, D :
     jamais le prénom ni le nom. Les badges du professeur viennent du Google Sheet. */
  const SV = 'fn-suivi', EC = 'fn-jedi-encours', NV = 'fn-jedi-nouveaux';
  const suivi = () => (window.SUIVI_URL ? lire(SV, null) : null);
  const infoSuivi = () => document.dispatchEvent(new Event('fn-suivi-maj'));
  const mieux = (a, b) => { Object.entries(b || {}).forEach(([k, r]) => { if (!a[k] || r.b / r.t > a[k].b / a[k].t) a[k] = r; }); return a; };
  function etatLocal() {
    const b = {};
    Object.entries(badges()).forEach(([k, x]) => {
      const h = (x.historique || []).filter(y => 'BCD'.includes(y.niveau)), n = x.prof ? x.ent : x.niveau === 'A' ? (h.length ? h.map(y => y.niveau).sort()[0] : null) : x.niveau;
      if (EPREUVES[k] && n) b[k] = { n, d: x.date, h };
    });
    const s = lire('fn-essais', null), e = {};
    if (s) Object.entries(s.q).forEach(([id, r]) => { e[id] = { a: { [s.a]: r.n }, b: r.b, t: r.t, d: r.d }; });
    return { q: lire(QZ, {}), x: lire(EXB, {}), b, c: lire(EC, {}), e };
  }
  function appliquer(e) { /* le tableau du professeur fait foi pour les badges validés */
    ecrire(QZ, mieux(lire(QZ, {}), e.q)); ecrire(EXB, mieux(lire(EXB, {}), e.x)); ecrire(EC, Object.assign(lire(EC, {}), e.c));
    const loc = etatLocal().b, el = eleve(), t = {}, av = badges();
    new Set([...Object.keys(loc), ...Object.keys(e.b), ...Object.keys(e.p)]).forEach(k => {
      const m = /^mission-(u[1-5])$/.exec(k), ep = m ? { titre: UNITES[m[1].toUpperCase()].nom, u: m[1].toUpperCase() } : EPREUVES[k]; if (!ep) return;
      const a = loc[k], s = e.b[k], ent = a && (!s || a.n < s.n) ? a : s || a, p = e.p[k];
      if (!ent && !p) return;
      t[k] = { niveau: p ? p.n : ent.n, intitule: ep.titre, unite: ep.u, type: m ? 'Mission' : 'Entraînement', prenom: el.prenom, nom: el.nom, date: (p ? p.d : ent.d) || aujourdhui(), historique: ent ? ent.h || [] : [] };
      if (ent) t[k].ent = ent.n;
      if (p) { t[k].prof = true; t[k].valide = true; }
    });
    const nv = Object.keys(t).filter(k => t[k].prof && !(av[k] && av[k].prof && av[k].niveau === t[k].niveau));
    ecrire(NV, [...new Set(lire(NV, []).concat(nv))].filter(k => t[k] && t[k].prof));
    ecrire('fn-jedi-badges', t);
  }
  async function appeler(code, etat) {
    const stop = new AbortController(), mn = setTimeout(() => stop.abort(), 40000);
    try { const r = await fetch(window.SUIVI_URL, { method: 'POST', body: JSON.stringify({ code, etat }), signal: stop.signal }); return await r.json(); }
    catch (e) { return { ok: false, err: 'reseau' }; } finally { clearTimeout(mn); }
  }
  let enCours = null, minuterie = 0;
  function synchro(code) { /* code : seulement à la première connexion */
    if (enCours) return enCours;
    const c = code || (suivi() || {}).code; if (!c) return Promise.resolve({ ok: false, err: 'code' });
    const etat = etatLocal(), sig = JSON.stringify(etat);
    return enCours = appeler(c, etat).then(r => {
      enCours = null;
      const s = suivi();
      if (r.ok && r.chasse) ecrire('fn-chasse', r.chasse);
      if (r.ok) { appliquer(r.etat); ecrire(SV, { code: c, classe: r.classe, repere: r.repere, le: Date.now(), sig }); }
      else if (s) ecrire(SV, Object.assign(s, { err: r.err }));
      document.dispatchEvent(new Event('fn-ex-maj')); infoSuivi();
      return r;
    });
  }
  function planifier() { if (!suivi()) return; clearTimeout(minuterie); minuterie = setTimeout(() => { const s = suivi(); if (s && s.sig !== JSON.stringify(etatLocal())) synchro(); }, 4000); }
  function deconnecter() { /* on efface aussi les réponses : l'iPad est prêt pour un autre élève */
    Object.keys(localStorage).filter(k => /^fn-(ex|quiz|grille)-/.test(k) || ['fn-attente', 'fn-chasse', 'fn-essais', 'fn-parcours', SV, EC, NV, QZ, EXB, 'fn-jedi-badges', 'fn-eleve', 'fn-revoir', 'fn-ordre', 'fn-xp-bases', 'fn-phish', 'fn-archi-test-v3', 'fn-fm-tri-best', 'fn-memo-gop-quiz'].includes(k)).forEach(k => localStorage.removeItem(k));
  }
  const ERR = { code: 'Ce code n’existe pas. Vérifie chaque caractère, ou demande à ton professeur.', reseau: 'Pas de connexion pour le moment. Tes résultats restent sur cet iPad et seront envoyés plus tard.', occupe: 'Beaucoup d’élèves se connectent en même temps. Réessaie dans une minute.' };
  const champsNom = el => `<div class="jd-champs"><label>Prénom<input name="p" autocomplete="given-name" value="${esc(el.prenom)}" required></label><label>Nom<input name="n" autocomplete="family-name" value="${esc(el.nom)}" required></label></div><button class="btn ghost" type="submit">Enregistrer</button>`;
  function carteSuivi(msg) {
    const s = suivi(), el = eleve(), m = msg ? `<p class="jd-msg ${msg[0]}" role="status">${msg[1]}</p>` : '';
    const nom = `<h3 class="jd-pas-t">${s ? '' : '<b>2</b>'}Mon nom sur mes badges</h3><p class="jd-aide">Il reste sur cet iPad : il n’est jamais envoyé.</p><form class="jd-form jd-ident">${champsNom(el)}</form>`;
    if (s) return `<section class="card jd-carte jd-suivi"><div class="jd-pas-tete"><span class="jd-logo" aria-hidden="true"></span><div><h2>${el.prenom ? 'Bonjour ' + esc(el.prenom) : 'Mon passeport'}</h2><p class="jd-pas-id">${esc(s.repere)} · classe ${esc(s.classe)}</p></div><span class="jd-pas-etat ${s.err ? 'ko' : 'ok'}">${s.err ? 'Non enregistré' : 'Connecté'}</span></div>
<p class="jd-aide">${s.err ? esc(ERR[s.err] || 'L’enregistrement n’a pas marché. Réessaie plus tard.') : 'Progression enregistrée le ' + new Date(s.le).toLocaleString('fr-BE', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) + '. Elle s’enregistre toute seule quand tu travailles.'}</p>${m}
${nom}<div class="jd-barre jd-pas-bas"><button type="button" class="btn jd-sync">Enregistrer maintenant</button><button type="button" class="btn ghost jd-sortir">Me déconnecter</button></div></section>`;
    const actif = !!window.SUIVI_URL;
    return `<section class="card jd-carte jd-suivi"><div class="jd-pas-tete"><span class="jd-logo" aria-hidden="true"></span><div><h2>J’ouvre mon passeport</h2><p class="jd-pas-id">Avec ton code, tu retrouves tes badges sur n’importe quel iPad.</p></div></div>${m}
<h3 class="jd-pas-t"><b>1</b>Mon code personnel</h3><p class="jd-aide">Ton professeur te le donne. Garde-le pour toi. Il permet à ton professeur de voir tes résultats et tes badges.</p>
<form class="jd-form jd-connexion"><div class="jd-champs"><label>Mon code<input name="c" required maxlength="24" autocapitalize="characters" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="Recopie ton code" ${actif ? '' : 'disabled'}></label></div><button class="btn" type="submit" ${actif ? '' : 'disabled'}>Me connecter</button></form>
${actif ? '' : '<p class="jd-aide jd-bientot">La connexion n’est pas encore activée. En attendant, tes badges restent sur cet iPad.</p>'}${nom}</section>`;
  }
  function lierSuivi(z, maj) {
    const f = z.querySelector('.jd-connexion'), b = z.querySelector('.jd-sync'), x = z.querySelector('.jd-sortir');
    if (f) f.addEventListener('submit', async e => {
      e.preventDefault(); const c = f.c.value.toUpperCase().replace(/[^A-Z0-9]/g, ''), bt = f.querySelector('button');
      if (c.length < 4 || c.length > 20) return maj(['ko', 'Ce code est incomplet. Recopie-le en entier.']);
      bt.disabled = true; bt.textContent = 'Connexion…';
      const r = await synchro(c); maj(r.ok ? ['ok', 'Te voilà connecté. Ta progression est enregistrée.'] : ['ko', r.err === 'reseau' ? 'Pas de connexion pour le moment. Réessaie plus tard.' : ERR[r.err] || 'La connexion n’a pas marché. Réessaie plus tard.']);
    });
    if (b) b.addEventListener('click', async () => { b.disabled = true; b.textContent = 'Enregistrement…'; const r = await synchro(); maj(r.ok ? ['ok', 'C’est enregistré.'] : null); });
    if (x) x.addEventListener('click', async () => {
      x.disabled = true; x.textContent = 'Enregistrement…'; const r = await synchro();
      if (!confirm(r.ok ? 'Ta progression est enregistrée. Te déconnecter efface tes réponses et tes badges de cet iPad. Tu les retrouveras avec ton code.' : 'Attention : tes derniers résultats n’ont pas pu être enregistrés. Si tu te déconnectes, ils seront perdus. Continuer ?')) return maj();
      deconnecter(); maj(['ok', 'Tu es déconnecté.']);
    });
  }

  /* ---------- Carte « Épreuve Jedi » sur les pages d'exercices ---------- */
  function etatEnvoi(racine) { /* l'élève sait toujours si son professeur reçoit ses résultats */
    if (!window.SUIVI_URL) return '';
    const s = suivi(), lien = t => `<a class="btn" href="${racine}pages/mon-passeport-jedi.html">${t}</a>`;
    if (!s) return `<div class="jd-envoi non"><p><strong>Tu n’es pas connecté.</strong> Le badge est réservé aux élèves de 1<sup>re</sup> année connectés avec leur code. Ce que tu as déjà fait sera envoyé aussi.</p>${lien('Me connecter')}</div>`;
    if (s.err) return `<div class="jd-envoi non"><p><strong>Tes derniers résultats ne sont pas encore envoyés.</strong> Ils restent sur cet iPad.</p>${lien('Voir mon passeport')}</div>`;
    return `<p class="jd-envoi oui">✓ Connecté : ton professeur reçoit tes résultats.</p>`;
  }
  function carteEpreuve() {
    const slug = (location.pathname.split('/').pop() || '').replace('.html', '');
    const ep = EPREUVES[slug]; if (!ep) return;
    const exs = ep.ev ? [] : [...document.querySelectorAll('.ex[data-ex]:not([data-type="auto"])')];
    const qzs = (ep.quiz || []).map(q => document.querySelector(q[2])).filter(Boolean).map(e => e.closest('.mi-carte, details, .panel') || e);
    const tous = exs.concat(qzs); if (!tous.length) return;
    tous.sort((x, y) => x.compareDocumentPosition(y) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
    const carte = document.createElement('section'); carte.className = 'jd-epreuve'; carte.setAttribute('aria-label', 'Épreuve Jedi');
    const dernier = tous[tous.length - 1];
    (dernier.nextElementSibling && dernier.nextElementSibling.classList.contains('ex-encadres') ? dernier.nextElementSibling : dernier).after(carte);
    const racine = (document.body.dataset.root ?? '../');
    function maj() {
      const r = resultats(ep), faits = r.filter(x => x.fait).length;
      const bons = r.reduce((s, x) => s + x.bons, 0), total = r.reduce((s, x) => s + x.total, 0);
      const fini = faits === r.length, niv = fini ? niveauEntrainement(bons, total) : null;
      if (faits && window.SUIVI_URL) { const c = lire(EC, {}); if (!c[slug]) { c[slug] = 1; ecrire(EC, c); } }
      planifier();
      /* Badge réservé aux élèves connectés (demande du prof, 02/01/2027) : les autres voient seulement leur résultat */
      const ouvert = !window.SUIVI_URL || !!suivi(), el = eleve(), deja = ouvert && badges()[slug];
      const conseil = ep.ev ? 'Regarde les points à revoir, entraîne-toi dans les parties de la page, puis repasse l’évaluation quand les 12 heures d’attente sont passées' : 'Regarde les points à revoir de chaque exercice, relis la page, demande de l’aide si besoin, puis touche « Recommencer » quand les 12 heures d’attente sont passées';
      carte.innerHTML = `<div class="jd-ep-tete"><span class="jd-logo" aria-hidden="true"></span><div><p class="jd-kicker">Épreuve Jedi · Élèves de 1<sup>re</sup> année · ${ep.u} ${UNITES[ep.u].nom}</p><h3>${esc(ep.titre)} ${genre(ep)}</h3>
<p class="jd-aide">${ep.bonus ? 'Ce badge est un <strong>bonus</strong>, pour aller plus loin. ' : 'Ce badge est <strong>essentiel</strong> : il est à faire en 1<sup>re</sup> année. '}${ep.ev ? 'Passe l’évaluation ci-dessus pour le gagner. Le droit à l’erreur existe : tu peux toujours progresser.' : `Fais toutes les activités marquées « Compte pour le badge » pour gagner ton badge. Les réponses ne sont pas corrigées pendant l’exercice : tes points et ton bilan arrivent à la fin. C’est un <strong>entraînement</strong> : ton badge garde ton <strong>meilleur résultat</strong>. Tu peux recommencer un exercice <strong>12 heures</strong> après l’avoir terminé : un essai moins réussi ne fait jamais baisser ton badge.`}</p></div></div>
${fini && !ouvert ? '' : etatEnvoi(racine)}
${ep.ev ? '' : `<ol class="jd-liste">${r.map(x => `<li class="${x.fait ? 'fait' : ''}"><span aria-hidden="true">${x.fait ? '✓' : '○'}</span>${esc(x.titre)}<em>${x.fait ? 'terminé' : 'à faire'}</em></li>`).join('')}</ol>`}
${!fini && ep.ev ? '' : !fini ? `<p class="jd-etat">${faits} activité${faits > 1 ? 's' : ''} terminée${faits > 1 ? 's' : ''} sur ${r.length}. Prends ton temps : termine-les toutes pour débloquer ton badge.</p>` : !ouvert ? `
<div class="jd-res"><p>Ton résultat pour cette épreuve :</p>${puce(niv)}<p class="jd-conseil">${niv === 'B' ? '<strong>Bravo, c’est réussi !</strong> Tu as atteint le niveau attendu.' : '<strong>Pas encore… mais tu es en chemin !</strong> Relis les parties à revoir, puis réessaie quand les 12 heures d’attente sont passées.'}</p></div>
<div class="jd-envoi non"><p><strong>Tu es en 1<sup>re</sup> année ?</strong> Connecte-toi avec ton code pour obtenir ton badge. Ton résultat est gardé sur cet appareil : reviens ensuite ici, sans refaire l’évaluation.</p><a class="btn" href="${racine}pages/mon-passeport-jedi.html">Me connecter</a></div>
<p class="jd-aide">Tu es dans une autre année, enseignant ou parent ? Il n’y a pas de badge à obtenir, mais ce résultat te montre ce que tu maîtrises déjà. Il reste sur cet appareil.</p>` : `
<div class="jd-res"><p>Ton niveau pour cette épreuve :</p>${puce(niv)}<p class="jd-devise">« ${NIV[niv].devise} »</p>
${niv !== 'B' ? `<p class="jd-conseil"><strong>Pas encore… mais tu es en chemin !</strong> Tes erreurs te montrent quoi retravailler. ${conseil} : ton badge sera mis à jour.</p>` : `<p class="jd-conseil"><strong>Bravo, c’est réussi :</strong> c’est le niveau attendu ! Continue à t’entraîner : ton professeur peut t’accorder le grade de <strong>Maître Jedi</strong> si tu dépasses les attentes en classe.</p>`}</div>
<form class="jd-form"><div class="jd-champs"><label>Prénom<input name="p" autocomplete="given-name" required value="${esc(el.prenom)}"></label><label>Nom<input name="n" autocomplete="family-name" required value="${esc(el.nom)}"></label></div>
<button class="btn" type="submit">${deja ? 'Mettre à jour mon badge' : 'Obtenir mon badge'}</button></form>`}
${deja ? `<div class="jd-apercu"><div class="jd-badge">${badgeSVG(deja)}</div><div class="jd-actions"><button type="button" class="btn jd-png">Télécharger mon badge</button><a class="btn ghost" href="${racine}pages/mon-passeport-jedi.html">Voir mon passeport</a></div></div>` : !ouvert ? '' : `<p class="jd-vers-pass"><a class="btn ghost" href="${racine}pages/mon-passeport-jedi.html">Voir mon passeport</a></p>`}`;
      const f = carte.querySelector('.jd-form');
      if (f) f.addEventListener('submit', e => {
        e.preventDefault(); setEleve(f.p.value, f.n.value);
        enregistrer(slug, { niveau: niv, intitule: ep.titre, unite: ep.u, type: 'Entraînement', prenom: f.p.value.trim(), nom: f.n.value.trim(), date: aujourdhui() });
        maj(); carte.querySelector('.jd-apercu').scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
      const p = carte.querySelector('.jd-png'); if (p) p.addEventListener('click', () => svgVersPNG(badges()[slug], fichier(badges()[slug])));
    }
    maj();
    document.addEventListener('fn-ex-maj', maj);
    addEventListener('pageshow', e => { if (e.persisted) maj(); });   // retour arrière après la connexion
  }

  /* ---------- Passeport ---------- */
  function passeport(z) {
    const racine = racineSite();
    const carteBadge = (id, b) => {
      const h = (b.historique || []).map(x => x.niveau).join(' → ');
      const info = [b.date, b.prof && b.ent ? 'ton entraînement : ' + b.ent : '', !b.prof && h.includes('→') ? 'ton parcours : ' + h : ''].filter(Boolean).join(' · ');
      return `<li><div class="jd-badge">${badgeSVG(b)}</div><div><strong>${esc(b.type === 'Mission' ? 'Mission ' + b.unite + ' : ' + b.intitule : b.intitule)}</strong>${EPREUVES[id] ? genre(EPREUVES[id]) : ''}${puce(b.niveau)}<span class="jd-date">${esc(info)}</span>
<button type="button" class="btn ghost jd-png" data-id="${id}">Télécharger</button></div></li>`;
    };
    /* Tous les badges du site, par unité : une ligne = une page, avec l'état du badge */
    const TEINTE = { U1: 'info', U2: 'comm', U3: 'crea', U4: 'secu', U5: 'ia' };
    const court = n => `<span class="jd-tb-niv" style="--c:${NIV[n].couleur}"><b>${n}</b>${NIV[n].grade}</span>`;
    /* Nom de la page (nav.js), affiché seulement s'il diffère du nom du badge */
    const noms = {}; (function lireNav(l) { l.forEach(x => { if (x.h) noms[x.h] = x.t.replace(/'/g, '’'); Object.values(x).forEach(v => { if (Array.isArray(v)) lireNav(v); }); }); })(window.NAV || []);
    const autre = (s, titre) => noms[s] && noms[s] !== titre ? `<small>Page « ${esc(noms[s])} »</small>` : '';
    const tableau = (eps, t, ec) => `<section class="card jd-carte" id="tous-les-badges"><h2 class="mi-titre"><span class="mi-ic" aria-hidden="true">☰</span>Tous les badges <span class="jd-compte" role="status">${eps.length}</span></h2>
<p class="jd-aide">${genre({})} à faire en 1<sup>re</sup> année : commence par ceux-là. ${genre({ bonus: 1 })} pour aller plus loin, si tu le souhaites. Touche une ligne pour ouvrir la page.</p>
<div class="jd-tri" role="group" aria-label="Badges affichés">${[['', 'Tous', eps.length], ['e', ETOILE + 'Essentiels', eps.filter(([, e]) => !e.bonus).length], ['b', PLUS + 'Bonus', eps.filter(([, e]) => e.bonus).length]].map(([v, x, n]) => `<button type="button" data-tri="${v}" aria-pressed="false">${x} <b>${n}</b></button>`).join('')}</div>
<div class="jd-tb">${Object.keys(UNITES).map(u => `<div class="jd-tb-u teinte-${TEINTE[u]}"><h3><b>${u}</b>${UNITES[u].nom}</h3><ul>${essentielsDabord(eps.filter(([, e]) => e.u === u)).map(([s, e]) => `<li data-genre="${e.bonus ? 'b' : 'e'}"><a href="${racine}pages/${s}.html"><span class="jd-tb-g${e.bonus ? ' bonus' : ''}">${e.bonus ? PLUS : ETOILE}<span class="sr-only">${e.bonus ? 'Bonus' : 'Essentiel'} : </span></span><span class="jd-tb-t">${esc(e.titre)}${autre(s, e.titre)}</span>${t[s] ? court(t[s].niveau) : `<em>${ec[s] ? 'en cours' : 'à faire'}</em>`}<span class="jd-tb-go" aria-hidden="true">→</span></a></li>`).join('')}</ul></div>`).join('')}</div></section>`;
    function trier(v) {
      z.querySelectorAll('[data-tri]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.tri === v)));
      z.querySelectorAll('.jd-tb li').forEach(l => { l.hidden = !!v && l.dataset.genre !== v; });
      z.querySelectorAll('.jd-tb-u').forEach(d => { d.hidden = !d.querySelector('li:not([hidden])'); });
      z.querySelector('#tous-les-badges .jd-compte').textContent = z.querySelectorAll('.jd-tb li:not([hidden])').length;
    }
    function maj(msg) {
      document.dispatchEvent(new Event('fn-passeport-maj'));
      const t = badges(), ids = Object.keys(t), prof = ids.filter(id => t[id].valide), ent = ids.filter(id => !t[id].valide), ec = lire(EC, {});
      const nv = lire(NV, []).filter(id => t[id]);
      const eps = Object.entries(EPREUVES), ess = eps.filter(([, e]) => !e.bonus), bon = eps.filter(([, e]) => e.bonus), nb = l => l.filter(([s]) => t[s]).length, faits = nb(ess), plus = nb(bon);
      z.innerHTML = `${nv.length ? `<section class="card jd-carte jd-nouveau" role="status"><img src="${urlImg('perso-' + t[nv[0]].niveau.toLowerCase())}" alt="" width="${PERSO[t[nv[0]].niveau][0]}" height="${PERSO[t[nv[0]].niveau][1]}"><div><p class="jd-kicker">${nv.length > 1 ? nv.length + ' nouveaux badges' : 'Nouveau badge'}</p><h2>Ton professeur t’a décerné ${nv.length > 1 ? 'des badges' : 'un badge'} !</h2><ul>${nv.map(id => `<li>${puce(t[id].niveau)} ${esc(t[id].type === 'Mission' ? 'Mission ' + t[id].unite : t[id].intitule)}</li>`).join('')}</ul><button type="button" class="btn jd-vu">Super, merci !</button></div></section>` : ''}${carteSuivi(msg)}
<section class="card jd-carte"><h2 class="mi-titre"><span class="mi-ic" aria-hidden="true">↗</span>Ma progression <span class="jd-compte">${faits}/${ess.length}</span></h2>
<p class="jd-aide jd-prog-l">${genre({})} <strong>${faits} sur ${ess.length}</strong> ${genre({ bonus: 1 })} <strong>${plus} sur ${bon.length}</strong></p>
${faits + plus ? '' : '<p class="jd-aide"><strong>Tout Jedi commence Novice.</strong> Choisis une unité, fais les activités d’une page et gagne ton premier badge.</p>'}
<ul class="jd-prog">${Object.keys(UNITES).map(u => {
        const deU = l => l.filter(([, e]) => e.u === u), le = deU(ess), lb = deU(bon), l = le.length ? le : lb, n = nb(l), c = deU(eps).filter(([s]) => !t[s] && ec[s]).length;
        return `<li><a href="${racine}pages/${SLUG_U[u]}.html"><b>${u}</b><span class="jd-prog-t">${UNITES[u].nom}</span><span class="jd-prog-barre" aria-hidden="true"><i style="width:${Math.round(100 * n / l.length)}%"></i></span><span class="jd-prog-n">${n} ${le.length ? `essentiel${n > 1 ? 's' : ''}` : 'bonus'} sur ${l.length}${le.length && nb(lb) ? ` · + ${nb(lb)} bonus` : ''}${c ? ` · ${c} en cours` : ''}</span><span class="outil-go" aria-hidden="true">→</span></a></li>`; }).join('')}</ul></section>
<div data-revoir></div>
<section class="card jd-carte ch-pass"><h2 class="mi-titre"><span class="mi-ic" aria-hidden="true">?</span>La chasse aux easter eggs <span class="jd-compte">${lire('fn-chasse', {}).n || 0}/3</span></h2>
<p class="jd-aide">Trois surprises sont cachées dans ce site. Choisis ton pseudo, suis les indices et garde le secret. C’est un jeu : tes points ne changent pas tes badges.</p><a class="btn" href="${racine}pages/chasse.html">Ouvrir ma chasse</a></section>
${tableau(eps, t, ec)}
<section class="card jd-carte"><h2 class="mi-titre"><span class="mi-ic" aria-hidden="true">★</span>Décernés par mon professeur <span class="jd-compte">${prof.length}</span></h2>
<p class="jd-aide">Tes missions, et les badges que ton professeur t’accorde. Lui seul peut te nommer <strong>Maître Jedi (A)</strong>, quand tu dépasses les attentes.</p>
${prof.length ? `<ul class="jd-grille-badges">${prof.map(id => carteBadge(id, t[id])).join('')}</ul>` : '<p class="jd-vide">Pas encore de badge ici. Il apparaîtra tout seul quand ton professeur te l’aura attribué.</p>'}</section>
<section class="card jd-carte"><h2 class="mi-titre"><span class="mi-ic" aria-hidden="true">✓</span>Mes entraînements <span class="jd-compte">${ent.length}</span></h2>
<p class="jd-aide">Les badges gagnés sur le site. Ton meilleur résultat est toujours gardé : recommence quand tu veux.</p>
${ent.length ? Object.keys(UNITES).map(u => [u, ent.filter(id => t[id].unite === u)]).filter(x => x[1].length).map(([u, l]) => `<h3 class="jd-u"><b>${u}</b> ${UNITES[u].nom}</h3><ul class="jd-grille-badges">${l.map(id => carteBadge(id, t[id])).join('')}</ul>`).join('') : '<p class="jd-vide">Pas encore de badge d’entraînement.</p>'}</section>`;
      window.RevoirVue && RevoirVue.placer(z.querySelector('[data-revoir]'));
      z.querySelector('.jd-ident').addEventListener('submit', e => { e.preventDefault(); const f = e.target; setEleve(f.p.value, f.n.value); const tt = badges(); Object.values(tt).forEach(b => { b.prenom = f.p.value.trim(); b.nom = f.n.value.trim(); }); ecrire('fn-jedi-badges', tt); maj(['ok', 'Ton nom est enregistré sur cet iPad.']); });
      trier(lire('fn-jedi-tri', ''));
      z.querySelectorAll('[data-tri]').forEach(b => b.addEventListener('click', () => { ecrire('fn-jedi-tri', b.dataset.tri); trier(b.dataset.tri); }));
      lierSuivi(z, maj);
      const vu = z.querySelector('.jd-vu'); if (vu) vu.addEventListener('click', () => { ecrire(NV, []); maj(); });
      z.querySelectorAll('.jd-png').forEach(b => b.addEventListener('click', () => { const x = badges()[b.dataset.id]; svgVersPNG(x, fichier(x)); }));
    }
    maj();
    document.addEventListener('fn-suivi-maj', () => { if (!z.contains(document.activeElement) || !document.activeElement.matches('input, select')) maj(); });
  }
  const legende = () => `<ul class="jd-legende">${['A', 'B', 'C', 'D'].map(k => `<li style="--c:${NIV[k].couleur}"><img class="jd-l-perso" src="${urlImg('perso-' + k.toLowerCase())}" alt="" width="${PERSO[k][0]}" height="${PERSO[k][1]}" loading="lazy"><span class="jd-l-lettre">${k}</span><div><strong>${NIV[k].grade}</strong> <i aria-label="${NIV[k].etoiles} sur 4">${etoiles(NIV[k].etoiles)}</i><span>${NIV[k].devise}</span></div></li>`).join('')}</ul>`;

  function telecharger(blob, nom) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = nom; document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500); }

  /* ---------- Page d’unité : les épreuves de l’unité et les badges déjà obtenus ---------- */
  function unite(z) {
    const u = z.dataset.u, bs = lire('fn-jedi-badges', {});
    const eps = essentielsDabord(Object.entries(EPREUVES).filter(([, e]) => e.u === u));
    const compte = (l, m) => l.length ? `<strong>${l.filter(([s]) => bs[s]).length} sur ${l.length}</strong> ${m}` : '';
    const textes = [compte(eps.filter(([, e]) => !e.bonus), 'en badges essentiels'), compte(eps.filter(([, e]) => e.bonus), 'en badges bonus')].filter(Boolean);
    z.innerHTML = `<p class="jd-un-compte">${textes.join(' · ')}</p>
      <ul class="jd-un-liste">${eps.map(([s, e]) => { const b = bs[s]; return `<li><a href="${racineSite()}pages/${s}.html"><span class="jd-un-t">${e.titre}</span>${genre(e)}${b ? puce(b.niveau) : '<em>à faire</em>'}<span class="outil-go" aria-hidden="true">→</span></a></li>`; }).join('')}</ul>`;
  }

  window.Jedi = { NIV, UNITES, EPREUVES, SEUILS, genre, valider, badgeSVG, legende, svgVersPNG };
  document.addEventListener('DOMContentLoaded', () => {
    carteEpreuve();
    const p = document.getElementById('jd-passeport'); if (p) passeport(p);
    const l = document.getElementById('jd-legende'); if (l) l.innerHTML = legende();
    const xb = document.getElementById('jd-exemple'); if (xb) xb.innerHTML = badgeSVG({ niveau: 'B', intitule: 'Le code PEGI', prenom: 'Noah', nom: 'Exemple', type: 'Entraînement', unite: 'U4', date: '23/12/2026' });
    const un = document.getElementById('jd-unite'); if (un) { unite(un); document.addEventListener('fn-suivi-maj', () => unite(un)); }
    const s = suivi(); /* à l'ouverture : tout de suite dans le passeport, sinon au plus toutes les 5 minutes */
    if (s && (p || Date.now() - s.le > 3e5 || s.sig !== JSON.stringify(etatLocal()))) setTimeout(() => { if (!enCours) synchro(); }, p ? 0 : 1000 + Math.random() * 4000);
  });
})();
