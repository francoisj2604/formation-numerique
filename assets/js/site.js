/* Formation numérique – en-tête, menu, pied de page et petites fonctions communes.
   Le contenu du menu se trouve dans nav.js (window.NAV). */
(function () {
  'use strict';
  const root = document.body.dataset.root || '';
  const current = document.body.dataset.page || 'index';
  const NAV = window.NAV || [];

  /* Filet de sécurité : si une page n'a pas les lignes du mode sombre dans <head>, on les ajoute ici. */
  if (!document.documentElement.classList.contains('mode-ok')) {
    const lien = document.createElement('link');
    lien.rel = 'stylesheet'; lien.href = root + 'assets/css/sombre.css?v=0434b830';
    document.head.appendChild(lien);
    let m = null;
    try { m = localStorage.getItem('fn-mode'); } catch (e) {}
    if (m !== 'sombre' && m !== 'clair') m = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'sombre' : 'clair';
    document.documentElement.setAttribute('data-mode', m);
    document.documentElement.classList.add('mode-ok');
  }

  const url = h => h === 'index' ? root + 'index.html' : root + 'pages/' + h + '.html';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const contains = (node, h) => node.h === h || (node.c || []).some(k => contains(k, h));

  const ICONS = {
    home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h13V10"/><path d="M10 19.5v-5h4v5"/>',
    tools: '<rect x="4.5" y="2.5" width="15" height="19" rx="2.5"/><path d="M10.5 18.5h3"/>',
    seq: '<path d="M4 6.5h16M4 12h16M4 17.5h10"/>',
    link: '<path d="M10 13a5 5 0 0 0 7 .1l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7-.1l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
    book: '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>'
  };
  const icon = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]}</svg>`;
  const chev = '<svg class="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4.5 6 8l4-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';

  /* Regroupe les unités U1…U5 dans un même menu */
  const groups = [];
  const seq = { t: 'Unités', icon: 'seq', c: [] };
  let planUnites = null;   // « Le plan des unités » : en tête du menu Unités
  NAV.forEach(n => {
    if (n.h === 'plan-des-unites') { planUnites = n; if (!groups.includes(seq)) groups.push(seq); }
    else if (/^u\d/.test(n.h)) { if (!groups.includes(seq)) groups.push(seq); seq.c.push(n); }
    else groups.push(Object.assign({ icon: n.h === 'index' ? 'home' : n.h.startsWith('mes-outils') ? 'tools' : n.h === 'mes-ressources' ? 'book' : 'seq' }, n));
  });

  /* Symbole Lucide de chaque page dans les menus : jamais de logo ni d'icône d'app */
  const PAGE_IC = {
    'plan-des-unites': '<path d="M14.1 5.55a2 2 0 0 0 1.8 0l3.65-1.83A1 1 0 0 1 21 4.62v12.76a1 1 0 0 1-.55.9l-4.55 2.27a2 2 0 0 1-1.8 0l-4.2-2.1a2 2 0 0 0-1.8 0l-3.65 1.83A1 1 0 0 1 3 19.38V6.62a1 1 0 0 1 .55-.9L8.1 3.45a2 2 0 0 1 1.8 0z"/><path d="M15 5.76v15M9 3.24v15"/>',
    'microsoft-teams': '<path d="m16 13 5.2 3.5a.5.5 0 0 0 .8-.4V7.9a.5.5 0 0 0-.8-.4L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/>',
    'canva': '<path d="m9.1 11.9 8.1-8.1a2.1 2.1 0 0 1 3 3l-8.1 8.1"/><path d="M7.1 14.9c-1.7 0-3 1.4-3 3 0 1.3-2.5 1.5-2 2 1.1 1.1 2.5 2 4 2 2.2 0 4-1.8 4-4a3 3 0 0 0-3-3z"/>',
    'goodnotes': '<path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4"/><path d="M2 6h4M2 10h4M2 14h4M2 18h4"/><path d="M21.4 5.6a1 1 0 0 0-3-3l-5 5a2 2 0 0 0-.5.9l-.8 2.8a.5.5 0 0 0 .6.6l2.8-.8a2 2 0 0 0 .9-.5z"/>',
    'word-sur-ipad': '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M8 9h2M8 13h8M8 17h8"/>',
    'programmer-la-microbit': '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="M9 8h.01M15 8h.01M9 11h.01M12 11h.01M15 11h.01M10.5 14h.01M13.5 14h.01M6 17v3M10 17v3M14 17v3M18 17v3"/>',
    'mes-outils-numeriques': '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
    'aide-numerique': '<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
    'mes-identifiants': '<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="8" cy="11" r="2"/><path d="M5 16c.6-1.3 1.7-2 3-2s2.4.7 3 2"/><path d="M15 10h4M15 14h4"/>',
    'comment-utiliser-mon-ipad': '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M12 18h.01"/>',
    'a-la-decouverte-du-clavier': '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01M8 12h.01M12 12h.01M16 12h.01M7 16h10"/>',
    'bien-etre-numerique': '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7z"/><path d="M3.2 12H9l1-2 2 4.5 2-5 1.5 2.5h5.3"/>',
    'pix-mon-parcours': '<path d="M12 3 4 7.5v9L12 21l8-4.5v-9z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
    'gerer-mes-applications': '<path d="M12 2 2 7l10 5 10-5z"/><path d="m2 12 10 5 10-5"/><path d="m2 17 10 5 10-5"/>',
    'la-digitale': '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94z"/>',
    'u1-informations-et-donnees': '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
    'architecture-de-lordinateur': '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6" rx="1"/><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"/>',
    'tailles-de-fichiers': '<path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.4 2.4 0 0 1 0-3.4l2.6-2.6a2.4 2.4 0 0 1 3.4 0z"/><path d="m14.5 12.5 2-2M11.5 9.5l2-2M8.5 6.5l2-2M17.5 15.5l2-2"/>',
    'stockage-de-fichiers': '<path d="M22 12H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><path d="M6 16h.01M10 16h.01"/>',
    'gerer-mes-fichiers': '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z"/>',
    'les-formats-de-fichiers': '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M9 13v-1h6v1M12 12v6M11 18h2"/>',
    'u2-communication-et-collaboration': '<path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z"/><path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1"/>',
    'maitriser-les-e-mails': '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    'communiquer-a-lere-du-numerique': '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z"/><path d="M8 12h.01M12 12h.01M16 12h.01"/>',
    'travailler-a-plusieurs': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    'netiquette': '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7z"/>',
    'mes-droits-en-ligne': '<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10M12 3v18M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
    'creative-commons': '<circle cx="12" cy="12" r="10"/><path d="M10.5 10a2.3 2.3 0 1 0 0 4M17 10a2.3 2.3 0 1 0 0 4"/>',
    'u3-creation-de-contenus': '<path d="M12 22a10 10 0 1 1 10-10c0 2.5-2 4-4.5 4H15a2 2 0 0 0-1.5 3.3A1.6 1.6 0 0 1 12 22z"/><path d="M7.5 11.5h.01M10 7.5h.01M15 7.5h.01M17.5 11.5h.01"/>',
    'stop-motion': '<path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z"/><path d="m6.2 5.3 3.1 3.9M12.4 3.4l3.1 4"/><path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    'robots-et-logigrammes': '<path d="M12 8V4H8"/><rect x="4" y="8" width="16" height="12" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>',
    'premiers-pas-tableur': '<path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18"/>',
    'presenter-avec-keynote': '<path d="M2 3h20M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3"/><path d="m7 21 5-5 5 5"/>',
    'impact-ecologique': '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
    'info-ou-intox': '<path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2"/><path d="M18 14h-8M15 18h-5M10 6h8v4h-8z"/>',
    'dessiner-avec-du-code': '<path d="m12 19 7-7 3 3-7 7z"/><path d="m18 13-1.500-7.500L2 2l3.500 14.500L13 18z"/><path d="m2 2 7.586 7.586"/><circle cx="11" cy="11" r="2"/>',
    'les-algorithmes': '<rect x="3" y="3" width="8" height="8" rx="2"/><path d="M7 11v4a2 2 0 0 0 2 2h4"/><rect x="13" y="13" width="8" height="8" rx="2"/>',
    'rechercher-et-verifier': '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="m8 11 2 2 4-4"/>',
    'u4-securite': '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    'ma-vie-privee': '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/><path d="m3 3 18 18"/>',
    'que-faire-si': '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4M12 17h.01"/>',
    'mon-temps-d-ecran': '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    'mes-mots-de-passe': '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    'gratuit-ou-payant': '<circle cx="12" cy="12" r="10"/><path d="M16 8.5a4.5 4.5 0 1 0 0 7M7 11h6M7 13.5h5"/>',
    'pegi': '<path d="M6 11h4M8 9v4M15 12h.01M18 10h.01"/><path d="M17.32 5H6.68a4 4 0 0 0-3.98 3.59C2.6 9.42 2 14.46 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.41-1.41A2 2 0 0 1 9.83 16h4.34a2 2 0 0 1 1.42.59L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.54-.6-6.58-.7-7.41A4 4 0 0 0 17.32 5z"/>',
    'explorateur-dinternet': '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    'u5-intelligence-artificielle': '<path d="M9.94 15.5A2 2 0 0 0 8.5 14.06l-6.14-1.58a.5.5 0 0 1 0-.96L8.5 9.94A2 2 0 0 0 9.94 8.5l1.58-6.14a.5.5 0 0 1 .96 0L14.06 8.5a2 2 0 0 0 1.44 1.44l6.14 1.58a.5.5 0 0 1 0 .96L15.5 14.06a2 2 0 0 0-1.44 1.44l-1.58 6.14a.5.5 0 0 1-.96 0z"/>',
    'comment-apprend-une-ia': '<path d="M21.42 10.92a1 1 0 0 0-.02-1.84L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.83l8.57 3.91a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
    'limites-de-lia': '<path d="M12 3v18M7 21h10M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1zM2 16l3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1z"/>',
    'ecrire-un-bon-prompt': '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    'ia-et-mes-donnees': '<path d="M2 18v3a1 1 0 0 0 1 1h4v-3h3v-3h2l1.4-1.4a6.5 6.5 0 1 0-4-4z"/><path d="M16.5 7.5h.01"/>',
    'mes-ressources': '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
    'grands-concepts': '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6M10 22h4"/>',
    'ligne-du-temps': '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5M12 7v5l4 2"/>',
    'musee-mac': '<path d="M10 18v-7"/><path d="M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z"/><path d="M14 18v-7"/><path d="M18 18v-7"/><path d="M3 22h18"/><path d="M6 18v-7"/>',
    'lexique': '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/><path d="m8 13 4-7 4 7M9.1 11h5.7"/>',
    'fiches-memo': '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="m9 15 2 2 4-4"/>',
    'futurs-metiers': '<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',
    'liens-utiles': '<path d="M10 13a5 5 0 0 0 7 .1l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7-.1l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>'
  };
  const PAGE_DEF = '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>';
  const pageIc = h => `<span class="nav-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${PAGE_IC[h] || PAGE_DEF}</svg></span>`;

  /* Pages essentielles et pages bonus des unités (référentiel FMTTN, 1re secondaire, et choix du professeur).
     Toute page d'une unité est essentielle, sauf celles de cette liste. Les pages à badge doivent garder le même statut que BONUS dans jedi.js. */
  const PAGES_BONUS = ['travailler-a-plusieurs', 'impact-ecologique', 'premiers-pas-tableur', 'presenter-avec-keynote', 'gratuit-ou-payant', 'stop-motion', 'dessiner-avec-du-code'];
  const statutPage = h => seq.c.some(u => (u.c || []).some(p => p.h === h)) ? (PAGES_BONUS.includes(h) ? 'bonus' : 'essentiel') : '';
  const SIGNE = {
    essentiel: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>',
    bonus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>'
  };
  const marque = (st, t) => `<span class="jd-genre${st === 'bonus' ? ' bonus' : ''}">${SIGNE[st]}${t}</span>`;
  const etoileMenu = h => statutPage(h) === 'essentiel' ? `<i class="nu-ess">${SIGNE.essentiel}<span class="sr-only"> (page essentielle)</span></i>` : '';
  window.PagesUnites = { statut: statutPage, marque };

  const list = (nodes, lvl) => '<ul>' + nodes.map(n =>
    `<li class="lvl${lvl}"><a href="${url(n.h)}"${n.h === current ? ' class="current" aria-current="page"' : ''}>${pageIc(n.h)}<span>${esc(n.m || n.t).replace(/ ([?!])/g, '\u00a0$1')}</span></a>${n.c ? list(n.c, lvl + 1) : ''}</li>`
  ).join('') + '</ul>';

  /* Menu « Unités » : une colonne par unité en paysage ; en portrait, on déplie une unité à la fois */
  const lien = (n, extra) => `<a href="${url(n.h)}"${extra || ''}${n.h === current ? ' aria-current="page"' : ''}>${pageIc(n.h)}<span>${esc(n.m || n.t).replace(/ ([?!])/g, '\u00a0$1')}</span>${etoileMenu(n.h)}</a>`;
  const cls = (n, k) => ` class="${k}${n.h === current ? ' current' : ''}"`;
  const panneau = nodes => (planUnites ? `<div class="nu-plan"><a href="${url(planUnites.h)}"${cls(planUnites, '')}${planUnites.h === current ? ' aria-current="page"' : ''}>${pageIc(planUnites.h)}<span>${esc(planUnites.t)}<small>Comment les cinq unités sont reliées</small></span></a><p class="nu-leg"><i class="nu-ess">${SIGNE.essentiel}</i>Page essentielle</p></div>` : '') + '<ul class="nu">' + nodes.map(n => {
    const [, code, titre] = (n.m || n.t).match(/^(U\d)\s*-\s*(.*)$/) || [null, '', n.m || n.t];
    const ouvert = contains(n, current);
    const nom = `${pageIc(n.h)}<span>${code ? `<b>${code}</b>` : ''}${esc(titre)}</span>`;
    return `<li class="nu-u"><a href="${url(n.h)}"${cls(n, 'nu-tete')}${n.h === current ? ' aria-current="page"' : ''}>${nom}</a>`
      + `<button type="button" class="nu-tete nu-plier" aria-expanded="${ouvert}" aria-controls="nu-${n.h}">${nom}${chev}</button>`
      + `<ul id="nu-${n.h}"><li class="nu-tout">${lien(Object.assign({}, n, { t: 'Présentation', m: '' }), cls(n, ''))}</li>${(n.c || []).map(p => `<li>${lien(p, cls(p, ''))}</li>`).join('')}</ul></li>`;
  }).join('') + '</ul>';

  const items = groups.map((g, i) => {
    const isCur = g.h ? contains(g, current) : g.c.some(k => contains(k, current)) || (g === seq && current === 'plan-des-unites');
    const label = g.h === 'index' ? 'Accueil' : g.h && g.h.startsWith('mes-outils') ? 'Mes outils' : g.h === 'mes-ressources' ? 'Ressources' : g.t;
    if (!g.c) return `<li><a class="pill${isCur ? ' current' : ''}${g.h === 'index' ? ' accueil-btn' : ''}" href="${url(g.h)}"${g.h === 'index' ? ' title="Accueil"' : ''}>${icon(g.icon)}<span>${esc(label)}</span></a></li>`;
    const top = g.h ? [{ t: g.t, h: g.h }].concat([]) : [];
    const inner = g.h ? list([Object.assign({}, g)], 1) : g === seq ? panneau(g.c) : list(g.c, 1);
    const large = g === seq;
    return `<li${large ? ' class="nav-large"' : ''}><button class="pill${isCur ? ' current' : ''}${g.h === 'mes-ressources' ? ' accueil-btn" title="Ressources' : ''}" type="button" aria-expanded="false" aria-controls="dd${i}">${icon(g.icon)}<span>${esc(label)}</span>${chev}</button><div class="dropdown" id="dd${i}">${inner}</div></li>`;
  }).join('');

  const header = document.getElementById('site-header');
  if (header) {
    header.outerHTML = `<header class="site-header"><div class="header-inner">
      <a class="brand" href="${root}index.html" aria-label="Formation numérique, accueil"><img src="${root}assets/img/logo.png" alt=""><span>Formation <b>numérique</b></span></a>
      <button class="pill burger" type="button" aria-expanded="false" aria-controls="mainnav">${icon('menu')}<span>Menu</span></button>
      <nav class="mainnav" id="mainnav" aria-label="Navigation principale"><ul>${items}</ul></nav>
      <a class="pill pass-btn${current === 'mon-passeport-jedi' ? ' current' : ''}" href="${url('mon-passeport-jedi')}" aria-label="Mon passeport Jedi" title="Mon passeport Jedi"${current === 'mon-passeport-jedi' ? ' aria-current="page"' : ''}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/><circle cx="12" cy="8" r="6"/></svg></a>
      ${document.documentElement.classList.contains('mode-ok') ? `<button class="pill mode-btn" type="button" aria-label="Passer en mode sombre" title="Mode clair / sombre"><svg class="mode-soleil" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg><svg class="mode-lune" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.99 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.78 9.79z"/></svg></button>` : ''}
      <button class="pill aa-btn" type="button" aria-expanded="false" aria-controls="aa-pan" aria-label="Taille du texte et lecture à voix haute" title="Agrandir ou écouter le texte"><span aria-hidden="true">Aa</span></button>
      <button class="pill search-btn" type="button" aria-label="Rechercher dans le site" title="Rechercher (touche /)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><span>Rechercher</span></button>
    </div></header>`;
  }

  /* ---------- raccourci passeport : point vert = connecté, nombre = nouveaux badges du professeur ---------- */
  const passBtn = document.querySelector('.pass-btn');
  if (passBtn) {
    const lireJ = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
    const majPass = () => {
      const s = window.SUIVI_URL ? lireJ('fn-suivi', null) : null, b = lireJ('fn-jedi-badges', {});
      const n = lireJ('fn-jedi-nouveaux', []).filter(id => b[id]).length, ok = !!(s && !s.err);
      const old = passBtn.querySelector('.pass-info'); if (old) old.remove();
      if (n || ok) passBtn.insertAdjacentHTML('beforeend', `<span class="pass-info${n ? ' nb' : ''}" aria-hidden="true">${n || ''}</span>`);
      passBtn.setAttribute('aria-label', 'Mon passeport Jedi' + (ok ? ', connecté' : '') + (n ? `, ${n} nouveau${n > 1 ? 'x' : ''} badge${n > 1 ? 's' : ''}` : ''));
    };
    document.addEventListener('DOMContentLoaded', majPass);
    ['fn-ex-maj', 'fn-suivi-maj', 'fn-passeport-maj'].forEach(e => document.addEventListener(e, majPass));
    window.addEventListener('pageshow', majPass); window.addEventListener('storage', majPass);
  }

  /* ---------- mode clair / sombre ---------- */
  const modeBtn = document.querySelector('.mode-btn');
  if (modeBtn) {
    const html = document.documentElement;
    const sys = window.matchMedia('(prefers-color-scheme: dark)');
    const majBtn = () => {
      const sombre = html.dataset.mode === 'sombre';
      modeBtn.setAttribute('aria-label', sombre ? 'Passer en mode clair' : 'Passer en mode sombre');
      modeBtn.setAttribute('aria-pressed', String(sombre));
    };
    majBtn();
    /* Clin d'œil : une notification glisse depuis le coin supérieur droit à chaque changement de mode (Dark Vador en sombre, Yoda en clair) */
    let vador = null, minuteur = 0;
    const zoneVador = document.createElement('div');
    zoneVador.className = 'vador-zone'; zoneVador.setAttribute('role', 'status');
    document.body.append(zoneVador);
    const fermerVador = () => {
      if (!vador) return;
      clearTimeout(minuteur);
      const v = vador; vador = null;
      v.classList.add('part'); setTimeout(() => v.remove(), 500);
    };
    const bascule = () => {
      fermerVador();
      const sombre = html.dataset.mode === 'sombre';
      zoneVador.replaceChildren();
      vador = document.createElement('div');
      vador.className = sombre ? 'vador' : 'vador yoda';
      vador.innerHTML = sombre
        ? `<img src="${root}assets/img/mj/vador-tete.webp" alt="" width="483" height="484"><p>Bienvenue dans le côté obscur</p>`
        : `<img src="${root}assets/img/mj/yoda.webp" alt="" width="640" height="537"><p>Du côté lumineux, de retour tu es, jeune Padawan.</p>`;
      vador.addEventListener('click', fermerVador);
      zoneVador.append(vador);
      minuteur = setTimeout(fermerVador, sombre ? 4500 : 5500);
    };
    modeBtn.addEventListener('click', () => {
      html.dataset.mode = html.dataset.mode === 'sombre' ? 'clair' : 'sombre';
      try { localStorage.setItem('fn-mode', html.dataset.mode); } catch (e) {}
      majBtn(); bascule();
    });
    sys.addEventListener('change', e => {
      let choix = null;
      try { choix = localStorage.getItem('fn-mode'); } catch (err) {}
      if (!choix) { html.dataset.mode = e.matches ? 'sombre' : 'clair'; majBtn(); bascule(); }
    });
  }

  const footer = document.getElementById('site-footer');
  if (footer) {
    footer.outerHTML = `<footer class="site-footer"><div class="footer-inner">
      <span class="footer-ecole"><img class="footer-logo" src="${root}assets/img/logo-arn.png" alt="Athénée Royal de Nivelles" width="700" height="182"></span>
      <a class="footer-licence" href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.fr" target="_blank" rel="license noopener" title="Licence Creative Commons Attribution – Pas d’utilisation commerciale – Partage dans les mêmes conditions 4.0 International">CC BY-NC-SA 4.0</a>
      <a class="footer-ressources" href="${root}pages/ressources.html">Ressources utilisées</a>
      <a class="footer-ressources" href="${root}pages/parents.html">Parents</a>
      <a class="footer-contact" href="${root}pages/contact.html"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>Contact</a>
    </div></footer>`;
  }

  /* Menus déroulants (clic / toucher, compatible iPad) */
  const closeAll = except => document.querySelectorAll('.mainnav .pill[aria-expanded="true"]').forEach(b => {
    if (b !== except) { b.setAttribute('aria-expanded', 'false'); document.getElementById(b.getAttribute('aria-controls')).classList.remove('open'); }
  });
  document.querySelectorAll('.mainnav .pill[aria-controls]').forEach(b => b.addEventListener('click', e => {
    e.stopPropagation();
    const open = b.getAttribute('aria-expanded') !== 'true';
    closeAll(b);
    b.setAttribute('aria-expanded', String(open));
    document.getElementById(b.getAttribute('aria-controls')).classList.toggle('open', open);
  }));
  document.querySelectorAll('.nu-plier').forEach(b => b.addEventListener('click', () => {
    const open = b.getAttribute('aria-expanded') !== 'true';
    document.querySelectorAll('.nu-plier').forEach(x => x.setAttribute('aria-expanded', String(x === b && open)));
    if (open) b.scrollIntoView({ block: 'nearest' });
  }));
  const voile = document.createElement('div');
  voile.className = 'menu-voile';
  document.body.appendChild(voile);
  const fermerMenus = () => {
    closeAll();
    const nav = document.getElementById('mainnav'), bg = document.querySelector('.burger');
    if (nav) nav.classList.remove('open');
    if (bg) bg.setAttribute('aria-expanded', 'false');
  };
  voile.addEventListener('click', fermerMenus);
  document.addEventListener('click', e => { if (!e.target.closest('.dropdown')) closeAll(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') fermerMenus(); });

  const burger = document.querySelector('.burger');
  if (burger) burger.addEventListener('click', () => {
    const nav = document.getElementById('mainnav');
    const open = !nav.classList.contains('open');
    nav.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
  });

  /* Les activités intégrées prennent la hauteur de leur contenu */
  document.querySelectorAll('iframe[data-autoheight]').forEach(f => {
    const fit = () => {
      try {
        const d = f.contentDocument;
        if (!d || !d.body) return;
        const h = Math.max(d.documentElement.scrollHeight, d.body.scrollHeight);
        if (h > 200) f.style.height = h + 'px';
      } catch (e) { /* ouverture en file:// : on garde la hauteur par défaut */ }
    };
    f.addEventListener('load', () => {
      fit();
      try { new ResizeObserver(fit).observe(f.contentDocument.body); } catch (e) { }
      setTimeout(fit, 600);
    });
  });

  /* Page « Liens utiles »
     Source : le Google Sheet publié en CSV (window.LIENS_CSV dans liens.js).
     Si la feuille n'est pas joignable, la liste de secours window.LIENS est affichée. */
  const app = document.getElementById('liens-app');
  if (app && (window.LIENS_CSV || window.LIENS)) {
    const norm = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const parseCSV = text => {
      const rows = []; let row = [], cell = '', inQ = false;
      for (let i = 0; i < text.length; i++) {
        const c = text[i];
        if (inQ) { if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else inQ = false; } else cell += c; }
        else if (c === '"') inQ = true;
        else if (c === ',') { row.push(cell); cell = ''; }
        else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(cell); rows.push(row); row = []; cell = ''; }
        else cell += c;
      }
      if (cell !== '' || row.length) { row.push(cell); rows.push(row); }
      return rows.filter(r => r.some(x => x.trim() !== ''));
    };
    // Colonnes reconnues par leur titre (première ligne de la feuille), dans n'importe quel ordre.
    const COLS = { name: /^(nom|name|site|titre|ressource)/, description: /^desc/, categories: /^(cat|th[eè]m)/, url: /^(url|lien|adresse|link)/ };
    const fromCSV = text => {
      const rows = parseCSV(text); if (rows.length < 2) return [];
      const head = rows[0].map(h => norm(h).trim()), idx = {};
      Object.entries(COLS).forEach(([k, re]) => { idx[k] = head.findIndex(h => re.test(h)); });
      if (idx.name < 0 || idx.url < 0) throw new Error('Colonnes « Nom » et « URL » introuvables');
      const get = (r, k) => idx[k] >= 0 ? (r[idx[k]] || '').trim() : '';
      return rows.slice(1).map(r => ({ name: get(r, 'name'), description: get(r, 'description'), url: get(r, 'url'),
        categories: get(r, 'categories').split(/[,;|\n]/).map(x => x.trim()).filter(Boolean) })).filter(x => x.name && x.url);
    };
    let affichee = '';
    const show = list => {
    const cle = JSON.stringify(list.map(x => [x.name, x.url, x.description, x.categories]).sort());
    if (cle === affichee) return;                      // rien de neuf dans le Google Sheet : on ne touche à rien
    const avant = affichee && { q: app.querySelector('#q').value, cat: app.querySelector('#cat').value, foc: document.activeElement && app.contains(document.activeElement) ? document.activeElement.id : '' };
    affichee = cle;
    const items = [...list].map(x => Object.assign({ categories: [], description: '' }, x)).sort((a, b) => a.name.localeCompare(b.name, 'fr', { sensitivity: 'base' }));
    const cats = [...new Set(items.flatMap(x => x.categories))].sort((a, b) => a.localeCompare(b, 'fr'));
      app.innerHTML = `<div class="links-controls">
          <div><label for="q">Que recherches-tu ?</label><input id="q" type="search" placeholder="Un site, un thème, un mot-clé…" autocomplete="off"></div>
          <div><label for="cat">Thématique</label><select id="cat"><option value="">Toutes les thématiques</option>${cats.map(c => `<option>${esc(c)}</option>`).join('')}</select></div>
          <button class="btn ghost" type="button" id="reset">Tout afficher</button>
        </div><p class="links-count" id="count" role="status" aria-live="polite"></p><div class="links-grid" id="grid"></div>`;
      const q = app.querySelector('#q'), cat = app.querySelector('#cat'), grid = app.querySelector('#grid'), count = app.querySelector('#count');
      const href = u => /^https?:\/\//.test(u) ? u : 'https://' + u;
      const render = () => {
        const terms = norm(q.value).trim().split(/\s+/).filter(Boolean);
        const f = items.filter(x => (!cat.value || x.categories.includes(cat.value)) &&
          terms.every(t => norm([x.name, ...x.categories, x.description].join(' ')).includes(t)));
        count.textContent = f.length + ' ressource' + (f.length > 1 ? 's' : '') + ' sur ' + items.length;
        grid.innerHTML = f.length ? f.map(x => {
          const u = href(x.url); let host = u; try { host = new URL(u).hostname.replace(/^www\./, ''); } catch (e) { }
          return `<article class="link-card"><h3>${esc(x.name)}</h3><div class="tags">${x.categories.map(c => `<span class="tag">${esc(c)}</span>`).join('')}</div>
            <p>${esc(x.description)}</p><div class="link-bottom"><span class="domain">${esc(host)}</span>
            <a class="link-go" href="${esc(u)}" target="_blank" rel="noopener" aria-label="Ouvrir ${esc(x.name)} (nouvel onglet)">${icon('link')}</a></div></article>`;
        }).join('') : '<div class="empty">Aucun résultat. Essaie un autre mot-clé ou une autre thématique.</div>';
        if (!grid.dataset.vu) { grid.dataset.vu = '1'; if (window.revealScan) window.revealScan(); }
      };
      q.addEventListener('input', render); cat.addEventListener('change', render);
      app.querySelector('#reset').addEventListener('click', () => { q.value = ''; cat.value = ''; render(); q.focus(); });
      if (avant) { q.value = avant.q; cat.value = cats.includes(avant.cat) ? avant.cat : ''; grid.dataset.vu = '1'; }
      render();
      if (avant && avant.foc) { const f = document.getElementById(avant.foc); if (f) f.focus(); }
    };
    if (window.LIENS_CSV) {
      if ((window.LIENS || []).length) show(window.LIENS); else app.innerHTML = '<p class="links-count">Chargement des liens…</p>';
      fetch(window.LIENS_CSV, { cache: 'no-store' }).then(r => { if (!r.ok) throw new Error(r.status); return r.text(); })
        .then(t => { const list = fromCSV(t); if (!list.length) throw new Error('feuille vide'); show(list); })
        .catch(err => { console.warn('Liens utiles : Google Sheet indisponible, liste de secours utilisée.', err); show(window.LIENS || []); });
    } else show(window.LIENS);
  }
})();

/* Barre « étape précédente / étape suivante », commune aux onglets et aux guides à fiches */
function barreEtapes(i, noms, attr) {
  const b = (n, sens, mot) => n ? `<button type="button" class="btn ${sens === 'prec' ? 'ghost' : 'suiv'}" ${attr(sens === 'prec' ? i - 1 : i + 1)}>${sens === 'prec' ? '<i aria-hidden="true">←</i>' : ''}<span><small>${mot}</small>${n}</span>${sens === 'prec' ? '' : '<i aria-hidden="true">→</i>'}</button>` : '<span></span>';
  return b(noms[i - 1], 'prec', 'Étape précédente')
    + `<span class="guide-suite-n">${i === noms.length - 1 ? 'Dernière étape' : `Étape ${i + 1} sur ${noms.length}`}<span class="etape-points" aria-hidden="true">${noms.map((_, k) => `<i${k <= i ? ' class="ok"' : ''}></i>`).join('')}</span></span>`
    + b(noms[i + 1], 'suiv', 'Étape suivante');
}

/* ---------- Page essentielle ou bonus ----------
   Sur la page d'activité : à côté du fil d'Ariane. Sur la page d'une unité : sur chaque carte, avec le compte au-dessus. */
document.addEventListener('DOMContentLoaded', () => {
  const PU = window.PagesUnites, ici = document.body.dataset.page; if (!PU) return;
  const st = PU.statut(ici), fil = document.querySelector('main .hero .crumbs');
  if (st && fil) fil.insertAdjacentHTML('beforeend', PU.marque(st, st === 'bonus' ? 'Page bonus' : 'Page essentielle'));
  const bloc = /^u\d-/.test(ici || '') && document.getElementById('pages'); if (!bloc) return;
  const n = { essentiel: 0, bonus: 0 };
  bloc.querySelectorAll('.seq-act').forEach(c => {
    const s = PU.statut((c.getAttribute('href') || '').replace('.html', '')), v = c.querySelector('.seq-act-vis'); if (!s || !v || v.querySelector('.un-tag')) return;
    n[s]++; v.insertAdjacentHTML('beforeend', PU.marque(s, s === 'bonus' ? 'Bonus' : 'Essentiel'));
  });
  const pl = (k, a, b) => `${k} ${k > 1 ? b : a}`;
  bloc.querySelector('.section-head').insertAdjacentHTML('afterend', `<p class="un-statuts"><span>${PU.marque('essentiel', pl(n.essentiel, 'page essentielle', 'pages essentielles'))}<span>à faire en 1<sup>re</sup> année</span></span>${n.bonus ? `<span>${PU.marque('bonus', pl(n.bonus, 'page bonus', 'pages bonus'))} pour aller plus loin</span>` : ''}</p>`);
});

/* ---------- Parcours essentiel ----------
   Le menu des parties est partagé en deux : ce qu'il faut faire, puis « Pour approfondir ».
   PARCOURS : page: [durée estimée en minutes (0 = deux séances), 'parties essentielles'] ; la vidéo et l'évaluation s'ajoutent seules.
   Les parties essentielles doivent couvrir toutes les notions de l'évaluation (evaluations.js) : voir outils/parcours_test.mjs.
   Une étape se coche seule : vidéo regardée, dernier exercice de la partie terminé, liste de la mission complète, ou partie lue jusqu'en bas s'il n'y a pas d'exercice
   (fn-parcours, sur l'appareil seulement). Ce bloc passe avant les guides et la navigation, qui suivent l'ordre des boutons. */
(function () {
  'use strict';
  const PARCOURS = {
    'architecture-de-lordinateur': [0, 'explorer comparer connecteurs mission'],
    'explorateur-dinternet': [35, 'bases lab compare'],
    'impact-ecologique': [25, 'vie energie calcul'],
    'limites-de-lia': [35, 'lunes pieges detective reflexes'],
    'mes-mots-de-passe': [45, 'comprendre creer retenir enregistrer fuites double'],
    'programmer-la-microbit': [0, 'carte makecode defis bug'],
    'travailler-a-plusieurs': [0, 'outil coecrire ensemble collecter mission'],
    'comment-apprend-une-ia': [45, 'regles etapes entraine'],
    'gerer-mes-fichiers': [35, 'ou enregistrer organiser nommer telecharger pratiques'],
    'info-ou-intox': [45, 'vrai-faux tri enquete ia page-modifiee partager'],
    'ma-vie-privee': [45, 'traces reglages wifi'],
    'pegi': [45, 'decouvrir pictos age reflexes mission'],
    'que-faire-si': [45, 'reflexes harcelement temoin situations aide'],
    'communiquer-a-lere-du-numerique': [45, 'snapchat recommandations fournisseurs choisir pratiques'],
    'gratuit-ou-payant': [30, 'modeles produit contreparties questions jouer'],
    'les-algorithmes': [30, 'comprendre robot partout'],
    'maitriser-les-e-mails': [40, 'decouvrir rediger gerer traiter suspect'],
    'mon-temps-d-ecran': [35, 'bien-etre test attention journal reglages conseils'],
    'premiers-pas-tableur': [45, 'decouvrir calculer graphique mission'],
    'rechercher-et-verifier': [45, 'chercher documents verifier'],
    'word-sur-ipad': [0, 'decouvrir mise-en-page pdf partager mission'],
    'ecrire-un-bon-prompt': [25, 'recette avantapres testeur'],
    'ia-et-mes-donnees': [35, 'donnees energie choisir partage'],
    'les-formats-de-fichiers': [45, 'decouvrir trier logiciels exporter mission'],
    'mes-droits-en-ligne': [30, 'droits retirer expression jeu'],
    'netiquette': [30, 'definition ou regles malentendus pourquoi questions'],
    'presenter-avec-keynote': [0, 'preparer diapos animer app oral mission'],
    'tailles-de-fichiers': [35, 'bit octet unites tailles calculer supports']
  };
  const page = document.body.dataset.page, P = PARCOURS[page], nav = document.querySelector('.ar-onglets, .xp-tabs, .guide-menu'); if (!P || !nav) return;
  const CLE = 'fn-parcours', tout = () => { try { return JSON.parse(localStorage.getItem(CLE)) || {}; } catch (e) { return {}; } };
  const cle = b => b.dataset.tab || b.dataset.view || b.dataset.theme, B = [...nav.querySelectorAll('button')], bouton = id => B.find(b => cle(b) === id);
  const E = ['intro-video', ...P[1].split(' '), 'evaluation'].filter(bouton), partie = id => document.getElementById(id) || document.querySelector(`section[data-theme="${id}"]`);
  const autres = B.filter(b => !E.includes(cle(b)));
  const groupe = (cl, titre) => { const g = document.createElement('div'); g.className = 'pc-g ' + cl; g.setAttribute('role', 'group'); g.setAttribute('aria-label', titre); g.innerHTML = `<p class="pc-t"><strong>${titre}</strong> <span></span> <em></em></p><div class="pc-b"></div>`; return g; };
  const g1 = groupe('pc-ess', window.PagesUnites && PagesUnites.statut(page) === 'bonus' ? 'Parcours de la page' : 'Parcours essentiel'), g2 = groupe('pc-plus', 'Pour approfondir');
  const numero = b => b.querySelector(':scope > span, :scope > b');
  E.forEach((id, i) => {
    const b = bouton(id), n = document.createElement('span'), t = partie(id)?.querySelector(':scope > h2 > span'); n.className = 'pc-n';
    n.innerHTML = `<b>${i + 1}</b><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>`;
    numero(b)?.remove(); b.prepend(n); g1.lastChild.append(b);
    if (t && /^\d+$/.test(t.textContent.trim())) t.textContent = String(i + 1).padStart(2, '0');   // titres numérotés des guides
  });
  B.forEach(b => b.childNodes.forEach(x => { if (x.nodeType === 3) x.data = x.data.replace(/ (?=[?!:])/g, '\u00a0'); }));   // jamais de « ? » seul à la ligne
  autres.forEach(b => { numero(b)?.remove(); g2.lastChild.append(b); const t = partie(cle(b))?.querySelector(':scope > h2 > span'); if (t && /^\d+$/.test(t.textContent.trim())) t.remove(); });
  g2.querySelector('.pc-t span').textContent = 'Si tu as fini, ou si on te le demande en classe';
  nav.classList.add('pc'); nav.append(g1); if (autres.length) nav.append(g2);
  /* Ce qu'il reste à faire pour cocher l'étape ouverte */
  const consigne = {}, ouverte = () => E.find(id => bouton(id).getAttribute('aria-pressed') === 'true');
  const aider = () => { const id = ouverte(), em = g1.querySelector('.pc-t em'), t = id && !(tout()[page] || {})[id] && consigne[id] || ''; if (em.textContent !== t) em.textContent = t; };
  new MutationObserver(aider).observe(nav, { subtree: true, attributes: true, attributeFilter: ['aria-pressed'] });
  const afficher = () => {
    const f = tout()[page] || {}, n = E.filter(id => f[id]).length;
    E.forEach(id => { const b = bouton(id); b.classList.toggle('pc-fait', !!f[id]); if (f[id]) b.setAttribute('aria-description', 'Étape faite'); else b.removeAttribute('aria-description'); });
    g1.classList.toggle('pc-fini', n === E.length);
    g1.querySelector('.pc-t span').textContent = n === E.length ? 'Terminé, bravo !' : n ? `${n} étape${n > 1 ? 's' : ''} sur ${E.length}` : `${E.length} étapes, ${P[0] ? `environ ${P[0]} minutes` : 'en deux séances'}`;
    aider();
  };
  const cocher = id => { const t = tout(); if (t[page] && t[page][id]) return; (t[page] = t[page] || {})[id] = 1; try { localStorage.setItem(CLE, JSON.stringify(t)); } catch (e) { } afficher(); };
  afficher();
  /* Pas de bouton seul sur la dernière ligne : on passe à trois par ligne */
  const ranger = () => [g1, g2].forEach(g => {
    const z = g.lastChild, L = [...z.children]; z.classList.remove('pc-3'); if (L.length < 4 || !z.offsetWidth) return;
    if (L[L.length - 1].offsetTop > L[L.length - 2].offsetTop + 9) z.classList.add('pc-3');
  });
  let large = 0; new ResizeObserver(() => { if (nav.clientWidth !== large) { large = nav.clientWidth; ranger(); } }).observe(nav); document.fonts?.ready.then(ranger);
  document.addEventListener('DOMContentLoaded', () => setTimeout(() => {   // une fois les exercices construits
    const lire = [];
    E.forEach(id => {
      const z = partie(id); if (!z) return;
      if (id === 'intro-video') {
        const v = z.querySelector('video'); if (!v) return;
        consigne[id] = 'Pour cocher cette étape, regarde la vidéo.';
        let vu = 0, d = 0;   // il faut avoir regardé, pas seulement avancé jusqu'à la fin
        v.addEventListener('timeupdate', () => { const e = v.currentTime - d; if (e > 0 && e < 2) vu += e; d = v.currentTime; if (v.duration && vu > v.duration * .8) cocher(id); });
        return;
      }
      const ex = [...z.querySelectorAll('.ex[data-ex], .cx-jeu')].pop();
      consigne[id] = id === 'evaluation' ? 'Pour cocher cette étape, termine l’évaluation.' : ex ? 'Pour cocher cette étape, termine le dernier exercice.' : 'Pour cocher cette étape, lis la partie jusqu’en bas.';
      const fiche = id === 'mission' && !ex && z.querySelector('[data-memo]');
      if (fiche) {   // mission : toute la liste cochée ; PEGI (cases = pictogrammes) : nom, âge et avis complétés
        const analyse = page === 'pegi', C = [...fiche.querySelectorAll('input[type=checkbox]')];
        consigne[id] = analyse ? 'Pour cocher cette étape, complète ton analyse.' : 'Pour cocher cette étape, coche tout ce qui est fait dans ta mission.';
        const voir = () => { if (analyse ? [...fiche.querySelectorAll('input[type=text], textarea')].every(x => x.value.trim()) && fiche.querySelector('input[type=radio]:checked') : C.length && C.every(x => x.checked)) cocher(id); };
        ['input', 'change'].forEach(t => fiche.addEventListener(t, voir)); voir(); return;
      }
      if (!ex) { lire.push({ id, z, t: 0 }); return; }
      const voir = () => { if (ex.matches('.fini') || ex.querySelector('.fq-bilan, .cx-final') || /^Score/.test(ex.querySelector('.ex-score')?.textContent || '')) cocher(id); };
      new MutationObserver(voir).observe(ex, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['class'] }); voir();
    });
    if (lire.length) setInterval(() => {   // partie sans exercice : au moins 20 secondes, et le bas de la partie vu
      if (document.hidden) return;
      lire.forEach(x => { if (!x.z.getClientRects().length) return; x.t++; const r = x.z.getBoundingClientRect(); if (r.bottom < innerHeight + 60 && r.bottom > 0) x.bas = 1; if (x.bas && x.t >= 20) cocher(x.id); });
    }, 1000);
    /* badge déjà obtenu (autre appareil, élève reconnecté) : l'évaluation est faite */
    const id = partie('evaluation')?.querySelector('.cx-jeu')?.id;
    const badge = () => { try { if (id && (JSON.parse(localStorage.getItem('fn-jedi-quiz')) || {})[id]) cocher('evaluation'); } catch (e) { } afficher(); };
    document.addEventListener('fn-ex-maj', badge); badge();
  }, 0));
})();

/* Étape précédente / suivante : on compte seulement les parties du groupe ouvert (parcours essentiel ou « Pour approfondir ») */
function pasDuGroupe(nav, ici, boutons, nom, attr) {
  const g = ici.closest('.pc-g'), L = g ? boutons.filter(b => g.contains(b)) : boutons, i = L.indexOf(ici);
  nav.innerHTML = barreEtapes(i, L.map(nom), k => attr(L[k]));
  if (g && g.matches('.pc-plus')) nav.querySelector('.guide-suite-n').firstChild.data = `Pour approfondir, ${i + 1} sur ${L.length}`;
}

/* Guides à fiches (page « Mes identifiants », modèle de la page Teams) */
(function () {
  'use strict';
  const guide = document.querySelector('.guide');
  if (!guide) return;
  const themes = [...guide.querySelectorAll('.theme')];
  guide.querySelectorAll('.guide-menu button[data-theme="all"]').forEach(b => b.remove());
  const btns = [...guide.querySelectorAll('.guide-menu button')];
  let theme = themes.length ? themes[0].dataset.theme : 'all';
  /* En bas du guide : thème précédent / suivant (plus de bouton « Tous les thèmes ») */
  const nomTheme = id => { const b = btns.find(x => x.dataset.theme === id); if (!b) return ''; const n = b.querySelector('span'); return b.textContent.replace(n ? n.textContent : '', '').trim(); };
  const suite = document.createElement('nav');
  suite.className = 'guide-suite etape-suite'; suite.setAttribute('aria-label', 'Thème précédent ou suivant');
  if (themes.length > 1) themes[themes.length - 1].after(suite);
  function majSuite() {
    const ici = btns.find(b => b.dataset.theme === theme);
    suite.hidden = !ici;
    if (ici) pasDuGroupe(suite, ici, btns, b => nomTheme(b.dataset.theme), b => `data-suite="${b.dataset.theme}"`);
  }

  function apply() {
    themes.forEach(t => { t.hidden = t.dataset.theme !== theme; });
    btns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.theme === theme)));
    majSuite();
  }
  function select(t, scroll) {
    theme = t; apply();
    history.replaceState(null, '', '#' + t);
    if (scroll) guide.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  btns.forEach(b => b.addEventListener('click', () => select(b.dataset.theme)));
  guide.addEventListener('click', e => {
    const sv = e.target.closest('[data-suite]');
    if (sv) { select(sv.dataset.suite, true); return; }
    const go = e.target.closest('[data-goto]');
    if (go) {
      e.preventDefault(); select(go.dataset.goto, !go.dataset.fiche);
      const cible = go.dataset.fiche && [...document.querySelectorAll('#' + go.dataset.goto + ' .fiche')].find(f => f.querySelector('summary').textContent.includes(go.dataset.fiche));
      const f = cible || document.querySelector('#' + go.dataset.goto + ' .fiche');
      if (f) { f.open = true; if (window.Volets) Volets.ouvrir(f); if (cible) f.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      return;
    }
    const img = e.target.closest('.fiche-body img');
    if (img && !img.closest('a, button, label, summary, .topic-icon')) {   // ni les boutons, ni les choix de réponse, ni les logos
      const layer = document.createElement('div');
      layer.className = 'zoom-layer'; layer.innerHTML = `<img src="${img.src}" alt="${img.alt || ''}">`;
      layer.addEventListener('click', () => layer.remove());
      document.addEventListener('keydown', function esc(ev) { if (ev.key === 'Escape') { layer.remove(); document.removeEventListener('keydown', esc); } });
      document.body.appendChild(layer);
    }
  });
  const start = location.hash.slice(1);
  if (themes.some(t => t.dataset.theme === start)) theme = start;
  apply();
})();

/* ---------- Navigation commune des pages d'activité ----------
   .etape-suite : étape précédente / suivante sous les onglets (les guides à fiches ont la leur, plus haut).
   La barre « Changer de page » du bas a été retirée à la demande du prof (31/12/2026) : ne pas la remettre. */
(function () {
  'use strict';
  const main = document.querySelector('main'); if (!main) return;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const barre = document.querySelector('.ar-onglets, .xp-tabs');
  const onglets = barre ? [...barre.querySelectorAll('[data-tab], [data-view]')] : [];
  if (onglets.length > 1) {
    const zone = barre.closest('.archi, .xp'), sections = [...zone.children].filter(e => e.tagName === 'SECTION');
    const nom = b => { const c = b.cloneNode(true); c.querySelectorAll('span, b').forEach(n => n.remove()); return c.textContent.trim(); };
    const nav = document.createElement('nav');
    nav.className = 'guide-suite etape-suite'; nav.setAttribute('aria-label', 'Étape précédente ou suivante');
    (zone.matches('.xp') ? zone : sections[sections.length - 1]).after(nav);
    const maj = () => {
      const ici = onglets.find(b => b.getAttribute('aria-pressed') === 'true') || onglets[0];
      pasDuGroupe(nav, ici, onglets, o => esc(nom(o)), o => `data-pas="${onglets.indexOf(o)}"`);
    };
    nav.addEventListener('click', e => {
      const b = e.target.closest('[data-pas]'); if (!b) return;
      const cible = onglets[+b.dataset.pas]; cible.click(); cible.focus({ preventScroll: true });
      window.scrollTo({ top: barre.getBoundingClientRect().top + window.scrollY - 90, behavior: 'instant' });
    });
    new MutationObserver(maj).observe(barre, { subtree: true, attributes: true, attributeFilter: ['aria-pressed'] });
    maj();
  }
})();

/* ---------- Apparition des box au défilement ----------
   Chaque box (carte, tuile, fiche, bandeau…) glisse vers le haut en apparaissant
   quand elle entre dans l'écran ; celles qui arrivent ensemble se suivent. */
(function () {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!('IntersectionObserver' in window) || !document.body.animate || reduce) { window.revealScan = () => {}; return; }
  const SEL = ['.hero .crumbs', '.hero .lead', 'main .card', 'main .tile', 'main .outil', 'main details.fiche', 'main .band', 'main .section-head',
    'main .theme > h2', 'main .quote', 'main .link-card', 'main .guide-menu', 'main .page-jump',
    'main .rc-carte', 'main .rc-systeme', 'main .rc-mode', 'main .periodic .toolbar', 'main .periodic .board-top', 'main .table-card', 'main .links-controls', 'main .aide-intro'].join(',');
  const vus = new WeakSet();
  let file = [], prevu = false;
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); file.push(e.target); } });
    if (prevu) return; prevu = true;
    requestAnimationFrame(() => {
      prevu = false;
      const lot = file.sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top || a.getBoundingClientRect().left - b.getBoundingClientRect().left);
      file = [];
      lot.forEach((el, i) => {
        el.classList.remove('rv');
        const titre = el.matches('h2, .band, .section-head');
        el.animate([{ opacity: 0, transform: `translateY(${titre ? 26 : 18}px)` }, { opacity: 1, transform: 'none' }],
          { duration: 620, delay: Math.min(i, 6) * 90, easing: 'cubic-bezier(.22,.75,.25,1)', fill: 'backwards' });
      });
    });
  }, { rootMargin: '0px 0px -6% 0px' });
  window.revealScan = function () {
    document.querySelectorAll(SEL).forEach(el => {
      if (vus.has(el)) return;
      const parent = el.parentElement && el.parentElement.closest(SEL);
      if (parent && !el.matches('.tile, .outil, .link-card, details.fiche, .theme > h2')) return;
      if (parent && parent.matches('.card') && !el.matches('details.fiche')) return;
      vus.add(el); el.classList.add('rv'); io.observe(el);
    });
  };
  window.revealScan();
})();

/* ---------- Titres de page : toujours sur une ligne (la taille s'adapte, sauf sur téléphone) ---------- */
(function () {
  const h = document.querySelector('main .hero h1');
  if (!h) return;
  function ajuster() {
    h.style.fontSize = ''; h.classList.remove('une-ligne');
    if (innerWidth < 600) return;
    h.classList.add('une-ligne');
    const t = parseFloat(getComputedStyle(h).fontSize), r = document.createRange();
    r.selectNodeContents(h);
    const l = r.getBoundingClientRect().width + t * .35, place = h.parentElement.clientWidth;   // .35 : le point final
    if (l > place) h.style.fontSize = Math.max(30, Math.floor(t * place / l)) + 'px';
  }
  ajuster();
  let w = innerWidth;
  addEventListener('resize', () => { if (innerWidth !== w) { w = innerWidth; ajuster(); } });
})();

/* ---------- Onglets sur plusieurs rangées : on équilibre (3 + 3 plutôt que 5 + 1) ---------- */
(function () {
  const barres = () => [...document.querySelectorAll('.ar-onglets, .xp-tabs, .guide-menu, .rs-onglets, .pl-filtres, .mo-onglets')];
  const rangees = b => {
    const R = {};
    b.querySelectorAll('button').forEach(x => { if (x.offsetWidth) R[x.offsetTop] = (R[x.offsetTop] || 0) + 1; });
    return Object.keys(R).map(Number).sort((p, q) => p - q).map(k => R[k]);
  };
  function equilibrer() {
    barres().forEach(b => {
      b.querySelectorAll('.coupe').forEach(c => c.remove()); b.style.rowGap = '';
      const poser = v => { b.style.maxWidth = v ? v + 'px' : ''; };
      poser(0);
      const L = rangees(b), B = [...b.querySelectorAll('button')].filter(x => x.offsetWidth);
      if (L.length < 2 || Math.max(...L) - L[L.length - 1] < 2) return;
      const W = b.offsetWidth;
      let ok = W, trop = W * .4;               // plus petite largeur qui garde le même nombre de rangées
      while (ok - trop > 3) {
        const m = (ok + trop) / 2;
        poser(m);
        if (rangees(b).length > L.length) trop = m; else ok = m;
      }
      poser(Math.ceil(ok));
      const N = rangees(b);
      poser(0);
      if (N.length > L.length || N[N.length - 1] <= L[L.length - 1]) return;
      /* La barre garde toute la largeur : on force seulement le passage à la ligne aux bons endroits */
      const ecart = parseFloat(getComputedStyle(b).rowGap) || 0;
      let i = 0;
      N.slice(0, -1).forEach(n => { i += n; const c = document.createElement('i'); c.className = 'coupe'; c.setAttribute('aria-hidden', 'true'); B[i].before(c); });
      b.style.rowGap = ecart / 2 + 'px';       // la coupure compte pour une rangée vide, donc deux demi-écarts
    });
  }
  const lancer = () => requestAnimationFrame(equilibrer);
  if (document.readyState === 'complete') lancer(); else { document.addEventListener('DOMContentLoaded', lancer); addEventListener('load', lancer); }
  let w = innerWidth;
  addEventListener('resize', () => { if (innerWidth !== w) { w = innerWidth; lancer(); } });
  new MutationObserver(lancer).observe(document.documentElement, { attributes: true, attributeFilter: ['data-texte'] });   // réglage « Aa »
})();

/* ---------- Titres de page : frappe au clavier, puis le point en couleur ----------
   Le titre s'écrit lettre par lettre derrière un curseur qui clignote (le mot
   en fuchsia garde sa couleur). Une fois écrit, le curseur s'efface et le point
   fuchsia tombe sur la dernière lettre, qui s'écrase et change un instant de
   nuance, avant de rebondir jusqu'à sa place. Pas d'animation au survol.
   Titre en question (« … ? ») : pas de point,
   c'est le « ? » qui rebondit. Rien ne bouge si l'appareil demande de réduire
   les animations. */
(function () {
  const h = document.querySelector('main h1');
  if (!h || !h.animate) return;
  const acc = h.querySelector('.accent') || h;
  const walker = document.createTreeWalker(acc, NodeFilter.SHOW_TEXT);
  let last = null; while (walker.nextNode()) if (walker.currentNode.data.trim()) last = walker.currentNode;
  if (!last) return;
  const txt = last.data.replace(/\s+$/, '');
  const ch = txt.slice(-1);
  const lettre0 = document.createElement('span');
  lettre0.className = 'titre-lettre'; lettre0.textContent = ch;
  /* Le dernier mot, sa dernière lettre et le point restent ensemble sur la même ligne. */
  const debut = txt.slice(0, -1), coupe = debut.search(/\S*$/);
  last.data = debut.slice(0, coupe);
  const fin = document.createElement('span');
  fin.className = 'titre-fin';
  if (debut.slice(coupe)) fin.appendChild(document.createTextNode(debut.slice(coupe)));
  fin.appendChild(lettre0);
  last.parentNode.insertBefore(fin, last.nextSibling);
  const question = /[?!…]/.test(ch);
  if (!question) {
    const d = document.createElement('span');
    d.className = 'titre-point'; d.textContent = '.'; d.setAttribute('aria-hidden', 'true');
    const apres = document.createRange(); apres.setStartAfter(fin); apres.setEndAfter(h.lastChild);
    if (apres.toString().trim()) h.appendChild(d); else fin.appendChild(d);
  }
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  /* couleur du mot (celle de l'unité), relue à chaque fois : elle change en mode sombre */
  const teinteDe = n => { const s = document.createElement('i'); s.style.color = `var(${n})`; h.appendChild(s); const c = getComputedStyle(s).color; s.remove(); return c; };
  const TEINTES = ['--accent-vif', '--accent-dark'];
  let tour = 0;
  const lettre = () => h.querySelector('.titre-lettre');
  const point = () => h.querySelector('.titre-point');

  function ecrase(l, c, T, k) {
    const BASE = getComputedStyle(l).color;
    l.style.transformOrigin = '50% 100%';
    return l.animate([
      { transform: 'none', color: BASE, offset: 0 },
      { transform: 'none', color: BASE, offset: k },
      { transform: 'scale(1.12, .82)', color: c, offset: k + .04 },
      { transform: 'scale(.95, 1.08)', color: c, offset: k + .12 },
      { transform: 'none', color: c, offset: k + .22 },
      { transform: 'none', color: BASE, offset: Math.min(k + .48, .98) },
      { transform: 'none', color: BASE, offset: 1 }
    ], { duration: T, easing: 'ease-out' });
  }
  /* Écart entre le point posé et le haut de la dernière lettre. */
  function ecart(dot, l, fs) {
    const rd = dot.getBoundingClientRect(), rl = l.getBoundingClientRect();
    return { dx: (rl.left + rl.width / 2) - (rd.left + rd.width / 2), dy: (rl.top + fs * .16) - (rd.bottom - fs * .2) };
  }
  const pos = (x, y, o) => ({ transform: `translate(${x}px, ${y}px)`, offset: o });

  /* Arrivée du point après la frappe : il tombe sur la lettre, puis rebondit à sa place. */
  function arriver() {
    const l = lettre(), dot = point(), c = teinteDe(TEINTES[tour++ % TEINTES.length]);
    const fs = parseFloat(getComputedStyle(h).fontSize);
    if (!dot) {
      l.animate([{ translate: '0 0' }, { translate: `0 ${-fs * .28}px`, offset: .25 }, { translate: '0 0', offset: .45 }, { translate: '0 0' }], { duration: 900, easing: 'ease-in-out' });
      return ecrase(l, c, 900, .42).finished;
    }
    const { dx, dy } = ecart(dot, l, fs), T = 1000;
    dot.style.opacity = '';
    dot.animate([
      { transform: `translate(${dx}px, ${dy - fs * 1.4}px)`, opacity: 0, offset: 0, easing: 'cubic-bezier(.5,0,1,.6)' },
      { transform: `translate(${dx}px, ${dy - fs * 1.1}px)`, opacity: 1, offset: .08, easing: 'cubic-bezier(.5,0,1,.6)' },
      pos(dx, dy, .36), pos(dx * .5, -fs * .32, .62), pos(0, 0, .82), pos(0, -fs * .05, .91), pos(0, 0, 1)
    ], { duration: T });
    dot.animate([{ color: c }, { color: c, offset: .55 }, { color: getComputedStyle(dot).color, offset: .8 }, { color: getComputedStyle(dot).color }], { duration: T });
    return ecrase(l, c, T, .36).finished;
  }

  /* Frappe au clavier : chaque caractère apparaît derrière le curseur, sans
     que la mise en page bouge (les lettres sont déjà là, invisibles). */
  function frapper() {
    const unites = [];
    const tw = document.createTreeWalker(h, NodeFilter.SHOW_TEXT);
    const noeuds = []; while (tw.nextNode()) noeuds.push(tw.currentNode);
    noeuds.forEach(n => {
      if (n.parentElement.closest('.titre-point')) return;
      if (n.parentElement.classList.contains('titre-lettre')) { unites.push(n.parentElement); return; }
      const frag = document.createDocumentFragment();
      [...n.data].forEach(c => { const s = document.createElement('span'); s.className = 'frappe'; s.textContent = c; frag.appendChild(s); unites.push(s); });
      n.parentNode.replaceChild(frag, n);
    });
    unites.forEach(u => u.classList.add('frappe-cache'));
    const dot = point(); if (dot) dot.style.opacity = '0';
    const curseur = document.createElement('span');
    curseur.className = 'frappe-curseur'; curseur.setAttribute('aria-hidden', 'true');
    unites[0].parentNode.insertBefore(curseur, unites[0]);
    h.classList.add('frappe-en-cours');
    const pas = Math.max(38, Math.min(75, 1300 / unites.length));
    let i = 0;
    return new Promise(fini => {
      function suivant() {
        if (i >= unites.length) {
          setTimeout(() => {
            curseur.remove(); h.classList.remove('frappe-en-cours');
            fini();
          }, 380);
          return;
        }
        const u = unites[i++];
        u.classList.remove('frappe-cache');
        u.parentNode.insertBefore(curseur, u.nextSibling);
        const espace = u.textContent === ' ';
        setTimeout(suivant, espace ? pas * .6 : pas * (.75 + Math.random() * .5));
      }
      setTimeout(suivant, 420);
    });
  }

  const pret = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  pret.then(frapper).then(arriver).catch(() => {});
})();

/* ---------- Recherche dans tout le site ----------
   Au premier usage, les pages du menu (nav.js) sont lues une fois et découpées
   en morceaux (page, section, fiche). L'index est gardé le temps de la visite. */
(function () {
  const btn = document.querySelector('.search-btn');
  if (!btn) return;
  const root = document.body.dataset.root || '';
  const url = h => h === 'index' ? root + 'index.html' : root + 'pages/' + h + '.html';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const nc = c => (c.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()[0] || ' ');
  const norm = s => Array.from(String(s), nc).join('');
  const propre = s => String(s).replace(/\s+/g, ' ').trim();
  const CLE = 'fn-recherche-v9';
  const VIDES = new Set('le la les un une des de du d l et ou en au aux a ce ces cet cette ton ta tes mon ma mes son sa ses se sur pour par avec dans qui que quoi est il elle je tu on ne pas plus comment faire'.split(' '));

  /* Pages du menu, avec leur chemin (fil d'Ariane) */
  const pages = [];
  (function walk(nodes, path) { (nodes || []).forEach(n => { pages.push({ h: n.h, t: n.t, path }); walk(n.c, path.concat(n.t)); }); })(window.NAV || [], []);
  pages.push({ h: 'chasse', t: 'La chasse aux easter eggs', path: [] }); // ouverte par l'accueil et le passeport
  pages.push({ h: 'parents', t: 'Pour les parents', path: [] }); // hors menu : ouverte par le pied de page

  const EXCLU = 'script,style,svg,iframe,nav,.guide-menu,.hero,button';
  function decoupe(doc, p) {
    const main = doc.querySelector('main'); if (!main) return [];
    const h1 = doc.querySelector('main h1');
    const lead = doc.querySelector('main .hero .lead');
    const titre = propre(h1 ? h1.textContent : p.t);
    const out = [{ h: p.h, path: p.path, page: titre, t: titre, x: propre(lead ? lead.textContent : ''), niv: 0 }];
    let cur = null;
    const bornes = new Set([...main.querySelectorAll('h2, h3, details.fiche > summary')].filter(el => el.matches('summary') || !el.closest('.fiche-body')));
    const w = doc.createTreeWalker(main, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode: n => n.nodeType === 1 && n.matches(EXCLU) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
    });
    let n, dans = null;
    while ((n = w.nextNode())) {
      if (n.nodeType === 1) {
        if (bornes.has(n)) {
          const span = n.matches('summary') ? n.querySelector('span:not(.topic-icon)') : null;
          const t = propre((span || n).textContent).replace(n.matches('.theme > h2') ? /^\d{2}\s+/ : /^$/, '');
          if (t) { cur = { h: p.h, path: p.path, page: titre, t, x: '', niv: n.matches('summary') ? 2 : 1 }; out.push(cur); dans = n; }
        }
        continue;
      }
      if (dans && dans.contains(n)) continue;
      if (cur) cur.x += ' ' + n.nodeValue; else out[0].x += ' ' + n.nodeValue;
    }
    out.forEach(d => { d.x = propre(d.x); d.nt = norm(d.t); d.nx = norm(d.x); });
    return out;
  }

  let index = null, prepa = null;
  function charge() {
    if (index) return Promise.resolve(index);
    if (prepa) return prepa;
    try { const c = JSON.parse(sessionStorage.getItem(CLE)); if (c && c.length) { index = c; return Promise.resolve(index); } } catch (e) { }
    const dp = new DOMParser();
    prepa = Promise.all(pages.map(p => fetch(url(p.h)).then(r => r.ok ? r.text() : '').then(html => html ? decoupe(dp.parseFromString(html, 'text/html'), p) : []).catch(() => [])))
      .then(parts => { index = parts.flat(); try { sessionStorage.setItem(CLE, JSON.stringify(index)); } catch (e) { } return index; });
    return prepa;
  }

  function cherche(q) {
    const tous = norm(q).trim().split(/[\s'’]+/).filter(w => w.length > 1 || /\d/.test(w));
    let termes = tous.filter(w => !VIDES.has(w));
    if (!termes.length) termes = tous;
    if (!termes.length) return [];
    const phrase = tous.length > 1 ? norm(q).trim().replace(/\s+/g, ' ') : '';
    const res = [];
    index.forEach(d => {
      let sc = 0;
      for (const w of termes) {
        const inT = d.nt.includes(w), inX = d.nx.includes(w);
        if (!inT && !inX) return;
        if (inT) sc += 30 + (new RegExp('(^|[^a-z0-9])' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).test(d.nt) ? 15 : 0);
        if (inX) sc += Math.min(8, d.nx.split(w).length - 1) * 2;
      }
      if (phrase) { if (d.nt.includes(phrase)) sc += 40; else if (d.nx.includes(phrase)) sc += 12; }
      sc += d.niv === 0 ? 6 : d.niv === 2 ? 3 : 0;
      res.push({ d, sc });
    });
    return { termes: phrase ? [phrase].concat(termes) : termes, liste: res.sort((a, b) => b.sc - a.sc).slice(0, 30) };
  }

  function surligne(txt, termes) {
    const n = norm(txt), marques = new Array(txt.length).fill(false);
    termes.forEach(w => { let i = n.indexOf(w); while (i > -1) { if (i === 0 || !/[a-z0-9]/.test(n[i - 1])) for (let k = i; k < i + w.length; k++) marques[k] = true; i = n.indexOf(w, i + 1); } });
    let html = '', ouvert = false;
    Array.from(txt).forEach((c, i) => { if (marques[i] !== ouvert) { html += marques[i] ? '<mark>' : '</mark>'; ouvert = marques[i]; } html += esc(c); });
    return html + (ouvert ? '</mark>' : '');
  }
  function extrait(d, termes) {
    if (!d.x) return '';
    let i = -1; for (const w of termes) { i = d.nx.indexOf(w); if (i > -1) break; }
    if (i < 0) return surligne(d.x.slice(0, 150) + (d.x.length > 150 ? '…' : ''), termes);
    const a = Math.max(0, i - 60), b = Math.min(d.x.length, i + 130);
    return (a ? '…' : '') + surligne(d.x.slice(a, b), termes) + (b < d.x.length ? '…' : '');
  }

  /* Fenêtre de recherche */
  const box = document.createElement('div');
  box.className = 'rech'; box.hidden = true;
  box.innerHTML = `<div class="rech-fond"></div><div class="rech-panneau" role="dialog" aria-modal="true" aria-label="Rechercher dans le site">
    <div class="rech-barre"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
    <input type="search" placeholder="Rechercher dans tout le site…" autocomplete="off" aria-label="Mot-clé"><button type="button" class="rech-fermer" >Fermer</button></div>
    <div class="rech-res" role="listbox"></div></div>`;
  document.body.appendChild(box);
  const input = box.querySelector('input'), zone = box.querySelector('.rech-res');
  const IDEES = ['mot de passe', 'Teams', 'iCloud', 'QR code', 'clavier', 'PDF', 'Pix', 'devoir'];
  let actif = -1, dernierFocus = null;

  function affiche() {
    const q = input.value;
    if (!q.trim()) { zone.innerHTML = '<p class="rech-info">Quelques idées :</p><div class="rech-idees">' + IDEES.map(i => `<button type="button">${esc(i)}</button>`).join('') + '</div>'; actif = -1; return; }
    if (!index) { zone.innerHTML = '<p class="rech-info">Préparation de la recherche…</p>'; charge().then(affiche); return; }
    const r = cherche(q);
    if (!r.liste || !r.liste.length) { zone.innerHTML = `<p class="rech-info">Aucun résultat pour « ${esc(q)} ». Essaie un autre mot.</p>`; actif = -1; return; }
    zone.innerHTML = `<p class="rech-info">${r.liste.length}${r.liste.length === 30 ? '+' : ''} résultat${r.liste.length > 1 ? 's' : ''}</p>` + r.liste.map(({ d }) => {
      const lien = url(d.h) + (d.niv ? '?voir=' + encodeURIComponent(d.t) : '');
      const chemin = d.path.concat(d.niv ? [d.page] : []).join(' › ');
      return `<a class="rech-item" role="option" href="${lien}"><span class="rech-chemin">${esc(chemin || 'Accueil')}</span><strong>${surligne(d.t, r.termes)}</strong>${d.x ? `<span class="rech-extrait">${extrait(d, r.termes)}</span>` : ''}</a>`;
    }).join('');
    actif = -1;
  }
  function ouvre() {
    dernierFocus = document.activeElement;
    box.hidden = false; document.documentElement.classList.add('rech-ouverte');
    input.focus(); input.select(); affiche(); charge();
  }
  function ferme() { box.hidden = true; document.documentElement.classList.remove('rech-ouverte'); if (dernierFocus) dernierFocus.focus(); }
  function bouge(dir) {
    const items = [...zone.querySelectorAll('.rech-item')]; if (!items.length) return;
    actif = (actif + dir + items.length) % items.length;
    items.forEach((a, i) => a.classList.toggle('actif', i === actif));
    items[actif].scrollIntoView({ block: 'nearest' });
  }
  let t;
  input.addEventListener('input', () => { clearTimeout(t); t = setTimeout(affiche, 120); });
  input.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); bouge(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); bouge(-1); }
    else if (e.key === 'Enter') { const a = zone.querySelectorAll('.rech-item')[Math.max(0, actif)]; if (a) { e.preventDefault(); location.href = a.href; } }
  });
  zone.addEventListener('click', e => { const b = e.target.closest('.rech-idees button'); if (b) { input.value = b.textContent; affiche(); input.focus(); } });
  box.querySelector('.rech-fond').addEventListener('click', ferme);
  box.querySelector('.rech-fermer').addEventListener('click', ferme);
  btn.addEventListener('click', ouvre);
  document.querySelectorAll('[data-ouvre-recherche]').forEach(b => b.addEventListener('click', ouvre));
  document.addEventListener('keydown', e => {
    if (!box.hidden && e.key === 'Escape') { ferme(); return; }
    const ecrit = /input|textarea|select/i.test(document.activeElement.tagName) || document.activeElement.isContentEditable;
    if (box.hidden && ((e.key === '/' && !ecrit) || (e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey)))) { e.preventDefault(); ouvre(); }
  });

  /* Arrivée depuis un résultat : ouvrir et montrer la fiche ou la section */
  const voir = new URLSearchParams(location.search).get('voir');
  if (voir) {
    const nv = norm(voir);
    const cible = [...document.querySelectorAll('main details.fiche > summary, main h2, main h3')].find(el => {
      const span = el.matches('summary') ? el.querySelector('span:not(.topic-icon)') : null;
      return norm(propre((span || el).textContent).replace(el.matches('.theme > h2') ? /^\d{2}\s+/ : /^$/, '')) === nv;
    });
    history.replaceState(null, '', location.pathname + location.hash);
    if (cible) {
      const det = cible.closest('details');
      if (det) det.open = true;
      const th = cible.closest('.theme');
      if (th && th.hidden) { const b = document.querySelector('.guide-menu button[data-theme="' + th.dataset.theme + '"]'); if (b) b.click(); }
      const bloc = cible.matches('summary') ? det : cible; // un titre rangé dans une fiche : on va au titre, pas en haut de la fiche
      if (parseFloat(getComputedStyle(bloc).scrollMarginTop) < 80) bloc.style.scrollMarginTop = '100px'; // sous la barre du haut
      setTimeout(() => {
        const sec = cible.closest('main section[hidden]'), ong = sec && document.querySelector('.ar-onglets [data-tab="' + sec.id + '"]');
        if (ong) ong.click();
        if (window.Volets) Volets.ouvrir(cible);
        const pan = cible.closest('.clavier-panneau');
        if (pan && window.montreCategorie) window.montreCategorie(pan.id.replace('cat-', ''), false);
        bloc.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // les images qui se chargent en route décalent la page : on se replace une fois, sauf si l'élève a déjà bougé
        let bouge = false; ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(e => addEventListener(e, () => { bouge = true; }, { once: true, passive: true }));
        [1000, 2000].forEach(t => setTimeout(() => { const y = bloc.getBoundingClientRect().top; if (!bouge && (y < 0 || y > innerHeight * .4)) bloc.scrollIntoView({ behavior: 'instant', block: 'start' }); }, t));
        bloc.classList.add('rech-flash'); setTimeout(() => bloc.classList.remove('rech-flash'), 2600);
      }, 350);
    }
  }
})();

/* ---------- Clavier : clic sur une catégorie (légende ou touche) → sa box de détails ---------- */
(function () {
  const legende = document.querySelector('.clavier-legende');
  if (!legende) return;
  const btns = [...document.querySelectorAll('.clavier-cat')];
  const zones = [...document.querySelectorAll('.clavier-zone')];
  const pans = [...document.querySelectorAll('.clavier-panneau')];
  function montre(cat, defile) {
    btns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.cat === cat)));
    zones.forEach(z => z.classList.toggle('actif', z.dataset.cat === cat));
    pans.forEach(p => { p.hidden = p.id !== 'cat-' + cat; });
    const p = document.getElementById('cat-' + cat);
    if (p) {
      p.querySelectorAll('.rv').forEach(e => e.classList.remove('rv'));
      if (defile !== false) setTimeout(() => p.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
    }
  }
  window.montreCategorie = montre;
  btns.concat(zones).forEach(b => b.addEventListener('click', () => montre(b.dataset.cat)));
})();

/* ---------- Claviers interactifs (raccourcis, caractères) : Windows / Mac et touches allumées ----------
   Chaque bloc .rc-module a son propre choix de système ; le dernier choix est retenu pour tous. */
(function () {
  const modules = [...document.querySelectorAll('.rc-module')];
  if (!modules.length) return;
  function systeme(mod, nom, memo) {
    mod.querySelectorAll('[data-systeme]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.systeme === nom)));
    mod.querySelectorAll('.rc-panneau').forEach(p => { p.hidden = p.dataset.sys !== nom; if (!p.hidden) p.querySelectorAll('.rv').forEach(e => e.classList.remove('rv')); });
    if (memo) try { localStorage.setItem('fn-systeme', nom); } catch (e) { }
  }
  let pref = null; try { pref = localStorage.getItem('fn-systeme'); } catch (e) { }
  modules.forEach(mod => {
    mod.querySelectorAll('[data-systeme]').forEach(b => b.addEventListener('click', () => systeme(mod, b.dataset.systeme, true)));
    if (pref === 'mac') systeme(mod, 'mac', false);
  });
  document.querySelectorAll('.rc-carte').forEach(carte => carte.addEventListener('click', () => {
    const pan = carte.closest('.rc-panneau'), keys = JSON.parse(carte.dataset.keys);
    pan.querySelectorAll('.rc-carte').forEach(c => c.setAttribute('aria-pressed', String(c === carte)));
    pan.querySelectorAll('[data-key]').forEach(k => k.classList.toggle('hot', keys.includes(k.dataset.key)));
    pan.querySelector('.rc-statut').textContent = (carte.dataset.statut || carte.querySelector('strong').textContent + ' : ' + keys.join(' + '));
    const kb = pan.querySelector('.rc-clavier-carte'), r = kb.querySelector('.rc-clavier').getBoundingClientRect();
    if (r.top < 70 || r.bottom > innerHeight) kb.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));
})();

/* ---------- Bascule AZERTY / QWERTY ---------- */
document.querySelectorAll('.dispo').forEach(bloc => {
  bloc.querySelectorAll('[data-dispo]').forEach(b => b.addEventListener('click', () => {
    bloc.querySelectorAll('[data-dispo]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    bloc.querySelectorAll('[data-dispo-img]').forEach(img => { img.hidden = img.dataset.dispoImg !== b.dataset.dispo; });
  }));
});

/* Accueil : retrouver le memoji caché à 4 endroits de la photo. La consigne et le score tiennent dans un point d'info : on le touche pour l'ouvrir ou le fermer */
document.querySelectorAll('[data-jeu]').forEach(photo => {
  const caches = [...photo.querySelectorAll('.cache')];
  const score = photo.querySelector('.cache-score'), texte = score.querySelector('.cs-t');
  const trouves = new Set();
  const minuteurs = new Map();
  const total = caches.length;
  const ouvrir = o => {
    score.classList.toggle('ouvert', o); score.setAttribute('aria-expanded', String(o));
    if (o) score.removeAttribute('aria-label'); else score.setAttribute('aria-label', 'Info sur la photo');
  };
  function maj() {
    if (trouves.size === total) {
      texte.innerHTML = '🎉 Bravo, tu m’as trouvé <b>' + total + '/' + total + '</b> · Rejouer';
      score.classList.add('gagne'); ouvrir(true);
      caches.forEach(c => { clearTimeout(minuteurs.get(c)); c.classList.add('vu', 'coucou'); });
    } else {
      texte.innerHTML = (trouves.size ? '🔎 Encore ! Retrouve M. François ' : '👀 Balaie la photo : retrouve M. François ') + '<b>' + trouves.size + '/' + total + '</b>';
    }
  }
  function chercher(e) {
    if (trouves.size === total || score.contains(e.target)) return;
    const r = photo.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    caches.forEach((c, i) => {
      const b = c.getBoundingClientRect();
      const cx = b.left - r.left + b.width / 2, cy = b.top - r.top + b.height;
      const proche = Math.hypot((x - cx) / r.width, (y - cy) / r.height * 0.6) < 0.07;
      if (proche) {
        clearTimeout(minuteurs.get(c));
        c.classList.add('vu');
        if (!trouves.has(i)) { trouves.add(i); maj(); }
      } else if (c.classList.contains('vu') && !minuteurs.get(c)) {
        minuteurs.set(c, setTimeout(() => { c.classList.remove('vu'); minuteurs.delete(c); }, 900));
      }
    });
  }
  photo.addEventListener('pointermove', chercher);
  photo.addEventListener('pointerdown', chercher);
  photo.addEventListener('pointerleave', () => { if (trouves.size < total) caches.forEach(c => { clearTimeout(minuteurs.get(c)); minuteurs.delete(c); c.classList.remove('vu'); }); });
  score.addEventListener('click', e => {
    e.stopPropagation();
    if (trouves.size < total) { ouvrir(!score.classList.contains('ouvert')); return; }
    ouvrir(false); trouves.clear(); score.classList.remove('gagne');
    caches.forEach(c => c.classList.remove('vu', 'coucou'));
    maj();
  });
  document.addEventListener('click', e => { if (trouves.size < total && !photo.contains(e.target)) ouvrir(false); });
  maj();
});

/* ===== Étapes glissables (carrousel) ===== */
document.querySelectorAll('[data-etapes]').forEach(bloc => {
  const piste = bloc.querySelector('.etapes-piste');
  const etapes = [...piste.children];
  if (!etapes.length) return;
  const points = [...bloc.querySelectorAll('.etapes-points button')];
  const prec = bloc.querySelector('[data-prec]'), suiv = bloc.querySelector('[data-suiv]');
  let actuelle = -1;
  // hauteur fixe = la plus grande étape : la boîte ne bouge plus d'une étape à l'autre
  const hauteur = () => { const h = Math.max(...etapes.map(e => e.offsetHeight)); piste.style.height = h ? h + 'px' : ''; };
  const aller = i => {
    i = Math.max(0, Math.min(etapes.length - 1, i));
    // animation maison : Safari ignore scrollTo({behavior:'smooth'}) sur une piste aimantée
    const depart = piste.scrollLeft, cible = i * piste.clientWidth, t0 = performance.now();
    const duree = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 380;
    cancelAnimationFrame(piste._anim);
    piste.style.scrollSnapType = 'none'; piste.style.scrollBehavior = 'auto';
    const pas = t => {
      const k = duree ? Math.min(1, (t - t0) / duree) : 1;
      piste.scrollLeft = depart + (cible - depart) * (k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2);
      if (k < 1) piste._anim = requestAnimationFrame(pas);
      else { piste.scrollLeft = cible; maj(); requestAnimationFrame(() => { piste.style.scrollSnapType = ''; piste.style.scrollBehavior = ''; }); }
    };
    piste._anim = requestAnimationFrame(pas);
  };
  const maj = () => {
    const i = piste.clientWidth ? Math.round(piste.scrollLeft / piste.clientWidth) : Math.max(actuelle, 0);
    if (i === actuelle) return;
    actuelle = i;
    hauteur();
    points.forEach((p, k) => { if (k === i) p.setAttribute('aria-current', 'step'); else p.removeAttribute('aria-current'); p.classList.toggle('fait', k < i); });
    etapes.forEach((e, k) => e.toggleAttribute('inert', k !== i));
    prec.disabled = i === 0;
    suiv.disabled = i === etapes.length - 1;
  };
  points.forEach((p, k) => p.addEventListener('click', () => aller(k)));
  prec.addEventListener('click', () => aller(actuelle - 1));
  suiv.addEventListener('click', () => aller(actuelle + 1));
  piste.addEventListener('scroll', () => requestAnimationFrame(maj), { passive: true });
  piste.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); aller(actuelle + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); aller(actuelle - 1); }
  });
  // glisser à la souris (le doigt et le trackpad glissent déjà nativement)
  let depart = null;
  piste.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || e.target.closest('a, button, input, label')) return;
    depart = { x: e.clientX, gauche: piste.scrollLeft, i: actuelle };
    piste.classList.add('glisse'); piste.setPointerCapture(e.pointerId);
  });
  piste.addEventListener('pointermove', e => { if (depart) piste.scrollLeft = depart.gauche - (e.clientX - depart.x); });
  const fin = e => {
    if (!depart) return;
    const dx = e.clientX - depart.x, i = depart.i;
    depart = null; piste.classList.remove('glisse');
    aller(Math.abs(dx) > 60 ? i + (dx < 0 ? 1 : -1) : i);
  };
  piste.addEventListener('pointerup', fin);
  piste.addEventListener('pointercancel', fin);
  window.addEventListener('resize', () => { piste.style.scrollBehavior = 'auto'; piste.scrollLeft = actuelle * piste.clientWidth; piste.style.scrollBehavior = ''; hauteur(); });
  etapes.forEach(e => e.querySelector('img')?.addEventListener('load', hauteur));
  bloc.closest('details')?.addEventListener('toggle', hauteur);
  // recalcule quand une étape change de taille (fiche dépliée, rotation de l'iPad, image chargée)
  if ('ResizeObserver' in window) { const ro = new ResizeObserver(() => requestAnimationFrame(hauteur)); etapes.forEach(e => ro.observe(e)); }
  maj();
});

/* ===== Mémoriser les réponses des formulaires ([data-memo]) =====
   Les réponses restent sur l'appareil (localStorage) ; « Réinitialiser » les efface.
   Jamais les mots de passe ni les champs de recherche. */
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-memo]').forEach(zone => {
    const CLE = 'fn-memo-' + zone.dataset.memo;
    const champs = [...zone.querySelectorAll('input, textarea, select')]
      .filter(el => !['password', 'search', 'button', 'submit', 'reset', 'file'].includes(el.type) && (el.id || el.name));
    const cle = el => el.type === 'radio' ? 'r:' + el.name : (el.id || el.name);
    const signaler = () => champs.forEach(el => el.dispatchEvent(new Event(el.type === 'radio' || el.type === 'checkbox' || el.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true })));
    let memo = {};
    try { memo = JSON.parse(localStorage.getItem(CLE)) || {}; } catch (e) { }
    const sauver = () => { try { localStorage.setItem(CLE, JSON.stringify(memo)); } catch (e) { } };
    let restaure = false;
    champs.forEach(el => {
      const k = cle(el);
      if (k in memo) {
        restaure = true;
        if (el.type === 'radio') el.checked = el.value === memo[k];
        else if (el.type === 'checkbox') el.checked = !!memo[k];
        else el.value = memo[k];
      }
    });
    let calme = false;
    zone.addEventListener('input', enreg); zone.addEventListener('change', enreg);
    function enreg(e) {
      if (calme) return;
      const el = e.target; if (!champs.includes(el)) return;
      memo[cle(el)] = el.type === 'radio' ? el.value : el.type === 'checkbox' ? el.checked : el.value;
      sauver();
    }
    if (restaure) { calme = true; signaler(); calme = false; }
    const vider = () => { memo = {}; try { localStorage.removeItem(CLE); } catch (e) { } };
    if (zone.tagName === 'FORM') zone.addEventListener('reset', () => { vider(); });
    zone.querySelectorAll('[data-memo-reset]').forEach(b => b.addEventListener('click', () => {
      if (!confirm('Effacer les réponses ? Cette action est définitive.')) return;
      calme = true;
      champs.forEach(el => {
        if (el.type === 'radio' || el.type === 'checkbox') el.checked = el.defaultChecked;
        else if (el.tagName === 'SELECT') [...el.options].forEach(o => o.selected = o.defaultSelected);
        else el.value = el.defaultValue;
      });
      signaler(); calme = false; vider();
    }));
  });
});

/* ---------- Ressources utilisées : une rubrique à la fois ---------- */
(function () {
  const S = [...document.querySelectorAll('.rs-page .rs-section')];
  if (S.length < 2) return;
  const NOMS = { Comment: ['construction', 'Construction du site'], Documents: ['documents', 'Documents'], Cadres: ['cadres', 'Cadres officiels'], Outils: ['outils', 'Outils en ligne'], Sites: ['sites', 'Sites conseillés'], Images: ['images', 'Images et code'] };
  const barre = document.createElement('div');
  barre.className = 'rs-onglets'; barre.setAttribute('role', 'group'); barre.setAttribute('aria-label', 'Choisir une rubrique');
  S.forEach((s, i) => {
    const t = s.querySelector('h2').textContent.trim(), n = NOMS[t.split(/[ ,]/)[0]] || ['rubrique-' + (i + 1), t];
    s.id = n[0];
    const b = document.createElement('button'), nb = document.createElement('span');
    b.type = 'button'; b.dataset.tab = n[0]; b.append(n[1] + ' '); nb.textContent = s.querySelectorAll('.rs-item').length || ''; if (nb.textContent) b.append(nb);
    barre.append(b);
  });
  S[0].before(barre);
  const montrer = id => {
    S.forEach(s => { s.hidden = s.id !== id; });
    barre.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.tab === id)));
  };
  barre.addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if (b) montrer(b.dataset.tab); });
  const adresse = () => { const h = location.hash.slice(1); return S.some(s => s.id === h) ? h : ''; };
  montrer(adresse() || S[0].id);
  window.addEventListener('hashchange', () => { if (adresse()) montrer(adresse()); });
})();

/* ---------- Arrivée depuis le lexique (?lx=mot&t=onglet) ----------
   Ouvre l'onglet ou la fiche qui contient le mot, le fait défiler à l'écran et le surligne. */
(function () {
  const prm = new URLSearchParams(location.search), mot = prm.get('lx');
  if (!mot || document.getElementById('lx-app')) return;
  const ong = prm.get('t') || '';
  const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’‘]/g, "'").toLowerCase();
  const echap = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const rx = new RegExp('(^|[^a-z0-9])(' + echap(norm(mot)).replace(/\s+/g, '\\s+') + ')(?![a-z0-9])');
  const SAUTE = 'script,style,svg,noscript,.seq-lexique,.crumbs,.ar-onglets,.sr';
  const ouvrirOnglet = id => {
    const sec = id && document.getElementById(id);
    if (!sec || !sec.hidden) return;
    const b = document.querySelector(`button[data-tab="${CSS.escape(id)}"],button[data-view="${CSS.escape(id)}"]`);
    if (b) b.click();
  };
  const chercher = zone => {
    const w = document.createTreeWalker(zone, NodeFilter.SHOW_TEXT, {
      acceptNode: n => n.parentElement.closest(SAUTE) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
    });
    for (let n = w.nextNode(); n; n = w.nextNode()) {
      const x = rx.exec(norm(n.nodeValue));
      if (x) return { n, i: x.index + x[1].length, l: x[2].length };
    }
    return null;
  };
  function trouver() {
    ouvrirOnglet(ong);
    const main = document.querySelector('main');
    if (!main) return;
    const sec = ong && document.getElementById(ong);
    const r = (sec && chercher(sec)) || chercher(main);
    if (!r) return;
    /* le mot est peut-être dans un autre onglet masqué ou une fiche fermée */
    const masque = r.n.parentElement.closest('section[hidden]');
    if (masque) ouvrirOnglet(masque.id);
    const plie = r.n.parentElement.closest('.ip-cat.pliee');
    if (plie) plie.querySelector('.ip-cat-btn').click();
    for (let d = r.n.parentElement.closest('details'); d; d = d.parentElement.closest('details')) d.open = true;
    const rg = document.createRange();
    rg.setStart(r.n, r.i); rg.setEnd(r.n, r.i + r.l);
    const mk = document.createElement('mark');
    mk.className = 'lx-trouve';
    mk.title = 'Mot du lexique';
    rg.surroundContents(mk);
    const bloc = mk.closest('details.fiche, .card, .mi-carte, .panel, section') || mk;
    bloc.querySelectorAll('*').forEach(el => { if (el.getAnimations) el.getAnimations().forEach(a => a.finish()); });
    setTimeout(() => mk.scrollIntoView({ behavior: 'smooth', block: 'center' }), 60);
    history.replaceState(null, '', location.pathname + location.hash);
  }
  if (document.readyState === 'complete') setTimeout(trouver, 250);
  else window.addEventListener('load', () => setTimeout(trouver, 250));
})();

/* ---------- Ligne de l'unité : les pages dont l'épreuve Jedi est réussie (B ou A) ---------- */
(function () {
  const liens = document.querySelectorAll('.un-ligne a[data-p]');
  if (!liens.length) return;
  let b = {};
  try { b = JSON.parse(localStorage.getItem('fn-jedi-badges') || '{}') || {}; } catch (e) {}
  liens.forEach(a => {
    const x = b[a.dataset.p];
    if (x && (x.niveau === 'A' || x.niveau === 'B')) { a.classList.add('ok'); a.setAttribute('aria-label', a.getAttribute('aria-label') + ', épreuve Jedi réussie'); }
  });
})();

/* ---------- Cachet « Réalisé en classe » ----------
   Les dates viennent de la Google Sheet « Formation numérique – Activités réalisées en classe »,
   publiée sur le Web au format CSV (Fichier › Partager › Publier sur le Web). Colle son adresse ici : */
const REALISE_CSV = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQTZJ_WxjLdO9Ql4F_E3qSjWAsCixyiT2HX3goR3qeo7wDNVPkKhEk3L7ntJSFJrkuNCqwM4D6-WFHN/pub?output=csv';
(function () {
  const page = document.body && document.body.dataset.page;
  const CLE = 'fn-realise';
  const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  function csv(txt) {
    const L = []; let row = [], f = '', q = false;
    for (let i = 0; i < txt.length; i++) {
      const c = txt[i];
      if (q) { if (c === '"' && txt[i + 1] === '"') { f += '"'; i++; } else if (c === '"') q = false; else f += c; }
      else if (c === '"') q = true;
      else if (c === ',') { row.push(f); f = ''; }
      else if (c === '\n' || c === '\r') { if (c === '\r' && txt[i + 1] === '\n') i++; row.push(f); L.push(row); row = []; f = ''; }
      else f += c;
    }
    if (f || row.length) { row.push(f); L.push(row); }
    return L;
  }
  function lireDate(s) {
    s = (s || '').trim(); let m;
    if ((m = s.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})$/))) return [+m[3], +m[2], +m[1]];
    if ((m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/))) return [+m[1], +m[2], +m[3]];
    return null;
  }
  function table(txt) {
    const L = csv(txt); if (!L.length) return {};
    const h = L[0].map(x => x.toLowerCase());
    const ia = h.findIndex(x => x.includes('adresse')), id = h.findIndex(x => x.includes('réalisé') || x.includes('realise')), ic = h.findIndex(x => x.includes('classe('));
    const out = {};
    if (ia < 0 || id < 0) return out;
    L.slice(1).forEach(r => { const d = lireDate(r[id]); if (r[ia] && d) out[r[ia].trim()] = { d, c: ic >= 0 ? (r[ic] || '').trim() : '' }; });
    return out;
  }
  const fmt = d => `${d[2]}${d[2] === 1 ? 'er' : ''} ${MOIS[d[1] - 1]} ${d[0]}`;
  /* Menus du haut : petite coche verte à droite des pages déjà réalisées en classe */
  const COCHE = '<span class="nav-fait"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8.5 12.2 2.4 2.4 4.6-4.8"/></svg><span class="nav-fait-t">, réalisé en classe</span></span>';
  function menus(T) {
    document.querySelectorAll('.mainnav .dropdown a[href]').forEach(a => {
      const y = T[a.getAttribute('href').split('/').pop().replace(/\.html.*$/, '')], c = a.querySelector('.nav-fait');
      if (y) { a.title = `Réalisé en classe le ${fmt(y.d)}`; if (!c) a.insertAdjacentHTML('beforeend', COCHE); }
      else { a.removeAttribute('title'); if (c) c.remove(); }
    });
  }
  const auj = new Date(), JOUR = (auj.getFullYear() * 100 + auj.getMonth() + 1) * 100 + auj.getDate();
  /* Effet « coup de tampon » : joué une fois, quand le cachet arrive à l'écran. Rien si l'appareil demande moins d'animations. */
  const calme = matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window);
  const vus = calme ? null : new IntersectionObserver(E => {
    E.filter(e => e.isIntersecting).forEach((e, i) => {
      const s = e.target; vus.unobserve(s);
      s.style.setProperty('--coup', (s.classList.contains('cachet') ? 550 : 250 + i * 180) + 'ms');
      s.classList.replace('a-tamponner', 'tamponne');
      if (s.parentElement.classList.contains('hero-mj-zone')) s.parentElement.classList.add('secoue');
    });
  }, { threshold: .6 });
  const tamponner = s => { if (!calme) { s.classList.add('a-tamponner'); vus.observe(s); } };
  function poser(T) {
    /* Une date encodée à l'avance ne compte qu'à partir du jour même */
    T = Object.fromEntries(Object.entries(T).filter(([, x]) => (x.d[0] * 100 + x.d[1]) * 100 + x.d[2] <= JOUR));
    menus(T);
    if (!page || page === 'index') return;
    const x = T[page], h1 = document.querySelector('main h1'), deja = document.querySelector('.cachet'), cle = x ? fmt(x.d) + '|' + x.c : '';
    /* Même date qu'à l'affichage précédent : on ne touche à rien, sinon l'animation jouerait deux fois */
    if (deja && deja.dataset.cle !== cle) deja.remove();
    if (x && h1 && !document.querySelector('.cachet')) {
      const s = document.createElement('p');
      s.className = 'cachet'; s.dataset.cle = cle;
      s.innerHTML = `<span class="cachet-k">Réalisé en classe</span><span class="cachet-d">le ${fmt(x.d)}</span>` + (x.c ? `<span class="cachet-c">${x.c.replace(/[<>&]/g, '')}</span>` : '');
      const mj = document.querySelector('main .hero-mj');
      if (mj) {   /* à droite du memoji d'en-tête */
        let z = mj.parentElement;
        if (!z.classList.contains('hero-mj-zone')) { z = document.createElement('div'); z.className = 'hero-mj-zone'; mj.replaceWith(z); z.append(mj); }
        z.append(s);
      } else h1.after(s);
      tamponner(s);
    }
    document.querySelectorAll('main a.seq-act[href], main a.outil[href]').forEach(a => {
      const y = T[a.getAttribute('href').replace(/\.html.*$/, '')], m = a.querySelector('.cachet-mini');
      const txt = y ? `Fait le ${String(y.d[2]).padStart(2, '0')}/${String(y.d[1]).padStart(2, '0')}` : '';
      if (m && m.textContent === txt) return;
      if (m) m.remove();
      if (!y) return;
      a.insertAdjacentHTML('beforeend', `<span class="cachet-mini" title="Réalisé en classe le ${fmt(y.d)}">${txt}</span>`);
      tamponner(a.lastElementChild);
    });
  }
  let cache = null;
  try { cache = JSON.parse(localStorage.getItem(CLE)); } catch (e) {}
  if (cache && cache.t) poser(cache.t);
  if (!REALISE_CSV) return;
  fetch(REALISE_CSV, { cache: 'no-store' }).then(r => r.ok ? r.text() : Promise.reject()).then(txt => {
    const T = table(txt);
    try { localStorage.setItem(CLE, JSON.stringify({ t: T, quand: Date.now() })); } catch (e) {}
    poser(T); document.dispatchEvent(new Event('fn-realise-maj'));
  }).catch(() => {});
})();

/* ---------- Suivi Académie Jedi ----------
   Adresse du script Google (…/exec). Vide = aucune connexion : tout reste sur l'appareil. */
window.SUIVI_URL = 'https://script.google.com/macros/s/AKfycbxg_KFZkWjL4S1c9dyBtcdojJvR3hNdA5XbU6AJY-Sl9kYi_BYWEpdLlJg4UxQnn0qF/exec';
(function () { const c = document.createElement('script'); c.src = (document.body.dataset.root || '') + 'assets/js/chasse.js?v=e549bd44'; document.addEventListener('DOMContentLoaded', () => document.body.append(c)); })();

/* ---------- Barre du haut : capsule de verre et bulle liquide, sur toute la barre ----------
   La bulle fuchsia reste sur l'élément actif : elle ne glisse que si un menu s'ouvre ou au doigt, jamais au simple survol.
   À la souris, c'est un voile pâle (.lq-voile) qui suit le pointeur en douceur (choix du prof : pas de mouvement brusque). */
(function () {
  const tete = document.querySelector('.site-header'); if (!tete) return;
  const B = [...tete.querySelectorAll('.burger, .mainnav > ul > li > .pill, .pass-btn, .mode-btn, .aa-btn, .search-btn')];
  if (!B.length) return;
  const cap = document.createElement('div'); cap.className = 'lq'; cap.setAttribute('aria-hidden', 'true'); cap.innerHTML = '<b class="lq-voile"></b><i></i>';
  tete.append(cap); tete.classList.add('avec-lq'); B.forEach(b => b.classList.add('lq-b'));
  const voile = cap.firstChild, goutte = cap.lastChild, DOUX = 'cubic-bezier(.22,1,.36,1)', calme = matchMedia('(prefers-reduced-motion: reduce)'), BORD = 4;
  let la = null, tactile = null, minuteur = 0, attente = 0;
  // menu replié (iPad en hauteur) : les boutons du menu ne sont pas dans la barre, « Menu » les remplace
  const dedans = () => B.filter(b => b.offsetParent && !(b.closest('.mainnav') && getComputedStyle(tete.querySelector('.burger')).display !== 'none'));
  function repos() { const V = dedans(); return V.find(b => b.getAttribute('aria-expanded') === 'true') || V.find(b => b.classList.contains('current')) || null; }
  const cote = b => { const c = cap.getBoundingClientRect(), r = b.getBoundingClientRect(); return [r.left - c.left - cap.clientLeft, c.right - r.right - cap.clientLeft]; };
  function va(b, sec) {
    if (b && b === la && !sec) return;
    B.forEach(x => x.classList.toggle('lq-ici', x === b));
    goutte.classList.toggle('vue', !!b); if (!b) { la = null; return; }
    const [g, d] = cote(b), bouge = la && !sec && !calme.matches, droite = bouge && g > parseFloat(goutte.style.left);
    goutte.style.transition = (bouge ? `left ${droite ? .68 : .56}s ${DOUX}, right ${droite ? .56 : .68}s ${DOUX}, ` : '') + 'opacity .35s ease';
    goutte.style.left = g + 'px'; goutte.style.right = d + 'px'; la = b;
  }
  // le voile apparaît sur place, glisse d'un bouton à l'autre, puis s'efface
  function survole(b) {
    if (!b) { voile.classList.remove('vue'); return; }
    const [g, d] = cote(b), glisse = voile.classList.contains('vue') && !calme.matches;
    voile.style.transition = (glisse ? `left .5s ${DOUX}, right .5s ${DOUX}, ` : '') + 'opacity .3s ease';
    voile.style.left = g + 'px'; voile.style.right = d + 'px'; voile.classList.add('vue');
  }
  function place() {
    const V = dedans(); if (!V.length) return;
    const h = tete.getBoundingClientRect(), a = V[0].getBoundingClientRect(), z = V[V.length - 1].getBoundingClientRect();
    cap.style.left = a.left - h.left - BORD + 'px'; cap.style.width = z.right - a.left + 2 * BORD + 'px';
    cap.style.top = a.top - h.top - BORD + 'px'; cap.style.height = a.height + 2 * BORD + 'px';
    B.forEach(b => b.classList.toggle('lq-b', V.includes(b))); survole(null); va(repos(), true);
  }
  B.forEach(b => {
    b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && dedans().includes(b)) { clearTimeout(attente); survole(b); } });
    b.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') { clearTimeout(attente); attente = setTimeout(() => survole(null), 120); } });
    // au doigt : la bulle rejoint le bouton touché, puis revient
    b.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' && dedans().includes(b)) { clearTimeout(minuteur); va(b); tactile = b; } });
  });
  addEventListener('pointerup', () => { if (tactile) { tactile = null; clearTimeout(minuteur); minuteur = setTimeout(() => va(repos()), 650); } });
  addEventListener('pointercancel', () => { tactile = null; va(repos()); });
  new MutationObserver(() => { if (!tactile) { clearTimeout(minuteur); minuteur = setTimeout(() => va(repos()), 60); } }).observe(tete, { subtree: true, attributes: true, attributeFilter: ['aria-expanded'] });
  addEventListener('resize', place); new ResizeObserver(place).observe(tete.querySelector('.header-inner'));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
  place();
})();

/* ---------- Assistant « Une question ? » (assistant.js) : pages des élèves seulement ---------- */
document.addEventListener('DOMContentLoaded', () => {
  const p = document.body.dataset.page, racine = document.body.dataset.root || '';
  if (!p || ['parents', 'contact', 'espace-enseignant-jedi'].includes(p) || window.top !== window) return;
  const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = racine + 'assets/css/assistant.css?v=b561b53c';
  const c = document.createElement('script'); c.src = racine + 'assets/js/assistant.js?v=61960a9e';
  l.onload = () => document.body.append(c); document.head.append(l);
});

/* ---------- Étiquettes : « Compte pour le badge » (l’évaluation) ou « Entraînement » ----------
   Badge : lu dans EPREUVES (jedi.js), rien à recopier ici.
   Simple exercice : la liste ci-dessous. Nouvelle activité sans badge = ajouter son sélecteur. */
document.addEventListener('DOMContentLoaded', () => {
  const SIMPLES = {
    '*': '.ex-classe, .ex-texte, .ex[data-type="auto"]',
    'architecture-de-lordinateur': '#cx-jeu, [data-memo="archi-mission"]',
    'comment-apprend-une-ia': '#ia-qt-jeu, #ia-train',
    'communiquer-a-lere-du-numerique': 'section[data-theme="activite"], [data-memo="sn-critique"], #rco-jeu',
    'comment-utiliser-mon-ipad': '#ip-vf-jeu',
    'creative-commons': '[data-memo="cc-atelier"]',
    'que-faire-si': '[data-memo="ch-message"], #ch-classe > .mi-carte',
    'ecrire-un-bon-prompt': '[data-memo="ia-testeur"]',
    'explorateur-dinternet': '#xb-q, #xp-mission',
    'gerer-mes-fichiers': '#ds-sim, [data-memo="fichiers-activite"]',
    'gratuit-ou-payant': '[data-memo="gop-reflexion"], section[data-theme="enquete"]',
    'ia-et-mes-donnees': '#ia-energie',
    'impact-ecologique': '#ec-calc, [data-memo="ec-defi"], #ec-classe',
    'limites-de-lia': '.li-lunes',
    'info-ou-intox': '#ii-vf, #ii-tri, #ii-ia, #ii-partage, [data-memo="ii-mission"], .ii-jeu, [data-memo="ii-defi"]',
    'la-digitale': '#mission1',
    'dessiner-avec-du-code': '#dz-jeu, #dz-atelier',
    'les-algorithmes': '#al-ordre, #al-robot',
    'les-formats-de-fichiers': '#fm-tri, #fm-appli, #fm-export, [data-memo="fm-mission"]',
    'ma-vie-privee': '[data-indices]',
    'maitriser-les-e-mails': '#mx-sim, #pg-jeu, #mail-phish',
    'mes-droits-en-ligne': '[data-memo="dr-message"], [data-memo="dr-debat"]',
    'mes-identifiants': '[data-memo="ident-cle"], .eel-exo',
    'mon-temps-d-ecran': '#be-video-quiz, #be-mots, [data-memo="be-definition"], #be-test, #be-journal, [data-memo="te-defi"], [data-memo="be-film"]',
    'netiquette': '[data-memo="netiquette-situations"], #net-test',
    'pegi': '[data-memo="pg-mission"]',
    'premiers-pas-tableur': '#tb-jeu, #tb-budget, #tb-graph, [data-memo="tb-mission"]',
    'presenter-avec-keynote': '[data-memo="ky-plan"], #ky-diapo, #ky-demo, #ky-entraine, [data-memo="ky-mission"]',
    'programmer-la-microbit': '[data-memo="mb-defis"]',
    'rechercher-et-verifier': '.rc-mots, .rc-urls, #rc-fa-jeu, #entrainer .rc-docs-nav, #en-vrai .rc-intro',
    'robots-et-logigrammes': '#rb-jeu, .lg-exo, [data-memo="rb-carnet"], [data-memo="rb-synthese"]',
    'stop-motion': '[data-memo="sm-projet"], [data-memo="sm-inverse"]',
    'tailles-de-fichiers': '.tf-bits, #tf-tri, [data-memo="tailles-prenom"], [data-memo="tailles-conversions"], [data-memo="stockage-labo"]',
    'travailler-a-plusieurs': '[data-memo="co-mission"]',
    'word-sur-ipad': '[data-memo="wd-mission"]'
  };
  const slug = (location.pathname.split('/').pop() || '').replace('.html', '');
  const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const TXT = {
    badge: svg('<path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/><circle cx="12" cy="8" r="6"/>') + 'Compte pour le badge',
    simple: svg('<path d="M12 20h9"/><path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z"/>') + 'Entraînement'
  };
  const ep = window.Jedi && Jedi.EPREUVES[slug];
  if (ep) TXT.badge += ' ' + Jedi.genre(ep); // essentiel (étoile) ou bonus
  const faits = new Set();
  function poser(el, type) {
    if (faits.has(el)) return; faits.add(el);
    const p = document.createElement('p'); p.className = 'etq etq-' + type; p.innerHTML = TXT[type];
    const tete = el.matches('.ex') && el.querySelector('.ex-tete h3');
    const titre = tete || el.querySelector(':scope > .mi-titre, :scope > h2');
    if (tete) { const k = tete.previousElementSibling; if (k && k.classList.contains('ex-kicker') && k.textContent.trim() === 'Exercice') k.remove(); tete.before(p); }
    else if (titre) titre.after(p);
    else el.before(p);
  }
  if (ep) {
    document.querySelectorAll('.ex[data-ex]:not([data-type="auto"])').forEach(e => poser(e, ep.ev ? 'simple' : 'badge'));
    if (ep.ev) document.querySelectorAll('.cx-jeu').forEach(e => { if (!e.matches(ep.quiz[0][2])) poser(e, 'simple'); });
    (ep.quiz || []).forEach(q => { const e = document.querySelector(q[2]); if (e) poser(q[2] === '#q-review' ? e.closest('.panel') : e, 'badge'); });
  }
  document.querySelectorAll(SIMPLES['*'] + (SIMPLES[slug] ? ', ' + SIMPLES[slug] : '')).forEach(e => poser(e, 'simple'));
  /* Menu des parties : une médaille sur chaque partie où un exercice compte pour le badge */
  document.querySelectorAll('.guide-menu [data-theme], .ar-onglets [data-tab], .xp-tabs [data-view]').forEach(b => {
    const partie = b.dataset.theme ? document.querySelector(`section.theme[data-theme="${b.dataset.theme}"]`) : document.getElementById(b.dataset.tab || b.dataset.view);
    if (!partie || !partie.querySelector('.etq-badge') || b.querySelector('.menu-badge')) return;
    b.insertAdjacentHTML('beforeend', '<i class="menu-badge" role="img" aria-label="badge ' + (ep && ep.bonus ? 'bonus' : 'essentiel') + ' à passer" title="Badge ' + (ep && ep.bonus ? 'bonus' : 'essentiel') + ' à passer">' + TXT.badge.slice(0, TXT.badge.indexOf('</svg>') + 6) + '</i>');
  });
});

/* Un lien vers un encadré replié (#academie-jedi…) l'ouvre et l'amène à l'écran */
(function () {
  'use strict';
  function ouvrir() {
    const id = decodeURIComponent(location.hash.slice(1)); let d = id && document.getElementById(id);
    if (d && d.matches('.fc-panneau')) { montrer(id); d = d.closest('details'); }   // #consignes : ouvre le bon onglet
    if (!d || !d.matches('details.card.rules')) return;
    d.open = true;
    const haut = document.querySelector('.site-header');
    window.scrollTo({ top: d.getBoundingClientRect().top + window.scrollY - (haut ? haut.offsetHeight : 0) - 16, behavior: 'instant' });
  }
  /* « Le cours, mode d'emploi » : trois onglets (sans JavaScript, toutes les parties s'affichent) */
  const onglets = [...document.querySelectorAll('.fc-onglets button')];
  function montrer(id) {
    onglets.forEach(b => {
      const oui = b.dataset.panneau === id;
      b.setAttribute('aria-pressed', oui);
      document.getElementById(b.dataset.panneau).hidden = !oui;
    });
  }
  if (onglets.length) montrer(onglets[0].dataset.panneau);
  /* Exemple de barre de navigation : une explication à la fois (« Unités » au départ) */
  const touches = [...document.querySelectorAll('[data-barre]')];
  // l'exemple recopie les vrais boutons de la barre du haut (symboles, flèches, point vert) : il lui reste toujours identique
  const vrais = [...document.querySelectorAll('.site-header .mainnav > ul > li > .pill, .site-header .pass-btn, .site-header .mode-btn, .site-header .aa-btn, .site-header .search-btn')];
  const groupe = touches.length ? touches[0].parentElement : null, goutte = groupe && groupe.querySelector('.lq i');
  const recopier = () => { if (vrais.length === touches.length) touches.forEach((b, i) => { b.innerHTML = vrais[i].innerHTML; b.classList.toggle('mode-btn', vrais[i].classList.contains('mode-btn')); }); };
  const glisser = () => {
    const b = touches.find(t => t.getAttribute('aria-pressed') === 'true'); if (!goutte || !b || !b.offsetWidth) return;
    Object.assign(goutte.style, { left: b.offsetLeft - goutte.parentElement.offsetLeft - 1 + 'px', top: b.offsetTop - goutte.parentElement.offsetTop - 1 + 'px', width: b.offsetWidth + 'px', height: b.offsetHeight + 'px' }); goutte.classList.add('vue');
  };
  recopier();
  if (groupe) {
    const menu = document.querySelector('.fc-portrait .fc-mini'), burger = document.querySelector('.site-header .burger'); if (menu && burger) menu.innerHTML = burger.innerHTML;
    new ResizeObserver(glisser).observe(groupe);
    const pass = document.querySelector('.site-header .pass-btn'); if (pass) new MutationObserver(recopier).observe(pass, { childList: true });
  }
  const expliquer = n => {
    touches.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.barre === n)));
    document.querySelectorAll('[data-bulle]').forEach(p => { p.hidden = p.dataset.bulle !== n; });
    glisser();
  };
  touches.forEach(b => b.addEventListener('click', () => expliquer(b.dataset.barre)));
  if (touches.length) expliquer('2');
  onglets.forEach(b => b.addEventListener('click', () => montrer(b.dataset.panneau)));
  window.addEventListener('hashchange', ouvrir);
  if (document.readyState === 'complete') ouvrir(); else window.addEventListener('load', ouvrir);
})();

/* ---------- « Reprendre où j'en étais » ----------
   Chaque page d'activité ou d'outil note son nom et l'onglet ouvert (sur l'appareil seulement).
   L'accueil propose d'y revenir par une notification glissée (même zone que Dark Vador et Yoda).
   Le jour du cours, elle annonce « Aujourd'hui en classe » à la place. */
document.addEventListener('DOMContentLoaded', () => {
  const CLE = 'fn-reprise', ici = document.body.dataset.page;
  const lire = () => { try { return JSON.parse(localStorage.getItem(CLE)); } catch (e) { return null; } };
  const unite = (window.NAV || []).find(n => (n.c || []).some(c => c.h === ici));
  const ONGLETS = '.ar-onglets [data-tab], .xp-tabs [data-view], .guide-menu [data-theme]';

  if (unite) {
    const page = unite.c.find(c => c.h === ici), img = document.querySelector('main header img[src*="/mj/"]');
    const noter = clic => {
      const b = [...document.querySelectorAll(ONGLETS)].find(x => x.getAttribute('aria-pressed') === 'true');
      const id = b ? b.dataset.tab || b.dataset.view || b.dataset.theme : '';
      const avant = lire();
      const memeOnglet = !clic && !location.hash && avant && avant.p === ici && avant.o;   // simple retour sur la page : on garde l'onglet noté
      const x = memeOnglet ? avant : { p: ici, o: id, on: b ? b.textContent.replace(/^\s*\d+\s*/, '').trim() : '' };
      Object.assign(x, { t: page.t, u: (unite.t.match(/^U\d/) || [''])[0], i: img ? img.getAttribute('src').replace('../', '') : '', q: Date.now() });
      try { localStorage.setItem(CLE, JSON.stringify(x)); } catch (e) { }
    };
    window.addEventListener('load', () => setTimeout(noter, 150));
    document.addEventListener('click', e => { if (e.target.closest('button, a')) setTimeout(() => noter(true), 60); });
    return;
  }

  const zone = ici === 'index' && document.querySelector('.vador-zone');
  if (!zone) return;
  /* Pas plus d'une fois toutes les 20 minutes, sauf si on recharge l'accueil */
  let vu = 0; try { vu = +localStorage.getItem(CLE + '-vu') || 0; } catch (e) { }
  const recharge = (performance.getEntriesByType('navigation')[0] || {}).type === 'reload';
  if (!recharge && Date.now() - vu < 12e5) return;

  const NAV = (window.NAV || []).flatMap(n => [n, ...(n.c || [])]), trouver = h => NAV.find(c => c.h === h);
  const x = lire(), derniere = x && trouver(x.p);   // page supprimée ou renommée : rien
  const lien = h => `pages/${h}.html` + (x && x.p === h && x.o ? '#' + encodeURIComponent(x.o) : '');
  const FL = '<span class="rep-fl" aria-hidden="true">→</span>';

  /* Le jour du cours : les activités datées d'aujourd'hui dans la feuille « Activités réalisées en classe » */
  function duJour() {
    let T = {}; try { T = JSON.parse(localStorage.getItem('fn-realise')).t || {}; } catch (e) { }
    const j = new Date(), cle = [j.getFullYear(), j.getMonth() + 1, j.getDate()].join();
    return Object.keys(T).filter(h => T[h].d.join() === cle).map(trouver).filter(Boolean).slice(0, 4);
  }
  function contenu(n) {
    const L = duJour();
    if (L.length) {
      const cal = '<span class="rep-cal" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2v4M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="m9 16 2 2 4-4"/></svg></span>';
      n.innerHTML = L.length === 1
        ? `<a>${cal}<span class="rep-txt"><small>Aujourd’hui en classe</small><b></b><span class="rep-ou"></span></span>${FL}</a>`
        : `<div class="rep-jour">${cal}<div class="rep-txt"><small>Aujourd’hui en classe</small>${L.map(() => `<a><b></b><span aria-hidden="true">→</span></a>`).join('')}</div></div>`;
      n.querySelectorAll('a').forEach((a, i) => { a.href = lien(L[i].h); a.querySelector('b').textContent = L[i].t; });
      if (L.length === 1) {
        const u = (window.NAV || []).find(k => (k.c || []).includes(L[0])), c = u && u.t.match(/^U\d/);
        n.querySelector('.rep-ou').textContent = x && x.p === L[0].h && x.on ? `Tu en étais à : ${x.on}` : c ? `Unité ${c[0][1]}` : 'Ouvre la page';
      }
      return true;
    }
    if (!derniere) return false;
    n.innerHTML = `<a><img alt="" width="84" height="84"><span class="rep-txt"><small>Reprendre où j’en étais</small><b></b><span class="rep-ou"></span></span>${FL}</a>`;
    const im = n.querySelector('img');
    if (/^assets\/img\/mj\/[\w-]+\.webp$/.test(x.i || '')) im.src = x.i; else im.remove();
    n.querySelector('b').textContent = derniere.t;
    n.querySelector('.rep-ou').textContent = [x.u, x.on].filter(Boolean).join(' · ');
    n.querySelector('a').href = lien(derniere.h);
    return true;
  }
  function montrer() {
    if (zone.childElementCount) return;   // Dark Vador ou Yoda est déjà là
    const n = document.createElement('div'); n.className = 'vador reprise';
    if (!contenu(n)) return;
    n.insertAdjacentHTML('beforeend', '<button type="button" aria-label="Fermer"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button>');
    let minuteur = 0;
    const partir = () => { clearTimeout(minuteur); n.classList.add('part'); setTimeout(() => n.remove(), 500); };
    const attendre = ms => { clearTimeout(minuteur); minuteur = setTimeout(partir, ms); };
    n.querySelector('button').addEventListener('click', partir);
    /* Elle ne part pas pendant qu'on la lit avec la souris ou au clavier */
    n.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') clearTimeout(minuteur); });
    n.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') attendre(2500); });
    n.addEventListener('focusin', () => clearTimeout(minuteur));
    n.addEventListener('focusout', () => attendre(2500));
    zone.append(n); attendre(n.querySelector('.rep-jour') ? 12000 : 9000);
    try { localStorage.setItem(CLE + '-vu', Date.now()); } catch (e) { }
  }
  /* On attend les dates du jour (2,5 s au plus : sans réseau, on garde les dernières connues) */
  const pause = ms => new Promise(r => setTimeout(r, ms));
  const dates = new Promise(r => document.addEventListener('fn-realise-maj', r, { once: true }));
  Promise.all([pause(900), Promise.race([dates, pause(2500)])]).then(montrer);
});

/* ---------- « Aa » : taille du texte et lecture à voix haute ----------
   Taille : clé fn-texte ('' | grand | tres-grand), gardée d'une page à l'autre ; voir --tx dans style.css.
   Lecture : voix installées sur l'appareil uniquement (localService) : aucun texte n'est envoyé en ligne. */
document.addEventListener('DOMContentLoaded', () => {
  const btn = document.querySelector('.aa-btn'), main = document.querySelector('main'), html = document.documentElement;
  if (!btn || !main) return;
  const ic = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const SON = ic('<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.500 8.500a5 5 0 0 1 0 7M18.500 5.500a9 9 0 0 1 0 13"/>'), PAUSE = ic('<path d="M9 5v14M15 5v14"/>'), JOUER = ic('<path d="M7 4.500v15l12-7.500z"/>'), STOP = ic('<path d="M18 6 6 18M6 6l12 12"/>');
  const pan = document.createElement('div');
  pan.className = 'aa-pan'; pan.id = 'aa-pan'; pan.hidden = true; pan.setAttribute('role', 'group'); pan.setAttribute('aria-label', 'Lire plus facilement');
  pan.innerHTML = '<h2>Taille du texte</h2><div class="aa-tailles">' + [['', 'Normal'], ['grand', 'Grand'], ['tres-grand', 'Très grand']].map(([v, t]) => `<button type="button" data-taille="${v}"><b aria-hidden="true">A</b>${t}</button>`).join('')
    + `</div><div class="aa-sep"></div><h2>Écouter</h2><button type="button" class="btn aa-ecouter">${SON}<span>Écouter le texte</span></button><p class="aa-note">La voix de ton appareil lit l’onglet ouvert, à partir de ce que tu vois à l’écran.</p>`;
  btn.after(pan);
  const ouvrir = o => { pan.hidden = !o; btn.setAttribute('aria-expanded', String(o)); };
  btn.addEventListener('click', e => { e.stopPropagation(); ouvrir(pan.hidden); });
  document.addEventListener('click', e => { if (!pan.hidden && !pan.contains(e.target)) ouvrir(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !pan.hidden) { ouvrir(false); btn.focus(); } });

  /* Taille : on garde à l'écran le passage qu'on était en train de lire */
  const majTaille = () => pan.querySelectorAll('[data-taille]').forEach(b => b.setAttribute('aria-pressed', String((html.dataset.texte || '') === b.dataset.taille)));
  try { const t = localStorage.getItem('fn-texte'); if (t) html.dataset.texte = t; } catch (e) { }
  majTaille();
  pan.addEventListener('click', e => {
    const b = e.target.closest('[data-taille]'); if (!b) return;
    const repere = scrollY > 40 && [...main.querySelectorAll('h2, h3, p, li')].find(x => x.offsetParent && x.getBoundingClientRect().top > 70), y = repere && repere.getBoundingClientRect().top;
    if (b.dataset.taille) html.dataset.texte = b.dataset.taille; else delete html.dataset.texte;
    try { b.dataset.taille ? localStorage.setItem('fn-texte', b.dataset.taille) : localStorage.removeItem('fn-texte'); } catch (err) { }
    majTaille();
    if (repere) scrollBy({ top: repere.getBoundingClientRect().top - y, behavior: 'instant' });
    window.dispatchEvent(new Event('resize'));
  });

  /* ----- Lecture ----- */
  const S = window.speechSynthesis, note = pan.querySelector('.aa-note');
  if (!S || !window.SpeechSynthesisUtterance) { pan.querySelector('.aa-ecouter').disabled = true; note.textContent = 'Ce navigateur ne sait pas lire à voix haute.'; return; }
  const FANTAISIE = /Eddy|Flo|Grand|Reed|Rocko|Sandy|Shelley|Jacques/i;
  function voix() {
    const note = v => (/BE|FR/.test(v.lang) ? 4 : 0) + (FANTAISIE.test(v.name) ? -6 : 0) + (/premium|enhanced|améliorée/i.test(v.name + v.voiceURI) ? 2 : 0) + (v.default ? 1 : 0);
    return S.getVoices().filter(v => /^fr/i.test(v.lang) && v.localService).sort((a, b) => note(b) - note(a))[0];
  }
  S.getVoices(); /* le premier appel lance le chargement de la liste */
  const IGNORE = 'script, style, svg, nav, select, textarea, input, [aria-hidden="true"], [hidden], [role="img"], .sr-only, .ar-tete, .guide-menu, .xp-tabs, .etapes-haut, .etapes-nav, .cachet, .ex-raz';
  const visible = e => (e.checkVisibility ? e.checkVisibility({ visibilityProperty: true }) : !!e.offsetParent);
  const propre = t => t.replace(/\s*›\s*/g, ', ').replace(/ⓘ/g, 'le bouton i').replace(/[→←↔↗✓✕•]|\p{Extended_Pictographic}/gu, ' ').replace(/\s+/g, ' ').trim();
  function blocs() {
    const L = [], W = document.createTreeWalker(main, NodeFilter.SHOW_TEXT);
    for (let n; (n = W.nextNode());) {
      if (!n.data.trim() || n.parentElement.closest(IGNORE)) continue;
      let b = n.parentElement;
      while (b !== main && /^(inline|contents)$/.test(getComputedStyle(b).display)) b = b.parentElement;
      const d = L[L.length - 1];
      if (d && d.b === b) d.t += n.data; else if (visible(b)) L.push({ b, t: n.data });
    }
    /* Le titre s'écrit lettre par lettre : on lit son texte complet (aria-label), sinon le titre de l'onglet */
    const h1 = main.querySelector('h1');
    if (h1 && L.some(x => h1.contains(x.b))) {
      const k = L.findIndex(x => h1.contains(x.b)), n = L.filter(x => h1.contains(x.b)).length;
      L.splice(k, n, { b: h1, t: h1.getAttribute('aria-label') || document.title.split(' · ')[0] });
    }
    return L.map(x => ({ b: x.b, t: propre(x.t) })).filter(x => /[\p{L}\d]/u.test(x.t));
  }
  /* Des phrases courtes : les longues sont coupées par certains navigateurs */
  const phrases = t => (t.match(/[^.!?…;:]+[.!?…;:]*\s*/g) || [t]).reduce((L, p) => { const d = L.length - 1; if (d >= 0 && (L[d] + p).length < 180) L[d] += p; else L.push(p); return L; }, []);
  let file = [], i = 0, tour = 0, enPause = false, lecteur = null, dit = null;
  const surligner = b => { document.querySelectorAll('.aa-lu').forEach(x => x.classList.remove('aa-lu')); if (b) b.classList.add('aa-lu'); };
  function arreter() { tour++; S.cancel(); surligner(null); file = []; if (lecteur) { lecteur.remove(); lecteur = null; } }
  function dire() {
    const moi = ++tour, x = file[i];
    if (!x) return arreter();
    if (!x.b.isConnected || !visible(x.b)) { i++; return dire(); }
    surligner(x.b);
    const r = x.b.getBoundingClientRect();
    if (r.top < 80 || r.bottom > innerHeight - 90) x.b.scrollIntoView({ block: 'center', inline: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    dit = new SpeechSynthesisUtterance(x.p); dit.lang = 'fr-FR'; dit.rate = .95;
    const v = voix(); if (v) { dit.voice = v; dit.lang = v.lang; }
    dit.onend = () => { if (moi === tour) { i++; dire(); } };
    dit.onerror = e => { if (moi === tour && !/interrupted|canceled/.test(e.error)) arreter(); };
    S.speak(dit);
  }
  function pause(p) {
    enPause = p; const b = lecteur.querySelector('.aa-pause');
    b.innerHTML = p ? JOUER : PAUSE; b.setAttribute('aria-label', p ? 'Reprendre la lecture' : 'Mettre en pause'); lecteur.querySelector('span').textContent = p ? 'En pause' : 'Lecture…';
    if (p) { tour++; S.cancel(); } else dire(); /* reprend au début de la phrase */
  }
  pan.querySelector('.aa-ecouter').addEventListener('click', () => {
    if (!voix()) { note.textContent = 'Aucune voix française n’est installée sur cet appareil.'; return; }
    arreter(); ouvrir(false);
    const L = blocs(); let k = L.findIndex(x => { const r = x.b.getBoundingClientRect(); return r.bottom > 90 && r.top < innerHeight; });
    file = L.slice(Math.max(0, k)).flatMap(x => phrases(x.t).map(p => ({ b: x.b, p }))); i = 0; enPause = false;
    if (!file.length) return;
    lecteur = document.createElement('div'); lecteur.className = 'aa-lecteur'; lecteur.setAttribute('role', 'group'); lecteur.setAttribute('aria-label', 'Lecture à voix haute');
    lecteur.innerHTML = `<span>Lecture…</span><button type="button" class="aa-pause" aria-label="Mettre en pause">${PAUSE}</button><button type="button" class="aa-stop" aria-label="Arrêter la lecture">${STOP}</button>`;
    lecteur.querySelector('.aa-pause').addEventListener('click', () => pause(!enPause));
    lecteur.querySelector('.aa-stop').addEventListener('click', arreter);
    document.body.append(lecteur); dire();
  });
  /* Changer d'onglet ou de page arrête la voix */
  document.addEventListener('click', e => { if (lecteur && e.isTrusted && e.target.closest('[data-tab], .xp-tabs [data-view], .guide-menu [data-theme], [data-volet]')) arreter(); }, true);
  window.addEventListener('pagehide', () => S.cancel());
});

/* ---------- Fiche mémo : miniature de la fiche à droite dans le menu des parties ; sans menu (unités, téléphone…), un box sous l'en-tête. Images : outils/memo_vignettes.py ---------- */
document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.page || '', tete = document.querySelector('main .hero'), nav = typeof NAV === 'undefined' ? [] : NAV;
  const unite = nav.find(n => /^u[1-5]-/.test(n.h) && (n.h === page || (n.c || []).some(c => c.h === page)));
  const outils = nav.find(n => n.h === 'mes-outils-numeriques'), outil = outils && [outils, ...outils.c.flatMap(c => [c, ...(c.c || [])])].some(c => c.h === page);
  const ressources = page === 'mes-ressources'; // sa vidéo est accompagnée d'un accès à toutes les fiches
  if (!tete || !(unite || outil || ressources) || page === 'dessiner-avec-du-code') return; // page d'exercices : pas de fiche mémo
  const groupe = page === 'mes-outils-numeriques' || ressources || unite && unite.h === page, titre = groupe ? 'Fiches mémo' : 'Fiche mémo';
  const lien = (classe, html) => {
    const a = document.createElement('a'); a.className = classe; a.innerHTML = html;
    a.href = 'fiches-memo.html' + (ressources ? '' : '#') + (ressources ? '' : page === 'mes-outils-numeriques' ? 'outils' : groupe ? page.slice(0, 2) : page); return a;
  };
  const feuille = `<span class="mo-vue-f"><img src="../assets/img/fiches/${ressources ? 'les-algorithmes' : page}.webp" alt="" width="264" height="373"></span>`;
  const barre = document.querySelector('main .guide-menu, main .ar-tete:has(.ar-onglets), main .xp-tabs');
  if (barre) { barre.classList.add('avec-fiche'); barre.append(lien('mo-vue', `<span class="mo-vue-t">${titre}</span>${feuille}`)); }
  /* la fiche mémo se range dans la boîte de la vidéo, à côté du film ; celle du menu se cache alors dans « Introduction » (style.css) */
  const film = document.querySelector('main .va-carte .va-txt');
  if (film && (!groupe || ressources)) { film.append(lien('va-fiche', `${feuille}<span class="va-fiche-txt"><strong>${titre}</strong><span>${ressources ? 'À relire avant une évaluation.' : 'L’essentiel, à relire ou à compléter.'}</span><span class="btn">${ressources ? 'Voir les fiches' : 'Ouvrir la fiche'}</span></span>`)); if (!barre) return; }
  if (ressources) return;
  const suite = tete.nextElementSibling, apres = suite && suite.matches('.page-jump') ? suite : tete;
  apres.after(lien('mo-boite' + (barre ? ' avec-menu' : ''), `${feuille}<span class="mo-boite-txt"><strong>${titre}</strong><span>${groupe ? (page === 'mes-outils-numeriques' ? 'Une fiche par outil : choisis celle que tu veux relire.' : 'Une fiche par activité : choisis celle que tu veux relire.') : 'L’essentiel de cette page, à relire, à compléter ou à imprimer.'}</span></span><span class="btn">${groupe ? 'Voir les fiches' : 'Ouvrir la fiche'}</span>`));
});

/* ---------- Questions ratées : gardées sur l'appareil pour « Mes erreurs à revoir » (passeport, revoir.js) ----------
   Une bonne réponse, sur la page ou dans le passeport, retire la question. Rien n'est envoyé. */
window.Revoir = (function () {
  const CLE = 'fn-revoir', MAX = 150;
  const lire = () => { try { const v = JSON.parse(localStorage.getItem(CLE)); if (v && v.q) return v; } catch (e) { } return { n: 0, q: {} }; };
  const ecrire = v => { try { localStorage.setItem(CLE, JSON.stringify(v)); } catch (e) { } };
  const lieu = el => { const s = el && el.closest('section[id]'), id = s && s.id; return { p: document.body.dataset.page, s: id && document.querySelector(`[data-tab="${id}"]`) ? id : '' }; };
  const poser = (k, q) => { const v = lire(); v.q[k] = Object.assign(q, { d: Date.now() }); const l = Object.keys(v.q); if (l.length > MAX) l.sort((a, b) => v.q[a].d - v.q[b].d).slice(0, l.length - MAX).forEach(x => delete v.q[x]); ecrire(v); };
  const compris = k => { const v = lire(); if (!v.q[k]) return; delete v.q[k]; v.n = (v.n || 0) + 1; ecrire(v); };
  return {
    lire, compris,
    encore(k) { const v = lire(); if (v.q[k]) { v.q[k].d = Date.now(); ecrire(v); } },
    vider() { ecrire({ n: 0, q: {} }); },
    /* q : x titre de l'exercice, t question, o réponses, c bonne réponse, e explication */
    noter(el, id, i, q, choix) { const k = id + ':' + i; if (choix === q.c) compris(k); else poser(k, Object.assign(lieu(el), q)); },
    /* exercice sans choix multiples : on renvoie vers sa page */
    refaire(el, id, x, rate) { if (rate) poser(id, Object.assign(lieu(el), { x })); else compris(id); }
  };
})();

/* ---------- Ordre des questions et des réponses : nouveau à chaque essai, gardé tant que l'essai dure ----------
   On ne retient qu'un nombre par quiz (fn-ordre) : il redonne toujours le même mélange. 0 = ordre du cours.
   Les réponses enregistrées gardent leur numéro d'origine : scores et badges ne dépendent pas de l'ordre. */
window.Melange = (function () {
  const CLE = 'fn-ordre'; let mem = {};
  const lire = () => { try { return JSON.parse(localStorage.getItem(CLE)) || {}; } catch (e) { return mem; } };
  const poser = (id, v) => { mem = lire(); mem[id] = v; try { localStorage.setItem(CLE, JSON.stringify(mem)); } catch (e) { } return v; };
  const tirer = () => 1 + Math.floor(Math.random() * 2147483646);
  function battre(n, graine, sel) {
    const a = [...Array(n).keys()]; if (!graine) return a;
    let s = graine; for (const c of String(sel)) s = Math.imul(s ^ c.charCodeAt(0), 16777619) >>> 0;
    const alea = () => { s = (s + 0x6D2B79F5) >>> 0; let t = Math.imul(s ^ (s >>> 15), s | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    for (let i = n - 1; i > 0; i--) { const j = Math.floor(alea() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  /* Ordre qui a un sens : oui/non, vrai/faux, nombres croissants */
  const texte = x => String(x).replace(/<[^>]+>/g, '').trim();
  function fixe(o) {
    const t = o.map(texte), nb = t.map(x => /^\D{0,6}\d/.test(x) ? parseFloat(x.match(/\d+([.,]\d+)?/)[0].replace(',', '.')) : NaN);
    return (o.length === 2 && t.every(x => /^(oui|non|vrai|faux)(?![\wà-ÿ])/i.test(x))) || nb.every((v, i) => !isNaN(v) && (!i || v > nb[i - 1]));
  }
  function reponsesDe(o, graine, sel) {
    if (fixe(o)) return [...o.keys()];
    const n = /^(les deux|toutes ces|aucune de)/i.test(texte(o[o.length - 1])) ? o.length - 1 : o.length;
    return battre(n, graine, sel).concat(n < o.length ? [n] : []);
  }
  const graine = (id, enCours) => { const v = lire()[id]; return v != null ? v : poser(id, enCours ? 0 : tirer()); };
  return {
    questions: (id, n, enCours) => battre(n, graine(id, enCours), 'q'),
    reponses: (id, k, o) => reponsesDe(o, graine(id), 'r' + k),
    libre: o => reponsesDe(o, tirer(), ''),
    neuf: id => poser(id, tirer())
  };
})();

/* ---------- Volets : une longue partie découpée en morceaux affichés un à la fois ----------
   Rien n'est retiré du HTML : sans JavaScript et à l'impression, tout s'affiche.
   Réglage par page : [partie, cartes, [[nom, nombre de cartes], …], options]. Si le compte ne tombe pas juste, la partie reste entière.
   options.libre : simple sélecteur, sans bouton « Suite » et sans effet sur la barre du bas. */
window.Volets = (function () {
  'use strict';
  const FICHES = ':scope > details.fiche', CARTES = ':scope > .mi > .mi-carte';
  const ETAPES = [['1. J’observe', 1], ['2. Les pièges', 1], ['3. Je vérifie ailleurs', 1], ['4. Mon score', 1]];
  const PAGES = {
    'comment-utiliser-mon-ipad': [
      ['#tour', CARTES, [['L’iPad de près', 1], ['Les gestes', 1], ['Fonctions et modèle', 2]]],
      ['#batterie', CARTES, [['Mes bons réflexes', 2], ['Ma journée', 2], ['Vrai ou faux ?', 1]]]
    ],
    'rechercher-et-verifier': [
      ['#chercher', CARTES, [['Navigateur et moteur', 1], ['Mots-clés', 2], ['Opérateurs', 1], ['Résultats', 1], ['Nom du site', 1]]],
      ['#documents', CARTES, [['Où chercher les indices ?', 1], ['Un fait ou un avis ?', 1]]],
      ['#verifier', CARTES, [['La méthode', 1], ['Ma lettre', 1], ['Une image douteuse ?', 1]]],
      ['#entrainer .rc-grille-zone', ':scope > .mi-carte', ETAPES],
      ['#en-vrai', CARTES, [['Six ressources', 2], ['Deux missions', 1]]],
      ['#fiche .rc-grille-zone', ':scope > .mi-carte', [['Ma recherche', 1], ...ETAPES.slice(0, 3), ['4. Ma lettre', 1]]]
    ],
    'communiquer-a-lere-du-numerique': [
      ['#activite', FICHES, [['Mission 1', 2], ['Mission 2', 1], ['Mission 3', 1], ['Avant de terminer', 1]]],
      ['#instantanee', FICHES, [['Découvrir', 3], ['Les applications', 2], ['Risques et réflexes', 2]]],
      ['#snapchat', FICHES, [['Six mécanismes', 2], ['À toi de jouer', 1], ['Garder le contrôle', 1], ['Ma critique', 1]]],
      ['#snapchat .sn-mecas', ':scope > li', [['1. Éphémères', 1], ['2. Répondre', 1], ['3. Filtres', 1], ['4. Carte', 1], ['5. Flammes', 1], ['6. Inconnus', 1]], { libre: true }],
      ['#recommandations', FICHES, [['Comprendre', 2], ['À toi de jouer', 1], ['Reprendre le contrôle', 1]]],
      ['#fournisseurs', FICHES, [['Les fournisseurs', 2], ['Le trajet d’un e-mail', 2]]],
      ['#choisir', FICHES, [['Comparer', 1], ['À toi de choisir', 1]]]
    ]
  };
  const liste = [];
  const page = location.pathname.split('/').pop().replace('.html', '');
  const visible = e => !!e && !e.closest('[hidden]');

  /* Barre du bas de page : elle ne revient qu'au dernier volet, pour garder un seul bouton « suivant » à l'écran */
  function barre() {
    const cache = liste.some(v => !v.libre && v.i < v.groupes.length - 1 && visible(v.menu));
    document.querySelectorAll('.etape-suite').forEach(b => b.classList.toggle('volets-cache', cache));
  }
  function aller(v, i, defile) {
    v.i = i;
    v.groupes.forEach((g, k) => g.forEach(e => { e.hidden = k !== i; }));
    v.boutons.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
    if (v.suite) {
      const b = (k, cls, mot) => v.noms[k] ? `<button type="button" class="btn ${cls}" data-volet="${k}">${cls ? '<i aria-hidden="true">←</i>' : ''}<span>${mot}${v.noms[k]}</span>${cls ? '' : '<i aria-hidden="true">→</i>'}</button>` : '<span></span>';
      v.suite.hidden = i === v.noms.length - 1;
      v.suite.innerHTML = b(i - 1, 'ghost', '') + b(i + 1, '', 'Suite : ');
    }
    barre();
    if (defile) window.scrollTo({ top: v.menu.getBoundingClientRect().top + window.scrollY - 90, behavior: 'instant' });
  }
  function creer(dans, sel, noms, opt) {
    const cartes = [...dans.querySelectorAll(sel)];
    if (cartes.length !== noms.reduce((s, n) => s + n[1], 0)) { console.warn('Volets : nombre de cartes inattendu', dans, cartes.length); return; }
    let d = 0;
    const v = { i: 0, noms: noms.map(n => n[0]), groupes: noms.map(n => cartes.slice(d, d += n[1])), libre: !!(opt && opt.libre) };
    v.menu = document.createElement('div');
    v.menu.className = 'volets' + (v.libre ? ' libre' : ''); v.menu.setAttribute('role', 'group'); v.menu.setAttribute('aria-label', 'Choisir ce que tu veux voir');
    v.menu.innerHTML = v.noms.map((n, k) => `<button type="button" data-volet="${k}">${n}</button>`).join('');
    v.boutons = [...v.menu.children];
    v.groupes.forEach((g, k) => {   // la médaille suit l'exercice qui compte pour le badge
      const m = g.some(e => e.querySelector('.etq-badge')) && document.querySelector('.menu-badge');
      if (m) v.boutons[k].append(m.cloneNode(true));
    });
    (dans.matches('ol, ul') ? dans : cartes[0]).before(v.menu);
    v.menu.addEventListener('click', e => { const b = e.target.closest('[data-volet]'); if (b) aller(v, +b.dataset.volet); });
    if (!v.libre) {
      v.suite = document.createElement('div'); v.suite.className = 'volets-suite';
      cartes[cartes.length - 1].after(v.suite);
      v.suite.addEventListener('click', e => { const b = e.target.closest('[data-volet]'); if (b) aller(v, +b.dataset.volet, true); });
    }
    cartes.forEach(e => e.classList.add('volet'));
    liste.push(v); aller(v, 0);
  }
  document.addEventListener('DOMContentLoaded', () => {
    (PAGES[page] || []).forEach(([dans, sel, noms, opt]) => document.querySelectorAll(dans).forEach(e => creer(e, sel, noms, opt)));
    if (!liste.length) return;
    const o = new MutationObserver(barre);
    document.querySelectorAll('main section, [data-docpanel]').forEach(s => o.observe(s, { attributes: true, attributeFilter: ['hidden'] }));
    barre();
  });
  /* Affiche le volet qui contient cet élément (recherche, lien vers une fiche…) */
  function ouvrir(el) { liste.forEach(v => { const i = v.groupes.findIndex(g => g.some(e => e.contains(el))); if (i >= 0 && i !== v.i) aller(v, i); }); }
  return { ouvrir };
})();

/* iPad : hauteur vraiment visible quand le clavier est ouvert (résultats de la recherche ; pour l'assistant, voir assistant.js) */
if (window.visualViewport) {
  const vu = () => { const v = window.visualViewport; if (v.scale < 1.05) document.documentElement.style.setProperty('--visible', Math.round(v.height) + 'px'); };
  window.visualViewport.addEventListener('resize', vu); vu();
}

/* Impression : les images pas encore affichées sont chargées avant */
window.addEventListener('beforeprint', () => document.querySelectorAll('img[loading="lazy"]').forEach(i => { i.loading = 'eager'; }));

/* Partie « Introduction » : gros bouton de lecture, pause quand on change de partie */
window.Films = f => {
  const v = f.querySelector('video'), b = f.querySelector('.va-play'), err = f.closest('.va').querySelector('.va-err');
  v.controls = false; /* la barre de lecture n'apparaît qu'au lancement */
  b.addEventListener('click', () => { v.play().catch(() => {}); v.focus({ preventScroll: true }); });
  v.addEventListener('play', () => { b.hidden = true; err.hidden = true; v.controls = true; });
  /* fin : on revient à l'image de départ, sans les commandes de Safari sous notre bouton */
  v.addEventListener('ended', () => { if (v.webkitDisplayingFullscreen) v.webkitExitFullscreen(); v.controls = false; v.load(); b.hidden = false; });
  v.addEventListener('error', () => { err.hidden = false; b.hidden = false; });
  document.addEventListener('click', () => setTimeout(() => { if (!v.paused && !v.getClientRects().length) v.pause(); }, 60));
};
document.querySelectorAll('.va-film').forEach(f => window.Films(f));
