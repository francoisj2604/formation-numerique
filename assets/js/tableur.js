/* Premiers pas avec un tableur (U3) : « Touche la bonne cellule », la feuille de calcul du budget et le graphique.
   Tout est gardé sur l'appareil (fn-tb-*), rien n'est envoyé. Le quiz est dans ia.js. */
(function () {
  const $ = q => document.querySelector(q); if (!$('#tb-cible')) return;
  const lire = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
  const ecrire = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } };
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const LET = 'ABCDEFGH';
  /* Une feuille : lettres en haut, numéros à gauche. contenu(adresse) donne le texte affiché. */
  function feuille(cols, ligs, contenu, sel, classe) {
    const c = sel && sel[0], l = sel && +sel.slice(1);
    return `<div class="tb-defile"><table class="tb-t"><thead><tr><td></td>${[...LET.slice(0, cols)].map(x => `<th scope="col"${x === c ? ' class="on"' : ''}>${x}</th>`).join('')}</tr></thead><tbody>`
      + Array.from({ length: ligs }, (_, i) => `<tr><th scope="row"${i + 1 === l ? ' class="on"' : ''}>${i + 1}</th>${[...LET.slice(0, cols)].map(x => {
        const a = x + (i + 1), t = contenu(a);
        return `<td class="${classe ? classe(a) : ''}${a === sel ? ' sel' : ''}"><button type="button" data-a="${a}" aria-label="Cellule ${a}${t ? ' : ' + esc(t) : ', vide'}">${esc(t)}</button></td>`;
      }).join('')}</tr>`).join('') + '</tbody></table></div>';
  }

  /* ---------- 1. Touche la bonne cellule ---------- */
  (function () {
    const z = $('#tb-cible'), K = 'fn-tb-cible';
    const Q = [['Touche la cellule <strong>B3</strong>.', 'B3'], ['Touche la cellule <strong>D1</strong>.', 'D1'], ['Touche la cellule <strong>A5</strong>.', 'A5'], ['Touche la cellule <strong>E4</strong>.', 'E4'],
      ['Touche la première cellule de la colonne <strong>C</strong>.', 'C1'], ['Touche la cellule juste <strong>en dessous de B2</strong>.', 'B3'], ['Touche la cellule juste <strong>à droite de C4</strong>.', 'D4'], ['Touche la dernière cellule de la ligne <strong>2</strong>.', 'E2']];
    let e = lire(K, { r: [] });
    function voir() {
      const k = e.r.length - (e.vu ? 1 : 0), ok = e.r.filter((a, i) => a === Q[i][1]).length;
      if (k >= Q.length) z.innerHTML = `<p class="cx-retour ok"><strong>${ok} / ${Q.length}</strong> ${ok === Q.length ? 'Parfait ! Tu lis une adresse sans hésiter.' : 'Recommence pour toutes les trouver.'}</p><p class="sm-actions"><button type="button" class="btn ghost" data-r>Recommencer</button></p>`;
      else {
        const rep = e.vu ? e.r[k] : null, b = Q[k][1];
        z.innerHTML = `<div class="cx-jeu-haut"><span>Cellule ${k + 1} / ${Q.length}</span><span class="cx-score">Score : ${ok}</span></div><p class="tb-ordre">${Q[k][0]}</p>`
          + feuille(5, 5, () => '', rep ? b : '', a => rep ? (a === b ? 'bon' : a === rep ? 'faux' : '') : '')
          + (rep ? `<p class="cx-retour ${rep === b ? 'ok' : 'ko'}" role="status"><strong>${rep === b ? 'Bien joué !' : 'Pas tout à fait.'}</strong> ${rep === b ? `C’est bien ${b}.` : `Tu as touché ${rep}. Il fallait ${b} : colonne ${b[0]}, ligne ${b[1]}.`}</p>` : '')
          + `<p class="sm-actions">${rep ? '<button type="button" class="btn" data-s>Suivante →</button>' : ''}${e.r.length ? '<button type="button" class="btn ghost" data-r>Recommencer</button>' : ''}</p>`;
      }
      ecrire(K, e);
    }
    z.addEventListener('click', ev => {
      const b = ev.target.closest('button'); if (!b) return;
      if (b.dataset.a && !e.vu) { e.r.push(b.dataset.a); e.vu = 1; } else if ('s' in b.dataset) e.vu = 0; else if ('r' in b.dataset) e = { r: [] }; else return;
      voir();
    });
    voir();
  })();

  /* ---------- 2. Le budget : une vraie petite feuille de calcul ---------- */
  (function () {
    const z = $('#tb-feuille'), aide = $('#tb-aide'), K = 'fn-tb-budget';
    const DEPART = { A1: 'Achat', B1: 'Quantité', C1: 'Prix (€)', D1: 'Total (€)', A2: 'Jus', B2: '6', C2: '2', A3: 'Chips', B3: '8', C3: '1,5', A4: 'Gâteaux', B4: '2', C4: '7', A5: 'Gobelets', B5: '1', C5: '4,2', A6: 'À payer' };
    const neuf = () => ({ c: Object.assign({}, DEPART), sel: 'D2', ed: null, fait: [] });
    let e = Object.assign(neuf(), lire(K, {}));
    const nombre = t => /^-?\d+([.,]\d+)?$/.test(t.trim()) ? parseFloat(t.replace(',', '.')) : null;
    /* Lecture d'une formule : + - * / ( ) références, plages, SOMME, MOYENNE, MIN, MAX */
    function valeur(a, vus) {
      const t = (e.c[a] || '').trim();
      if (t[0] !== '=') { const n = nombre(t); return n === null ? t : n; }
      if (vus.includes(a)) throw Error('boucle');
      return calcul(t.slice(1), vus.concat(a));
    }
    function calcul(src, vus) {
      const J = src.toUpperCase().replace(/×/g, '*').replace(/÷/g, '/').match(/\d+(?:[.,]\d+)?|[A-Z]+\d+|[A-Z]+|[-+*/():;]|\S/g) || []; let i = 0;
      const erreur = m => { throw Error(m || 'syntaxe'); };
      const ref = r => { if (!/^[A-D][1-6]$/.test(r)) erreur('hors'); const v = valeur(r, vus); if (v === '') return 0; if (typeof v !== 'number') erreur('texte'); return v; };
      const plage = (a, b) => { const L = [], [c1, c2] = [LET.indexOf(a[0]), LET.indexOf(b[0])].sort(), [l1, l2] = [+a.slice(1), +b.slice(1)].sort((x, y) => x - y);
        if (c2 > 3 || l2 > 6 || l1 < 1) erreur('hors'); for (let c = c1; c <= c2; c++) for (let l = l1; l <= l2; l++) { const v = valeur(LET[c] + l, vus); if (typeof v === 'number') L.push(v); } return L; };
      function facteur() {
        const x = J[i++]; if (x === undefined) erreur();
        if (x === '-') return -facteur(); if (x === '+') return facteur();
        if (x === '(') { const v = somme(); if (J[i++] !== ')') erreur('parenthese'); return v; }
        if (/^\d/.test(x)) return parseFloat(x.replace(',', '.'));
        if (/^[A-Z]+\d+$/.test(x)) return ref(x);
        if (/^[A-Z]+$/.test(x)) {
          if (J[i++] !== '(') erreur(); let L = [];
          do { if (/^[A-Z]\d+$/.test(J[i] || '') && J[i + 1] === ':') { if (!/^[A-Z]\d+$/.test(J[i + 2] || '')) erreur(); L = L.concat(plage(J[i], J[i + 2])); i += 3; } else L.push(somme()); } while (J[i] === ';' && ++i);
          if (J[i++] !== ')') erreur('parenthese');
          const s = L.reduce((p, q) => p + q, 0);
          if (x === 'SOMME' || x === 'SUM') return s; if (x === 'MOYENNE') return L.length ? s / L.length : erreur(); if (x === 'MIN') return Math.min(...L); if (x === 'MAX') return Math.max(...L);
          erreur('fonction');
        }
        erreur();
      }
      function produit() { let v = facteur(); while (J[i] === '*' || J[i] === '/') { const o = J[i++], w = facteur(); if (o === '/' && !w) erreur('zero'); v = o === '*' ? v * w : v / w; } return v; }
      function somme() { let v = produit(); while (J[i] === '+' || J[i] === '-') { const o = J[i++], w = produit(); v = o === '+' ? v + w : v - w; } return v; }
      const v = somme(); if (i < J.length) erreur(); return v;
    }
    const essai = a => { try { return { v: valeur(a, []) }; } catch (x) { return { err: x.message }; } };
    const affiche = a => { const r = essai(a); return r.err ? 'Erreur' : typeof r.v === 'number' ? r.v.toLocaleString('fr-BE', { maximumFractionDigits: 2 }) : r.v; };
    const ERR = { boucle: 'Cette formule utilise sa propre cellule : elle tourne en rond.', texte: 'Ta formule utilise une cellule qui contient du texte, pas un nombre.', hors: 'Cette cellule n’existe pas dans la feuille.', parenthese: 'Il manque une parenthèse fermante.', zero: 'On ne peut pas diviser par zéro.', fonction: 'Je ne connais pas cette fonction. Essaie SOMME.', syntaxe: 'Je ne comprends pas cette formule. Vérifie les signes.' };
    const refs = a => (e.c[a] || '').toUpperCase(), juste = (a, v) => { const r = essai(a); return !r.err && Math.abs(r.v - v) < 0.001; };
    const produitOk = l => /^=/.test(refs('D' + l)) && refs('D' + l).includes('B' + l) && refs('D' + l).includes('C' + l) && !essai('D' + l).err && juste('D' + l, essai('B' + l).v * essai('C' + l).v);
    const M = [
      ['Dans <strong>D2</strong>, calcule le prix des jus : quantité <strong>fois</strong> prix.', () => produitOk(2), 'Touche dans l’ordre : <strong>=</strong>, la cellule B2, <strong>*</strong>, la cellule C2, puis Valider.'],
      ['Même calcul pour <strong>D3, D4 et D5</strong>. Pas besoin de tout réécrire !', () => [3, 4, 5].every(produitOk), 'Choisis D2, puis touche « Recopier vers le bas » : le tableur adapte la formule à chaque ligne.'],
      ['Dans <strong>D6</strong>, additionne tous les totaux.', () => /SOMME|SUM|\+/.test(refs('D6')) && /^=/.test(refs('D6')) && juste('D6', [2, 3, 4, 5].reduce((s, l) => s + (+essai('D' + l).v || 0), 0)), 'Choisis D6, touche <strong>=</strong>, <strong>SOMME</strong>, la cellule D2, <strong>:</strong>, la cellule D5, puis <strong>)</strong>.'],
      ['Finalement, il faut <strong>10 jus</strong>. Change B2 et regarde D2 et D6.', () => essai('B2').v === 10, 'Choisis B2, écris 10 dans la barre du haut, puis touche Valider.']];
    let mot = '';
    function voir() {
      while (e.fait.length < M.length && M[e.fait.length][1]()) e.fait.push(1);
      const n = e.fait.length;
      $('#tb-missions').innerHTML = M.map((m, i) => `<li class="${i < n ? 'ok' : i === n ? 'ici' : ''}"><b aria-hidden="true">${i < n ? '✓' : i + 1}</b><span>${m[0]}${i < n ? '<span class="sr-only"> Réussi.</span>' : ''}</span></li>`).join('');
      const cont = e.c[e.sel] || '', formule = cont[0] === '=';
      z.innerHTML = `<div class="tb-barre"><b>${e.sel}</b><input type="text" id="tb-saisie" value="${esc(e.ed === null ? cont : e.ed)}" aria-label="Contenu de la cellule ${e.sel}" placeholder="Vide" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" enterkeyhint="done"><button type="button" class="btn" data-v${e.ed === null ? ' disabled' : ''}>Valider</button></div>`
        + `<div class="tb-touches" role="group" aria-label="Signes">${['=', '+', '-', '*', '/', '(', ')', ':', 'SOMME'].map(x => `<button type="button" data-t="${x}">${x}</button>`).join('')}<button type="button" data-eff aria-label="Effacer le dernier signe">⌫</button></div>`
        + feuille(4, 6, a => a === e.sel && e.ed !== null ? e.ed : affiche(a), e.sel, a => (/1$|^A/.test(a) ? 'titre' : 'nb') + (a[1] === '6' ? ' total' : ''))
        + `<p class="sm-actions tb-recopie"><button type="button" class="btn ghost" data-bas${formule && e.ed === null && /^D[2-4]$/.test(e.sel) ? '' : ' disabled'}>Recopier vers le bas ↓</button></p>`;
      aide.innerHTML = mot || (n < M.length ? `<strong>Un coup de pouce ?</strong> ${M[n][2]}` : '<strong>Bravo !</strong> Tu as changé un seul nombre et tout s’est recalculé. Essaie d’autres quantités !');
      ecrire(K, { c: e.c, sel: e.sel, ed: null, fait: e.fait });
    }
    function valider() {
      if (e.ed === null) return true;
      let t = e.ed.trim(); mot = '';
      if (t[0] === '=' && (t.match(/\(/g) || []).length === (t.match(/\)/g) || []).length + 1) t += ')'; /* comme les vrais tableurs */
      e.c[e.sel] = t; e.ed = null;
      const r = essai(e.sel);
      if (r.err) mot = `<strong>Erreur dans ${e.sel}.</strong> ${ERR[r.err] || ERR.syntaxe}`;
      else if (t[0] !== '=' && /[A-D][1-6]\s*[-+*/]/i.test(t)) mot = '<strong>Il manque quelque chose.</strong> Une formule commence toujours par le signe =.';
      else if (/^D[2-6]$/.test(e.sel) && nombre(t) !== null) mot = '<strong>Attention !</strong> Tu as écrit le résultat toi-même : il ne changera pas si le prix change. Écris une formule.';
      return !r.err;
    }
    const attend = s => s[0] === '=' && /[=+\-*/(:;]$/.test(s.trim());
    $('#tb-budget').addEventListener('click', ev => {
      const b = ev.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset; let focus = '';
      if (d.a) {
        focus = `[data-a="${d.a}"]`;
        if (e.ed !== null && attend(e.ed)) e.ed += d.a;
        else if (e.ed !== null && e.ed[0] === '=' && /[=+\-*/(:;][A-D][1-6]$/i.test(e.ed) && d.a !== e.sel) e.ed = e.ed.slice(0, -2) + d.a; /* on s'est trompé de cellule : on la remplace */
        else { valider(); e.sel = d.a; }
      } else if (d.t) {
        mot = ''; focus = `[data-t="${d.t}"]`;
        if (e.ed === null) e.ed = d.t === '=' ? '' : (e.c[e.sel] || '');
        if (d.t === '=' && e.ed) e.ed = '';
        if (d.t === 'SOMME' && !e.ed) e.ed = '=';
        e.ed += d.t === 'SOMME' ? 'SOMME(' : d.t;
      } else if ('eff' in d) { focus = '[data-eff]'; if (e.ed === null) e.ed = e.c[e.sel] || ''; e.ed = /SOMME\($/.test(e.ed) ? e.ed.slice(0, -6) : e.ed.replace(/([A-D][1-6]|.)$/, ''); }
      else if ('v' in d) { valider(); focus = `[data-a="${e.sel}"]`; }
      else if ('bas' in d) {
        const l0 = +e.sel[1]; mot = ''; focus = `[data-a="${e.sel}"]`;
        for (let l = l0 + 1; l <= 5; l++) e.c['D' + l] = e.c[e.sel].replace(/([A-D])([1-6])/gi, (_, c, n) => c.toUpperCase() + (+n + l - l0));
        mot = `<strong>Regarde D${l0 + 1} :</strong> le tableur a écrit ${esc(e.c['D' + (l0 + 1)])}. Il a changé les numéros de ligne tout seul.`;
      } else if ('tbRaz' in d) { e = neuf(); mot = ''; } else return;
      voir(); const f = focus && z.querySelector(focus); if (f) f.focus({ preventScroll: true });
    });
    z.addEventListener('input', ev => { if (ev.target.id !== 'tb-saisie') return; e.ed = ev.target.value; z.querySelector('[data-v]').disabled = false; const c = z.querySelector('td.sel button'); if (c) c.textContent = e.ed; });
    z.addEventListener('keydown', ev => { if (ev.target.id === 'tb-saisie' && ev.key === 'Enter') { ev.preventDefault(); valider(); voir(); } });
    voir();
  })();

  /* ---------- 3. Le graphique ---------- */
  (function () {
    const z = $('#tb-graphe'), K = 'fn-tb-graphe', NOMS = ['À pied', 'Bus', 'Voiture', 'Vélo'], neuf = () => ({ v: [6, 9, 5, 2], g: 'colonnes' });
    let e = lire(K, neuf());
    const DIT = { colonnes: 'Bon choix : on compare les hauteurs d’un seul coup d’œil.', secteurs: 'Bon choix aussi : on voit la part de chacun dans la classe.', courbe: 'Mauvais choix ici ! Une courbe montre une évolution dans le temps. Or, entre « Bus » et « Voiture », rien n’évolue.' };
    function dessin() {
      const max = Math.max(...e.v, 1), tot = e.v.reduce((a, b) => a + b, 0);
      if (!tot) return '<p class="tb-vide">Ajoute au moins une réponse.</p>';
      const etiq = `<div class="tb-noms">${NOMS.map(n => `<span>${n}</span>`).join('')}</div>`;
      if (e.g === 'colonnes') return `<div class="tb-cols">${e.v.map(v => `<div><b>${v}</b><i style="height:${v / max * 100}%"></i></div>`).join('')}</div>${etiq}`;
      if (e.g === 'courbe') return `<div class="tb-courbe"><svg viewBox="0 0 400 200" preserveAspectRatio="none" aria-hidden="true"><polyline points="${e.v.map((v, i) => `${50 + i * 100},${190 - v / max * 170}`).join(' ')}"/></svg></div>${etiq}`;
      let a = 0; const pt = x => { const r = (x - .25) * 2 * Math.PI; return `${100 + 96 * Math.cos(r)} ${100 + 96 * Math.sin(r)}`; };
      return `<div class="tb-sect"><svg viewBox="0 0 200 200" aria-hidden="true">${e.v.map((v, i) => { const d = a, f = a += v / tot; return !v ? '' : v === tot ? `<circle class="s${i}" cx="100" cy="100" r="96"/>` : `<path class="s${i}" d="M100 100L${pt(d)}A96 96 0 ${f - d > .5 ? 1 : 0} 1 ${pt(f)}Z"/>`; }).join('')}</svg><ul>${e.v.map((v, i) => `<li><i class="s${i}"></i>${NOMS[i]}<b>${Math.round(v / tot * 100)} %</b></li>`).join('')}</ul></div>`;
    }
    function voir() {
      z.innerHTML = `<div class="tb-duo"><table class="tb-donnees"><thead><tr><th scope="col">Transport</th><th scope="col">Élèves</th></tr></thead><tbody>${NOMS.map((n, i) => `<tr><th scope="row">${n}</th><td><button type="button" data-m="${i}" aria-label="${n} : un de moins"${e.v[i] ? '' : ' disabled'}>−</button><b>${e.v[i]}</b><button type="button" data-p="${i}" aria-label="${n} : un de plus"${e.v[i] < 20 ? '' : ' disabled'}>+</button></td></tr>`).join('')}</tbody></table>`
        + `<div class="tb-vue"><div class="tb-choix" role="group" aria-label="Type de graphique">${[['colonnes', 'Colonnes'], ['secteurs', 'Secteurs'], ['courbe', 'Courbe']].map(([k, t]) => `<button type="button" data-g="${k}" aria-pressed="${e.g === k}">${t}</button>`).join('')}</div><div class="tb-dessin" role="img" aria-label="Graphique : ${NOMS.map((n, i) => n + ' ' + e.v[i]).join(', ')}">${dessin()}</div></div></div><p class="cx-retour ${e.g === 'courbe' ? 'ko' : 'ok'}" role="status">${DIT[e.g]}</p>`;
      ecrire(K, e);
    }
    $('#tb-graph').addEventListener('click', ev => {
      const b = ev.target.closest('button'); if (!b) return; const d = b.dataset; let f = '';
      if (d.m) { e.v[d.m] = Math.max(0, e.v[d.m] - 1); f = `[data-m="${d.m}"]`; } else if (d.p) { e.v[d.p] = Math.min(20, e.v[d.p] + 1); f = `[data-p="${d.p}"]`; } else if (d.g) { e.g = d.g; f = `[data-g="${d.g}"]`; } else if ('tbRaz' in d) e = neuf(); else return;
      voir(); const x = f && z.querySelector(f); if (x) x.focus({ preventScroll: true });
    });
    voir();
  })();
})();
