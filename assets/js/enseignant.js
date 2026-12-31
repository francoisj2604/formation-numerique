/* Espace enseignant : suivi par classe, niveau A, préparation du cours.
   Le mot de passe est vérifié par le script Google (jamais ici) ; la session reste dans cet onglet, 6 heures au plus. */
document.addEventListener('DOMContentLoaded', () => {
  'use strict';
  const z = document.getElementById('ens'); if (!z || !window.Jedi) return;
  const { NIV, EPREUVES, UNITES } = window.Jedi, CLE = 'fn-prof-jeton', VUE = 'fn-prof-vue';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const lire = (k, d) => { try { return JSON.parse(sessionStorage.getItem(k)) || d; } catch (e) { return d; } };
  const garder = (k, v) => { try { v == null ? sessionStorage.removeItem(k) : sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const ERR = {
    mdp: 'Ce mot de passe n’est pas le bon.', pause: 'Trop d’essais ratés. Attends 15 minutes, puis réessaie.',
    pasdemdp: 'Aucun mot de passe n’est encore choisi. Dans ton Google Sheet : menu Académie Jedi › « Mot de passe de la page enseignant… ».',
    code: 'Le script Google n’est pas encore à jour : il faut installer sa nouvelle version.', format: 'La demande n’a pas été comprise. Actualise la page.',
    session: 'Ta session est terminée. Entre à nouveau ton mot de passe.', reseau: 'Pas de connexion. Vérifie le réseau, puis réessaie.', occupe: 'Le tableau est occupé. Réessaie dans un instant.',
    eleve: 'Cet élève ou cette colonne n’existe plus dans le tableau. Actualise.', serveur: 'Google a rencontré un problème. Réessaie.'
  };
  let jeton = lire(CLE, null), D = null, V = Object.assign({ classe: '', unite: 'U1', tous: false }, lire(VUE, {}));

  async function demander(prof) {
    const stop = new AbortController(), mn = setTimeout(() => stop.abort(), 40000);
    try { const r = await fetch(window.SUIVI_URL, { method: 'POST', body: JSON.stringify({ prof }), signal: stop.signal }); return await r.json(); }
    catch (e) { return { ok: false, err: 'reseau' }; } finally { clearTimeout(mn); }
  }
  const fermer = msg => { jeton = null; D = null; garder(CLE, null); entree(msg); };

  /* ---------- Entrée ---------- */
  function entree(msg) {
    z.innerHTML = `<form class="card ens-entree"><h2>Accès réservé</h2><label for="ens-mdp">Mot de passe</label><input id="ens-mdp" type="password" autocomplete="current-password" required maxlength="200"><p class="ens-msg" role="alert">${esc(msg || '')}</p><button class="btn" type="submit">Ouvrir</button></form>`;
    const f = z.querySelector('form'), i = f.querySelector('input'), b = f.querySelector('button'), m = f.querySelector('.ens-msg');
    f.addEventListener('submit', async e => {
      e.preventDefault(); b.disabled = true; b.textContent = 'Vérification…'; m.textContent = '';
      const r = await demander({ action: 'entrer', mdp: i.value });
      if (r.ok && r.jeton) { jeton = r.jeton; garder(CLE, jeton); D = r; tableau(); return; }
      b.disabled = false; b.textContent = 'Ouvrir'; m.textContent = ERR[r.err] || ERR.serveur; i.select();
    });
  }
  async function actualiser() {
    const r = await demander({ action: 'lire', jeton });
    if (r.ok && r.eleves) { D = r; tableau(); return; }
    if (r.err === 'session' || !D) { const reseau = r.err !== 'session'; if (reseau) { entree(ERR[r.err] || ERR.serveur); return; } fermer(ERR.session); return; }
    dire(ERR[r.err] || ERR.serveur);
  }
  const dire = t => { const p = z.querySelector('.ens-etat'); if (p) p.textContent = t; };

  /* ---------- Suivi ---------- */
  const classes = () => [...new Set(D.eleves.map(e => e.classe).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'fr', { numeric: true }));
  const colonnes = u => Object.entries(EPREUVES).filter(([, e]) => e.u === u).sort((a, b) => !!a[1].bonus - !!b[1].bonus).map(([id, e]) => ({ id, t: e.titre, g: Jedi.genre(e) })).concat({ id: 'mission-' + u.toLowerCase(), t: 'Mission ' + u, mission: true });
  const badges = (e, bonus) => Object.keys(e.g).filter(id => EPREUVES[id] && !!EPREUVES[id].bonus === bonus && e.g[id] !== 'en cours').length;
  const NB_ESS = Object.values(EPREUVES).filter(e => !e.bonus).length;
  const nbA = e => Object.values(e.g).filter(v => v === 'A ✓').length;
  const visite = t => t ? new Date(t).toLocaleDateString('fr-BE', { day: '2-digit', month: '2-digit' }) : 'jamais';
  const choisis = () => D.eleves.filter(e => (!V.classe || e.classe === V.classe) && (V.tous || e.vu || Object.keys(e.g).length))
    .sort((a, b) => a.classe.localeCompare(b.classe, 'fr', { numeric: true }) || a.repere.localeCompare(b.repere, 'fr', { numeric: true }));
  function lire_case(v) {
    const n = (v || '')[0], ok = /✓/.test(v || '');
    if (!v) return { h: '–', c: '', t: 'pas encore commencé' };
    if (v === 'en cours') return { h: '…', c: 'cours', t: 'en cours' };
    return { h: n + (ok ? '<i>✓</i>' : ''), c: 'niv-' + n, t: `${n}, ${NIV[n].grade}${ok ? ', attribué par toi' : ', entraînement'}` };
  }
  function lignes() {
    const L = choisis(), C = colonnes(V.unite), q = z.querySelector('.ens-suivi'), tot = D.eleves.filter(e => !V.classe || e.classe === V.classe);
    const actifs = tot.filter(e => e.vu || Object.keys(e.g).length).length;
    q.innerHTML = `<p class="ens-bilan"><strong>${actifs}</strong> élève${actifs > 1 ? 's' : ''} dans le parcours sur ${tot.length}${V.classe ? ' en ' + esc(V.classe) : ''}</p>` + (L.length ? `<div class="ens-cadre" tabindex="0" role="region" aria-label="Tableau de suivi"><table class="ens-table"><thead><tr><th scope="col">Élève</th><th scope="col">Essentiels</th><th scope="col">Visite</th>${C.map(c => `<th scope="col"${c.mission ? ' class="mis"' : ''}>${c.g || ''}${esc(c.t)}</th>`).join('')}</tr></thead><tbody>${L.map(e => `<tr><th scope="row">${esc(e.repere || e.classe)}</th><td><b>${badges(e, false)}/${NB_ESS}</b>${badges(e, true) ? `<small>+ ${badges(e, true)} bonus</small>` : ''}${nbA(e) ? `<small>${nbA(e)} A</small>` : ''}</td><td>${visite(e.vu)}</td>${C.map(c => { const x = lire_case(e.g[c.id]); return `<td${c.mission ? ' class="mis"' : ''}><button type="button" class="ens-niv ${x.c}" data-k="${esc(e.k)}" data-id="${c.id}" aria-label="${esc(e.repere)}, ${esc(c.t)} : ${x.t}">${x.h}</button></td>`; }).join('')}</tr>`).join('')}</tbody></table></div>` : `<p class="ens-vide">${V.tous || !tot.length ? 'Aucun élève dans cette classe.' : 'Aucun élève de cette classe ne s’est encore connecté.'}</p>`);
  }
  const btn = (k, v, t, on) => `<button type="button" data-f="${k}" data-v="${esc(v)}" aria-pressed="${on}">${esc(t)}</button>`;
  function filtres() {
    const cl = btn('classe', '', 'Toutes', !V.classe) + classes().map(c => btn('classe', c, c, V.classe === c)).join('');
    z.querySelectorAll('.ens-classes').forEach(e => { e.innerHTML = cl; });
    z.querySelector('.ens-unites').innerHTML = Object.keys(UNITES).map(u => btn('unite', u, u, V.unite === u)).join('');
    z.querySelector('.ens-qui').innerHTML = btn('tous', '', 'Dans le parcours', !V.tous) + btn('tous', '1', 'Tous les élèves', V.tous);
  }
  function tableau() {
    if (V.classe && !classes().includes(V.classe)) V.classe = '';
    const fiable = (h) => /^https:\/\/docs\.google\.com\//.test(h || '') ? esc(h) : '#';
    z.innerHTML = `<div class="ens-actions"><a class="btn" href="${fiable(D.liens.suivi)}" target="_blank" rel="noopener">Suivi des élèves ↗</a><a class="btn ghost" href="${fiable(D.liens.activites)}" target="_blank" rel="noopener">Activités réalisées ↗</a><button type="button" class="btn ghost" data-a="actualiser">Actualiser</button><button type="button" class="btn ghost" data-a="sortir">Verrouiller</button></div>
<section class="card ens-carte" aria-labelledby="ens-t1"><h2 id="ens-t1">Suivi des <span class="accent">élèves</span></h2>
<div class="ens-filtres"><div><span>Classe</span><div class="ens-classes" role="group" aria-label="Classe"></div></div><div><span>Unité</span><div class="ens-unites" role="group" aria-label="Unité"></div></div><div><span>Afficher</span><div class="ens-qui" role="group" aria-label="Élèves affichés"></div></div></div>
<p class="ens-etat" role="status"></p><div class="ens-suivi"></div>
<p class="ens-legende"><span><b class="ens-niv niv-B">B</b> entraînement</span><span><b class="ens-niv niv-A">A<i>✓</i></b> attribué par toi</span><span><b class="ens-niv cours">…</b> en cours</span><span>Touche une case pour voir les tentatives, attribuer ou retirer le A.</span></p></section>
<section class="card ens-carte" aria-labelledby="ens-t3"><h2 id="ens-t3">À revoir en <span class="accent">classe</span></h2>
<div class="ens-filtres"><div><span>Classe</span><div class="ens-classes" role="group" aria-label="Classe"></div></div></div><div class="ens-revoir"></div></section>
<section class="card ens-carte" aria-labelledby="ens-t2"><h2 id="ens-t2">Préparer le <span class="accent">cours</span></h2><div class="ens-prep"></div></section>
<section class="card ens-carte" aria-labelledby="ens-t6"><h2 id="ens-t6">Questions et <span class="accent">corrections</span></h2><p class="ens-note">Toutes les questions des évaluations, avec les bonnes réponses. Pour les élèves, l’ordre change à chaque essai.</p><div class="ens-corr"><p class="ens-vide">Ouverture…</p></div></section>
<section class="card ens-carte" aria-labelledby="ens-t4"><h2 id="ens-t4">Fiche de <span class="accent">rattrapage</span></h2><p class="ens-sous">Pour un élève absent : les pages vues en classe entre deux dates.</p>
<div class="ens-dates"><label>Du <input type="date" data-d="du"></label><label>au <input type="date" data-d="au"></label></div><div class="ens-ratt"></div></section>
<section class="card ens-carte ens-chasse" aria-labelledby="ens-t5"><h2 id="ens-t5">Chasse aux <span class="accent">easter eggs</span></h2><p class="ens-msg ens-info" role="status"></p><div class="ens-ch"><p class="ens-vide">Ouverture…</p></div></section>
<dialog class="ens-dial" aria-labelledby="ens-dt"></dialog>`;
    filtres(); lignes(); revoir(); preparer(); dates(); corriges(); chasse({ action: 'chasse' });
  }

  /* ---------- Préparer le cours : pages de l'unité choisie ---------- */
  const EN_CLASSE = {"architecture-de-lordinateur": "Enquête au musée Mac", "ecrire-un-bon-prompt": "Trois fois la même question", "netiquette": "Notre nétiquette de classe", "programmer-la-microbit": "Programme des phares automatiques", "impact-ecologique": "La chasse aux appareils oubliés", "robots-et-logigrammes": "Travail en groupe avec Thymio"};
  const realises = () => { try { return (JSON.parse(localStorage.getItem('fn-realise')) || {}).t || {}; } catch (e) { return {}; } };
  function preparer() {
    const u = (window.NAV || []).find(n => n.h.startsWith(V.unite.toLowerCase() + '-')), faits = realises();
    const date = h => { const d = faits[h] && faits[h].d; return Array.isArray(d) ? [d[2], d[1]].map(n => String(n).padStart(2, '0')).join('/') : ''; };
    z.querySelector('.ens-prep').innerHTML = `<p class="ens-sous">${V.unite} · ${esc(UNITES[V.unite].nom)}</p><ul>${u.c.map(p => `<li><a class="btn ghost" href="${p.h}.html">${esc(p.t)}</a><span>${EPREUVES[p.h] ? 'Badge ' + (EPREUVES[p.h].bonus ? 'bonus' : 'essentiel') : 'Sans badge'}</span><span>${EN_CLASSE[p.h] ? 'En classe : ' + esc(EN_CLASSE[p.h]) : ''}</span><span>${date(p.h) ? '✓ Réalisé le ' + date(p.h) : 'Pas encore réalisé'}</span></li>`).join('')}</ul>`;
  }

  /* ---------- Questions et corrections : fichiers chargés seulement ici, une fois la page ouverte ---------- */
  const charger = f => new Promise((oui, non) => { const s = document.createElement('script'); s.src = '../assets/js/' + f; s.onload = oui; s.onerror = () => { s.remove(); non(); }; document.head.append(s); });
  async function corriges() {
    try { if (!window.EVALUATIONS) await charger('evaluations.js?v=d9ff2f7d'); if (!window.Corriges) await charger('corriges.js?v=12d14bae'); }
    catch (e) { const d = z.querySelector('.ens-corr'); if (d) d.innerHTML = '<p class="ens-vide">La liste ne s’ouvre pas. Vérifie le réseau, puis touche « Actualiser ».</p>'; return; }
    const d = z.querySelector('.ens-corr'); if (!d) return;
    Corriges.monter(d, { unites: UNITES, unite: V.corr || V.unite, choisi: u => { V.corr = u; garder(VUE, V); },
      pages: u => window.NAV.find(n => n.h.startsWith(u.toLowerCase() + '-')).c.map(x => ({ h: x.h, t: x.t.replace(/'/g, '’') })) });
  }

  /* ---------- À revoir en classe : les badges les moins réussis ---------- */
  const pl = (n, mot) => `${n} ${mot}${n > 1 ? 's' : ''}`, iso = d => [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-');
  const jour = d => d.map(n => String(n).padStart(2, '0')).join('-'), clair = i => i.split('-').reverse().join('/');
  function revoir() {
    const E = D.eleves.filter(e => (!V.classe || e.classe === V.classe) && (e.vu || Object.keys(e.g).length)), faits = realises(), auj = iso(new Date());
    const L = Object.entries(EPREUVES).map(([id, e]) => {
      const n = { A: 0, B: 0, C: 0, D: 0, cours: 0 };
      E.forEach(x => { const v = x.g[id]; if (v) n[v === 'en cours' ? 'cours' : v[0]]++; });
      const ok = n.A + n.B, sous = n.C + n.D;
      return { id, e, n, ok, sous, notes: ok + sous, sans: E.length - ok - sous, vu: !!(faits[id] && jour(faits[id].d) <= auj) };
    });
    const barre = x => `<span class="ens-barre" aria-hidden="true">${[['B', x.ok], ['C', x.n.C], ['D', x.n.D]].map(([k, n]) => n ? `<i class="niv-${k}" style="flex:${n}"></i>` : '').join('')}${x.sans ? `<i style="flex:${x.sans}"></i>` : ''}</span>`;
    const ligne = (x, t) => `<li><a class="btn ghost" href="${x.id}.html">${esc(x.e.titre)}</a>${barre(x)}<span>${t}</span></li>`;
    const detail = x => [x.ok && `A ou B : ${x.ok}`, x.n.C && `C : ${x.n.C}`, x.n.D && `D : ${x.n.D}`, x.sans && `sans badge : ${x.sans}`].filter(Boolean).join(' · ');
    /* Moins de 3 résultats : trop peu pour conclure, donc après les autres */
    const durs = L.filter(x => x.sous).sort((a, b) => (b.notes >= 3) - (a.notes >= 3) || b.sous / b.notes - a.sous / a.notes || b.sous - a.sous).slice(0, 5);
    const peu = L.filter(x => x.vu && x.sans >= E.length / 2).sort((a, b) => b.sans - a.sans).slice(0, 5);
    z.querySelector('.ens-revoir').innerHTML = !E.length ? '<p class="ens-vide">Aucun élève de cette classe ne s’est encore connecté.</p>' : `<p class="ens-bilan">D’après <strong>${pl(E.length, 'élève')}</strong> dans le parcours.</p>
<h3>Les badges les moins réussis</h3>${durs.length ? `<ul>${durs.map(x => ligne(x, `<b>${x.sous} sur ${x.notes}</b> sous le niveau B${x.notes < 3 ? ' (peu de résultats)' : ''}`)).join('')}</ul>` : '<p class="ens-note">Aucun résultat C ou D pour le moment.</p>'}
<h3>Vus en classe, mais badge pas encore obtenu</h3>${peu.length ? `<ul>${peu.map(x => ligne(x, `<b>${x.sans} sur ${E.length}</b> sans badge${x.n.cours ? `, dont ${x.n.cours} en cours` : ''}`)).join('')}</ul>` : '<p class="ens-note">Rien à signaler : au moins la moitié des élèves ont le badge des pages déjà vues en classe.</p>'}
${recommences(E)}
<details class="ens-tous"><summary>Voir les ${L.length} badges</summary>${Object.keys(UNITES).map(u => `<h4>${u} · ${esc(UNITES[u].nom)}</h4><ul>${L.filter(x => x.e.u === u).sort((a, b) => !!a.e.bonus - !!b.e.bonus).map(x => ligne(x, detail(x))).join('')}</ul>`).join('')}</details>
<p class="ens-legende"><span><b class="ens-niv niv-B"></b> A ou B</span><span><b class="ens-niv niv-C"></b> C</span><span><b class="ens-niv niv-D"></b> D</span><span><b class="ens-niv"></b> sans badge</span></p>`;
  }

  /* ---------- Fiche de rattrapage : pages datées dans « Activités réalisées » ---------- */
  const TITRES = {}; (function lireNav(l) { l.forEach(x => { if (x.h) TITRES[x.h] = x.t.replace(/'/g, '’'); if (x.c) lireNav(x.c); }); })(window.NAV || []);
  const SANS_MEMO = ['mes-ressources', 'ligne-du-temps', 'musee-mac', 'lexique', 'grands-concepts', 'liens-utiles', 'futurs-metiers'], SOMMAIRE = /^(u[1-5]-|mes-outils-numeriques$)/;
  let R = [];
  function dates() {
    const d = new Date(), i = k => z.querySelector(`[data-d="${k}"]`); i('au').value = V.au || iso(d);
    d.setDate(d.getDate() - 14); i('du').value = V.du || iso(d);
    rattrapage();
  }
  function rattrapage() {
    const v = k => z.querySelector(`[data-d="${k}"]`).value, du = v('du'), au = v('au'), auj = iso(new Date()), q = z.querySelector('.ens-ratt');
    R = Object.entries(realises()).map(([id, x]) => ({ id, d: jour(x.d), t: TITRES[id] })).filter(x => x.t && !SOMMAIRE.test(x.id) && x.d >= du && x.d <= au && x.d <= auj).sort((a, b) => a.d.localeCompare(b.d) || a.t.localeCompare(b.t, 'fr'));
    q.innerHTML = !du || !au || du > au ? '<p class="ens-vide">Choisis une date de début, puis une date de fin plus tardive.</p>' : !R.length ? '<p class="ens-vide">Aucune page datée entre ces deux jours. Les dates viennent du tableau « Activités réalisées ».</p>'
      : `<fieldset><legend>Pages à rattraper</legend>${R.map((x, n) => `<label><input type="checkbox" data-r="${n}" checked><span>${esc(x.t)}</span><small>${clair(x.d)}</small></label>`).join('')}</fieldset><div class="ens-btns"><button type="button" class="btn" data-a="imprimer">Imprimer la fiche</button><button type="button" class="btn ghost" data-a="copier">Copier le message</button></div><p class="ens-copie" role="status"></p>`;
  }
  const retenues = () => R.filter((x, n) => z.querySelector(`[data-r="${n}"]`).checked);
  const taches = x => ['Lis la page.', EPREUVES[x.id] && 'Entraîne-toi dans la page, puis passe l’onglet « Évaluation ».', EN_CLASSE[x.id] && `En classe, nous avons fait l’activité « ${EN_CLASSE[x.id]} ». Demande-moi comment la rattraper.`, !SANS_MEMO.includes(x.id) && 'Garde la fiche mémo : elle se trouve sur la page.'].filter(Boolean);
  const periode = () => ['du', 'au'].map(k => clair(z.querySelector(`[data-d="${k}"]`).value));
  const enLigne = location.protocol === 'https:';   // en local, les adresses ne serviraient à rien à l'élève
  function message() {
    const [a, b] = periode();
    return `Rattrapage du ${a} au ${b}\n\nBonjour,\nVoici ce que la classe a vu pendant ton absence. Avance à ton rythme.\n\n` + retenues().map((x, n) => `${n + 1}. ${x.t} (vu le ${clair(x.d)})\n${taches(x).map(t => '   • ' + t).join('\n')}${enLigne ? '\n   ' + new URL(x.id + '.html', location.href).href : ''}`).join('\n\n') + '\n\nUne question ? Demande-moi au prochain cours.';
  }
  function imprimer() {
    const [a, b] = periode(), f = document.createElement('section'); f.className = 'ens-fiche';
    f.innerHTML = `<header><p>Formation numérique</p><h1>Ma fiche de rattrapage</h1><p>Cours du ${a} au ${b}</p></header><p class="ens-f-nom"><span>Nom et prénom</span><span>Classe</span></p><p>Voici ce que la classe a vu pendant ton absence. Avance à ton rythme et coche ce que tu as fait.</p><ol>${retenues().map(x => `<li><h2>${esc(x.t)}</h2><small>Vu le ${clair(x.d)}</small><ul>${taches(x).map(t => `<li>${esc(t)}</li>`).join('')}</ul></li>`).join('')}</ol><p class="ens-f-q">Mes questions</p>`;
    document.querySelectorAll('.ens-fiche').forEach(x => x.remove()); document.body.append(f); document.body.classList.add('ens-imprime');
    window.addEventListener('afterprint', () => { document.body.classList.remove('ens-imprime'); f.remove(); }, { once: true });
    window.print();
  }
  z.addEventListener('change', ev => {
    const i = ev.target; if (i.dataset.d) { V[i.dataset.d] = i.value; garder(VUE, V); rattrapage(); }
    if (i.dataset.r != null) z.querySelectorAll('.ens-ratt .btn').forEach(b => { b.disabled = !retenues().length; });
  });

  /* ---------- Détail par exercice : tentatives, premier essai, meilleur score ---------- */
  const note = (b, t) => t ? `${b} / ${t}` : '–';
  function detailEx(e, id) {
    const L = (window.EXERCICES || {})[id]; if (!L) return '';
    if (!e.e) return '<p class="ens-note">Le détail par exercice apparaîtra quand la nouvelle version du script Google sera installée.</p>';
    return `<table class="ens-ess"><thead><tr><th scope="col">Exercice</th><th scope="col">Tentatives</th><th scope="col">Premier essai</th><th scope="col">Meilleur score</th></tr></thead><tbody>${L.map(([k, t]) => { const [n, b1, t1, b, tt] = e.e[k] || []; return `<tr><th scope="row">${esc(t)}</th><td><b>${n || '–'}</b></td><td>${note(b1, t1)}</td><td>${note(b, tt)}</td></tr>`; }).join('')}</tbody></table>`;
  }
  /* Exercices de la classe avec le plus de tentatives par élève ; moins de 3 élèves : trop peu pour conclure, donc après */
  function recommences(E) {
    if (!E.some(x => x.e)) return '';
    const L = Object.entries(window.EXERCICES || {}).flatMap(([p, l]) => l.map(([id, t]) => {
      const r = E.map(x => x.e && x.e[id]).filter(x => x && x[0]), moy = r.reduce((s, x) => s + x[0], 0) / r.length;
      return { p, t, nb: r.length, moy, un: Math.round(100 * r.reduce((s, x) => s + x[1] / x[2], 0) / r.length) };
    })).filter(x => x.moy > 1).sort((a, b) => (b.nb >= 3) - (a.nb >= 3) || b.moy - a.moy || a.un - b.un).slice(0, 5);
    return `<h3>Les exercices les plus recommencés</h3>${L.length ? `<ul class="ens-rec">${L.map(x => `<li><a class="btn ghost" href="${x.p}.html">${esc(x.t)}</a><span>${esc(EPREUVES[x.p].titre)}</span><span><b>${x.moy.toFixed(1).replace('.', ',')} tentatives</b> en moyenne<br>Premier essai : ${x.un}\u00a0% · ${pl(x.nb, 'élève')}${x.nb < 3 ? ' (peu de résultats)' : ''}</span></li>`).join('')}</ul>` : '<p class="ens-note">Aucun exercice n’a encore été recommencé.</p>'}`;
  }

  /* ---------- Chasse aux easter eggs : ouverture, pseudos à valider, classement ---------- */
  let H = null, vueCh = '';
  const msgCh = t => { const p = z.querySelector('.ens-chasse .ens-msg'); if (p) p.textContent = t; };
  async function chasse(q, bravo) {
    const r = await demander(Object.assign({ jeton }, q)), d = z.querySelector('.ens-ch'); if (!d) return;
    if (r.err === 'session') { fermer(ERR.session); return; }
    if (r.ok && r.chasse) { H = r.chasse; msgCh(bravo || ''); dessinerCh(); return; }
    if (!H) { d.innerHTML = `<p class="ens-vide">${r.err === 'format' ? 'La chasse sera disponible quand la nouvelle version du script Google sera installée.' : esc(ERR[r.err] || ERR.serveur)}</p>`; return; }
    if (r.err === 'change') return chasse({ action: 'chasse' }, 'L’élève a changé de pseudo entre-temps. Voici le nouveau.');
    dessinerCh(); msgCh(ERR[r.err] || ERR.serveur);
  }
  const quand = n => new Date(n).toLocaleString('fr-BE', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
  function dessinerCh() {
    const att = H.eleves.filter(e => e.pe === 'attente'), cl = classes().filter(c => /^1/.test(c)), nom = e => e.pe === 'ok' && e.pseudo ? e.pseudo : 'Chasseur ' + e.num;
    const L = H.eleves.filter(e => !vueCh || e.classe === vueCh).sort((a, b) => (a.rang || 1e9) - (b.rang || 1e9) || a.num - b.num);
    const bt = (a, t, g, x) => `<button type="button" class="btn${g ? ' ghost' : ''}" data-ch="${a}" ${x || ''}>${t}</button>`;
    const etat = { non: 'La chasse n’a pas encore commencé.', avant: `Départ prévu le ${quand(H.debut)}.`, ouverte: `La chasse est ouverte depuis le ${quand(H.debut)}.`, pause: 'La chasse est en pause : personne ne peut valider un easter egg.' }[H.etat];
    z.querySelector('.ens-ch').innerHTML = `<p class="ens-bilan"><strong>${etat}</strong></p>
<div class="ens-btns">${H.etat === 'ouverte' ? bt('pause', 'Mettre en pause', 1) : bt('ouvrir', H.etat === 'pause' ? 'Rouvrir la chasse' : 'Ouvrir maintenant')}${bt('relire', 'Actualiser', 1)}<a class="btn ghost" href="chasse.html">Voir la page des élèves</a></div>
${H.etat === 'non' || H.etat === 'avant' ? `<div class="ens-dates"><label>Départ programmé <input type="datetime-local" class="ens-depart"></label>${bt('date', 'Programmer', 1)}</div>` : ''}
<h3>Pseudos à vérifier${att.length ? ` (${att.length})` : ''}</h3>${att.length ? `<ul class="ens-pseudos">${att.map(e => `<li><strong>${esc(e.pseudo)}</strong><span>${esc(e.repere || e.classe)}</span>${bt('oui', 'Accepter', 0, `data-k="${e.k}"`)}${bt('non', 'Refuser', 1, `data-k="${e.k}"`)}</li>`).join('')}</ul>` : '<p class="ens-note">Aucun pseudo en attente.</p>'}
<h3>Classement des classes</h3><div class="ens-cadre" tabindex="0" role="region" aria-label="Classement des classes"><table class="ens-table"><thead><tr><th scope="col">Classe</th><th scope="col">Moyenne par élève</th><th scope="col">Chasseurs</th></tr></thead><tbody>${H.classes.map(c => `<tr><th scope="row">${esc(c.c)}</th><td><b>${String(c.moy).replace('.', ',')}</b></td><td>${c.nb} sur ${c.eff}</td></tr>`).join('')}</tbody></table></div>
<h3>Classement des élèves</h3><div class="ens-filtres"><div><span>Classe</span><div role="group" aria-label="Classe">${[''].concat(cl).map(c => `<button type="button" data-chc="${esc(c)}" aria-pressed="${vueCh === c}">${esc(c || 'Toutes')}</button>`).join('')}</div></div></div>
${L.length ? `<div class="ens-cadre" tabindex="0" role="region" aria-label="Classement des élèves"><table class="ens-table"><thead><tr><th scope="col">Place</th><th scope="col">Élève</th><th scope="col">Nom affiché</th><th scope="col">Easter eggs</th><th scope="col">Points</th><th scope="col">Dernière trouvaille</th><th scope="col">Action</th></tr></thead><tbody>${L.map(e => `<tr><td><b>${e.rang || '–'}</b></td><th scope="row">${esc(e.repere || e.classe)}</th><td>${esc(nom(e))}${e.pe === 'attente' ? '<small>en attente</small>' : e.pe === 'non' ? '<small>pseudo refusé</small>' : ''}</td><td>${e.n} / 3</td><td><b>${e.s}</b></td><td>${e.fin ? new Date(e.fin).toLocaleString('fr-BE', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' }) : '–'}</td><td class="ens-act">${e.pe === 'ok' ? bt('non', 'Refuser le pseudo', 1, `data-k="${e.k}"`) : ''}${bt('effacer', 'Effacer', 1, `data-k="${e.k}"`)}</td></tr>`).join('')}</tbody></table></div>` : '<p class="ens-note">Personne pour le moment.</p>'}
<details class="ens-tous"><summary>Voir les indices et les cachettes</summary><ol class="ens-sol">${H.indices.map((x, i) => `<li><strong>${esc(x)}</strong><br>${esc(H.solutions[i])}</li>`).join('')}</ol><p class="ens-note">Le fichier mystère et la petite étoile n’apparaissent que si la chasse est ouverte et si l’élève a trouvé les easter eggs précédents.</p></details>
<details class="ens-tous"><summary>Tout remettre à zéro</summary><p class="ens-note">Efface tous les points et tous les pseudos, et ferme la chasse. Utile après tes essais, avant le vrai départ.</p>${bt('zero', 'Remettre la chasse à zéro', 1)}</details>`;
  }
  z.addEventListener('click', async ev => {
    const c = ev.target.closest('[data-chc]'); if (c) { vueCh = c.dataset.chc; dessinerCh(); z.querySelector(`[data-chc="${vueCh}"]`).focus({ preventScroll: true }); return; }
    const b = ev.target.closest('[data-ch]'); if (!b) return;
    const a = b.dataset.ch, e = H.eleves.find(x => x.k === b.dataset.k), qui = e && (e.repere || e.classe);
    if (a === 'zero' && !confirm('Effacer définitivement tous les points et tous les pseudos de la chasse ?')) return;
    if (a === 'effacer' && !confirm(`Effacer les points et le pseudo de ${qui} ? L’élève devra recommencer la chasse.`)) return;
    let q, ok = '';
    if (a === 'oui' || a === 'non') { q = { action: 'chassePseudo', k: e.k, pseudo: e.pseudo, oui: a === 'oui' }; ok = `${e.pseudo} (${qui}) : pseudo ${a === 'oui' ? 'accepté' : 'refusé'}.`; }
    else if (a === 'effacer') { q = { action: 'chasseEffacer', k: e.k }; ok = `${qui} : participation effacée.`; }
    else if (a === 'zero') { q = { action: 'chasseZero' }; ok = 'La chasse est remise à zéro et fermée.'; }
    else if (a === 'relire') q = { action: 'chasse' };
    else {
      q = { action: 'chasseReglage', quoi: a };
      if (a === 'date') { const d = new Date(z.querySelector('.ens-depart').value).getTime(); if (!(d > Date.now())) { msgCh('Choisis une date et une heure à venir.'); return; } q.debut = d; }
    }
    z.querySelectorAll('.ens-ch button').forEach(x => { x.disabled = true; }); msgCh('Enregistrement…');
    await chasse(q, ok);
  });

  /* ---------- Attribuer ou retirer le A ---------- */
  function ouvrir(b) {
    const e = D.eleves.find(x => x.k === b.dataset.k), id = b.dataset.id, c = colonnes(V.unite).find(x => x.id === id), d = z.querySelector('dialog'), x = lire_case(e.g[id]), a = e.g[id] === 'A ✓';
    d.innerHTML = `<h3 id="ens-dt">${esc(e.repere || e.classe)}</h3><p>${esc(c.t)}<br><strong>${a ? 'A, Maître Jedi, attribué par toi' : 'Aujourd’hui : ' + esc(x.t)}</strong></p>${detailEx(e, id)}<p class="ens-msg" role="alert"></p><div class="ens-btns"><button type="button" class="btn" data-oui="${!a}">${a ? 'Retirer le A' : 'Attribuer le A'}</button><button type="button" class="btn ghost" data-non>Fermer</button></div>`;
    d.querySelector('[data-non]').onclick = () => d.close();
    d.onclose = () => { const n = z.querySelector(`.ens-niv[data-k="${e.k}"][data-id="${id}"]`); if (n) n.focus(); };
    d.querySelector('[data-oui]').onclick = async ev => {
      const o = ev.target; o.disabled = true; o.textContent = 'Enregistrement…';
      const r = await demander({ action: 'niveauA', jeton, k: e.k, id, oui: !a });
      if (r.ok) { if (r.val) e.g[id] = r.val; else delete e.g[id]; lignes(); revoir(); d.close(); dire(`${e.repere} · ${c.t} : ${a ? 'A retiré' : 'A attribué. L’élève le verra en ouvrant son passeport'}.`); return; }
      if (r.err === 'session') { d.close(); fermer(ERR.session); return; }
      o.disabled = false; o.textContent = a ? 'Retirer le A' : 'Attribuer le A'; d.querySelector('.ens-msg').textContent = ERR[r.err] || ERR.serveur;
    };
    d.showModal();
  }
  z.addEventListener('click', async ev => {
    const b = ev.target.closest('button'); if (!b) return;
    if (b.dataset.f) {
      V[b.dataset.f] = b.dataset.f === 'tous' ? !!b.dataset.v : b.dataset.v; garder(VUE, V);
      const f = b.dataset.f, v = b.dataset.v; dire(''); const sec = b.closest('section'); filtres(); lignes(); revoir(); preparer();
      sec.querySelector(`[data-f="${f}"][data-v="${v}"]`).focus({ preventScroll: true }); return;
    }
    if (b.matches('.ens-niv')) ouvrir(b);
    else if (b.dataset.a === 'actualiser') { b.disabled = true; b.textContent = 'Actualisation…'; await actualiser(); b.disabled = false; b.textContent = 'Actualiser'; }
    else if (b.dataset.a === 'imprimer') imprimer();
    else if (b.dataset.a === 'copier') {
      const p = z.querySelector('.ens-copie'), t = message();
      try { await navigator.clipboard.writeText(t); p.textContent = 'Message copié. Colle-le dans Teams ou dans un e-mail.'; }
      catch (e) { p.innerHTML = '<textarea rows="10" readonly aria-label="Message à copier"></textarea>'; const x = p.firstChild; x.value = t; x.focus(); x.select(); }
    }
    else if (b.dataset.a === 'sortir') { const j = jeton; fermer('Page verrouillée.'); demander({ action: 'sortir', jeton: j }); }
  });
  document.addEventListener('fn-realise-maj', () => { if (z.querySelector('.ens-prep')) { preparer(); revoir(); rattrapage(); } });
  if (jeton) { z.innerHTML = '<p class="ens-vide">Ouverture du suivi…</p>'; actualiser(); } else entree();
});
