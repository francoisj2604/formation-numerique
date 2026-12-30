/* La chasse aux easter eggs. Chargé par site.js sur toutes les pages.
   Les indices et les points viennent du tableau du professeur ; rien n'est décidé ici.
   Tu lis ce fichier ? Bien tenté ! Un vrai chasseur cherche dans les pages. */
window.CH_FILMS = [{"v":"3666b2835389","f":"4d7378"},{"v":"d5a4a01be688","f":"4db907"},{"v":"efbd505954ed","f":"d4cae6"}];   // écrit par outils/indices_videos.mjs
(function () {
  'use strict';
  const L = JSON.parse(atob('W1sibGlnbmUtZHUtdGVtcHMiLCAicTdtejRrZDF4dyIsICIjYWR2ZW50dXJlIC5sdC1pbWciXSwgWyJnZXJlci1tZXMtZmljaGllcnMiLCAiaDJ2dDlzYjZyYSIsICJteXN0ZXJlIiwgIkZpY2hpZXIgbXlzdFx1MDBlOHJlIiwgImRsIiwgInNjaWVuY2VzIl0sIFsibW9uLXRlbXBzLWQtZWNyYW4iLCAibjV5YzhnZjN1cCIsICIuYmUtY29uc2VpbFtkYXRhLWQ9XCJzb21tZWlsXCJdIl1d')), CLE = 'fn-chasse', SV = 'fn-suivi';
  const ici = document.body.dataset.page || (location.pathname.split('/').pop() || '').replace('.html', ''), racine = document.body.dataset.root || '';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const lire = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  const ecrire = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } };
  const code = () => (window.SUIVI_URL ? (lire(SV, null) || {}).code : null);
  const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const objet = (n, c) => `<img class="${c}" src="${racine}assets/img/objets/${n}.webp" alt="" width="320" height="320">`, MENTION = '<p class="objets-mention">Illustrations : thiings.co</p>';
  let nd = 0;
  const oeuf = (i, trouve) => {
    if (trouve) return objet(['oeuf-pastel', 'oeuf-dragon', 'oeuf-dore'][i], 'ch-oeuf ok');
    const [a, b] = ['#ece7ee', '#cfc6d3'], id = 'ch-g' + (++nd);
    return `<svg class="ch-oeuf" viewBox="0 0 80 100" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient><clipPath id="${id}c"><path d="M40 4C60 4 76 38 76 60a36 36 0 0 1-72 0C4 38 20 4 40 4z"/></clipPath></defs><g clip-path="url(#${id}c)"><path d="M0 0h80v100H0z" fill="url(#${id})"/><path d="m-4 56 12-10 12 10 12-10 12 10 12-10 12 10 12-10 12 10v12l-12-10-12 10-12-10-12 10-12-10-12 10-12-10-12 10z" fill="#fff" opacity=".8"/><ellipse cx="27" cy="28" rx="7" ry="12" fill="#fff" opacity=".55" transform="rotate(22 27 28)"/></g><text x="40" y="38" text-anchor="middle" font-size="26" font-weight="800" fill="#6f6480">?</text></svg>`;
  };

  async function appeler(chasse) {
    const stop = new AbortController(), mn = setTimeout(() => stop.abort(), 40000);
    try {
      const r = await (await fetch(window.SUIVI_URL, { method: 'POST', body: JSON.stringify({ code: code(), chasse }), signal: stop.signal })).json();
      if (r.ok && !r.chasse) return { ok: false, err: 'fermee' };   // script Google pas encore mis à jour
      if (r.ok) { ecrire(CLE, { n: r.chasse.n, etat: r.chasse.etat }); }
      return r;
    } catch (e) { return { ok: false, err: 'reseau' }; } finally { clearTimeout(mn); }
  }
  const ERR = {
    reseau: 'Pas de connexion pour le moment. Vérifie le Wi-Fi, puis réessaie.', occupe: 'Beaucoup de chasseurs sont là en même temps. Réessaie dans un instant.',
    fermee: 'La chasse n’est pas ouverte pour le moment. Reviens plus tard… et garde le secret !', classe: 'La chasse est réservée aux élèves de 1re année.',
    code: 'Ton code n’est plus reconnu. Reconnecte-toi dans ton passeport.', ordre: 'Tu as trouvé une cachette, mais pas dans le bon ordre. Suis d’abord ton indice.', serveur: 'Google a rencontré un problème. Réessaie.'
  };

  /* ---------- Un easter egg est touché ---------- */
  const lien = (h, t, g) => `<a class="btn${g ? ' ghost' : ''}" href="${racine}pages/${h}.html">${t}</a>`;
  function fenetre() {
    let d = document.querySelector('.ch-dlg');
    if (!d) {
      d = document.createElement('dialog'); d.className = 'ch-dlg'; d.setAttribute('aria-label', 'La chasse aux easter eggs'); (document.querySelector('main') || document.body).append(d);
      d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-ferme]')) d.close(); });
    }
    if (!d.open) d.showModal();
    return d;
  }
  const confettis = () => `<span class="ch-conf" aria-hidden="true">${Array.from({ length: 36 }, (_, i) => `<i style="--x:${(i * 37) % 100}%;--d:${(i % 9) * .16}s;--c:${['#D0137F', '#FFC93C', '#22B573', '#3B82F6', '#7C5CE0'][i % 5]};--r:${(i * 53) % 360}deg"></i>`).join('')}</span>`;
  const FERMER = '<button type="button" class="btn ghost" data-ferme>Fermer</button>';
  async function trouver(i, apres) {
    const d = fenetre();
    if (!code()) { d.innerHTML = `${oeuf(i, false)}<h2>Tu as trouvé quelque chose…</h2><p>Pour participer à la chasse, connecte-toi avec ton code. Reviens ensuite toucher cette cachette.</p><div class="ch-btns">${lien('mon-passeport-jedi', 'Me connecter')}${FERMER}</div>`; return; }
    d.innerHTML = `<span class="ch-tremble">${oeuf(i, false)}</span><h2>Quelque chose apparaît…</h2>`;
    const r = await appeler({ action: 'trouver', preuve: L[i][1] });
    if (!r.ok) {
      const re = r.err === 'reseau' || r.err === 'occupe' || r.err === 'serveur';
      d.innerHTML = `${oeuf(i, false)}<h2>Pas encore…</h2><p>${esc(ERR[r.err] || ERR.serveur)}</p><div class="ch-btns">${re ? '<button type="button" class="btn" data-re>Réessayer</button>' : ''}${FERMER}</div>`;
      if (re) d.querySelector('[data-re]').onclick = () => trouver(i, apres);
      return;
    }
    const c = r.chasse, n = c.n, fin = n === 3 && !r.deja;
    if (apres) apres();
    const chut = '<p class="ch-chut"><strong>Chut !</strong> Ne montre ni ton écran, ni la cachette.</p>';
    if (r.deja) d.innerHTML = `${oeuf(i, true)}<h2>Déjà trouvé !</h2><p>Cet easter egg est à toi. ${n < 3 ? 'Relis ton indice et cherche le suivant.' : 'Tu les as tous les trois !'}</p><div class="ch-btns">${lien('chasse', 'Voir ma chasse')}${FERMER}</div>`;
    else if (fin) d.innerHTML = `${confettis()}<img class="ch-maitre" src="${racine}assets/img/mj/chasse-maitre.webp" alt="" width="648" height="700"><p class="ch-kick">Les trois easter eggs sont à toi</p><h2>Tu es Maître de la chasse !</h2><p class="ch-gain">+${c.gains[2]} points</p><p>Ton total : <strong>${c.pts} points</strong>, ${c.rang === 1 ? '1<sup>re</sup>' : c.rang + '<sup>e</sup>'} place. Ton titre apparaît maintenant dans le classement.</p><p class="ch-chut"><strong>Dernière mission :</strong> garder le secret jusqu’au bout.</p><div class="ch-btns">${lien('chasse', 'Voir le classement')}${FERMER}</div>`;
    else d.innerHTML = `<span class="ch-pop">${oeuf(i, true)}</span><p class="ch-kick">Easter egg ${i + 1} sur 3</p><h2>Bravo, tu l’as trouvé !</h2><p class="ch-gain">+${c.gains[i]} points</p>${c.gains[i] > 100 ? '<p>Tu es parmi les dix premiers : bonus gagné !</p>' : ''}<blockquote class="ch-indice"><span>Ton prochain indice</span>${esc(c.indices[n])}</blockquote>${chut}<div class="ch-btns">${lien('chasse', 'Voir ma chasse')}${FERMER}</div>`;
    if (!fin) d.insertAdjacentHTML('beforeend', MENTION);
    placer(); document.dispatchEvent(new Event('fn-chasse-maj'));
  }

  /* ---------- Les cachettes : chacune n'apparaît que lorsque son tour est venu ---------- */
  function placer() {
    const e = lire(CLE, {}), n = code() ? e.n || 0 : 0, ouverte = e.etat === 'ouverte';
    document.querySelectorAll('.ch-lueur').forEach(b => { if (n !== 2 || !ouverte) b.remove(); });
    if (ici === L[0][0]) {
      const f = document.querySelector(L[0][2]);
      if (f && !f.querySelector('.ch-pt')) {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'ch-pt'; b.setAttribute('aria-label', 'Un point gris');
        b.onclick = ev => { ev.stopPropagation(); trouver(0); }; f.classList.add('ch-porte'); f.append(b);
      }
    }
    if (ici === L[1][0] && window.Dossiers) {
      const [, , id, nom, dep, but] = L[1];
      if (n === 1 && ouverte) { Dossiers.ajouter(id, nom, dep); if (Dossiers.ou(id) === but) Dossiers.ajouter(id, nom, dep, true); } else Dossiers.retirer(id);
    }
    if (ici === L[2][0] && n === 2 && ouverte && !document.querySelector('.ch-lueur')) {
      const f = document.querySelector(L[2][2]);
      if (f) {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'ch-lueur'; b.setAttribute('aria-label', 'Une petite lueur');
        b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.500 14.600 9.400 22.500 12l-7.900 2.600L12 22.500 9.400 14.600 1.500 12l7.900-2.600z" fill="currentColor"/></svg>';
        b.onclick = () => trouver(2); f.classList.add('ch-nuit'); f.append(b);
      }
    }
  }
  document.addEventListener('fn-dossier-deplace', e => { if (ici === L[1][0] && e.detail.id === L[1][2] && e.detail.vers === L[1][5]) trouver(1, () => Dossiers.retirer(L[1][2])); });
  ['fn-suivi-maj', 'fn-dossiers-pret'].forEach(x => document.addEventListener(x, placer));
  placer();

  /* ---------- Page de la chasse ---------- */
  const z = document.getElementById('ma-chasse');
  if (!z) return;
  const form = document.getElementById('ch-form'), tab = document.getElementById('ch-tab');
  let C = null, vue = 'eleves', filtre = '', minut = 0;
  const pts = n => `${String(n).replace('.', ',')}\u00a0point${n >= 2 ? 's' : ''}`;
  function attente(titre, texte, bouton) { z.innerHTML = `<div class="ch-etat"><div class="ch-trio">${[0, 1, 2].map(i => oeuf(i, false)).join('')}</div><div><h2>${titre}</h2><p>${texte}</p>${bouton || ''}</div></div>`; }
  /* Vidéo de l'indice : le fichier est chiffré, et la phrase de l'indice (donnée par le tableau du professeur) en est la clé */
  const octets = t => new TextEncoder().encode(t), hexa = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
  async function film(n, phrase) {
    const d = z.querySelector('.ch-film'), F = window.CH_FILMS && window.CH_FILMS[n];
    if (!d || !F || !phrase || !(window.crypto && crypto.subtle)) return;
    if (hexa(await crypto.subtle.digest('SHA-256', octets('verif ' + phrase))).slice(0, 12) !== F.v) return;   // phrase changée par le professeur : pas de vidéo
    d.innerHTML = `<div class="va"><div class="va-film"><video controls playsinline preload="none" poster="${racine}assets/img/video/ch-indice${n + 1}.webp" width="1920" height="1080" aria-label="Vidéo de l’indice ${n + 1}"></video><button type="button" class="va-play" aria-label="Écouter l’indice en vidéo"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.2v13.6a.8.8 0 0 0 1.2.7l10.6-6.8a.8.8 0 0 0 0-1.4L9.2 4.5A.8.8 0 0 0 8 5.2z"/></svg></button></div><p class="va-err" role="alert" hidden>La vidéo ne se charge pas. Vérifie ta connexion, puis réessaie.</p></div>`;
    d.hidden = false;
    const v = d.querySelector('video'), b = d.querySelector('.va-play'), err = d.querySelector('.va-err');
    b.addEventListener('click', async e => {
      if (v.src) return;
      e.stopImmediatePropagation(); b.disabled = true; err.hidden = true;
      try {
        const o = new Uint8Array(await (await fetch(`${racine}assets/video/ch-indice${n + 1}.bin?v=${F.f}`)).arrayBuffer());
        const k = await crypto.subtle.importKey('raw', await crypto.subtle.digest('SHA-256', octets('film ' + phrase)), 'AES-GCM', false, ['decrypt']);
        v.src = URL.createObjectURL(new Blob([await crypto.subtle.decrypt({ name: 'AES-GCM', iv: o.slice(0, 12) }, k, o.slice(12))], { type: 'video/mp4' }));
        v.play().catch(() => { v.controls = true; b.hidden = false; });
      } catch (x) { err.hidden = false; }
      b.disabled = false;
    });
    window.Films(d.querySelector('.va-film'));
  }
  function jeu() {
    clearInterval(minut);
    if (C.etat === 'non') return attente('La chasse n’a pas encore commencé', 'Ton professeur donnera le signal de départ. En attendant, choisis ton pseudo : il doit être accepté avant de s’afficher.');
    if (C.etat === 'avant') {
      attente('La chasse commence bientôt', `Rendez-vous le <strong>${new Date(C.debut).toLocaleString('fr-BE', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })}</strong>. Le premier indice apparaîtra ici.`, '<p class="ch-compte" role="timer" aria-live="off"></p>');
      const f = () => { const s = Math.ceil((C.debut - Date.now()) / 1000); if (s <= 0) { clearInterval(minut); setTimeout(voir, 1000 + Math.random() * 4000); return; } const j = Math.floor(s / 86400), p = x => String(x).padStart(2, '0'); z.querySelector('.ch-compte').textContent = `${j ? j + ' j ' : ''}${p(Math.floor(s / 3600) % 24)} h ${p(Math.floor(s / 60) % 60)} min ${p(s % 60)} s`; };
      f(); minut = setInterval(f, 1000); return;
    }
    const fini = C.n === 3;
    z.innerHTML = `<div class="ch-tete"><div class="ch-trio">${[0, 1, 2].map(i => `<figure>${oeuf(i, i < C.n)}<figcaption>${i < C.n ? '+' + C.gains[i] : i === C.n ? 'À trouver' : 'Verrouillé'}</figcaption></figure>`).join('')}</div>
<div class="ch-moi"><p class="section-kicker">${C.nom ? esc(C.nom) : 'Nouveau chasseur'} · ${esc(C.classe)}</p><h2>${fini ? 'Maître de la chasse' : C.n ? `${C.n} easter egg${C.n > 1 ? 's' : ''} sur 3` : 'Ta chasse commence ici'}</h2><p class="ch-total"><b>${pts(C.pts)}</b>${C.rang ? ` · ${C.rang}<sup>${C.rang === 1 ? 're' : 'e'}</sup> place sur ${C.eleves.length}` : ''}</p></div></div>
${C.etat === 'pause' ? '<p class="ch-pause">La chasse est en pause. Ton professeur la rouvrira bientôt.</p>' : ''}
${fini ? `<div class="objet-duo">${objet('coffre-tresor', '')}<p class="ch-indice"><span>Mission accomplie</span>Tu as percé les trois secrets de ce site. Il te reste le plus difficile : ne rien dire à personne.</p></div>` : `<div class="ch-duo"><blockquote class="ch-indice"><span>${C.n ? 'Ton indice' : 'Ton premier indice'}</span>${esc(C.indices[C.n])}</blockquote><div class="ch-film" hidden></div></div>`}
${C.n && !fini ? `<details class="ch-avant"><summary>Revoir mes anciens indices</summary><ol>${C.indices.slice(0, C.n).map(x => `<li>${esc(x)}</li>`).join('')}</ol></details>` : ''}`;
    if (!fini) film(C.n, C.indices[C.n]);
  }
  /* ---------- Pseudo ---------- */
  const NON = {
    longueur: 'Ton pseudo doit compter de 3 à 16 signes.', signes: 'Utilise au moins trois lettres. Les chiffres, l’espace et le tiret sont permis, pas les autres signes.',
    perso: 'Ce pseudo en dit trop sur toi : enlève ta classe, une date ou un long nombre.', respect: 'Ce pseudo peut blesser quelqu’un. Choisis un mot respectueux.',
    reserve: 'Ce nom est réservé. Choisis-en un autre.', pris: 'Un autre chasseur utilise déjà ce pseudo. Trouve ta propre idée !', nom: 'Ton prénom ou ton nom se trouve dans ce pseudo. Un bon pseudo ne dit pas qui tu es.'
  };
  const IDEES = [['Renard', 'Pixel', 'Comète', 'Panda', 'Robot', 'Dragon', 'Tortue', 'Fusée', 'Hibou', 'Koala', 'Loutre', 'Nuage'], ['Turbo', 'Cosmique', 'Malin', 'Rapide', 'Curieux', 'Magique', 'Mystère', 'Arctique', 'Discret', 'Futé']];
  const plat = t => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z]/g, '');
  function pseudo() {
    const etat = { attente: `<p class="ch-pe att"><strong>${esc(C.pseudo)}</strong> attend l’accord de ton professeur. En attendant, tu t’appelles <strong>${esc(C.nom)}</strong>.</p>`, ok: `<p class="ch-pe ok">Ton pseudo est accepté : <strong>${esc(C.pseudo)}</strong>.</p>`, non: `<p class="ch-pe non">Ton professeur n’a pas accepté <strong>${esc(C.pseudo)}</strong>. Relis les conseils et choisis-en un autre.</p>` }[C.pe] || '';
    form.innerHTML = `${etat}<form novalidate><label for="ch-nom">${C.pseudo ? 'Changer de pseudo' : 'Mon pseudo'}</label><div class="ch-champ"><input id="ch-nom" maxlength="16" autocomplete="off" autocorrect="off" spellcheck="false" aria-describedby="ch-msg"><button type="button" class="btn ghost" data-idee>Une idée ?</button></div>
<label class="ch-coche"><input type="checkbox" name="a"><span>Il ne dit pas qui je suis : ni nom, ni âge, ni classe.</span></label><label class="ch-coche"><input type="checkbox" name="b"><span>Il est respectueux : je pourrais le dire à voix haute devant toute la classe.</span></label>
<p class="ch-msg" id="ch-msg" role="alert"></p><button class="btn" type="submit">Proposer mon pseudo</button><p class="ch-note">Ton professeur vérifie chaque pseudo avant qu’il apparaisse. Il sait qui l’a choisi.</p></form>`;
    const f = form.querySelector('form'), i = f.querySelector('#ch-nom'), m = f.querySelector('.ch-msg'), b = f.querySelector('[type="submit"]');
    f.querySelector('[data-idee]').onclick = () => { const h = l => l[Math.floor(Math.random() * l.length)]; let v; do v = h(IDEES[0]) + ' ' + h(IDEES[1]); while (v.length > 16 || v === i.value); i.value = v; m.textContent = ''; };
    f.addEventListener('submit', async e => {
      e.preventDefault(); const v = i.value.replace(/\s+/g, ' ').trim(), el = lire('fn-eleve', {});
      if (v.length < 3) { m.textContent = NON.longueur; return i.focus(); }
      if ([el.prenom, el.nom].map(plat).some(x => x.length > 2 && plat(v).includes(x))) { m.textContent = NON.nom; return i.focus(); }   // contrôle fait sur l'iPad : le nom n'est pas envoyé
      if (!f.a.checked || !f.b.checked) { m.textContent = 'Vérifie ton pseudo, puis coche les deux phrases.'; return; }
      b.disabled = true; b.textContent = 'Envoi…';
      const r = await appeler({ action: 'pseudo', pseudo: v });
      if (r.ok) { C = r.chasse; jeu(); pseudo(); classement(); return; }
      b.disabled = false; b.textContent = 'Proposer mon pseudo'; m.textContent = NON[r.raison] || ERR[r.err] || ERR.serveur;
    });
  }
  /* ---------- Classements ---------- */
  function classement() {
    if (C.etat === 'non' || C.etat === 'avant') { tab.innerHTML = '<p class="ch-attente">Le classement apparaîtra dès que la chasse sera ouverte.</p>'; return; }
    const b = (k, v, t, on) => `<button type="button" data-${k}="${v}" aria-pressed="${on}">${t}</button>`;
    const E = C.eleves.map((x, i) => Object.assign({ r: i + 1 }, x)), l = filtre ? E.filter(x => x.c === C.classe) : E, K = C.classes, max = Math.max(1, ...K.map(x => x.moy));
    const rang = r => `<span class="ch-rang${r < 4 ? ' r' + r : ''}">${r}</span>`;
    tab.innerHTML = `<div class="ch-choix"><div role="group" aria-label="Type de classement">${b('vue', 'eleves', 'Les chasseurs', vue === 'eleves')}${b('vue', 'classes', 'Les classes', vue === 'classes')}</div>${vue === 'eleves' ? `<div role="group" aria-label="Élèves affichés">${b('filtre', '', 'Toutes les 1<sup>res</sup>', !filtre)}${b('filtre', '1', 'Ma classe', !!filtre)}</div>` : ''}<button type="button" class="btn ghost" data-maj>Actualiser</button></div>` +
      (vue === 'classes' ? `<ol class="ch-rangs">${K.map((x, i) => { const r = K.findIndex(y => y.moy === x.moy) + 1; return `<li class="${x.c === C.classe ? 'moi' : ''}">${x.moy ? rang(r) : '<span class="ch-rang">–</span>'}<span class="ch-qui"><strong>${esc(x.c)}</strong><small>${x.nb} chasseur${x.nb > 1 ? 's' : ''} sur ${x.eff} élèves</small></span><span class="ch-barre" aria-hidden="true"><i style="width:${100 * x.moy / max}%"></i></span><b>${pts(x.moy)}</b></li>`; }).join('')}</ol><p class="ch-note">Points de la classe divisés par son nombre d’élèves : grandes et petites classes ont les mêmes chances.</p>`
        : l.length ? `<ol class="ch-rangs">${l.map(x => `<li class="${x.moi ? 'moi' : ''}">${rang(x.r)}<span class="ch-qui"><strong>${esc(x.p)}${x.moi ? ' <em>c’est toi</em>' : ''}</strong><small>${esc(x.c)}${x.n === 3 ? ' · Maître de la chasse' : ''}</small></span><span class="ch-minis" role="img" aria-label="${x.n} easter egg${x.n > 1 ? 's' : ''} sur 3">${[0, 1, 2].map(i => `<i class="${i < x.n ? 'ok o' + i : ''}"></i>`).join('')}</span><b>${pts(x.s)}</b></li>`).join('')}</ol>`
          : `<p class="ch-attente">${filtre ? 'Personne de ta classe n’a encore trouvé d’easter egg. À toi de jouer !' : 'Aucun easter egg trouvé pour le moment. La première place est libre !'}</p>`);
  }
  tab.addEventListener('click', async e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.maj != null) { b.disabled = true; b.textContent = 'Actualisation…'; await voir(); return; }
    const k = b.dataset.vue ? 'vue' : 'filtre', v = b.dataset[k]; if (k === 'vue') vue = v; else filtre = v;
    classement(); tab.querySelector(`[data-${k}="${v}"]`).focus({ preventScroll: true });
  });
  async function voir() {
    const co = `<p class="ch-btns">${lien('mon-passeport-jedi', 'Me connecter')}</p>`;
    if (!code()) { attente('Connecte-toi pour jouer', 'Ton code personnel ouvre la chasse. Tu recevras alors ton premier indice.', co); form.innerHTML = '<p class="ch-attente">Connecte-toi pour choisir ton pseudo.</p>'; return; }
    const r = await appeler({ action: 'voir' });
    if (!r.ok) {
      if (C && r.err === 'reseau') { classement(); return; }
      attente(r.err === 'classe' ? 'Réservé aux 1<sup>res</sup>' : r.err === 'fermee' ? 'La chasse n’a pas encore commencé' : 'La chasse ne s’ouvre pas', esc(r.err === 'fermee' ? 'Ton professeur donnera le signal de départ.' : ERR[r.err] || ERR.serveur), r.err === 'code' ? co : '<p class="ch-btns"><button type="button" class="btn ghost" data-re>Réessayer</button></p>');
      const b = z.querySelector('[data-re]'); if (b) b.onclick = () => { b.disabled = true; voir(); };
      form.innerHTML = tab.innerHTML = '<p class="ch-attente">Disponible dès que la chasse sera ouverte.</p>'; return;
    }
    const neuf = !C || C.pe !== r.chasse.pe || C.pseudo !== r.chasse.pseudo || C.nom !== r.chasse.nom; C = r.chasse; jeu(); classement(); if (neuf) pseudo();
  }
  voir();
})();
