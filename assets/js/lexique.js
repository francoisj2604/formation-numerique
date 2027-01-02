/* Mon lexique numérique – affichage, recherche, filtres et suivi « je maîtrise ».
   Les mots se trouvent dans lexique-data.js. */
(function () {
  'use strict';
  const app = document.getElementById('lx-app');
  if (!app || !window.LX_MOTS) return;
  const MOTS = window.LX_MOTS, TH = window.LX_THEMES, CAT = window.LX_CATEGORIES, SEQ = window.LX_SEQUENCES, CON = window.LX_CONCEPTS || [];
  const ICONS = {"brain": "<path d=\"M12 18V5\"/><path d=\"M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4\"/><path d=\"M17.707 6.294A3 3 0 1 0 12 5a3 3 0 1 0-5.707 1.294\"/><path d=\"M17.996 5.125a4 4 0 0 1 2.526 5.77\"/><path d=\"M18 18a4 4 0 0 0 2-7.465\"/><path d=\"M19.967 17.482a4 4 0 1 1-7.967.517 4 4 0 1 1-7.967-.517\"/><path d=\"M6 18a4 4 0 0 1-2-7.465\"/><path d=\"M6.004 5.125a4 4 0 0 0-2.526 5.77\"/>", "branch": "<line x1=\"6\" x2=\"6\" y1=\"3\" y2=\"15\"/><circle cx=\"18\" cy=\"6\" r=\"3\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><path d=\"M18 9a9 9 0 0 1-9 9\"/>", "search": "<circle cx=\"11\" cy=\"11\" r=\"8\"/><path d=\"m21 21-4.3-4.3\"/>", "clapper": "<path d=\"M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z\"/><path d=\"m6.2 5.3 3.1 3.9\"/><path d=\"m12.4 3.4 3.1 4\"/><path d=\"M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z\"/>", "mail": "<rect width=\"20\" height=\"16\" x=\"2\" y=\"4\" rx=\"2\"/><path d=\"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7\"/>", "hdd": "<line x1=\"22\" x2=\"2\" y1=\"12\" y2=\"12\"/><path d=\"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z\"/><line x1=\"6\" x2=\"6.01\" y1=\"16\" y2=\"16\"/><line x1=\"10\" x2=\"10.01\" y1=\"16\" y2=\"16\"/>", "user": "<path d=\"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2\"/><circle cx=\"12\" cy=\"7\" r=\"4\"/>", "lock": "<rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\"/><path d=\"M7 11V7a5 5 0 0 1 10 0v4\"/>", "ok": "<path d=\"M20 6 9 17l-5-5\"/>", "cards": "<rect width=\"14\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\"/><path d=\"M17 6.5 20 7.5a2 2 0 0 1 1.3 2.5L18 20\"/>", "eyeoff": "<path d=\"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49\"/><path d=\"M14.084 14.158a3 3 0 0 1-4.242-4.242\"/><path d=\"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143\"/><path d=\"m2 2 20 20\"/>", "x": "<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>", "redo": "<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"/><path d=\"M3 3v5h5\"/>", "file": "<path d=\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\"/><path d=\"M14 2v4a2 2 0 0 0 2 2h4\"/><path d=\"M12 18v-6\"/><path d=\"m9 15 3 3 3-3\"/>", "pin": "<path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/>"};
  const ic = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k] || ''}</svg>`;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const norm = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’]/g, "'");
  const slug = s => norm(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const tri = (a, b) => a.m.localeCompare(b.m, 'fr', { sensitivity: 'base' });

  const REF = new Set(window.LX_REFERENTIEL || []);   /* mots cités par le référentiel de 1re */
  MOTS.forEach(w => {
    w.ess = REF.has(w.m);
    w.id = 'mot-' + slug(w.m);
    w.cat = (TH[w.th] || {}).cat;
    w.key = norm([w.m, w.v || '', w.d, w.ex || ''].join(' '));
  });
  MOTS.sort(tri);
  const parId = Object.fromEntries(MOTS.map(w => [w.id, w]));
  const parNom = m => MOTS.find(w => norm(w.m) === norm(m));

  /* Mémoire : mots maîtrisés, mode révision et classement (gardés sur l'iPad) */
  const KEY = 'fn-lexique';
  const st = { vue: 'cat', revision: false, flashNon: true, ok: [], q: '', s: '', cat: '', th: '', con: '', ess: false };
  try { const m = JSON.parse(localStorage.getItem(KEY) || '{}'); ['vue', 'revision', 'flashNon', 'ok'].forEach(k => { if (k in m) st[k] = m[k]; }); } catch (e) {}
  let ouverts = { cat: '', th: '', az: 'A' };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify({ vue: st.vue, revision: st.revision, flashNon: st.flashNon, ok: st.ok })); } catch (e) {} };
  const prm = new URLSearchParams(location.search);
  const ANC_S = { 1: 'ia', 2: 'info', 3: 'crea', 4: 'crea', 5: 'comm', 6: 'secu' };
  if (CAT[prm.get('u')]) st.cat = prm.get('u'); else if (ANC_S[prm.get('s')]) st.cat = ANC_S[prm.get('s')];
  if (st.vue === 'seq') st.vue = 'cat';
  const UN = window.LX_UNITES || {};
  if (TH[prm.get('th')]) st.th = prm.get('th');
  if (prm.has('essentiels')) st.ess = true;
  const ETOILE = '<svg class="lx-etoile" viewBox="0 0 24 24" aria-hidden="true"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/></svg>';

  /* ---------- Outils ---------- */
  const opt = (o, v) => Object.entries(o).map(([k, t]) => `<option value="${k}">${esc(v ? v(k, t) : t)}</option>`).join('');
  const VUES = { cat: 'Par unité', th: 'Par thème', az: 'De A à Z' };
  app.innerHTML = `
    <div class="lx-outils">
      <label class="lx-q">Rechercher un mot<input type="search" data-f="q" placeholder="ex. cookie, boucle, pièce jointe…" autocomplete="off" autocapitalize="none" spellcheck="false"></label>
      <label>Unité<select data-f="cat"><option value="">Toutes les unités</option>${opt(CAT)}</select></label>
      <label>Thème<select data-f="th"><option value="">Tous les thèmes</option>${opt(TH, (k, o) => o.t)}</select></label>
      <button type="button" class="lx-ess" data-ess aria-pressed="false">${ETOILE}Mots essentiels</button>
    </div>
    <div class="lx-barre">
      <div class="lx-vues" role="group" aria-label="Classer les mots">${Object.entries(VUES).map(([k, t]) => `<button type="button" data-vue="${k}">${t}</button>`).join('')}</div>
      <button type="button" class="btn ghost lx-pdf" data-pdf></button>
    </div>
    <div class="lx-reviser" aria-label="Comment réviser ?">
      <div class="lx-rev-bloc">
        <div class="lx-rev-tete"><span class="lx-rev-ic">${ic('eyeoff')}</span><div><h3>Mode révision</h3><p>Les définitions des cartes sont cachées.</p></div>
          <label class="lx-switch"><input type="checkbox" data-revision><span class="lx-glis" aria-hidden="true"></span><span class="sr">Activer le mode révision</span></label></div>
        <ol class="lx-rev-etapes"><li>Lis le mot.</li><li>Explique-le <strong>dans ta tête</strong> (ou à voix basse).</li><li><strong>Touche la carte</strong> pour voir la définition.</li><li>Tu avais juste ? Coche <span class="lx-mini-ok">${ic('ok')}</span> « je maîtrise ».</li></ol>
      </div>
      <div class="lx-rev-bloc">
        <div class="lx-rev-tete"><span class="lx-rev-ic">${ic('cards')}</span><div><h3>Flashcards</h3><p>Une carte à la fois : le mot d’un côté, la définition de l’autre.</p></div></div>
        <label class="lx-check"><input type="checkbox" data-flashnon> Seulement les mots que je ne maîtrise pas encore</label>
        <p class="lx-fc-info">Les flashcards utilisent les mots affichés (recherche, unité, thème, mots essentiels).</p>
        <p class="lx-fc-go"><button type="button" class="btn" data-flash="new"></button><button type="button" class="btn ghost" data-flash="reprendre" hidden></button></p>
      </div>
    </div>
    <div class="lx-etat">
      <p class="lx-compte" aria-live="polite"></p>
      <div class="lx-prog"><span class="lx-jauge"><i></i></span><span class="lx-prog-txt"></span><button type="button" class="lx-raz">Réinitialiser</button></div>
    </div>
    <div class="lx-actifs"></div>
    <div class="lx-res"></div>`;
  const $ = s => app.querySelector(s);
  const res = $('.lx-res');

  const carte = (w, avecId) => {
    const ok = st.ok.includes(w.id);
    /* Pages du site où le mot apparaît (index généré : lexique-index.js) */
    const ou = (window.LX_INDEX || {})[w.m] || [], PG = window.LX_PAGES || {};
    const lien = e => `<a class="lx-page" href="${e[0]}.html?lx=${encodeURIComponent(e[3])}${e[1] ? '&t=' + encodeURIComponent(e[1]) : ''}">${esc(PG[e[0]] || e[0])}<small>${e[2]}×</small></a>`;
    const page = ou.length
      ? `<details class="lx-ou"><summary>${ic('pin')}Sur le site : ${ou.length} page${ou.length > 1 ? 's' : ''}</summary><div class="lx-ou-l">${ou.map(lien).join('')}</div></details>`
      : w.p ? `<a class="lx-lien" href="${w.p.replace(/(#|$)/, '.html$1')}">Voir la page <span aria-hidden="true">→</span></a>` : '';
    const orig = w.o === 'p' ? '<span class="lx-badge prim" title="Mot déjà rencontré en primaire : à revoir">Vu en primaire</span>'
      : w.o === 'n' ? '<span class="lx-badge nouv" title="Nouveauté du programme 2026-2027">Nouveau</span>' : '';
    return `<article class="lx-mot c-${w.cat}${ok ? ' ok' : ''}"${avecId ? ` id="${w.id}"` : ''} data-id="${w.id}">
      <div class="lx-mot-tete"><h4>${esc(w.m)}${w.ess ? ETOILE + '<span class="sr"> (mot essentiel)</span>' : ''}</h4>
        <button type="button" class="lx-coche" data-ok="${w.id}" aria-pressed="${ok}" title="Je maîtrise ce mot">${ic('ok')}<span class="sr">Je maîtrise « ${esc(w.m)} »</span></button></div>
      <div class="lx-cache"><p class="lx-def">${esc(w.d)}</p>${w.ex ? `<p class="lx-ex"><b>Exemple :</b> ${esc(w.ex)}</p>` : ''}</div>
      <p class="lx-voir-def" aria-hidden="true">Touche pour voir la définition</p>
      <div class="lx-pied"><span class="lx-theme">${esc(TH[w.th].t)}</span>${orig}${ou.length ? '' : page}</div>${ou.length ? page : ''}
    </article>`;
  };

  const filtres = () => {
    const q = norm(st.q.trim());
    const con = CON.find(c => c.id === st.con);
    return MOTS.filter(w => (!q || w.key.includes(q)) && (!st.cat || w.cat === st.cat) && (!st.ess || w.ess)
      && (!st.th || w.th === st.th) && (!con || con.th.includes(w.th)));
  };

  function rendre() {
    const L = filtres();
    const vus = new Set();
    const grille = arr => `<div class="lx-grille">${arr.map(w => { const f = !vus.has(w.id); vus.add(w.id); return carte(w, f); }).join('')}</div>`;
    /* Une seule unité (ou un seul thème) ouverte à la fois ; une recherche courte montre tout de suite ses résultats */
    const cherche = !!(st.q.trim() || st.cat || st.th || st.con);
    const cleDe = w => st.vue === 'th' ? w.th : w.cat;
    const tout = cherche && (L.length <= 40 || new Set(L.map(cleDe)).size === 1);
    const groupe = (cle, titre, sous, arr, cls = '') => {
      if (!arr.length) return '';
      const ouvert = tout || ouverts[st.vue] === cle, su = arr.filter(w => st.ok.includes(w.id)).length;
      const nb = `<span class="lx-nb">${arr.length} mot${arr.length > 1 ? 's' : ''}</span>${su ? `<span class="lx-nb su">${ic('ok')}${su}<span class="sr"> maîtrisé${su > 1 ? 's' : ''}</span></span>` : ''}`;
      return `<section class="lx-groupe ${cls}${ouvert ? ' ouvert' : ''}"><h3>${tout ? titre + nb
        : `<button type="button" class="lx-g-btn" data-groupe="${cle}" aria-expanded="${ouvert}"><span class="lx-g-t">${titre}</span>${nb}<i class="lx-g-v" aria-hidden="true"></i></button>`}</h3>${ouvert ? (sous || '') + grille(arr) : ''}</section>`;
    };
    let html = '';
    if (st.vue === 'az') {
      const lettres = {};
      L.forEach(w => { const l = norm(w.m)[0].toUpperCase(); (lettres[l] = lettres[l] || []).push(w); });
      const K = Object.keys(lettres).sort();
      if (tout) html = K.map(l => groupe(l, l, '', lettres[l], 'lettre')).join('');
      else if (K.length) {
        const l = lettres[ouverts.az] ? ouverts.az : K[0];
        html = `<div class="lx-lettres" role="group" aria-label="Choisir une lettre">${K.map(x => `<button type="button" data-lettre="${x}" aria-pressed="${x === l}">${x}</button>`).join('')}</div>
          <section class="lx-groupe lettre ouvert"><h3>${l}<span class="lx-nb">${lettres[l].length} mot${lettres[l].length > 1 ? 's' : ''}</span></h3>${grille(lettres[l])}</section>`;
      }
    } else if (st.vue === 'th') {
      html = Object.entries(TH).map(([k, o]) => groupe(k, esc(o.t), `<p class="lx-g-cat c-${o.cat}">${esc(CAT[o.cat])}</p>`, L.filter(w => w.th === k), 'c-' + o.cat)).join('');
    } else {
      html = Object.entries(CAT).map(([k, t]) => groupe(k, esc(t), UN[k] ? `<p class="lx-g-lien"><a href="${UN[k]}.html">Ouvrir la page de l’unité <span aria-hidden="true">→</span></a></p>` : '', L.filter(w => w.cat === k), 'c-' + k)).join('');
    }
    res.innerHTML = html || `<div class="lx-vide"><p>Aucun mot ne correspond à ta recherche.</p><button type="button" class="btn ghost" data-tout>Tout afficher</button></div>`;
    res.classList.toggle('revision', st.revision);
    $('.lx-compte').innerHTML = `<b>${L.length}</b> mot${L.length > 1 ? 's' : ''} sur ${MOTS.length}`;
    const n = st.ok.filter(id => parId[id]).length;
    $('.lx-jauge i').style.width = (100 * n / MOTS.length) + '%';
    $('.lx-prog-txt').innerHTML = `Je maîtrise <b>${n}</b> / ${MOTS.length} mots`;
    $('.lx-raz').hidden = !n;
    app.querySelectorAll('[data-vue]').forEach(b => b.setAttribute('aria-pressed', b.dataset.vue === st.vue));
    const con = CON.find(c => c.id === st.con);
    $('.lx-actifs').innerHTML = con ? `<button type="button" class="lx-puce" data-concept="">Concept : ${esc(con.t)} <span aria-hidden="true">✕</span></button>` : st.ess ? `<p class="lx-ess-info">${ETOILE}<span>Les <b>mots essentiels</b> sont ceux du référentiel, le programme officiel de 1<sup>re</sup> année. Commence par eux.</span></p>` : '';
    $('[data-ess]').setAttribute('aria-pressed', st.ess);
    ['q', 'cat', 'th'].forEach(k => { const el = $(`[data-f="${k}"]`); if (el.value !== st[k]) el.value = st[k]; });
    $('[data-revision]').checked = st.revision;
    $('[data-flashnon]').checked = st.flashNon;
    const bp = $('[data-pdf]');
    bp.innerHTML = `${ic('file')}Exporter en PDF${st.revision ? ' · fiche à compléter' : ''} <small>(${L.length} mot${L.length > 1 ? 's' : ''})</small>`;
    bp.disabled = !L.length;
    const nf = paquet().length;
    const bNew = $('[data-flash="new"]');
    bNew.innerHTML = nf ? `${ic('cards')}Lancer les flashcards (${nf} mot${nf > 1 ? 's' : ''})` : 'Aucun mot à réviser ici';
    bNew.disabled = !nf;
    const sv = fcLire(), bRep = $('[data-flash="reprendre"]');
    bRep.hidden = !(sv && sv.reste.length);
    if (sv && sv.reste.length) bRep.textContent = `Reprendre ma série (${sv.reste.length} carte${sv.reste.length > 1 ? 's' : ''})`;
  }

  const lettre = w => norm(w.m)[0].toUpperCase();
  function toutAfficher() { st.q = ''; st.s = ''; st.cat = ''; st.th = ''; st.con = ''; st.ess = false; }
  function voir(id) {
    if (!res.querySelector('#' + CSS.escape(id))) {
      toutAfficher();
      const w = parId[id];
      if (w) ouverts = { cat: w.cat, th: w.th, az: lettre(w) };
      rendre();
    }
    const el = res.querySelector('#' + CSS.escape(id));
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash');
    el.classList.add('vu');
  }

  app.addEventListener('input', e => {
    const k = e.target.dataset.f;
    if (k) { st[k] = e.target.value; if (k !== 'q') st.con = ''; rendre(); }
  });
  app.addEventListener('change', e => {
    if (e.target.matches('[data-flashnon]')) { st.flashNon = e.target.checked; save(); rendre(); return; }
    if (e.target.matches('[data-revision]')) { st.revision = e.target.checked; res.querySelectorAll('.vu').forEach(x => x.classList.remove('vu')); save(); rendre(); }
  });
  document.addEventListener('click', e => {
    if (e.target.closest('[data-pdf]')) { exporterPdf(e.target.closest('[data-pdf]')); return; }
    const fb = e.target.closest('[data-flash]');
    if (fb && app.contains(fb)) { fcOuvrir(fb.dataset.flash === 'reprendre'); return; }
    const t = e.target.closest('[data-ess],[data-vue],[data-ok],[data-concept],[data-voir],[data-tout],[data-groupe],[data-lettre],.lx-raz,.lx-mot');
    if (!t) return;
    if ('ess' in t.dataset) { st.ess = !st.ess; st.con = ''; rendre(); return; }
    if (t.dataset.lettre) { ouverts.az = t.dataset.lettre; rendre(); res.querySelector(`[data-lettre="${ouverts.az}"]`).focus({ preventScroll: true }); }
    else if (t.dataset.groupe) {
      const k = t.dataset.groupe;
      ouverts[st.vue] = ouverts[st.vue] === k ? '' : k;
      rendre();
      const b = res.querySelector(`[data-groupe="${k}"]`), haut = document.getElementById('site-header');
      b.focus({ preventScroll: true });
      /* l'unité ouverte juste avant s'est refermée : on garde le titre touché à l'écran */
      const y = b.getBoundingClientRect().top, h = (haut ? haut.getBoundingClientRect().height : 0) + 70;
      if (y < h || y > innerHeight * .7) window.scrollTo({ top: y + window.scrollY - h - 10, behavior: 'instant' });
    }
    else if (t.dataset.vue) { st.vue = t.dataset.vue; save(); rendre(); }
    else if (t.dataset.ok) {
      const id = t.dataset.ok, i = st.ok.indexOf(id);
      if (i < 0) st.ok.push(id); else st.ok.splice(i, 1);
      save(); rendre();
    } else if ('concept' in t.dataset) {
      toutAfficher(); st.con = t.dataset.concept; rendre();
      if (st.con) app.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (t.dataset.voir) voir(t.dataset.voir);
    else if ('tout' in t.dataset) { toutAfficher(); rendre(); }
    else if (t.matches('.lx-raz')) {
      if (confirm('Effacer tous les mots que tu as cochés « je maîtrise » ?')) { st.ok = []; save(); rendre(); }
    } else if (t.matches('.lx-mot') && st.revision && !e.target.closest('a,button,details')) t.classList.toggle('vu');
  });

  /* ---------- Flashcards ----------
     Le paquet = les mots affichés (filtres), sans ceux déjà maîtrisés si l'option est cochée.
     « Je savais » coche le mot (je maîtrise) ; « À revoir » remet la carte plus loin dans le paquet.
     La série en cours est gardée sur l'iPad : on peut la reprendre plus tard. */
  const FKEY = 'fn-lexique-flash';
  const paquet = () => filtres().filter(w => !st.flashNon || !st.ok.includes(w.id));
  const fcLire = () => { try { const v = JSON.parse(localStorage.getItem(FKEY)); return v && Array.isArray(v.reste) ? v : null; } catch (e) { return null; } };
  const fcEcrire = v => { try { v ? localStorage.setItem(FKEY, JSON.stringify(v)) : localStorage.removeItem(FKEY); } catch (e) {} };
  const melange = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  let fc = null, dlg = null, avant = null;

  function fcOuvrir(reprendre) {
    const sv = fcLire();
    if (reprendre && sv) fc = sv;
    else fc = { reste: melange(paquet().map(w => w.id)), total: 0, sus: 0, revoir: 0 };
    fc.reste = fc.reste.filter(id => parId[id]);
    if (!fc.total) fc.total = fc.reste.length;
    if (!fc.reste.length) return;
    fcEcrire(fc);
    avant = document.activeElement;
    dlg = document.createElement('div');
    dlg.className = 'lx-fc';
    dlg.setAttribute('role', 'dialog');
    dlg.setAttribute('aria-modal', 'true');
    dlg.setAttribute('aria-label', 'Flashcards du lexique');
    document.body.appendChild(dlg);
    document.documentElement.classList.add('lx-fc-ouvert');
    dlg.addEventListener('click', fcClic);
    document.addEventListener('keydown', fcTouche);
    fcDessiner();
  }
  function fcFermer() {
    if (!dlg) return;
    dlg.remove(); dlg = null;
    document.documentElement.classList.remove('lx-fc-ouvert');
    document.removeEventListener('keydown', fcTouche);
    rendre();
    if (avant && avant.isConnected) avant.focus();
  }
  function fcDessiner(retourne) {
    const fait = fc.total - fc.reste.length;
    const barre = `<div class="lx-fc-haut"><p class="lx-fc-titre">${ic('cards')}Flashcards</p><p class="lx-fc-n">${Math.min(fait + 1, fc.total)} / ${fc.total}</p>
      <button type="button" class="lx-fc-x" data-fc="fermer" aria-label="Fermer les flashcards">${ic('x')}</button></div>
      <div class="lx-fc-jauge" aria-hidden="true"><i style="width:${100 * fait / fc.total}%"></i></div>`;
    if (!fc.reste.length) {
      fcEcrire(null);
      dlg.innerHTML = `<div class="lx-fc-boite">${barre}<div class="lx-fc-fin">
        <p class="lx-fc-bravo">Série terminée !</p>
        <p>Tu as revu <strong>${fc.total - fc.revoir}</strong> mot${fc.total - fc.revoir > 1 ? 's' : ''}.</p>
        <ul class="lx-fc-bilan"><li class="ok">${ic('ok')}<b>${fc.sus}</b> du premier coup</li><li class="arevoir">${ic('redo')}<b>${fc.revoir}</b> fois « à revoir »</li></ul>
        <p class="lx-fc-act"><button type="button" class="btn" data-fc="encore">Nouvelle série</button><button type="button" class="btn ghost" data-fc="fermer">Fermer</button></p>
      </div></div>`;
      dlg.querySelector('[data-fc="encore"]').focus();
      return;
    }
    const w = parId[fc.reste[0]];
    dlg.innerHTML = `<div class="lx-fc-boite">${barre}
      <button type="button" class="lx-fc-carte c-${w.cat}${retourne ? ' tourne' : ''}" data-fc="tourner" aria-label="${retourne ? 'Définition de ' + esc(w.m) : esc(w.m) + ' : touche pour voir la définition'}">
        <span class="lx-fc-in">
          <span class="lx-fc-face avant"><span class="lx-fc-theme">${esc(TH[w.th].t)}</span><span class="lx-fc-mot">${esc(w.m)}</span><span class="lx-fc-aide">Explique ce mot dans ta tête, puis touche la carte</span></span>
          <span class="lx-fc-face arriere"><span class="lx-fc-theme">${esc(w.m)}</span><span class="lx-fc-def">${esc(w.d)}</span>${w.ex ? `<span class="lx-fc-ex"><b>Exemple :</b> ${esc(w.ex)}</span>` : ''}</span>
        </span>
      </button>
      <p class="lx-fc-act">${retourne
        ? `<button type="button" class="btn ghost lx-fc-rv" data-fc="revoir">${ic('redo')}À revoir</button><button type="button" class="btn lx-fc-ok" data-fc="savais">${ic('ok')}Je savais</button>`
        : `<button type="button" class="btn" data-fc="tourner">Retourner la carte</button>`}</p>
      <p class="lx-fc-clavier">Clavier : espace = retourner · ← à revoir · → je savais</p>
    </div>`;
    const f = dlg.querySelector(retourne ? '[data-fc="savais"]' : '.lx-fc-carte');
    if (f) f.focus({ preventScroll: true });
  }
  function fcAction(a) {
    if (!fc) return;
    const carte = dlg.querySelector('.lx-fc-carte');
    if (a === 'fermer') return fcFermer();
    if (a === 'encore') { fcFermer(); return fcOuvrir(false); }
    if (a === 'tourner') {
      if (!carte) return;
      const r = !carte.classList.contains('tourne');
      if (r) { carte.classList.add('tourne'); setTimeout(() => dlg && fcDessiner(true), 380); }
      else fcDessiner(false);
      return;
    }
    if (!carte || !carte.classList.contains('tourne')) return;
    const id = fc.reste.shift();
    if (a === 'savais') {
      if (!fc.vus || !fc.vus.includes(id)) fc.sus++;
      if (!st.ok.includes(id)) { st.ok.push(id); save(); }
    } else if (a === 'revoir') {
      fc.revoir++;
      fc.vus = (fc.vus || []).concat(id);
      fc.reste.splice(Math.min(3, fc.reste.length), 0, id);
      fc.total++;
    }
    fcEcrire(fc);
    fcDessiner(false);
  }
  function fcClic(e) {
    const b = e.target.closest('[data-fc]');
    if (b) fcAction(b.dataset.fc);
    else if (e.target === dlg) fcFermer();
  }
  function fcTouche(e) {
    if (!dlg) return;
    if (e.key === 'Escape') { e.preventDefault(); fcFermer(); }
    else if (e.key === ' ' || (e.key === 'Enter' && e.target.matches('.lx-fc-carte'))) { e.preventDefault(); fcAction('tourner'); }
    else if (e.key === 'ArrowRight') fcAction('savais');
    else if (e.key === 'ArrowLeft') fcAction('revoir');
  }

  rendre();
  /* ---------- Export PDF ----------
     Le PDF reprend les mots affichés (filtres) et le classement choisi.
     En mode révision, la colonne « Définition » est laissée vide : fiche à compléter.
     jsPDF (assets/js/vendor) n'est chargé qu'au premier export. */
  let jspdfPret = null;
  const chargerJsPdf = () => jspdfPret || (jspdfPret = new Promise((ok, ko) => {
    if (window.jspdf) return ok();
    const s = document.createElement('script');
    s.src = (document.body.dataset.root || '../') + 'assets/js/vendor/jspdf-autotable.min.js?v=0f79c3f6';
    s.onload = () => ok(); s.onerror = () => { jspdfPret = null; ko(); };
    document.head.appendChild(s);
  }));
  /* Les polices de base du PDF ne connaissent que l'alphabet latin : on remplace le reste */
  const txt = s => String(s || '').replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/…/g, '...').replace(/[–—]/g, '-')
    .replace(/→/g, '->').replace(/≈/g, 'env.').replace(/›/g, '>').replace(/•/g, '-').replace(/😀/g, ':-)').replace(/👍/g, '(pouce levé)').replace(/œ/g, 'oe').replace(/Œ/g, 'OE').replace(/\u00a0|\u202f/g, ' ').replace(/[^\x00-\xff]/g, '');
  const rgb = v => {
    v = (v || '').trim();
    if (/^#[0-9a-f]{6}$/i.test(v)) return [1, 3, 5].map(i => parseInt(v.slice(i, i + 2), 16));
    const m = v.match(/\d+/g); return m && m.length >= 3 ? m.slice(0, 3).map(Number) : [208, 19, 127];
  };
  function groupesPdf(L) {
    const cs = getComputedStyle(app);
    const coul = k => rgb(cs.getPropertyValue('--c-' + k) || cs.getPropertyValue('--accent'));
    if (st.vue === 'az') {
      const g = {}; L.forEach(w => { const l = norm(w.m)[0].toUpperCase(); (g[l] = g[l] || []).push(w); });
      return Object.keys(g).sort().map(l => ({ t: l, mots: g[l], c: [208, 19, 127] }));
    }
    if (st.vue === 'th') return Object.entries(TH).map(([k, o]) => ({ t: o.t, sous: CAT[o.cat], mots: L.filter(w => w.th === k), c: coul(o.cat) }));
    return Object.entries(CAT).map(([k, t]) => ({ t, mots: L.filter(w => w.cat === k), c: coul(k) }));
  }
  async function exporterPdf(bouton) {
    const L = filtres();
    if (!L.length) return;
    const avant = bouton.innerHTML;
    bouton.disabled = true; bouton.textContent = 'Création du PDF…';
    try { await chargerJsPdf(); } catch (e) {
      bouton.innerHTML = avant; bouton.disabled = false;
      alert('Impossible de créer le PDF pour le moment. Vérifie ta connexion et réessaie.');
      return;
    }
    try { construirePdf(L); }
    catch (e) { alert('Le PDF n’a pas pu être créé. Réessaie.'); }
    finally { bouton.innerHTML = avant; bouton.disabled = false; }
  }
  function construirePdf(L) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ unit: 'mm', format: 'a4' });
    const W = doc.internal.pageSize.getWidth(), H = doc.internal.pageSize.getHeight(), M = 14;
    const ROSE = [208, 19, 127], vide = st.revision;
    /* Ce que contient l'export (filtres) */
    const filtresTxt = [];
    if (st.ess) filtresTxt.push('Mots essentiels');
    if (st.cat) filtresTxt.push(CAT[st.cat]);
    if (st.th) filtresTxt.push(TH[st.th].t);
    const con = CON.find(c => c.id === st.con); if (con) filtresTxt.push('Concept : ' + con.t);
    if (st.q.trim()) filtresTxt.push(`Recherche « ${st.q.trim()} »`);
    const date = new Date().toLocaleDateString('fr-BE', { day: 'numeric', month: 'long', year: 'numeric' });

    /* En-tête */
    doc.setFillColor(...ROSE); doc.rect(0, 0, W, 30, 'F');
    doc.setTextColor(255); doc.setFont('helvetica', 'bold'); doc.setFontSize(20);
    doc.text(txt(vide ? 'Mon lexique numérique - fiche à compléter' : 'Mon lexique numérique'), M, 14);
    doc.setFont('helvetica', 'normal'); doc.setFontSize(10);
    doc.text(txt(`${filtresTxt.length ? filtresTxt.join(' · ') : 'Tous les mots'} · ${L.length} mot${L.length > 1 ? 's' : ''}`), M, 21);
    doc.text(txt(`Exporté le ${date}`), W - M, 21, { align: 'right' });
    doc.setTextColor(40);
    let y = 38;
    if (vide) {
      doc.setFontSize(10); doc.setTextColor(90);
      doc.text(txt('Écris la définition de chaque mot avec tes mots, puis vérifie dans ton lexique en ligne.'), M, y); y += 6;
    }
    const groupes = groupesPdf(L).filter(g => g.mots.length);
    groupes.forEach(g => {
      if (y > H - 40) { doc.addPage(); y = 18; }
      doc.setFillColor(...g.c); doc.roundedRect(M, y - 4.2, 2.2, 6, 1, 1, 'F');
      doc.setFont('helvetica', 'bold'); doc.setFontSize(13); doc.setTextColor(...g.c);
      doc.text(txt(g.t), M + 5, y);
      doc.setFont('helvetica', 'normal'); doc.setFontSize(9); doc.setTextColor(130);
      doc.text(txt(`${g.mots.length} mot${g.mots.length > 1 ? 's' : ''}${g.sous ? ' · ' + g.sous : ''}`), W - M, y, { align: 'right' });
      doc.autoTable({
        startY: y + 3,
        margin: { left: M, right: M, top: 16, bottom: 16 },
        head: [['Mot', 'Définition', 'Exemple', 'Unité', 'Je sais']],
        body: g.mots.map(w => [txt(w.m), vide ? '' : txt(w.d), txt(w.ex || ''), (CAT[w.cat] || '').slice(0, 2), w.id]),
        theme: 'grid',
        styles: { font: 'helvetica', fontSize: 9, cellPadding: 2.2, textColor: 40, lineColor: [235, 225, 232], lineWidth: .2, valign: 'middle', overflow: 'linebreak' },
        headStyles: { fillColor: g.c, textColor: 255, fontStyle: 'bold', fontSize: 9 },
        alternateRowStyles: { fillColor: [251, 247, 250] },
        columnStyles: {
          0: { cellWidth: 36, fontStyle: 'bold' },
          1: { cellWidth: 'auto', minCellHeight: vide ? 16 : 0 },
          2: { cellWidth: 50, textColor: 90, fontSize: 8.5 },
          3: { cellWidth: 14, fontSize: 8, halign: 'center', textColor: 110 },
          4: { cellWidth: 13, halign: 'center' }
        },
        didParseCell: d => { if (d.section === 'body' && d.column.index === 4) d.cell.text = ['']; },
        didDrawCell: d => {
          if (d.section !== 'body' || d.column.index !== 4) return;
          const id = d.cell.raw, cx = d.cell.x + d.cell.width / 2, cy = d.cell.y + d.cell.height / 2;
          doc.setDrawColor(...g.c); doc.setLineWidth(.4); doc.roundedRect(cx - 2.2, cy - 2.2, 4.4, 4.4, .8, .8, 'S');
          if (st.ok.includes(id)) { doc.setLineWidth(.7); doc.line(cx - 1.3, cy, cx - .3, cy + 1.1); doc.line(cx - .3, cy + 1.1, cx + 1.5, cy - 1.2); }
        }
      });
      y = doc.lastAutoTable.finalY + 11;
    });
    /* Pied de page sur chaque page */
    const n = doc.getNumberOfPages();
    for (let i = 1; i <= n; i++) {
      doc.setPage(i);
      doc.setFont('helvetica', 'normal'); doc.setFontSize(8); doc.setTextColor(140);
      doc.text(txt('Mon lexique numérique · Formation numérique · CC BY-NC-SA 4.0'), M, H - 8);
      doc.text(`Page ${i} / ${n}`, W - M, H - 8, { align: 'right' });
    }
    const nom = 'lexique-numerique' + (st.cat ? '-' + st.cat : '') + (vide ? '-a-completer' : '') + '.pdf';
    doc.setProperties({ title: txt('Mon lexique numérique'), subject: txt(filtresTxt.join(' · ') || 'Tous les mots') });
    doc.save(nom);
  }

  const h = decodeURIComponent(location.hash.slice(1));
  if (parId[h]) setTimeout(() => voir(h), 400);
  if (st.cat || st.th) setTimeout(() => app.scrollIntoView({ block: 'start' }), 300);
})();
