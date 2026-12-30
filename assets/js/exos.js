/* Exercices interactifs communs (.ex) — tri / QCM, remise en ordre, grille.
   Les données sont dans <script type="application/json" class="ex-data"> ; les réponses
   sont gardées dans localStorage (clé fn-ex-<id>) avec un bouton « Réinitialiser ». */
(function () {
  const lire = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  const ecrire = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const oter = k => { try { localStorage.removeItem(k); } catch (e) {} };
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const OK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
  const KO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';

  /* Mélange stable (le même à chaque visite) pour les exercices de remise en ordre */
  function melange(n, graine) {
    const idx = [...Array(n).keys()]; let s = 0;
    for (const c of graine) s = (s * 31 + c.charCodeAt(0)) >>> 0;
    const alea = () => (s = (s * 1103515245 + 12345) >>> 0) / 4294967296;
    do { for (let i = n - 1; i > 0; i--) { const j = Math.floor(alea() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; } }
    while (n > 1 && idx.every((v, i) => v === i));
    return idx;
  }

  const signal = () => document.dispatchEvent(new Event('fn-ex-maj'));
  function score(ex, bons, faits, total, fin) {
    const p = ex.querySelector('.ex-score');
    if (!faits || Formats.epreuve(ex.dataset.ex) || ex.querySelector('.fq-tete')) { p.textContent = ''; return; }
    p.innerHTML = faits < total ? `<strong>${bons}</strong> bonne${bons > 1 ? 's' : ''} réponse${bons > 1 ? 's' : ''} sur ${faits}. Continue !`
      : `Score : <strong>${bons} / ${total}</strong>${bons === total ? (fin ? ' · ' + fin : ' · Bravo !') : ' · Relis les explications. Tes erreurs t’attendent aussi dans ton passeport.'}`;
  }

  /* --- Choix : une question à la fois, dans le format d.f (voir jeux.js) ---
     Réponses gardées : { numéro de la question : numéro de la réponse } ; -1 = faux sans choix précis */
  const titreDe = ex => ex.querySelector('h3').textContent;
  function choix(ex, d, cle) {
    let rep = lire(cle) || {};
    const id = ex.dataset.ex, fig = ex.querySelector('.ex-figure'), n = d.items.length;
    const maj = () => {
      const f = d.items.filter((it, i) => rep[i] != null).length, b = d.items.filter((it, i) => rep[i] === it.c).length;
      score(ex, b, f, n, d.fin); if (f < n) ex.classList.remove('fini');
    };
    const vider = () => { rep = {}; oter(cle); Melange.neuf(id); maj(); };
    const jeu = Formats.jouer(ex.querySelector('.ex-corps'), {
      id, f: d.f, items: d.items, cats: d.cats, parfait: d.fin, passeport: true, rep: () => rep,
      choisir(i, j) {
        rep[i] = j; ecrire(cle, rep); maj(); signal();
      },
      noter(i, j) {
        const it = d.items[i];
        window.Revoir && Revoir.noter(ex, id, i, { x: titreDe(ex), t: (fig ? fig.outerHTML : '') + it.t.replace('___', '…'), o: it.o || d.cats, c: it.c, e: it.e }, j);
      },
      fin() { ex.classList.add('fini'); }, refaire() { vider(); signal(); }
    });
    maj();
    return () => { vider(); jeu.neuf(); };
  }

  /* --- Ordre : remettre des étiquettes dans le bon ordre avec ↑ ↓ --- */
  function ordre(ex, d, cle) {
    const n = d.items.length, E = Formats.epreuve(ex.dataset.ex);
    let etat = lire(cle) || { o: melange(n, cle), v: false };
    const ul = el('ol', 'ex-ordre');
    const info = el('div', E ? 'fq' : 'ex-expl ex-ordre-expl');
    const verif = el('button', 'btn ex-verif', E ? 'Terminer' : 'Vérifier'); verif.type = 'button';
    ex.querySelector('.ex-corps').append(ul, el('p', 'ex-actions'), info);
    ex.querySelector('.ex-actions').append(verif);
    function deplacer(pos, sens) {
      const q = pos + sens; if (q < 0 || q >= n) return;
      [etat.o[pos], etat.o[q]] = [etat.o[q], etat.o[pos]]; etat.v = false; ecrire(cle, etat); dessiner(pos + sens, sens);
    }
    function dessiner(focus, sens) {
      ul.innerHTML = '';
      if (E) { /* épreuve : les points et le bilan, sans montrer ce qui est mal placé */
        ex.classList.toggle('fini', etat.v); ul.hidden = verif.hidden = etat.v;
        info.innerHTML = etat.v ? Formats.resultat(ex.dataset.ex, p => etat.o[p] === p, d.items, d.fin) : '';
        if (etat.v) return;
      }
      etat.o.forEach((k, pos) => {
        const it = d.items[k], li = el('li', 'ex-ligne');
        if (etat.v) li.classList.add(k === pos ? 'juste' : 'faux');
        li.append(el('span', 'ex-num', String(pos + 1)), el('span', 'ex-txt', it.t + (etat.v && k === pos && it.e ? `<small>${it.e}</small>` : '')));
        const fl = el('span', 'ex-fl');
        [['↑', -1, 'Monter'], ['↓', 1, 'Descendre']].forEach(([s, dir, lab]) => {
          const b = el('button', 'ex-o ex-fleche', s); b.type = 'button'; b.setAttribute('aria-label', `${lab} : ${it.t.replace(/<[^>]+>/g, '')}`);
          b.disabled = (dir < 0 && pos === 0) || (dir > 0 && pos === n - 1);
          b.addEventListener('click', () => deplacer(pos, dir));
          fl.append(b);
        });
        li.append(fl); ul.append(li);
      });
      if (focus != null) { const b = ul.children[focus] && ul.children[focus].querySelectorAll('.ex-fleche')[sens < 0 ? 0 : 1]; (b && !b.disabled ? b : ul.children[focus].querySelector('.ex-fleche:not(:disabled)'))?.focus(); }
      const bons = etat.o.filter((k, p) => k === p).length;
      if (etat.v) { score(ex, bons, n, n, d.fin); info.innerHTML = bons === n ? `<b class="ok">${OK}Tout est dans l’ordre !</b> ${d.e || ''}` : `<b class="ko">${KO}${n - bons} étiquette${n - bons > 1 ? 's sont mal placées' : ' est mal placée'}.</b> Déplace les lignes rouges et vérifie à nouveau.`; }
      else { score(ex, 0, 0, n); info.innerHTML = ''; }
    }
    verif.addEventListener('click', () => { etat.v = true; if (E) Formats.terminer(ex.dataset.ex, etat.o.filter((k, p) => k === p).length, n); if (etat.p == null) etat.p = etat.o.filter((k, p) => k === p).length; ecrire(cle, etat); window.Revoir && Revoir.refaire(ex, ex.dataset.ex, ex.querySelector('h3').textContent, etat.o.some((k, p) => k !== p)); dessiner(); signal(); });
    const neuf = () => { etat = { o: melange(n, cle + Math.random()), v: false }; oter(cle); dessiner(); };
    info.addEventListener('click', e => { if (e.target.closest('[data-fq="refaire"]') && !Formats.reste(ex.dataset.ex)) { neuf(); signal(); } });
    dessiner();
    return neuf;
  }

  /* --- Grille : une ligne à la fois, cocher tout ce qui s'applique. c = cases, r = lignes faites (1 juste, 0 faux), v = terminé --- */
  function grille(ex, d, cle) {
    let etat = lire(cle) || { c: {}, v: false };
    const id = ex.dataset.ex, n = d.rows.length, juste = i => +d.rows[i].v.every((v, j) => !!v === !!etat.c[i + ':' + j]);
    const rep = () => etat.v ? Object.fromEntries(d.rows.map((r, i) => [i, juste(i)])) : etat.r || {};
    const maj = () => { const r = Object.values(rep()); score(ex, r.filter(x => x).length, r.length, n, d.fin); if (r.length < n) ex.classList.remove('fini'); };
    const vider = () => { etat = { c: {}, v: false }; oter(cle); Melange.neuf(id); maj(); };
    const jeu = Formats.jouer(ex.querySelector('.ex-corps'), {
      id, f: 'cocher', cols: d.cols, items: d.rows.map(r => ({ t: r.t, v: r.v, c: 1, e: r.e })), parfait: d.fin, passeport: true, rep,
      choisir(i, j, coches) {
        d.cols.forEach((c, k) => { etat.c[i + ':' + k] = !!coches[k]; });
        etat.r = { ...etat.r, [i]: j }; etat.v = Object.keys(etat.r).length === n; ecrire(cle, etat);
        if (etat.v) window.Revoir && Revoir.refaire(ex, id, titreDe(ex), Object.values(etat.r).some(x => !x));
        maj(); signal();
      },
      fin() { ex.classList.add('fini'); }, refaire() { vider(); signal(); }
    });
    maj();
    return () => { vider(); jeu.neuf(); };
  }

  /* --- Auto-évaluation « Je suis capable de… » : pas de bonne réponse, un bilan --- */
  function auto(ex, d, cle) {
    let rep = lire(cle) || {};
    const niv = d.niveaux || ['Pas encore', 'Presque', 'Oui !'];
    const ul = el('ol', 'ex-items ex-auto');
    d.items.forEach((t, i) => {
      const li = el('li', 'ex-item'); li.append(el('div', 'ex-q', t));
      const zone = el('div', 'ex-opts');
      niv.forEach((n, j) => {
        const b = el('button', 'ex-o niv' + j, n); b.type = 'button';
        b.addEventListener('click', () => { rep[i] = rep[i] === j ? undefined : j; ecrire(cle, rep); maj(); });
        zone.append(b);
      });
      li.append(zone); ul.append(li);
    });
    ex.querySelector('.ex-corps').append(ul);
    function maj() {
      const c = [0, 0, 0]; let faits = 0;
      d.items.forEach((t, i) => {
        ul.children[i].querySelectorAll('.ex-o').forEach((b, j) => b.setAttribute('aria-pressed', String(rep[i] === j)));
        if (rep[i] != null) { faits++; c[rep[i]]++; }
      });
      const p = ex.querySelector('.ex-score');
      p.innerHTML = !faits ? '' : `<strong>${c[2]}</strong> « ${niv[2]} » · ${c[1]} « ${niv[1]} » · ${c[0]} « ${niv[0]} »` + (faits === d.items.length ? ` · ${c[2] === faits ? 'Tu maîtrises tout ! Fais une capture pour ton portfolio.' : 'Refais les manipulations « ' + niv[0] + ' » et « ' + niv[1] + ' », puis reviens.'}` : '');
    }
    maj();
    return () => { rep = {}; oter(cle); maj(); };
  }

  const TYPES = { choix, ordre, grille, auto };
  document.querySelectorAll('.ex[data-ex]').forEach(ex => {
    const d = JSON.parse(ex.querySelector('.ex-data').textContent);
    const cle = 'fn-ex-' + ex.dataset.ex;
    const raz = TYPES[ex.dataset.type](ex, d, cle);
    const b = ex.querySelector('.ex-raz');
    if (b) b.addEventListener('click', () => { if (Formats.reste(ex.dataset.ex)) return; if (confirm('Effacer tes réponses à cet exercice ?')) { raz(); signal(); } });
  });
})();
