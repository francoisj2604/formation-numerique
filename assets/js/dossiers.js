/* Gérer mes fichiers : simulateur de dossiers (#ds-sim).
   À gauche l'arborescence, à droite le contenu du dossier ouvert. Rien ne touche aux vrais fichiers ; tout reste sur l'appareil. */
(function () {
  'use strict';
  const sim = document.getElementById('ds-sim');
  if (!sim) return;
  const CLE = 'fn-dossiers-sim';

  /* ---------- Données de départ : id → [nom, parent, type] (type absent = dossier) ---------- */
  const BASE = {
    onedrive: ['OneDrive', null], ecole: ['École', 'onedrive'], an1: ['1re secondaire', 'ecole'],
    francais: ['Français', 'an1'], maths: ['Mathématiques', 'an1'], sciences: ['Sciences', 'an1'], fn: ['Formation numérique', 'an1'],
    histoire: ['Histoire', 'an1'], geo: ['Géographie', 'an1'], langues: ['Langues', 'an1'],
    exos: ['Exercices', 'fn'], travaux: ['Travaux', 'fn'], ress: ['Ressources', 'fn'],
    dl: ['Téléchargements', null],
    volcans: ['Exposé volcans', 'dl', 'docx'], menu: ['Menu cantine', 'dl', 'pdf'], chat: ['Photo de mon chat', 'dl', 'jpg'],
    doc1: ['Document1', 'francais', 'docx'], poesie: ['Poésie à étudier', 'francais', 'pdf'],
    fractions: ['Exercices fractions', 'maths', 'pdf'], carte: ['Carte de Belgique', 'maths', 'jpg'],
    cellule: ['Schéma cellule', 'sciences', 'jpg'], egypte: ['Égypte antique', 'histoire', 'docx'],
    vocab: ['Vocabulaire néerlandais', 'langues', 'pdf'], clavier: ['Exercice clavier', 'exos', 'docx'],
    affiche: ['Affiche sécurité', 'travaux', 'key'], memo: ['Fiche mémo fichiers', 'ress', 'pdf']
  };
  const TYPES = { docx: 'Document Word', pdf: 'Document PDF', jpg: 'Photo', key: 'Présentation Keynote', egg: 'Type inconnu' };
  const norme = t => t.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ');
  const MISSIONS = [
    { t: 'Ouvre le dossier <strong>Travaux</strong>.', i: 'Il est rangé dans École, puis 1re secondaire, puis Formation numérique.', ok: () => E.ici === 'travaux' },
    { t: 'Déplace <strong>Exposé volcans</strong> dans le dossier <strong>Sciences</strong>.', i: 'Le fichier est encore dans Téléchargements, en bas de la colonne de gauche.', ok: () => E.n.volcans && E.n.volcans.p === 'sciences' },
    { t: 'Dans <strong>Langues</strong>, crée un dossier <strong>Anglais</strong>.', i: 'Ouvre d’abord Langues, puis touche « Nouveau dossier ».', ok: () => Object.values(E.n).some(x => x.p === 'langues' && !x.t && norme(x.nom) === 'anglais') },
    { t: 'Dans <strong>Français</strong>, renomme <strong>Document1</strong> en <strong>Résumé du livre</strong>.', i: 'Touche le bouton ••• du fichier, puis Renommer.', ok: () => E.n.doc1 && norme(E.n.doc1.nom) === 'resume du livre' },
    { t: 'La <strong>Carte de Belgique</strong> est dans le mauvais cours. Range-la dans <strong>Géographie</strong>.', i: 'Quelqu’un l’a laissée dans Mathématiques.', ok: () => E.n.carte && E.n.carte.p === 'geo' }
  ];

  /* ---------- État ---------- */
  let E, passe = [], indice = false;
  const neuf = () => ({ ici: 'ecole', ouverts: ['onedrive', 'ecole', 'an1'], faits: [], suite: 1, n: Object.fromEntries(Object.entries(BASE).map(([k, [nom, p, t]]) => [k, { nom, p, t, base: 1 }])) });
  try {
    E = JSON.parse(localStorage.getItem(CLE));
    if (!E || !E.n || !E.n.onedrive || !E.n[E.ici] || !Array.isArray(E.faits) || !Array.isArray(E.ouverts)) E = neuf();
  } catch (e) { E = neuf(); }
  const garder = () => { try { localStorage.setItem(CLE, JSON.stringify(E)); } catch (e) { } };
  const fini = () => E.faits.length === MISSIONS.length;
  const ech = t => t.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const enfants = id => Object.keys(E.n).filter(k => E.n[k].p === id).sort((a, b) => !!E.n[a].t - !!E.n[b].t || E.n[a].nom.localeCompare(E.n[b].nom, 'fr', { numeric: true }));
  const chemin = id => { const c = []; for (let k = id; k; k = E.n[k].p) c.unshift(k); return c; };
  const complet = id => E.n[id].nom + (E.n[id].t ? '.' + E.n[id].t : '');
  const ou = id => chemin(id).map(k => E.n[k].nom).join(' › ');

  /* ---------- Dessins ---------- */
  const trait = d => `<svg class="ds-t" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const D = {
    chevron: trait('<path d="m9 6 6 6-6 6"/>'), retour: trait('<path d="m15 18-6-6 6-6"/>'),
    plus: trait('<path d="M12 10v6M9 13h6"/><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.900a2 2 0 0 1-1.690-.900L9.600 3.900A2 2 0 0 0 7.930 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>'),
    annuler: trait('<path d="M9 14 4 9l5-5"/><path d="M4 9h10.500a5.500 5.500 0 0 1 0 11H11"/>'),
    points: '<svg class="ds-t" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>',
    ouvrir: trait('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    renommer: trait('<path d="M12 20h9"/><path d="M16.400 3.600a2.100 2.100 0 0 1 3 3L7.400 18.600 3 20l1.400-4.400z"/>'),
    deplacer: trait('<path d="M2 9V5a2 2 0 0 1 2-2h3.900a2 2 0 0 1 1.690.900l.810 1.200a2 2 0 0 0 1.670.900H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-1"/><path d="M2 13h10M9 16l3-3-3-3"/>'),
    supprimer: trait('<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v5M14 11v5"/>'),
    coche: trait('<path d="m5 12.500 4.500 4.500L19 7.500"/>')
  };
  const dossier = '<svg class="ds-dos" viewBox="0 0 64 52" aria-hidden="true"><path d="M3 9a5 5 0 0 1 5-5h14.500a5 5 0 0 1 3.600 1.500L30 9.500h26a5 5 0 0 1 5 5V43a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5z" fill="#3d9be0"/><path d="M3 18a4 4 0 0 1 4-4h50a4 4 0 0 1 4 4v25a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5z" fill="#74c3f7"/></svg>';
  const nuage = '<svg class="ds-dos" viewBox="0 0 64 52" aria-hidden="true"><path d="M19 44a13 13 0 0 1-2-25.800A18 18 0 0 1 51 22a11.200 11.200 0 0 1-1 22z" fill="#1f86dc"/></svg>';
  const fleche = '<svg class="ds-dos" viewBox="0 0 64 52" fill="none" stroke="#1f86dc" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="32" cy="26" r="21"/><path d="M32 15v21M23 28l9 9 9-9"/></svg>';
  const image = id => {
    const t = E.n[id].t;
    if (id === 'onedrive') return nuage;
    if (id === 'dl') return fleche;
    if (!t) return dossier;
    if (t === 'jpg') return '<svg class="ds-fic" viewBox="0 0 52 64" aria-hidden="true"><rect x="3" y="11" width="46" height="42" rx="4" fill="#fff" stroke="#c9c9d1" stroke-width="1.500"/><path d="M7 15h38v34H7z" fill="#a9dbf7"/><circle cx="35" cy="24" r="4.500" fill="#ffd257"/><path d="m7 49 13-17 9 11 5-6 11 12z" fill="#4aa66a"/></svg>';
    const [c, l] = { docx: ['#2b69bd', 'W'], pdf: ['#c8322b', 'PDF'], key: ['#1478d4', 'KEY'], egg: ['#7c5ce0', '?'] }[t] || ['#6b6b75', ''];
    return `<svg class="ds-fic" viewBox="0 0 52 64" aria-hidden="true"><path d="M8 2h25l13 13v43a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V6a4 4 0 0 1 4-4z" fill="#fff" stroke="#c9c9d1" stroke-width="1.500"/><path d="M33 2v9a4 4 0 0 0 4 4h9z" fill="#e4e4ea"/><path d="M11 22h26M11 28h22M11 34h26" stroke="#d3d3db" stroke-width="2.500" stroke-linecap="round"/><rect x="9" y="41" width="34" height="15" rx="4" fill="${c}"/><text x="26" y="52.500" text-anchor="middle" font-size="11" font-weight="800" fill="#fff" font-family="system-ui, sans-serif">${l}</text></svg>`;
  };

  /* ---------- Affichage ---------- */
  sim.innerHTML = `<div class="ds-mission"></div>
<div class="ds-fen"><nav class="ds-arbre" aria-label="Structure des dossiers"></nav>
<div class="ds-droite"><div class="ds-barre"></div><div class="ds-ou"></div><ul class="ds-grille"></ul><p class="ds-etat" role="status"></p></div></div>
<div class="ds-bas"><button type="button" class="btn ghost" data-ds="zero">Réinitialiser</button></div>
<dialog class="ds-dlg"></dialog>`;
  const $ = s => sim.querySelector(s);
  const dlg = $('.ds-dlg'), etat = $('.ds-etat');

  const branche = id => {
    const sous = enfants(id).filter(k => !E.n[k].t), ouvert = sous.length && E.ouverts.includes(id);
    return `<li><button type="button" class="ds-ligne" data-ouvre="${id}" data-cible="${id}" data-f="a-${id}"${sous.length ? ` aria-expanded="${!!ouvert}"` : ''}${id === E.ici ? ' aria-current="location"' : ''}><span class="ds-chev">${sous.length ? D.chevron : ''}</span>${image(id)}<span class="ds-nom">${ech(E.n[id].nom)}</span></button>${ouvert ? `<ul>${sous.map(branche).join('')}</ul>` : ''}</li>`;
  };
  function peindre() {
    const f = document.activeElement && sim.contains(document.activeElement) && document.activeElement.dataset.f;
    const m = MISSIONS.findIndex((_, i) => !E.faits.includes(i));
    $('.ds-mission').innerHTML = `<ol class="ds-points" aria-label="Missions réussies : ${E.faits.length} sur ${MISSIONS.length}">${MISSIONS.map((_, i) => `<li class="${E.faits.includes(i) ? 'fait' : i === m ? 'ici' : ''}">${E.faits.includes(i) ? D.coche : i + 1}</li>`).join('')}</ol>` +
      (m < 0 ? '<p><strong>Bravo, les cinq missions sont réussies !</strong> Continue librement : tu peux maintenant tout déplacer, renommer ou supprimer.</p>'
        : `<p><strong class="ds-num">Mission ${m + 1}</strong> ${MISSIONS[m].t}${indice ? `<span class="ds-indice">${MISSIONS[m].i}</span>` : ''}</p>${indice ? '' : '<button type="button" class="btn ghost" data-ds="indice" data-f="indice">Un indice</button>'}`);
    $('.ds-arbre').innerHTML = `<ul>${enfants(null).map(branche).join('')}</ul>`;
    const p = E.n[E.ici].p, L = enfants(E.ici);
    $('.ds-barre').innerHTML = `<button type="button" class="ds-ico" data-ouvre="${p || ''}" data-f="retour" aria-label="Dossier parent"${p ? '' : ' disabled'}>${D.retour}</button><strong class="ds-titre">${ech(E.n[E.ici].nom)}</strong><button type="button" class="ds-ico" data-ds="annuler" data-f="annuler" aria-label="Annuler la dernière action"${passe.length ? '' : ' disabled'}>${D.annuler}</button><button type="button" class="ds-ico ds-long" data-ds="nouveau" data-f="nouveau">${D.plus}<span>Nouveau dossier</span></button>`;
    $('.ds-ou').innerHTML = `<span>Tu es ici :</span> ${chemin(E.ici).map(k => k === E.ici ? `<strong>${ech(E.n[k].nom)}</strong>` : `<button type="button" data-ouvre="${k}" data-cible="${k}" data-f="c-${k}">${ech(E.n[k].nom)}</button>`).join('<i aria-hidden="true">›</i>')}`;
    $('.ds-grille').innerHTML = L.map(k => {
      const n = E.n[k], c = n.t ? 0 : enfants(k).length;
      return `<li class="ds-el" data-el="${k}"${n.t ? '' : ` data-cible="${k}"`}><button type="button" class="ds-tuile" data-ouvre="${k}" data-f="e-${k}">${image(k)}<span class="ds-nom">${ech(n.nom)}</span><small>${n.t ? TYPES[n.t] : c ? c + (c > 1 ? ' éléments' : ' élément') : 'Vide'}</small></button><button type="button" class="ds-plus" data-menu="${k}" data-f="m-${k}" aria-label="Actions pour ${ech(n.nom)}">${D.points}</button></li>`;
    }).join('') || '<li class="ds-vide">Ce dossier est vide.</li>';
    if (f) { const b = sim.querySelector(`[data-f="${f}"]`); if (b && !b.disabled) b.focus({ preventScroll: true }); }
  }
  const dire = t => { etat.textContent = t; };
  /* Après chaque action : vérifie les missions, enregistre, redessine */
  function apres(texte) {
    const avant = E.faits.length;
    MISSIONS.forEach((m, i) => { if (!E.faits.includes(i) && m.ok()) E.faits.push(i); });
    if (E.faits.length > avant) { indice = false; texte += E.faits.length === MISSIONS.length ? ' Toutes les missions sont réussies !' : ' Mission réussie !'; }
    etat.classList.toggle('ok', E.faits.length > avant);
    garder(); peindre(); dire(texte);
  }
  const photo = () => { passe.push(JSON.stringify([E.n, E.ici])); if (passe.length > 20) passe.shift(); };

  /* ---------- Actions ---------- */
  function ouvrir(id) {
    if (!E.n[id]) return;
    if (E.n[id].t) { etat.classList.remove('ok'); return dire(`${complet(id)} est rangé dans ${ou(E.n[id].p)}.`); }
    if (id === E.ici && E.ouverts.includes(id)) E.ouverts = E.ouverts.filter(k => k !== id);
    else chemin(id).forEach(k => { if (!E.ouverts.includes(k)) E.ouverts.push(k); });
    E.ici = id; apres(`Dossier ${E.n[id].nom} ouvert.`);
  }
  /* Tant que les missions ne sont pas finies, on protège ce dont elles ont besoin */
  const protege = (id, action) => {
    const n = E.n[id];
    if (!n.p) return 'Cet emplacement ne peut pas être modifié.';
    if (n.base && !fini() && (!n.t || action === 'supprimer')) return `${n.nom} sert aux missions : termine-les d’abord, puis tu pourras tout modifier.`;
    return '';
  };
  const libre = (nom, p, t, sauf) => !Object.keys(E.n).some(k => k !== sauf && E.n[k].p === p && (E.n[k].t || '') === (t || '') && norme(E.n[k].nom) === norme(nom));
  const refus = (id, vers) => {
    if (E.n[vers].t || vers === E.n[id].p) return E.n[id].nom + ' est déjà dans ce dossier.';
    if (chemin(vers).includes(id)) return 'Un dossier ne peut pas aller dans lui-même.';
    if (!libre(E.n[id].nom, vers, E.n[id].t, id)) return `${E.n[vers].nom} contient déjà un élément nommé ${E.n[id].nom}.`;
    return '';
  };
  function deplacer(id, vers) {
    const r = protege(id, 'deplacer') || refus(id, vers);
    if (r) { etat.classList.remove('ok'); dire(r); return false; }
    photo(); E.n[id].p = vers; apres(`${E.n[id].nom} est maintenant dans ${E.n[vers].nom}.`);
    document.dispatchEvent(new CustomEvent('fn-dossier-deplace', { detail: { id, vers } })); return true;
  }
  function supprimer(id) {
    photo(); const nom = E.n[id].nom;
    (function ote(k) { enfants(k).forEach(ote); delete E.n[k]; })(id);
    apres(`${nom} est supprimé. Tu peux revenir en arrière avec la flèche Annuler.`);
  }
  function annuler() {
    if (!passe.length) return;
    [E.n, E.ici] = JSON.parse(passe.pop()); apres('La dernière action est annulée.');
  }

  /* ---------- Fenêtres : menu, nom, destination ---------- */
  let rendre = '', ignorer = 0;   // ignorer : un appui prolongé ou un glisser ne compte pas aussi comme un toucher
  function fenetre(html, f) { rendre = f; dlg.innerHTML = html; if (!dlg.open) dlg.showModal(); }
  const fermer = () => dlg.close();
  dlg.addEventListener('close', () => { const b = sim.querySelector(`[data-f="${rendre}"]`); if (b && !b.disabled) b.focus({ preventScroll: true }); });
  /* Le toucher qui termine un appui prolongé ne doit ni fermer ni activer la fenêtre qu'il vient d'ouvrir */
  dlg.addEventListener('click', e => { if (Date.now() < ignorer) { e.preventDefault(); e.stopImmediatePropagation(); } else if (e.target === dlg) fermer(); });
  function menu(id) {
    const a = [['ouvrir', 'Ouvrir'], ['renommer', 'Renommer'], ['deplacer', 'Déplacer'], ['supprimer', 'Supprimer']].filter(([k]) => k !== 'ouvrir' || !E.n[id].t);
    fenetre(`<h4>${image(id)}<span>${ech(complet(id))}</span></h4><div class="ds-menu">${a.map(([k, l]) => `<button type="button" data-act="${k}" data-id="${id}" class="ds-m-${k}">${D[k]}${l}</button>`).join('')}</div><button type="button" class="btn ghost" data-act="fermer">Fermer</button>`, 'm-' + id);
  }
  function demanderNom(id) {
    const n = id && E.n[id];
    fenetre(`<form><h4>${n ? image(id) : dossier}<span>${n ? 'Renommer' : 'Nouveau dossier'}</span></h4><label>Nom${n ? '' : ' du dossier'}<input type="text" maxlength="40" autocomplete="off" autocapitalize="sentences" spellcheck="false" value="${n ? ech(n.nom) : 'dossier sans titre'}"></label><p class="ds-err" role="alert"></p><div class="ds-btns"><button type="button" class="btn ghost" data-act="fermer">Annuler</button><button type="submit" class="btn">${n ? 'Renommer' : 'Créer'}</button></div></form>`, n ? 'e-' + id : 'nouveau');
    const c = dlg.querySelector('input'); c.focus(); c.select();
    dlg.querySelector('form').addEventListener('submit', e => {
      e.preventDefault();
      let nom = c.value.trim().replace(/\s+/g, ' ');
      if (n && n.t) nom = nom.replace(new RegExp('\\.' + n.t + '$', 'i'), '').trim();
      const p = n ? n.p : E.ici, err = !nom ? 'Écris un nom.' : /[\\/:*?"<>|]/.test(nom) ? 'Ces signes sont interdits dans un nom : \\ / : * ? " < > |' : !libre(nom, p, n && n.t, id) ? 'Ce nom existe déjà dans ce dossier.' : '';
      if (err) { dlg.querySelector('.ds-err').textContent = err; c.focus(); return; }
      photo();
      if (n) { const avant = n.nom; E.n[id].nom = nom; fermer(); apres(`${avant} s’appelle maintenant ${nom}.`); }
      else {
        const k = 'x' + E.suite++; E.n[k] = { nom, p }; if (!E.ouverts.includes(p)) E.ouverts.push(p);
        fermer(); apres(`Dossier ${nom} créé dans ${E.n[p].nom}.`);
      }
    });
  }
  function choisirDossier(id) {
    const lignes = (p, niv) => enfants(p).filter(k => !E.n[k].t && k !== id).map(k => `<button type="button" data-vers="${k}" aria-pressed="false" style="--niv:${niv}"${k === E.n[id].p ? ' disabled' : ''}>${image(k)}<span>${ech(E.n[k].nom)}${k === E.n[id].p ? ' (emplacement actuel)' : ''}</span></button>${lignes(k, niv + 1)}`).join('');
    fenetre(`<h4>${image(id)}<span>Déplacer ${ech(E.n[id].nom)} vers…</span></h4><div class="ds-choix">${lignes(null, 0)}</div><p class="ds-err" role="alert"></p><div class="ds-btns"><button type="button" class="btn ghost" data-act="fermer">Annuler</button><button type="button" class="btn" data-act="poser" data-id="${id}" disabled>Déplacer ici</button></div>`, 'e-' + id);
  }
  dlg.addEventListener('click', e => {
    const v = e.target.closest('[data-vers]'), b = e.target.closest('[data-act]');
    if (v) { dlg.querySelectorAll('[data-vers]').forEach(x => x.setAttribute('aria-pressed', String(x === v))); dlg.querySelector('[data-act="poser"]').disabled = false; dlg.querySelector('.ds-err').textContent = ''; return; }
    if (!b) return;
    const id = b.dataset.id, act = b.dataset.act;
    if (act === 'fermer') return fermer();
    if (act === 'ouvrir') { fermer(); return ouvrir(id); }
    if (act === 'poser') {
      const vers = dlg.querySelector('[aria-pressed="true"]').dataset.vers, r = refus(id, vers);
      if (r) { dlg.querySelector('.ds-err').textContent = r; return; }
      fermer(); deplacer(id, vers); return;
    }
    const non = protege(id, act);
    if (non) { fermer(); etat.classList.remove('ok'); return dire(non); }
    if (act === 'renommer') demanderNom(id);
    if (act === 'deplacer') choisirDossier(id);
    if (act === 'supprimer') { fermer(); supprimer(id); }
  });

  /* ---------- Toucher, cliquer ---------- */
  sim.addEventListener('click', e => {
    if (dlg.contains(e.target)) return;
    if (Date.now() < ignorer) { e.preventDefault(); return; }
    const o = e.target.closest('[data-ouvre]'), m = e.target.closest('[data-menu]'), b = e.target.closest('[data-ds]');
    if (m) return menu(m.dataset.menu);
    if (o) {
      const arbre = o.closest('.ds-arbre'); ouvrir(o.dataset.ouvre);
      if (arbre && matchMedia('(max-width: 640px)').matches) window.scrollTo({ top: $('.ds-droite').getBoundingClientRect().top + scrollY - 90, behavior: 'instant' });   // téléphone : l'explorateur est au-dessus
      return;
    }
    if (!b) return;
    if (b.dataset.ds === 'indice') { indice = true; peindre(); }
    if (b.dataset.ds === 'nouveau') demanderNom();
    if (b.dataset.ds === 'annuler') annuler();
    if (b.dataset.ds === 'zero' && confirm('Remettre les dossiers et les missions comme au début ? Cette action est définitive.')) { E = neuf(); passe = []; indice = false; etat.classList.remove('ok'); garder(); peindre(); dire('Tout est remis comme au début.'); }
  });
  sim.addEventListener('contextmenu', e => {
    const el = e.target.closest('[data-el]'); if (!el) return;
    e.preventDefault(); if (!g) menu(el.dataset.el);
  });

  /* ---------- Glisser-déposer : tout de suite à la souris, après un appui prolongé au doigt ---------- */
  let g = null;   // geste en cours
  const viser = (x, y) => {
    const c = document.elementFromPoint(x, y), z = c && c.closest('#ds-sim [data-cible]');
    return z && z.dataset.cible !== g.id ? z : null;
  };
  function finGeste() {
    if (!g) return;
    clearTimeout(g.min); if (g.fantome) g.fantome.remove();
    g.el.classList.remove('pris', 'leve'); sim.classList.remove('glisse');
    sim.querySelectorAll('.vise').forEach(v => v.classList.remove('vise')); g = null;
  }
  sim.addEventListener('pointerdown', e => {
    const el = e.target.closest('[data-el]');
    if (!el || e.button || !e.isPrimary || e.target.closest('[data-menu]')) return;
    finGeste();
    g = { id: el.dataset.el, el, x: e.clientX, y: e.clientY, pret: e.pointerType === 'mouse', doigt: e.pointerType !== 'mouse', pid: e.pointerId };
    if (g.doigt) g.min = setTimeout(() => { if (g) { g.pret = true; g.el.classList.add('leve'); } }, 380);
  });
  document.addEventListener('pointermove', e => {
    if (!g || e.pointerId !== g.pid) return;
    const loin = Math.hypot(e.clientX - g.x, e.clientY - g.y);
    if (!g.pret) { if (loin > 10) finGeste(); return; }
    if (!g.fantome) {
      if (loin < 7) return;
      const non = protege(g.id, 'deplacer');
      if (non) { ignorer = Date.now() + 400; finGeste(); etat.classList.remove('ok'); return dire(non); }
      g.fantome = document.createElement('div'); g.fantome.className = 'ds-fantome';
      g.fantome.innerHTML = image(g.id) + `<span>${ech(E.n[g.id].nom)}</span>`;
      sim.append(g.fantome); g.el.classList.add('pris'); sim.classList.add('glisse');
    }
    g.fantome.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    const z = viser(e.clientX, e.clientY);
    if (z !== g.z) { if (g.z) g.z.classList.remove('vise'); if (z) z.classList.add('vise'); g.z = z; }
    if (e.clientY < 90) window.scrollBy({ top: -12, behavior: 'instant' }); else if (e.clientY > innerHeight - 50) window.scrollBy({ top: 12, behavior: 'instant' });
  });
  document.addEventListener('pointerup', e => {
    if (!g || e.pointerId !== g.pid) return;
    const { id, fantome, doigt, pret } = g, z = fantome && viser(e.clientX, e.clientY), vers = z && z.dataset.cible;
    finGeste();
    if (fantome) {
      ignorer = Date.now() + 400;
      if (vers) deplacer(id, vers); else { etat.classList.remove('ok'); dire('Dépose l’élément sur un dossier.'); }
    } else if (doigt && pret) { ignorer = Date.now() + 400; menu(id); }
  });
  document.addEventListener('pointercancel', () => {   // certains navigateurs coupent le geste pendant l'appui prolongé : on ouvre quand même le menu
    const id = g && g.pret && g.doigt && !g.fantome && g.id; finGeste();
    if (id) { ignorer = Date.now() + 400; menu(id); }
  });
  sim.addEventListener('touchmove', e => { if (g && g.pret) e.preventDefault(); }, { passive: false });
  sim.addEventListener('dragstart', e => e.preventDefault());
  document.addEventListener('keydown', e => { if (e.key === 'Escape') finGeste(); });

  peindre();
  dire('Touche un dossier pour l’ouvrir.');

  /* Pour les autres scripts du site : ajouter, chercher ou retirer un fichier */
  const change = () => { passe = []; garder(); peindre(); };
  window.Dossiers = {
    ou: id => E.n[id] && E.n[id].p,
    ajouter(id, nom, p, force) { if (E.n[id] && !force) return; E.n[id] = { nom, p, t: 'egg', base: 1 }; change(); },
    retirer(id) { if (E.n[id]) { delete E.n[id]; change(); } }
  };
  document.dispatchEvent(new Event('fn-dossiers-pret'));
})();
