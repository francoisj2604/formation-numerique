/* Blocs MakeCode : <mk-blocs> dessine un programme comme dans l'éditeur (encoches, languettes, mâchoires).
   Le contenu est du texte, une ligne par bloc, deux espaces par niveau ; une ligne vide sépare deux programmes :
     toujours
       montrer l’icône ♥
       pause (ms) 500
   « ~ » devant une ligne = bloc grisé (pas emboîté). MkBlocs.html(lignes) sert aux exercices : lignes = [{ t, n, type, ligne }]. */
(function () {
  'use strict';
  if (!window.customElements || customElements.get('mk-blocs')) return;
  /* Couleurs des catégories de MakeCode, un peu foncées pour que le texte blanc reste lisible */
  const C = { base: '#2371dc', entree: '#c100c1', boucle: '#0b7f0b', logique: '#007a7c', variable: '#d3123a', musique: '#d0291b', led: '#5c2d91', radio: '#d10081', broche: '#b22222', gris: '#73737b' };
  const TYPES = { ev: 'base', ac: 'base', lo: 'boucle', si: 'logique', va: 'variable' };
  const LED = {
    '♥': '.#.#.##########.###...#..', '♡': '......#.#..###...#.......', '☺': '......#.#......#...#.###.', '☹': '......#.#.......###.#...#',
    '😮': '.#.#........#...#.#...#..', '✓': '.........#...#.#.#...#...', '☀': '#.#.#.###.#####.###.#.#.#', '❄': '..#..#.#.#.###.#.#.#..#..'
  };
  const DIT = { '♥': 'cœur', '♡': 'petit cœur', '☺': 'visage content', '☹': 'visage triste', '😮': 'visage surpris', '✓': 'coche', '☀': 'soleil', '❄': 'flocon' };
  const esc = s => String(s).replace(/&(?!\w+;)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const brut = s => String(s).replace(/<[^>]+>/g, '').replace(/&gt;/g, '>').replace(/&lt;/g, '<').replace(/&amp;/g, '&');
  const grille = (k, c) => `<span class="mk-led ${c}" role="img" aria-label="${DIT[k]}">${[...LED[k]].map(x => `<i${x === '#' ? ' class="on"' : ''}></i>`).join('')}</span>`;
  const FL = '<b class="mk-fl" aria-hidden="true"></b>';
  const choix = t => `<span class="mk-choix">${t}${FL}</span>`, val = t => `<span class="mk-val">${t}</span>`;
  const rond = (t, c) => `<span class="mk-rond" style="--c:${C[c]}">${t}</span>`;

  function type(t) {
    if (/^(lorsque|quand)/.test(t)) return 'entree';
    if (/^(répéter|tant que|pour )/.test(t)) return 'boucle';
    if (/^(si |sinon)/.test(t)) return 'logique';
    if (/^(définir|modifier)/.test(t)) return 'variable';
    if (/^jouer/.test(t)) return 'musique';
    if (/^(allumer|éteindre)/.test(t)) return 'led';
    if (/^(envoyer|régler groupe)/.test(t)) return 'radio';
    if (/^écrire sur la broche/.test(t)) return 'broche';
    return 'base';
  }
  const chapeau = t => /^(au démarrage|toujours|lorsque|quand)/.test(t), machoire = t => chapeau(t) || /^(répéter|tant que|pour |si )/.test(t);
  /* Une valeur : nombre, variable ou capteur */
  const valeur = t => /^[-−]?\d+$/.test(t) ? val(t) : rond(esc(t), /température|intensité|accélération|boussole|niveau sonore/.test(t) ? 'entree' : 'variable');
  function dedans(t) {
    let m;
    if (/___/.test(t)) return esc(t);
    if ((m = t.match(/^(montrer l’icône) (\S+)$/)) && LED[m[2]]) return m[1] + ' <span class="mk-choix">' + grille(m[2], 'petit') + FL + '</span>';
    if ((m = t.match(/^(montrer LEDs) (\S+)$/)) && LED[m[2]]) return `<span class="mk-haut">${m[1]}${grille(m[2], 'grand')}</span>`;
    if (m = t.match(/^(afficher texte) "(.*)"$/)) return `${m[1]} ${val('"' + esc(m[2]) + '"')}`;
    if (m = t.match(/^(montrer nombre) (.+)$/)) return `${m[1]} ${valeur(m[2])}`;
    if (m = t.match(/^(pause \(ms\)) (\d+)$/)) return `${m[1]} ${val(m[2] + FL)}`;
    if (m = t.match(/^(lorsque le bouton|lorsque le) (A\+B|A|B|logo) (est .*)$/)) return `${m[1]} ${choix(m[2])} ${esc(m[3])}`;
    if (m = t.match(/^(lorsque) (secouer|chute libre)$/)) return `${m[1]} ${choix(m[2])}`;
    if (m = t.match(/^(répéter) (\d+) (fois)$/)) return `${m[1]} ${val(m[2])} ${m[3]}`;
    if (m = t.match(/^(définir|modifier) (\S+) (à|de) (.+)$/)) return `${m[1]} ${choix(esc(m[2]))} ${m[3]} ${valeur(m[4])}`;
    if (m = t.match(/^(jouer la mélodie) (.+)$/)) return `${m[1]} ${choix(esc(m[2]))}`;
    if (m = t.match(/^si (.+?) ([<>=]) (.+) alors$/)) return `si <span class="mk-hexa">${valeur(m[1])} ${choix(esc(m[2]))} ${valeur(m[3])}</span> alors`;
    if (m = t.match(/^si le bouton (A|B) est pressé alors$/)) return `si <span class="mk-hexa" style="--c:${C.entree}">le bouton ${choix(m[1])} est pressé</span> alors`;
    return esc(t);
  }
  const defaut = (x, c, a) => `<span class="${c}" ${a}>${dedans(x.t)}</span>`;

  /* lignes → éléments à plat : chaque bloc, puis « creux » (mâchoire vide) et « pied » (fin de mâchoire) */
  function html(L) {
    const seul = L.length === 1 && brut(L[0].t || '');
    if (/^(température|niveau)/.test(seul)) return `<span class="mk-seul">${rond(esc(seul), 'entree')}</span>`;   // une valeur : bloc arrondi, à glisser dans un autre
    let o = '', n = 0; const pile = [];
    const fermer = niv => { while (pile.length && pile[pile.length - 1].n >= niv) { const p = pile.pop(); if (p.vide) o += `<i class="mk-creux" style="--n:${p.n + 1}"></i>`; o += `<i class="mk-pied" style="--n:${p.n}" data-de="${p.i}"></i>`; } };
    L.forEach(x => {
      if (!x.t) { fermer(0); o += '<i class="mk-saut"></i>'; return; }
      const t = brut(x.t), suite = /^sinon/.test(t) && pile.length, h = pile[pile.length - 1];
      if (suite) { fermer(x.n + 1); const p = pile[pile.length - 1]; if (p && p.vide) o += `<i class="mk-creux" style="--n:${p.n + 1}"></i>`; if (p) p.vide = true; }
      else { fermer(x.n); if (!x.n && n && chapeau(t) && !/mk-saut"><\/i>$/.test(o)) o += '<i class="mk-saut"></i>'; }
      const d = pile[pile.length - 1]; if (d && !suite) d.vide = false;
      const c = x.gris ? 'gris' : x.type && /^___/.test(t) ? TYPES[x.type] || x.type : type(t), i = n++;
      const a = `style="--n:${x.n}" data-mk="${i}" data-c="${c}"${machoire(t) ? ' data-m' : ''}${chapeau(t) ? ' data-h' : ''}${suite && d ? ` data-suite="${d.i}"` : ''}`;
      o += (x.ligne || defaut)(x, 'mk-l', a);
      if (machoire(t)) pile.push({ n: x.n, i, vide: true });
    });
    fermer(0); return o;
  }
  const lire = s => s.replace(/^\s*\n|\s+$/g, '').split('\n').map(l => { const e = l.match(/^ */)[0].length, t = l.trim(); return { t: t.replace(/^~/, ''), n: e >> 1, gris: t[0] === '~' }; });

  /* Contours, mesurés sur les lignes affichées */
  const R = 4, E = 14, B = 20;   // arrondi ; début de l'encoche ; épaisseur du bras
  const enc = 'l4 0 l6 6 l10 0 l6 -6', enc2 = 'l-6 6 l-10 0 l-6 -6 l-4 0';   // 26 px de large, aller et retour
  const coin = (x, y) => `q${x[0]} ${x[1]} ${y[0]} ${y[1]}`;
  function dessiner(z) {
    const q = z.getBoundingClientRect(); if (!q.width) return;
    const r = e => { const b = e.getBoundingClientRect(); return { x: b.left - q.left, y: b.top - q.top, w: b.width, h: b.height }; };
    const E1 = [...z.children], L = E1.filter(e => e.dataset.mk); let o = '', sel = '';
    L.forEach(e => {
      if (e.dataset.suite) return;
      const a = r(e), k = C[e.dataset.c] || C.base, haut = 'h' in e.dataset;
      const S = [a]; let pied = null;
      if ('m' in e.dataset) { L.filter(f => f.dataset.suite === e.dataset.mk).forEach(f => S.push(r(f))); pied = E1.find(f => f.dataset.de === e.dataset.mk); S.push(r(pied)); }
      const W = Math.round(Math.max(...S.slice(0, pied ? -1 : 1).map(s => s.w))), x = Math.round(a.x) + .5, g = v => Math.round(v) + .5;
      let d = `M${x} ${g(a.y) + R}` + coin([0, -R], [R, -R]) + (haut ? '' : `H${x + E}${enc}`) + `H${x + W - R}` + coin([R, 0], [R, R]);
      S.forEach((s, i) => {
        if (i) d += `H${x + W - R}` + coin([R, 0], [R, R]);
        d += `V${g(s.y + s.h) - R}` + coin([0, R], [-R, R]);
        if (i < S.length - 1) {
          const c = x + B;   // mâchoire : languette au plafond, encoche au sol
          d += `H${c + E + 26}${enc2}H${c + R}` + coin([-R, 0], [-R, R]) + `V${g(S[i + 1].y) - R}` + coin([0, R], [R, R]) + `H${c + E}${enc}`;
        }
      });
      d += (haut ? '' : `H${x + E + 26}${enc2}`) + `H${x + R}` + coin([-R, 0], [-R, -R]) + 'Z';
      o += `<path d="${d}" fill="${k}"/>`;
      if (e.getAttribute('aria-pressed') === 'true') sel += `<path class="mk-sel" d="${d}"/>`;
    });
    L.filter(e => e.dataset.suite && e.getAttribute('aria-pressed') === 'true').forEach(e => { const a = r(e); sel += `<rect class="mk-sel" x="${a.x + 2}" y="${a.y + 2}" width="${a.w - 4}" height="${a.h - 4}" rx="4"/>`; });
    let s = z.querySelector(':scope > svg'); if (!s) { s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('aria-hidden', 'true'); z.prepend(s); }
    s.innerHTML = o + sel;
  }
  customElements.define('mk-blocs', class extends HTMLElement {
    connectedCallback() {
      if (!this.querySelector('.mk-l, .mk-seul')) this.innerHTML = html(lire(this.textContent));
      this.classList.add('pret');
      this.ro = new ResizeObserver(() => dessiner(this)); this.ro.observe(this); this.querySelectorAll('.mk-l').forEach(e => this.ro.observe(e));
      dessiner(this);
    }
    disconnectedCallback() { if (this.ro) this.ro.disconnect(); }
  });
  window.MkBlocs = { html: L => `<mk-blocs>${html(L)}</mk-blocs>`, dedans, bloc: (t, ty) => `<mk-blocs>${html([{ t, n: 0, type: ty }])}</mk-blocs>` };
})();
