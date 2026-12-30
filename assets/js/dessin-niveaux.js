/* « Dessiner avec du code » : le moteur (sans affichage) et les 30 niveaux.
   Un programme est une liste de blocs {t, v, c} :
   av avancer · td tourner à droite · tg tourner à gauche · co couleur · lc lever · pc poser · rep répéter (c = blocs)
   mt mettre taille à · aj ajouter à taille. La valeur 'taille' désigne la variable.
   Le crayon part de (0, 0), tourné vers la droite. Dessins, textes et blocs créés pour ce site.
   Test de tous les niveaux : node ../outils/dessin_test.mjs */
(function (G) {
  const A = v => ({ t: 'av', v }), D = v => ({ t: 'td', v }), K = v => ({ t: 'tg', v }), C = v => ({ t: 'co', v }), R = (v, ...c) => ({ t: 'rep', v, c }),
    L = { t: 'lc' }, P = { t: 'pc' }, S = v => ({ t: 'mt', v }), I = v => ({ t: 'aj', v }), T = 'taille';
  /* f() = bloc dont le nombre ne se change pas */
  const f = b => ({ ...b, fixe: true });
  const COUL = { orange: '#d9500b', rouge: '#d3263a', bleu: '#2f6fd0', vert: '#1f8a4c', violet: '#8a55e0', rose: '#d0137f' };

  /* ---------- exécuter ---------- */
  const MAX_PAS = 4000;
  function executer(prog) {
    const pas = [], segs = []; let x = 0, y = 0, a = 0, col = 'orange', bas = true, taille = 0, trop = false;
    const val = v => v === T ? taille : v;
    const va = l => {
      for (const b of l) {
        if (pas.length >= MAX_PAS) { trop = true; return; }
        let seg = null;
        if (b.t === 'av') {
          const d = val(b.v), r = a * Math.PI / 180, nx = x + d * Math.cos(r), ny = y + d * Math.sin(r);
          if (bas && Math.abs(d) > 0.01) { seg = { x1: x, y1: y, x2: nx, y2: ny, c: col, id: b.id }; segs.push(seg); }
          x = nx; y = ny;
        } else if (b.t === 'td') a = (a + val(b.v)) % 360;
        else if (b.t === 'tg') a = (a - val(b.v)) % 360;
        else if (b.t === 'co') col = b.v;
        else if (b.t === 'lc') bas = false;
        else if (b.t === 'pc') bas = true;
        else if (b.t === 'mt') taille = b.v;
        else if (b.t === 'aj') taille += b.v;
        else if (b.t === 'rep') { for (let i = 0; i < b.v && !trop; i++) { pas.push({ id: b.id, x, y, a, bas, taille, tour: i + 1 }); va(b.c); } continue; }
        pas.push({ id: b.id, x, y, a, bas, taille, seg });
      }
    };
    va(prog); return { pas, segs, trop };
  }
  const compter = l => l.reduce((n, b) => n + 1 + (b.c ? compter(b.c) : 0), 0);

  /* ---------- comparer deux dessins : seul le résultat compte, pas le programme ---------- */
  const distance = (px, py, s) => {
    const dx = s.x2 - s.x1, dy = s.y2 - s.y1, n = dx * dx + dy * dy, t = n ? Math.max(0, Math.min(1, ((px - s.x1) * dx + (py - s.y1) * dy) / n)) : 0;
    return Math.hypot(px - s.x1 - t * dx, py - s.y1 - t * dy);
  };
  const couvert = (s, B, couleur) => {
    const n = Math.max(2, Math.ceil(Math.hypot(s.x2 - s.x1, s.y2 - s.y1) / 4));
    for (let i = 0; i <= n; i++) { const x = s.x1 + (s.x2 - s.x1) * i / n, y = s.y1 + (s.y2 - s.y1) * i / n; if (!B.some(b => (!couleur || b.c === s.c) && distance(x, y, b) < 1.5)) return false; }
    return true;
  };
  const dedans = (X, Y, couleur) => X.every(s => couvert(s, Y, couleur));
  const pareil = (X, Y, couleur) => X.length > 0 && dedans(X, Y, couleur) && dedans(Y, X, couleur);
  const boite = l => { const x = l.flatMap(s => [s.x1, s.x2]), y = l.flatMap(s => [s.y1, s.y2]); return [Math.min(0, ...x), Math.min(0, ...y), Math.max(0, ...x), Math.max(0, ...y)]; };

  /* Dit si le dessin est bon et, sinon, ce qui cloche (id = premier bloc qui quitte le modèle). */
  function verifier(prog, niv) {
    const { segs, trop } = executer(prog), M = executer(niv.sol).segs, vide = l => l.some(b => b.c && (!b.c.length || vide(b.c)));
    if (trop) return { ok: false, k: 'trop' };
    if (!segs.length) return { ok: false, k: vide(prog) ? 'boucle' : 'rien' };
    if (pareil(segs, M, true)) return { ok: true };
    if (pareil(segs, M, false)) return { ok: false, k: 'couleur' };
    if (pareil(segs.map(s => ({ ...s, y1: -s.y1, y2: -s.y2 })), M, false)) return { ok: false, k: 'miroir' };
    if (vide(prog)) return { ok: false, k: 'boucle' };
    const b = boite(segs), m = boite(M), g = l => Math.hypot(l[2] - l[0], l[3] - l[1]), e = g(m) / g(b);
    if (Math.abs(e - 1) > .02 && pareil(segs.map(s => ({ ...s, x1: s.x1 * e, y1: s.y1 * e, x2: s.x2 * e, y2: s.y2 * e })), M, false)) return { ok: false, k: e > 1 ? 'petit' : 'grand' };
    if (dedans(segs, M, false)) return { ok: false, k: 'manque' };
    const faux = segs.find(s => !couvert(s, M, false));
    return { ok: false, k: dedans(M, segs, false) ? 'surplus' : 'ecart', id: faux.id };
  }

  /* ---------- les niveaux : o = la consigne, i = l'indice, p = les blocs proposés, max = nombre de blocs permis ---------- */
  const a100 = f(A(100)), d90 = f(D(90)), g90 = f(K(90));
  const SERIES = [
    { t: 'Premiers pas', idee: 'Les instructions', ic: 'pas', x: 'Les blocs s’exécutent <strong>dans l’ordre</strong>, de haut en bas.', n: [
      { t: 'Le trait', o: 'Trace un seul trait.', i: 'Un seul bloc suffit.', p: [a100], max: 1, sol: [A(100)] },
      { t: 'Le long trait', o: 'Trace un trait de <strong>3 carreaux</strong>. Un bloc en trace un.', i: 'Tu peux utiliser plusieurs fois le même bloc.', p: [a100], max: 3, sol: [A(100), A(100), A(100)] },
      { t: 'Le coin', o: 'Avance, puis descends.', i: '« Tourner » ne trace rien : le crayon change juste de direction. Il faut ensuite avancer.', p: [a100, d90], max: 3, sol: [A(100), D(90), A(100)] },
      { t: 'La marche', o: 'Dessine une marche d’escalier.', i: 'Tourne d’abord à gauche pour monter. Pour repartir vers la droite, tourne de l’autre côté.', p: [a100, d90, g90], max: 5, sol: [A(100), K(90), A(100), D(90), A(100)] },
      { t: 'Le carré', o: 'Dessine un carré : <strong>4 côtés</strong>.', i: 'Toujours la même chose : avancer, tourner, avancer, tourner…', p: [a100, d90], max: 8, sol: [A(100), D(90), A(100), D(90), A(100), D(90), A(100)] },
      { t: 'Le créneau', o: 'Dessine le créneau d’un château fort.', i: 'Tu montes, tu avances, tu redescends. À chaque coin, demande-toi : gauche ou droite ?', p: [a100, d90, g90], max: 9, sol: [A(100), K(90), A(100), D(90), A(100), D(90), A(100), K(90), A(100)] },
    ] },
    { t: 'Les réglages', idee: 'Longueur, angle, couleur', ic: 'reglage', x: 'Touche le <strong>nombre</strong> d’un bloc pour le changer.', n: [
      { t: 'Le rectangle', o: 'Dessine un rectangle : <strong>200 pas</strong> de large, <strong>100 pas</strong> de haut.', i: 'Touche le nombre du bloc « avancer » pour choisir 200 ou 100.', p: [A(50), d90], max: 8, sol: [A(200), D(90), A(100), D(90), A(200), D(90), A(100)] },
      { t: 'Le triangle', o: 'Dessine un triangle. Chaque côté mesure <strong>200 pas</strong>.', i: 'Pour un tour complet, le crayon tourne de 360°. Ici, il y a 3 coins : 360 ÷ 3 = 120°.', p: [A(50), K(90)], max: 6, sol: [A(200), K(120), A(200), K(120), A(200)] },
      { t: 'L’éclair', o: 'Dessine l’éclair : 3 traits de <strong>100 pas</strong>. Au premier coin, tourne de <strong>120°</strong>.', i: 'Au deuxième coin, tourne du même angle, mais de l’autre côté.', p: [A(50), D(90), K(90)], max: 5, sol: [A(100), D(120), A(100), K(120), A(100)] },
      { t: 'Trois couleurs', o: 'Trois traits de <strong>100 pas</strong> : un rouge, un vert, un bleu.', i: 'Choisis la couleur <strong>avant</strong> d’avancer.', p: [A(50), d90, C('rouge')], max: 8, sol: [C('rouge'), A(100), D(90), C('vert'), A(100), D(90), C('bleu'), A(100)] },
      { t: 'Les pointillés', o: 'Trace 3 petits traits. Les traits et les vides mesurent <strong>50 pas</strong>.', i: 'Lève le crayon pour avancer sans dessiner, puis pose-le avant le trait suivant.', p: [A(100), L, P], max: 9, sol: [A(50), L, A(50), P, A(50), L, A(50), P, A(50)] },
      { t: 'La maison', o: 'Dessine la maison. Tous les traits mesurent <strong>100 pas</strong>.', i: 'Au pied du toit, tourne de 30°. Tout en haut, tourne de 120°. Puis encore 30° pour redescendre.', p: [A(100), K(90)], max: 10, sol: [A(100), K(90), A(100), K(30), A(100), K(120), A(100), K(30), A(100)] },
    ] },
    { t: 'Les boucles', idee: 'Répéter', ic: 'boucle', x: 'Le bloc <strong>répéter</strong> refait plusieurs fois les blocs placés à l’intérieur.', n: [
      { t: 'Le carré, en plus court', o: 'Le même carré de <strong>100 pas</strong>, mais avec <strong>3 blocs</strong> seulement !', i: 'Qu’est-ce qui se répète 4 fois ? Mets ces deux blocs dans « répéter ».', p: [R(2), A(50), D(90)], max: 3, sol: [R(4, A(100), D(90))] },
      { t: 'L’escalier', o: 'Quatre marches. Chaque trait mesure <strong>50 pas</strong>.', i: 'Dessine d’abord une seule marche : avancer, monter, puis te remettre vers la droite. Ensuite, répète.', p: [R(2), A(100), D(90), K(90)], max: 5, sol: [R(4, A(50), K(90), A(50), D(90))] },
      { t: 'Le triangle, en plus court', o: 'Un triangle de <strong>200 pas</strong> de côté, avec <strong>3 blocs</strong>.', i: 'Trois côtés, donc 3 répétitions. L’angle : 360 ÷ 3.', p: [R(2), A(50), K(90)], max: 3, sol: [R(3, A(200), K(120))] },
      { t: 'L’hexagone', o: 'Dessine cette forme à <strong>6 côtés</strong> de <strong>100 pas</strong>.', i: 'Six coins pour faire un tour complet : 360 ÷ 6.', p: [R(2), A(50), D(90)], max: 3, sol: [R(6, A(100), D(60))] },
      { t: 'L’étoile', o: 'Dessine l’étoile à <strong>5 branches</strong>. Chaque trait mesure <strong>250 pas</strong>.', i: 'Le crayon fait deux tours complets : 720 ÷ 5 = 144°.', p: [R(2), A(50), D(90)], max: 3, sol: [R(5, A(250), D(144))] },
      { t: 'La route', o: 'Dessine la ligne de la route : <strong>5 traits</strong>. Les traits et les vides mesurent <strong>50 pas</strong>.', i: 'Dans la boucle : un trait, puis un vide. N’oublie pas de reposer le crayon !', p: [R(2), A(100), L, P], max: 5, sol: [R(5, A(50), L, A(50), P)] },
    ] },
    { t: 'Boucles dans les boucles', idee: 'Répéter un motif', ic: 'motif', x: 'Une boucle peut contenir <strong>une autre boucle</strong> : on dessine un motif, puis on le répète.', n: [
      { t: 'Les trois carrés', o: 'Trois carrés de <strong>50 pas</strong>. Il y a <strong>100 pas</strong> entre le début d’un carré et le suivant.', i: 'Dessine un carré avec une boucle. Puis lève le crayon, avance de 100, repose-le. Le tout, 3 fois.', p: [R(2), A(100), D(90), L, P], max: 7, sol: [R(3, R(4, A(50), D(90)), L, A(100), P)] },
      { t: 'La frise', o: 'Quatre triangles côte à côte. Les côtés mesurent <strong>100 pas</strong>.', i: 'Dessine un triangle avec une boucle. Avance ensuite de 100 pour aller au suivant.', p: [R(2), A(50), K(90)], max: 5, sol: [R(4, R(3, A(100), K(120)), A(100))] },
      { t: 'Le moulin', o: 'Quatre triangles de <strong>100 pas</strong> autour du même point.', i: 'Après chaque triangle, tourne un peu. Il faut faire un tour complet en 4 fois : 360 ÷ 4.', p: [R(2), A(50), K(90)], max: 5, sol: [R(4, R(3, A(100), K(120)), K(90))] },
      { t: 'La rosace', o: 'Huit carrés de <strong>100 pas</strong> qui tournent autour du même point.', i: 'Un carré, puis tourner, le tout 8 fois : 360 ÷ 8 = 45°.', p: [R(2), A(50), D(90)], max: 5, sol: [R(8, R(4, A(100), D(90)), D(45))] },
      { t: 'Le flocon', o: 'Six branches de <strong>100 pas</strong> qui partent du centre.', i: 'Pour revenir au centre, fais demi-tour (180°) et avance encore. Deux fois « avancer, demi-tour » : te voilà revenu au départ.', p: [R(2), A(50), D(90)], max: 5, sol: [R(6, R(2, A(100), D(180)), D(60))] },
      { t: 'La fleur', o: 'Six hexagones de <strong>50 pas</strong> forment une fleur.', i: 'Tu connais déjà l’hexagone : 6 côtés, 60°. Répète-le 6 fois en tournant.', p: [R(2), A(100), D(90)], max: 5, sol: [R(6, R(6, A(50), D(60)), D(60))] },
    ] },
    { t: 'Les variables', idee: 'Une valeur qui change', ic: 'variable', bonus: true, x: 'La variable <strong>taille</strong> est une boîte qui garde un nombre. Tu peux le changer pendant le programme.', n: [
      { t: 'Une boîte pour un nombre', o: 'Dessine cette forme à <strong>5 côtés</strong> de <strong>100 pas</strong>. La longueur est dans la variable <strong>taille</strong>.', i: 'Commence par mettre taille à 100. L’angle : 360 ÷ 5 = 72°.', p: [S(50), R(2), f(A(T)), D(90)], max: 4, sol: [S(100), R(5, A(T), D(72))] },
      { t: 'La spirale', o: 'Le premier trait mesure <strong>20 pas</strong>. Chaque trait mesure <strong>20 pas de plus</strong>. Il y a <strong>10 traits</strong>.', i: 'Dans la boucle : avancer de taille, tourner, puis ajouter 20 à taille.', p: [S(50), I(10), R(2), f(A(T)), D(90)], max: 5, sol: [S(20), R(10, A(T), D(90), I(20))] },
      { t: 'L’escalier qui grandit', o: 'Cinq marches : <strong>20 pas</strong>, puis 40, 60, 80 et 100.', i: 'Dessine une marche avec « avancer de taille ». Ajoute 20 à taille seulement à la fin de la marche.', p: [S(50), I(10), R(2), f(A(T)), D(90), K(90)], max: 7, sol: [S(20), R(5, A(T), K(90), A(T), D(90), I(20))] },
      { t: 'La toile', o: 'Une spirale en triangle : <strong>12 traits</strong>. Le premier mesure <strong>20 pas</strong>, puis <strong>20 de plus</strong> à chaque fois.', i: 'C’est la spirale, avec l’angle du triangle : 120°.', p: [S(50), I(10), R(2), f(A(T)), K(90)], max: 5, sol: [S(20), R(12, A(T), K(120), I(20))] },
      { t: 'Les carrés qui grandissent', o: 'Cinq carrés dans le même coin : <strong>50 pas</strong>, puis 100, 150, 200 et 250.', i: 'Un carré est une boucle. Ajoute 50 à taille quand le carré est fini, donc après la petite boucle.', p: [S(20), I(10), R(2), f(A(T)), D(90)], max: 6, sol: [S(50), R(5, R(4, A(T), D(90)), I(50))] },
      { t: 'L’étoile magique', o: 'Une étoile en spirale : <strong>20 traits</strong>, un angle de <strong>144°</strong>. Le premier mesure <strong>20 pas</strong>, puis <strong>20 de plus</strong> à chaque fois.', i: 'Mélange l’étoile (144°) et la spirale (ajouter 20).', p: [S(50), I(10), R(2), f(A(T)), D(90)], max: 5, sol: [S(20), R(20, A(T), D(144), I(20))] },
    ] },
  ];
  const NIV = SERIES.flatMap((s, k) => s.n.map(n => ({ ...n, s: k })));

  /* ---------- l'atelier : tous les blocs, et trois programmes pour démarrer ---------- */
  const ATELIER = { p: [A(50), D(90), K(90), R(4), C('bleu'), L, P, S(50), I(10)], max: 40, exemples: [
    { t: 'Un soleil', c: [C('orange'), R(12, A(200), D(150))] },
    { t: 'Une rosace en couleurs', c: [R(6, C('rose'), R(4, A(120), D(90)), D(30), C('violet'), R(4, A(120), D(90)), D(30))] },
    { t: 'Un tourbillon', c: [S(10), C('bleu'), R(36, A(T), D(91), I(10))] },
  ] };
  G.DessinCode = { executer, verifier, compter, boite, COUL, SERIES, NIV, ATELIER, T };
})(typeof window === 'undefined' ? globalThis : window);
