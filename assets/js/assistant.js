/* Assistant du site, chargé par site.js sur les pages des élèves. Ce n'est pas une IA : il n'écrit rien lui-même.
   Il retrouve et recopie des passages des pages du site et du lexique. Sans résultat assez proche, il le dit.
   Rien n'est envoyé : tout se passe dans le navigateur, et les questions ne sont pas gardées. */
(function () {
  'use strict';
  const racine = document.body.dataset.root || '', CLE = 'fn-assistant-v1';
  const url = h => racine + (h === 'index' ? 'index.html' : 'pages/' + h + '.html');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const norm = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’']/g, ' ').replace(/œ/g, 'oe').replace(/[^a-z0-9]+/g, ' ').trim();
  /* ---------- Pages lues. Jamais : quiz, exercices, corrigés, chasse, passeport, pages des adultes ---------- */
  const SANS = new Set(['index', 'chasse', 'espace-enseignant-jedi', 'mon-passeport-jedi', 'parents', 'contact', 'ressources', 'plan-des-unites', 'mes-ressources', 'lexique', 'liens-utiles', 'fiches-memo', 'futurs-metiers', 'u1-informations-et-donnees', 'u2-communication-et-collaboration', 'u3-creation-de-contenus', 'u4-securite', 'u5-intelligence-artificielle']);
  const EXCLU = 'script,style,svg,iframe,nav,button,input,textarea,select,form,label,dialog,.hero,.guide-menu,.fm-memo,[data-exo],[data-quiz],[id*="quiz"],[class*="quiz"],[class*="exo"],[class*="corr"],[class*="score"],[class*="-jeu"],[class*="xp-"],[class*="maq"],[class*="ecran"],[aria-hidden="true"],#entrainement,#entrainer,#entraine,#mission,#defi,#situations,#vrai-faux,#trier,#tri,#jouer,#activite,#evaluation,#en-vrai,#documents,#adventure,.jd-carte,[data-memo]';
  const PAS = /quiz|exercice|entra[iî]n|mission|corrig|vrai ou faux|a toi de jouer|que ferais|en classe|defi|credits|a toi|repare |repere |trouve le bug|saurais tu|testeur|dans quel champ/;
  const pages = []; (function va(l) { (l || []).forEach(n => { if (!SANS.has(n.h) && !pages.some(p => p.h === n.h)) pages.push(n); va(n.c); }); })(window.NAV);
  const propre = s => s.replace(/\s+/g, ' ').replace(/ ([,.)])/g, '$1').replace(/\( /g, '(').trim();
  function texte(el) {
    let s = '';
    el.childNodes.forEach(n => {
      if (n.nodeType === 3) { s += n.nodeValue; return; }
      if (n.nodeType !== 1 || n.matches(EXCLU)) return;
      const t = texte(n); if (!t.trim()) return;
      if (/^SUP$/.test(n.tagName)) { s += t; return; }
      const av = n.previousSibling, colle = av && av.nodeType === 1 && s && !/\s$/.test(s);
      s += (colle ? (/^(STRONG|B|H4)$/.test(av.tagName) && !/[:.!?…]$/.test(s) ? ' : ' : ' ') : '') + t;
    });
    return s;
  }
  function decoupe(doc, p) {
    const main = doc.querySelector('main'); if (!main) return [];
    const h1 = main.querySelector('h1'), page = propre(h1 ? h1.textContent : p.t), lead = main.querySelector('.hero .lead');
    const out = [{ h: p.h, page, t: page, b: lead ? [propre(lead.textContent)] : [], tete: 1 }]; let cur = out[0], sect = '';
    main.querySelectorAll('.qf-aide').forEach(a => { const n = a.querySelector('.qf-num'), h = a.querySelector('h3'), x = a.querySelector('h3 + p'), r = doc.createElement('p'); r.textContent = `${h.textContent} (${n.textContent}) : ${x.textContent}`; a.replaceWith(r); });
    // étapes écrites dans des boutons, et onglets : ils deviennent du texte avec leur propre titre
    main.querySelectorAll('button.stu-etape').forEach(b => { const s = doc.createElement('span'); s.innerHTML = `<strong>${b.querySelector('strong').innerHTML}</strong><span>${b.querySelector('strong + span').innerHTML}</span>`; b.replaceWith(s); });
    main.querySelectorAll('[id^="stu-p-"]').forEach(x => { const o = main.querySelector('#stu-t-' + x.id.slice(6) + ' strong'); if (!o) return; const h = doc.createElement('h3'); h.textContent = o.textContent + ' une app'; h.dataset.lien = 'Supprimer, cacher ou mettre à jour'; x.prepend(h); x.querySelectorAll('h3.stu-sous').forEach(s => s.remove()); });
    (function va(el) {
      for (const n of el.children) {
        if (n.matches(EXCLU)) continue;
        if (n.matches('h2,h3,summary')) {
          const x = n.matches('summary') && n.querySelector('span:not(.topic-icon)'), t = propre((x || n).textContent).replace(/^\d{2}\s+/, '');
          if (n.matches('h2')) sect = t;
          cur = { h: p.h, page, t, s: n.matches('h2') ? '' : sect, b: [] }; if (n.dataset.lien) cur.a = n.dataset.lien; else if (sect === 'Le tour de mon iPad') cur.a = sect; /* zones à toucher : leur texte est caché */ if (!PAS.test(norm(t)) && !PAS.test(norm(sect))) out.push(cur); continue;
        }
        if (n.matches('p,li,dt,dd,tr,figcaption,blockquote,h4') && !n.querySelector('p,li,h2,h3')) { const t = propre(texte(n)); if (t.length > 14 && !/↗$|^↔|^Mes ressources|^Mises à jour d/.test(t)) cur.b.push(t); continue; }
        va(n);
      }
    })(main);
    return out.filter(d => d.b.length && d.b.join('').length > 30);
  }
  /* ---------- Mots : racines, synonymes d'élèves ---------- */
  const VIDES = new Set(('le la les un une des de du d l et ou en au aux a ce ces cet cette ton ta tes mon ma mes son sa ses se s sur pour par avec dans qui que qu quoi quel quelle quels quelles est es il elle je j tu on ne n pas plus comment c ca y me m te t si suis ai as sont etre avoir faire fait fais faut peux peut puis dois doit veux veut quand pourquoi combien où moi toi nous vous mais donc car cela sert servir utilise marche fonctionne explique dire signifie definition bonjour salut merci stp svp aide aider aimerais voudrais').split(' ').map(norm));
  const rac = w => { if (/^\d/.test(w) || w.length < 5) return w.length > 3 ? w.replace(/s$/, '') : w; const r = w.replace(/(issements?|ations?|ateurs?|ements?|euses?|eurs?|ees?|ers?|ez|ent|ons|ant|es|e|s|x|r)$/, ''); return r.length > 3 ? r : w; };
  const SYN = [[/\b(mdp|code secret|password)\b/g, 'mot de passe'], [/\b(insta|tiktok|snap)\b/g, 'reseaux sociaux'], [/\b(mel|mails?|courriels?|emails?|e mails?)\b/g, 'e mail'], [/\b(tel|gsm|portable)\b/g, 'telephone'], [/\bwi fi\b/g, 'wifi'], [/\b(applis?|apps?)\b/g, 'application'], [/\b(photo|image)s? d ecran\b/g, 'capture ecran'], [/\b(pirate|pirater|hacker|hacke)\b/g, 'pirate mot de passe'], [/\b(plante|bug|bugue|bloque)\b/g, 'probleme'], [/\b(accus?er|joindre)\b/g, 'joindre'], [/\b(doc)\b/g, 'document'], [/\bchat ?gpt\b/g, 'chatgpt ia']];
  /* Questions fréquentes : où se trouve la réponse. Le texte affiché reste celui de la page. */
  const REPERES = [
    [/invent.*mail/, 'maitriser-les-e-mails', 'Ray Tomlinson'],
    [/capture.*ecran|screenshot|(eteindre|allumer|verrouiller|redemarrer).*ipad/, 'comment-utiliser-mon-ipad', 'Le bouton supérieur (Touch ID)', 'Le bouton supérieur'],
    [/(rendre|remettre|envoyer|ajouter).*(devoir|travail)|devoir.*(rendre|remettre|teams)/, 'microsoft-teams', 'ÉTAPE 2 — AJOUTER TON TRAVAIL', 'ÉTAPE 4 — REMETTRE LE DEVOIR'],
    [/\bcci?\b/, 'maitriser-les-e-mails', 'Copie carbone', 'Copie carbone invisible'],
    [/(joindre|ajouter|piece jointe|mettre).*(mail|message)|piece jointe/, 'maitriser-les-e-mails', 'Pièce jointe'],
    [/(difference|taille|plus (grand|petit)).*\b([kmgt]o|octets?)\b/, 'tailles-de-fichiers', 'L’escalier des unités', 'Changer d’unité'],
    [/(supprim|desinstall|enlev|effac).*\b(app|appli|application|jeu)s?\b/, 'gerer-mes-applications', 'Supprimer une app'],
    [/cach.*\b(app|appli|application|jeu)s?\b/, 'gerer-mes-applications', 'Cacher une app'],
    [/(mettre|mise|mises).*jour/, 'gerer-mes-applications', 'Mettre à jour une app'],
    [/(install|telecharg|obtenir).*(app|jeu)/, 'gerer-mes-applications', 'Installer une application', 'Quelles apps installer ?'],
    [/(ecri|faire|cree|bon).*prompt/, 'ecrire-un-bon-prompt', '5 ingrédients pour un prompt réussi', 'Jamais dans un prompt'],
    [/(image|photo).*word|word.*(image|photo)/, 'word-sur-ipad', 'Insère une image'],
    [/pdf.*word|word.*pdf|exporter.*pdf/, 'word-sur-ipad', 'Ouvre le menu •••', 'Choisis PDF', 'Choisis l’emplacement'],
    [/mail.*(suspect|bizarre|louche|arnaque)|phishing|hameconnage/, 'maitriser-les-e-mails', 'Que faire si tu reçois un e-mail suspect ?']
  ];
  const elargit = q => SYN.reduce((s, [a, b]) => s.replace(a, b), norm(q));
  const mots = s => norm(s).split(' ').filter(w => w && (w.length > 1 || /\d/.test(w)) && !VIDES.has(w)).map(rac);
  let I = null, prepa = null, df = {}, moy = 1;
  function indexer(l) {
    I = l; df = {}; let tot = 0;
    l.forEach(d => { d.f = {}; const pose = (t, k) => mots(elargit(t)).forEach(w => { d.f[w] = (d.f[w] || 0) + k; }); pose(d.t, 5); pose(d.s || '', 2); pose(d.page, 3); d.b.forEach(x => pose(x, 1)); d.n = d.b.join(' ').split(' ').length; tot += d.n; Object.keys(d.f).forEach(w => { df[w] = (df[w] || 0) + 1; }); });
    moy = tot / l.length; return l;
  }
  const charge = () => Promise.all([lirePages(), lexique()]).then(() => I);
  function lirePages() {
    if (I) return Promise.resolve(I); if (prepa) return prepa;
    try { const c = JSON.parse(sessionStorage.getItem(CLE)); if (c && c.length) return Promise.resolve(indexer(c)); } catch (e) { }
    const dp = new DOMParser();
    return prepa = Promise.all(pages.map(p => fetch(url(p.h)).then(r => r.ok ? r.text() : '').then(h => h ? decoupe(dp.parseFromString(h, 'text/html'), p) : []).catch(() => []))).then(r => { const l = r.flat(); try { if (l.length) sessionStorage.setItem(CLE, JSON.stringify(l)); } catch (e) { } return indexer(l); });
  }
  const idf = w => Math.log(1 + (I.length - (df[w] || 0) + .5) / ((df[w] || 0) + .5));
  function cherche(q) {
    const M = [...new Set(mots(elargit(q)))]; if (!M.length) return { M, l: [] };
    const tot = M.reduce((s, w) => s + idf(w), 0);
    const l = I.map((d, i) => { let sc = 0, cv = 0, ti = 0; const T = new Set(mots(elargit(d.t))); M.forEach(w => { const f = d.f[w]; if (!f) return; cv += idf(w); if (T.has(w)) ti++; sc += idf(w) * f * 2.4 / (f + 1.4 * (.4 + .6 * d.n / moy)); }); return { d, i, sc: sc * (.35 + .65 * cv / tot) * (1 + .25 * ti / Math.max(1, T.size)) * (d.tete ? .75 : 1) * (d.s === 'Pour aller plus loin' ? .6 : 1) * (d.b.join('').length < 90 ? .75 : 1), cv: cv / tot, ti }; }).filter(x => x.sc > 0).sort((a, b) => b.sc - a.sc);
    return { M, l };
  }
  /* ---------- Lexique ---------- */
  let LX = [];
  const prepareLexique = () => { LX = (window.LX_MOTS || []).map(x => ({ x, n: [x.m, ...x.m.split(/[(),/]/)].map(norm).filter(Boolean).map(s => s.split(' ').map(rac).join(' ')) })); };
  const lexique = () => LX.length ? Promise.resolve() : new Promise(ok => { const fin = () => { prepareLexique(); ok(); }; if (window.LX_MOTS) return fin(); const s = document.createElement('script'); s.src = racine + 'assets/js/lexique-data.js?v=502262f1'; s.onload = s.onerror = fin; document.head.append(s); });
  function definition(q) {
    const n = norm(q), veut = /\b(c est quoi|qu est ce qu|que veut dire|ca veut dire|signifie|definition|defini|qu appelle t on)\b/.test(n);
    const c = n.replace(/\b(c est quoi|qu est ce que c est|qu est ce qu(e|un|une)?|que veut dire|ca veut dire quoi|ca veut dire|que signifie|quelle est la|definition|le mot|definis)\b/g, ' ').trim().replace(/^(un|une|le|la|les|l|d|de|du|des)\s+/, '').replace(/^(un|une|le|la|les|l|d|de|du|des)\s+/, '').trim();
    if (!c || (!veut && c.split(' ').length > 3)) return null;
    const k = c.split(' ').map(rac).join(' ');
    const e = LX.find(e => e.n.includes(k)) || LX.find(e => (e.x.v || '').split(/[,;]/).some(v => norm(v) && norm(v).split(' ').map(rac).join(' ') === k));
    return e ? e.x : null;
  }
  /* ---------- Réponses ---------- */
  const DELICAT = /harcel|suicid|mourir|me tuer|chantage|menac|insult|humili|frapp|peur|nu(e|es)? de moi|photo nue|nude|se moque|moquent|mal a l aise|embete|inconnu.*(ecrit|photo|rencontr|voir)|usurp|se fait passer/;
  const lien = (h, t, x) => `<a class="btn ghost" href="${url(h)}${t ? '?voir=' + encodeURIComponent(t) : ''}">${x}</a>`;
  function passage(d, M) {
    const note = d.b.map(t => { const s = new Set(mots(elargit(t))); return M.reduce((a, w) => a + (s.has(w) ? idf(w) : 0), 0); });
    let a = 0; const long = d.b.join(' ').length > 520; if (long) { a = note.indexOf(Math.max(...note)); if (a > 0 && a < 3) a = 0; }
    const r = []; let n = 0; for (let i = a; i < d.b.length && r.length < 6; i++) { if (n && n + d.b[i].length > 520) break; r.push(d.b[i]); n += d.b[i].length; }
    return { r, coupe: r.length < d.b.length };
  }
  const bloc = (d, M) => { const p = passage(d, M); return `<p class="as-titre">${esc(d.t)}</p>${p.r.length === 1 ? `<p>${esc(p.r[0])}</p>` : `<ul>${p.r.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`}<p class="as-src">Page « ${esc(d.page)} »</p><div class="as-liens">${lien(d.h, d.tete ? '' : d.a || d.t, p.coupe ? 'Lire la suite' : 'Ouvrir la page')}</div>`; };
  const blocCourt = d => `<p class="as-titre">${esc(d.t === d.t.toUpperCase() ? d.t[0] + d.t.slice(1).toLowerCase() : d.t)}</p>${d.b.length === 1 ? `<p>${esc(d.b[0])}</p>` : `<ul>${d.b.slice(0, 9).map(x => `<li>${esc(x)}</li>`).join('')}</ul>`}`;
  function repond(q) {
    q = norm(q).replace(/\b(koi|kwa)\b/g, 'quoi').replace(/^(c|ces|cest|sais) quoi/, 'c est quoi'); const n = q;
    if (/easter|chasse aux|oeuf|cachette/.test(n)) return { type: 'secret', html: '<p>Bien essayé ! Pour la chasse, je garde le secret. Relis ton indice.</p>' };
    if (/(reponse|solution|corrig).*(quiz|exercice|badge|test|question)|(quiz|exercice|badge|test).*(reponse|solution|corrig)/.test(n)) return { type: 'quiz', html: '<p>Je ne donne pas les réponses des exercices. Pose-moi plutôt une question sur la leçon : je t’aiderai à la retrouver.</p>' };
    if (DELICAT.test(n)) {
      const t = s => I.find(d => d.h === 'que-faire-si' && norm(d.t).startsWith(s)), a = t('qui peut m aider'), b = t('les 4 reflexes');
      if (a && b) return { type: 'delicat', html: `<div class="as-urgent"><p class="as-titre">${esc(a.t)}</p><ul>${a.b.filter(x => /\((116 000|103|112|À l’école)\)/.test(x)).map(x => `<li>${esc(x)}</li>`).join('')}</ul></div><p class="as-titre">${esc(b.t)}</p><ul>${b.b.filter(x => / : /.test(x)).slice(0, 4).map(x => `<li>${esc(x)}</li>`).join('')}</ul><p class="as-src">Page « ${esc(a.page)} »</p><div class="as-liens">${lien('que-faire-si', '', 'Ouvrir la page')}</div>` };
    }
    const rep = REPERES.find(([x]) => x.test(n) && !/\bquoi\b.*(phishing|hameconnage|piece jointe)/.test(n));
    if (rep) { const l = rep.slice(2).map(x => I.find(d => d.h === rep[1] && d.t === x)).filter(Boolean); if (l.length) return { type: 'repere', d: l[0], sc: 0, cv: 1, html: l.map(d => blocCourt(d)).join('') + `<p class="as-src">Page « ${esc(l[0].page)} »</p><div class="as-liens">${lien(l[0].h, l[0].a || l[0].t, 'Ouvrir la page')}</div>` }; }
    const deux = n.match(/difference entre (.+?) et (.+)$/), two = deux && [deux[1], deux[2]].map(definition);
    if (two && two[0] && two[1] && two[0] !== two[1]) return { type: 'lexique', html: two.map(x => `<p class="as-titre">${esc(x.m)}</p><p>${esc(x.d)}</p>`).join('') + `<p class="as-src">Page « Mon lexique »</p><div class="as-liens"><a class="btn ghost" href="${url('lexique')}">Ouvrir le lexique</a></div>` };
    const df1 = definition(q);
    if (df1) return { type: 'lexique', mot: df1.m, html: `<p class="as-titre">${esc(df1.m)}</p><p>${esc(df1.d)}</p>${df1.ex ? `<p class="as-ex"><b>Exemple :</b> ${esc(df1.ex)}</p>` : ''}<p class="as-src">Page « Mon lexique »</p><div class="as-liens">${df1.p ? `<a class="btn ghost" href="${racine}pages/${df1.p.replace(/(#|$)/, '.html$1')}">En savoir plus</a>` : ''}<a class="btn ghost" href="${url('lexique')}">Ouvrir le lexique</a></div>` };
    const { M, l: tous } = cherche(q), tot = M.reduce((s, w) => s + idf(w), 0);
    // les mots doivent se trouver dans le titre, ou ensemble dans la même phrase : sinon, mieux vaut dire « je n'ai pas trouvé »
    const l = tous.slice(0, 40).filter(x => x.ti || M.some(w => mots(elargit(x.d.page)).includes(w)) && x.d.b.some(b => { const s = new Set(mots(elargit(b))); return M.reduce((a, w) => a + (s.has(w) ? idf(w) : 0), 0) >= .62 * tot; })), p = l[0];
    if (!p || p.cv < .62 || p.sc < 5) {
      const pr = [...new Map(l.filter(x => x.cv > .5 && x.ti).slice(0, 8).map(x => [x.d.h, x.d])).values()].slice(0, 3);
      return { type: 'rien', html: `<p>Je n’ai pas trouvé de réponse dans le site. Essaie avec d’autres mots, ou pose la question à ton professeur.</p>${pr.length ? `<p>Ces pages en parlent peut-être :</p><div class="as-liens">${pr.map(d => lien(d.h, '', esc(d.page))).join('')}</div>` : ''}` };
    }
    const v = [...new Map(l.slice(1, 14).filter(x => x.cv >= .62 && x.d.t !== p.d.t && x.sc > p.sc * .55).map(x => [x.d.t, x.d])).values()].slice(0, 2);
    // le titre ne reprend pas l'essentiel de la question : on le dit
    const T = new Set(mots(elargit(p.d.t))), sur = M.reduce((a, w) => a + (T.has(w) ? idf(w) : 0), 0) >= .6 * tot;
    return { type: sur ? 'page' : 'proche', d: p.d, sc: p.sc, cv: p.cv, html: (sur ? '' : '<p class="as-src">Je ne suis pas sûr. Voici le passage le plus proche :</p>') + bloc(p.d, M) + (v.length ? `<p class="as-voir">Voir aussi</p><div class="as-liens">${v.map(d => lien(d.h, d.tete ? '' : d.a || d.t, esc(d.t))).join('')}</div>` : '') };
  }
  window.Assistant = { charge, repond };

  /* ---------- Fenêtre ---------- */
  const IDEES = ['Comment faire une capture d’écran ?', 'C’est quoi le cloud ?', 'J’ai oublié mon mot de passe', 'Comment joindre un fichier à un e-mail ?'];
  const boite = document.createElement('section'); boite.className = 'as'; boite.setAttribute('aria-label', 'Assistant du site'); boite.hidden = true;
  boite.innerHTML = `<header><img src="${racine}assets/img/mj/ia-robot.webp" alt=""><div><h2>Une question ?</h2><p>Je réponds seulement avec les pages de ce site.</p></div><button type="button" class="as-x" aria-label="Fermer l’assistant"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button></header>
<div class="as-fil" role="log" aria-live="polite" tabindex="0"></div>
<form><input type="text" maxlength="160" autocomplete="off" placeholder="Écris ta question" aria-label="Ta question"><button type="submit" class="btn">Demander</button></form>`;
  const ouvre = document.createElement('button'); ouvre.type = 'button'; ouvre.className = 'as-ouvre'; ouvre.setAttribute('aria-label', 'Une question ? Ouvrir l’assistant'); 
  const POINTS = '<span class="as-pts" aria-hidden="true"><i></i><i></i><i></i></span>';
  ouvre.innerHTML = `<span class="as-bulle">${POINTS}</span><span class="as-robot"><img src="${racine}assets/img/mj/ia-robot.webp" alt=""></span>`;
  const calme = matchMedia('(prefers-reduced-motion: reduce)').matches, pause = ms => new Promise(ok => setTimeout(ok, calme ? 0 : ms));
  if (!calme) { ouvre.classList.add('tape'); setTimeout(() => ouvre.classList.remove('tape'), 4400); } // les points s'animent à l'ouverture de la page, puis s'arrêtent
  const main = document.querySelector('main'); main.append(ouvre, boite);
  const fil = boite.querySelector('.as-fil'), champ = boite.querySelector('input');
  const dit = (c, h) => { const d = document.createElement('div'); d.className = 'as-msg ' + c; d.innerHTML = h; fil.append(d); return d; };
  const ecrit = () => dit('lui tape', POINTS + '<span class="as-lu">L’assistant écrit…</span>');
  const montreRep = (m, h, c) => { m.className = 'as-msg lui ' + (c || ''); m.innerHTML = h; };
  const accueil = async () => { fil.innerHTML = ''; const m = ecrit(); await pause(900); montreRep(m, `<p>Bonjour ! Je ne suis pas une intelligence artificielle : je retrouve pour toi les bons passages du site.</p><p>N’écris pas ton nom ni tes mots de passe.</p><div class="as-idees">${IDEES.map(i => `<button type="button">${i}</button>`).join('')}</div>`); };
  async function demande(q) {
    q = q.trim(); if (!q) return; champ.value = ''; dit('moi', `<p>${esc(q)}</p>`);
    const r = ecrit(); fil.scrollTop = fil.scrollHeight;
    await Promise.all([charge(), pause(1100)]); const rep = I.length ? repond(q) : null; montreRep(r, rep ? rep.html : '<p>Je n’arrive pas à lire les pages du site. Vérifie ta connexion Internet, puis recommence.</p>', rep && rep.type); if (!I.length) { I = prepa = null; } const m = r.previousElementSibling; fil.scrollTop = m.offsetTop - 8;
  }
  /* iPad : le clavier recouvre le bas de l'écran sans rétrécir la page. La fenêtre se place alors dans la partie encore visible. */
  const tactile = matchMedia('(pointer: coarse)').matches, vv = window.visualViewport;
  const clavier = () => {
    const o = !!vv && !boite.hidden && document.activeElement === champ && vv.scale < 1.05 && document.documentElement.clientHeight - vv.height > 40;
    boite.classList.toggle('clavier', o);
    const h = o && Math.min(560, Math.round(vv.height - 16));
    Object.assign(boite.style, o ? { top: Math.round(vv.offsetTop + vv.height - 8 - h) + 'px', bottom: 'auto', height: h + 'px' } : { top: '', bottom: '', height: '' });
    if (o && fil.querySelector('.moi')) fil.scrollTop = fil.scrollHeight;
  };
  if (vv) ['resize', 'scroll'].forEach(t => vv.addEventListener(t, clavier));
  champ.addEventListener('focus', clavier); champ.addEventListener('blur', () => setTimeout(clavier, 60));
  const montre = o => { boite.hidden = !o; ouvre.hidden = o; if (o) { charge(); if (!fil.children.length) accueil(); (tactile ? fil : champ).focus({ preventScroll: true }); } else ouvre.focus(); }; // au doigt, le clavier attend qu'on touche le champ
  ouvre.onclick = () => montre(true); boite.querySelector('.as-x').onclick = () => montre(false);
  const pied = (document.querySelector('.footer-contact') || document.body).closest('footer') || document.querySelector('#site-footer');
  const taille = () => {
    const h = pied ? Math.max(0, innerHeight - pied.getBoundingClientRect().top) : 0; // il s'arrête au-dessus du pied de page (bouton Contact)
    ouvre.style.translate = h ? `0 ${-Math.round(h)}px` : '';
  };
  addEventListener('scroll', taille, { passive: true }); addEventListener('resize', taille); new ResizeObserver(taille).observe(document.body); taille();
  boite.addEventListener('keydown', e => { if (e.key === 'Escape') montre(false); });
  fil.addEventListener('click', e => { const b = e.target.closest('.as-idees button'); if (b) demande(b.textContent); });
  boite.querySelector('form').addEventListener('submit', e => { e.preventDefault(); if (!champ.value.trim()) return; if (tactile) champ.blur(); demande(champ.value); }); // au doigt, le clavier se referme pour laisser lire la réponse
})();
