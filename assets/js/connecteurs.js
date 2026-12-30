/* Architecture de l'ordinateur · onglet « Brancher » :
   filtre des connecteurs par catégorie + jeu « Le bon branchement ».
   La partie en cours reste sur l'appareil (localStorage) ; « Recommencer » l'efface. */
(function () {
  const sec = document.getElementById('connecteurs');
  if (!sec) return;

  /* ---------- Filtre ---------- */
  const boutons = sec.querySelectorAll('.cx-filtres button');
  const cartes = sec.querySelectorAll('.cx-carte');
  boutons.forEach(b => b.addEventListener('click', () => {
    boutons.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    cartes.forEach(c => { c.hidden = b.dataset.cat !== 'tout' && c.dataset.cat !== b.dataset.cat; });
  }));

  /* ---------- Jeu ---------- */
  const SITUATIONS = [
    ['c13', 'Tu branches l’unité centrale d’un ordinateur fixe sur la prise murale.', 'Le câble secteur C13 alimente les ordinateurs fixes et les écrans.'],
    ['c5', 'Le chargeur d’un ordinateur portable a un bloc. Quel câble relie ce bloc à la prise murale ?', 'Le câble « trèfle » (C5) relie souvent le bloc du chargeur à la prise murale.'],
    ['dc', 'Le chargeur de la box Internet se termine par une petite fiche ronde.', 'La fiche ronde (jack DC) alimente beaucoup de petits appareils : box, écrans, certains portables.'],
    ['hdmi', 'Tu veux afficher l’écran de ton ordinateur sur une télévision, avec le son.', 'Le HDMI transporte l’image et le son. C’est le plus courant pour les télévisions.'],
    ['dp', 'Ton écran de PC a une prise vidéo avec un seul coin coupé.', 'Le DisplayPort a un seul coin coupé. On le trouve surtout sur les écrans d’ordinateur.'],
    ['vga', 'Le vieux projecteur de la classe a une prise bleue à 15 trous et deux vis.', 'Le VGA est ancien mais encore présent sur des projecteurs. Il ne transporte pas le son.'],
    ['dvi', 'Un ancien écran a une large prise blanche avec beaucoup de trous et une fente plate.', 'Le DVI est une ancienne prise vidéo, blanche, avec 2 vis.'],
    ['usba', 'Tu branches une clé USB classique dans l’ordinateur.', 'La plupart des clés USB ont une fiche USB-A, le rectangle plat.'],
    ['usbc', 'Tu recharges un iPad récent ou un ordinateur portable récent.', 'L’USB-C charge, transfère des données et peut même afficher une image. Il est réversible.'],
    ['usbb', 'Tu relies une imprimante à l’ordinateur avec un câble.', 'Les imprimantes utilisent souvent l’USB-B, presque carré.'],
    ['micro', 'Tu recharges une ancienne manette de jeu.', 'Les anciens petits appareils utilisent souvent le micro-USB, remplacé aujourd’hui par l’USB-C.'],
    ['lightning', 'Tu recharges un iPad de 2021 : sa prise est une fente fine, sans languette au milieu.', 'Les iPad et iPhone d’avant 2023 utilisent le Lightning, une lame plate et réversible.'],
    ['rj45', 'Tu relies l’ordinateur à la prise réseau de l’école avec un câble.', 'Le câble réseau (Ethernet) a une fiche RJ45 avec un clip.'],
    ['jack', 'Tu branches un casque filaire dans la prise verte de l’ordinateur.', 'Le jack 3,5 mm sert pour le son. La prise verte est la sortie casque ou haut-parleurs.'],
    ['sata', 'Pendant le démontage, tu rebranches le câble plat rouge du disque dur sur la carte mère.', 'Le câble SATA de données relie le disque dur ou le SSD à la carte mère.'],
    ['satap', 'Le disque dur a aussi besoin de courant. Quel câble vient de l’alimentation ?', 'Le connecteur SATA d’alimentation, plus large, apporte le courant au disque.'],
    ['atx', 'Le plus gros câble du bloc d’alimentation va dans la carte mère.', 'L’ATX 24 broches alimente la carte mère.']
  ];
  const NB = 10, CLE = 'fn-jeu-connecteurs';
  const info = id => { const c = sec.querySelector(`.cx-carte[data-cx="${id}"]`); return { nom: c.querySelector('h3').textContent, cat: c.dataset.cat, el: c }; };
  const melange = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const prise = id => { const s = info(id).el.querySelector('.cx-svg').cloneNode(true); s.setAttribute('viewBox', '4 6 108 108'); s.removeAttribute('role'); s.removeAttribute('aria-label'); s.setAttribute('aria-hidden', 'true'); s.querySelector('rect').remove(); return s.outerHTML; };
  const zone = document.getElementById('cx-jeu');
  let etat;

  function nouvellePartie() {
    const ordre = melange(SITUATIONS.map((_, i) => i)).slice(0, NB);
    const choix = ordre.map(i => {
      const bon = SITUATIONS[i][0], cat = info(bon).cat;
      const autres = SITUATIONS.map(s => s[0]).filter(x => x !== bon);
      const memes = melange(autres.filter(x => info(x).cat === cat)).slice(0, 1);
      const reste = melange(autres.filter(x => !memes.includes(x))).slice(0, 3 - memes.length);
      return melange([bon, ...memes, ...reste]);
    });
    etat = { ordre, choix, rep: [], i: 0 };
    sauver();
  }
  function sauver() { try { localStorage.setItem(CLE, JSON.stringify(etat)); } catch (e) { } }
  function charger() {
    try { const e = JSON.parse(localStorage.getItem(CLE)); if (e && Array.isArray(e.ordre) && e.ordre.length === NB) { etat = e; return; } } catch (e) { }
    nouvellePartie();
  }
  const score = () => etat.rep.filter((r, k) => r === SITUATIONS[etat.ordre[k]][0]).length;

  function afficher() {
    if (etat.i >= NB) return bilan();
    const k = etat.i, [bon, texte, pourquoi] = SITUATIONS[etat.ordre[k]], rep = etat.rep[k];
    const fini = rep !== undefined;
    zone.innerHTML = `<div class="cx-jeu-haut"><span>Situation ${k + 1} / ${NB}</span><span class="cx-score">Score : ${score()}</span></div>
      <div class="cx-barre" aria-hidden="true"><span style="width:${(k + (fini ? 1 : 0)) / NB * 100}%"></span></div>
      <h3 class="cx-situation" tabindex="-1">${texte}</h3>
      <div class="cx-choix">${etat.choix[k].map(id => {
        let cl = ''; if (fini) { if (id === bon) cl = ' bon'; else if (id === rep) cl = ' faux'; }
        return `<button type="button" class="cx-option${cl}" data-id="${id}"${fini ? ' disabled' : ''}>${prise(id)}<span>${info(id).nom}</span></button>`;
      }).join('')}</div>
      ${fini ? `<p class="cx-retour ${rep === bon ? 'ok' : 'ko'}"><strong>${rep === bon ? 'Bien joué !' : 'Pas tout à fait : il fallait « ' + info(bon).nom + ' ».'}</strong> ${pourquoi}</p>
      <p class="cx-actions"><button type="button" class="btn" id="cx-suivant">${k + 1 < NB ? 'Situation suivante →' : 'Voir mon score →'}</button><button type="button" id="cx-recommencer">Recommencer</button></p>`
      : '<p class="cx-actions"><button type="button" id="cx-recommencer">Recommencer</button></p>'}`;
    zone.querySelectorAll('.cx-option:not([disabled])').forEach(b => b.addEventListener('click', () => {
      etat.rep[k] = b.dataset.id; sauver(); afficher(); zone.querySelector('.cx-retour').scrollIntoView({ block: 'nearest' });
    }));
    const suiv = document.getElementById('cx-suivant');
    if (suiv) suiv.addEventListener('click', () => { etat.i++; sauver(); afficher(); zone.querySelector('.cx-situation, h3').focus({ preventScroll: true }); zone.scrollIntoView({ block: 'start', behavior: 'smooth' }); });
    document.getElementById('cx-recommencer').addEventListener('click', recommencer);
  }

  function bilan() {
    const n = score();
    const msg = n === NB ? 'Parfait ! Tu es un·e vrai·e technicien·ne.' : n >= 7 ? 'Très bien ! Relis les quelques erreurs ci-dessous.' : n >= 5 ? 'C’est un bon début. Relis les fiches, puis rejoue.' : 'Relis les fiches des connecteurs, puis retente ta chance.';
    const erreurs = etat.ordre.map((i, k) => ({ s: SITUATIONS[i], r: etat.rep[k] })).filter(x => x.r !== x.s[0]);
    zone.innerHTML = `<p class="ar-eyebrow">Partie terminée</p><p class="cx-final">${n} / ${NB}</p><h3 class="cx-situation" tabindex="-1">${msg}</h3>
      ${erreurs.length ? `<ul class="cx-erreurs">${erreurs.map(x => `<li><span>${x.s[1]}</span></li>`).join('')}</ul>` : ''}
      <p class="cx-actions"><button type="button" class="btn" id="cx-rejouer">Rejouer avec d’autres situations</button></p>`;
    document.getElementById('cx-rejouer').addEventListener('click', () => { nouvellePartie(); afficher(); });
  }

  function recommencer() {
    if (etat.rep.length && !confirm('Recommencer une nouvelle partie ? Ton score actuel sera effacé.')) return;
    nouvellePartie(); afficher();
  }

  charger();
  afficher();

  /* Lien direct vers un onglet (ex. depuis le lexique) : architecture-de-lordinateur.html#connecteurs */
  const ouvrirOnglet = () => {
    const b = document.querySelector(`.ar-onglets [data-tab="${location.hash.slice(1)}"]`);
    if (b) { b.click(); setTimeout(() => { const t = document.querySelector('.ar-tete'); window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 90, behavior: 'instant' }); }, 120); }
  };
  if (location.hash) window.addEventListener('load', ouvrirOnglet);
  window.addEventListener('hashchange', ouvrirOnglet);
})();
