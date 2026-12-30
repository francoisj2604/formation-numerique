/* Les tailles de fichiers (S1) : onglets, lampes binaires, poids d'un mot, tri, calculateur,
   conversions et quiz. Tout reste sur l'appareil (localStorage). */
(function () {
  const racine = document.querySelector('.tf');
  if (!racine) return;
  const $ = s => racine.querySelector(s);
  const nf = n => n.toLocaleString('fr-BE');

  /* ---------- Onglets ---------- */
  function onglet(id) {
    racine.querySelectorAll(':scope > section').forEach(s => { s.hidden = s.id !== id; });
    racine.querySelectorAll('[data-tab]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.tab === id)));
  }
  const haut = () => { const t = $('.ar-tete'); window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 90, behavior: 'instant' }); };
  racine.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => onglet(b.dataset.tab)));
  racine.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => { onglet(b.dataset.go); haut(); }));
  const depuisAdresse = () => { const id = location.hash.slice(1); if (racine.querySelector(`[data-tab="${id}"]`)) { onglet(id); setTimeout(haut, 120); } };
  window.addEventListener('hashchange', depuisAdresse);
  if (location.hash) window.addEventListener('load', depuisAdresse);

  /* ---------- 01 Les lampes ---------- */
  const bits = [...racine.querySelectorAll('.tf-bit')];
  function majBits() {
    const code = bits.map(b => b.getAttribute('aria-pressed') === 'true' ? '1' : '0').join('');
    const v = parseInt(code, 2);
    bits.forEach(b => { b.querySelector('b').textContent = b.getAttribute('aria-pressed') === 'true' ? '1' : '0'; });
    const lettre = v >= 33 && v <= 126 ? ` · Caractère : <strong class="tf-car">${String.fromCharCode(v).replace('<', '&lt;')}</strong>` : '';
    $('#tf-bits-res').innerHTML = `Ton code : <strong class="tf-mono">${code}</strong> · Valeur : <strong>${v}</strong>${lettre}`;
  }
  bits.forEach(b => b.addEventListener('click', () => { b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true')); majBits(); }));
  majBits();

  /* ---------- 02 Le poids d'un mot ---------- */
  const enc = new TextEncoder();
  const champMot = $('#tf-mot');
  function majMot() {
    const mot = champMot.value;
    const zone = $('#tf-codes');
    if (!mot) { zone.innerHTML = '<p class="tf-vide">Ton mot apparaîtra ici, lettre par lettre.</p>'; return; }
    const lettres = Array.from(mot);
    const total = enc.encode(mot).length;
    zone.innerHTML = '<ul class="tf-lettres">' + lettres.map(c => {
      const o = [...enc.encode(c)];
      const aff = c === ' ' ? 'espace' : c.replace('<', '&lt;');
      return `<li${o.length > 1 ? ' class="lourd"' : ''}><strong>${aff}</strong>${o.map(x => `<span class="tf-mono">${x.toString(2).padStart(8, '0')}</span>`).join('')}<small>${o.length} octet${o.length > 1 ? 's' : ''}</small></li>`;
    }).join('') + `</ul><p class="tf-grand">« ${mot.replace(/</g, '&lt;')} » pèse <strong>${total} octet${total > 1 ? 's' : ''}</strong>, soit ${total * 8} bits.</p>`;
  }
  champMot.addEventListener('input', majMot);
  majMot();

  /* ---------- 04 Le tri ---------- */
  const TRI = [['Une page de texte simple', '≈ 2 Ko'], ['Un document Word d’une page', '≈ 30 Ko'], ['Une photo prise avec l’iPad', '≈ 3 Mo'],
    ['Une minute de vidéo HD', '≈ 100 Mo'], ['Un film HD de 2 heures', '≈ 4 Go']];
  let ordreTri = [], choisis = [];
  const melange = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function nouveauTri() {
    do { ordreTri = melange(TRI.map((_, i) => i)); } while (ordreTri.every((v, i) => v === i));
    choisis = []; dessinerTri();
  }
  function dessinerTri() {
    const fini = choisis.length === TRI.length;
    $('#tf-tri').innerHTML = ordreTri.map(i => {
      const r = choisis.indexOf(i);
      let cl = r >= 0 ? ' choisi' : '';
      if (fini) cl += r === i ? ' bon' : ' faux';
      return `<button type="button" class="tf-tri-item${cl}" data-i="${i}"${r >= 0 ? ' disabled' : ''}><span class="tf-rang">${r >= 0 ? r + 1 : ''}</span><strong>${TRI[i][0]}</strong>${fini ? `<small>${TRI[i][1]}</small>` : ''}</button>`;
    }).join('');
    racine.querySelectorAll('.tf-tri-item:not([disabled])').forEach(b => b.addEventListener('click', () => { choisis.push(Number(b.dataset.i)); dessinerTri(); }));
    const res = $('#tf-tri-res');
    if (!fini) { res.textContent = choisis.length ? `${choisis.length} / ${TRI.length} fichiers rangés.` : ''; res.className = 'tf-resultat'; return; }
    const ok = choisis.every((v, k) => v === k);
    res.className = 'tf-resultat ' + (ok ? 'ok' : 'ko');
    res.innerHTML = ok ? '<strong>Parfait !</strong> Du plus léger au plus lourd : texte, document, photo, vidéo, film.'
      : '<strong>Pas tout à fait.</strong> Regarde les tailles affichées, puis recommence.';
  }
  $('#tf-tri-raz').addEventListener('click', nouveauTri);
  nouveauTri();

  /* ---------- 05 Le calculateur ---------- */
  const sup = $('#tf-support'), typ = $('#tf-type');
  function majCalc() {
    const n = Math.floor(Number(sup.value) / Number(typ.value));
    const quoi = typ.options[typ.selectedIndex].text.replace(/\s*\(.*\)/, '');
    const ou = sup.options[sup.selectedIndex].text.replace(/\s*\(.*\)/, '').replace(/^Une?\b/, m => m.toLowerCase());
    $('#tf-calc-res').innerHTML = n < 1
      ? `<strong>Aucun</strong> : ce fichier est trop gros pour ${ou} !`
      : `Environ <strong>${nf(n)}</strong> ${n === 1 ? quoi.replace(/s\b/g, '') : quoi} pour ${ou}.`;
  }
  sup.addEventListener('change', majCalc); typ.addEventListener('change', majCalc);
  document.addEventListener('DOMContentLoaded', () => setTimeout(majCalc, 0));
  majCalc();

  /* ---------- 05 Les conversions : une à la fois, réponse à écrire (jeux.js) ---------- */
  const conv = racine.querySelector('.tf-conv');
  if (conv) {
    const U = ['Ko', 'Mo', 'Go', 'To'], z = document.createElement('div'), boite = conv.parentElement;
    const items = [...conv.querySelectorAll('li')].map(li => {
      const [de, vers] = li.querySelectorAll('label span'), u = (de.textContent.match(/[KMGT]o/) || [''])[0], v = vers.textContent.trim(), petit = U.indexOf(v) > U.indexOf(u);
      return { t: `${de.textContent.trim()} ___ ${v}`, o: [li.querySelector('input').dataset.rep], c: 0, e: !u ? 'Un octet, c’est 8 bits : on divise par 8.' : `Vers une unité plus ${petit ? 'grande, on divise' : 'petite, on multiplie'} par 1 000.` };
    });
    boite.querySelector('#tf-conv-res')?.remove(); const p = boite.querySelector('#tf-verifier')?.closest('p'); if (p) p.remove();
    z.id = 'tf-conv-jeu'; conv.replaceWith(z);
    Formats.simple(z, 'fn-ex-tf-conv', { id: 'tf-conv', f: 'ecrire', items });
  }

  /* ---------- Questions d’entraînement ---------- */
  const Q = [
    ['Quelle est la plus petite information qu’un ordinateur peut garder ?', ['L’octet', 'Le bit', 'Le kilooctet'], 1, 'Le bit vaut 0 ou 1. C’est la plus petite information possible.'],
    ['Quelles valeurs un bit peut-il prendre ?', ['0 ou 1', 'De 0 à 9', 'De A à Z'], 0, 'Un bit n’a que deux états : 0 (le courant ne passe pas) ou 1 (le courant passe).'],
    ['Combien de bits y a-t-il dans un octet ?', ['2', '8', '1 000'], 1, 'Un octet est un paquet de 8 bits. Il permet 256 combinaisons.'],
    ['Le mot « CHAT » (sans accent) pèse…', ['4 bits', '4 octets', '4 Ko'], 1, 'Chaque lettre sans accent occupe 1 octet : 4 lettres = 4 octets.'],
    ['Quelle est la plus grande unité ?', ['1 Go', '1 Mo', '1 To'], 2, 'Dans l’ordre : Ko < Mo < Go < To. Le téraoctet vaut environ 1 000 Go.'],
    ['1 Go, c’est environ…', ['100 Mo', '1 000 Mo', '1 000 000 Go'], 1, 'Chaque unité vaut environ 1 000 fois la précédente : 1 Go ≈ 1 000 Mo.'],
    ['3 000 Ko, c’est environ…', ['3 Mo', '3 Go', '30 Mo'], 0, 'Vers une unité plus grande, on divise par 1 000 : 3 000 Ko ÷ 1 000 = 3 Mo.'],
    ['Quelle est la taille d’une photo prise avec l’iPad ?', ['Environ 3 Ko', 'Environ 3 Mo', 'Environ 3 To'], 1, 'Une photo pèse quelques mégaoctets, en moyenne 3 Mo.'],
    ['Un film en HD de 2 heures pèse environ…', ['4 Mo', '4 Go', '4 Ko'], 1, 'Un film HD pèse plusieurs gigaoctets : environ 4 Go.'],
    ['Ta clé USB a 16 Go libres. Combien de photos de 4 Mo peux-tu y mettre ?', ['Environ 40', 'Environ 400', 'Environ 4 000'], 2, '16 Go = 16 000 Mo. 16 000 ÷ 4 = 4 000 photos.'],
    ['Ta messagerie accepte des pièces jointes de 20 Mo maximum. Peux-tu joindre une vidéo de 300 Mo ?', ['Oui, sans problème', 'Non : je la partage plutôt avec un lien OneDrive'], 1, '300 Mo dépasse la limite de 20 Mo. On dépose la vidéo sur OneDrive et on envoie un lien de partage.'],
    ['Sur une boîte d’iPad, tu lis « 128 GB ». Qu’est-ce que cela signifie ?', ['128 gigaoctets de stockage', '128 gigabits de stockage', '128 Go de mémoire vive'], 0, 'B (majuscule) = byte = octet. 128 GB = 128 Go de stockage.'],
  ];
  /* Entraînements (jeux.js) : quelques questions à la fin de chaque partie. Le badge se gagne dans l'onglet Évaluation. */
  [['bit', 'Le bit', [0, 1]], ['octet', 'L’octet', [2, 3, 11]], ['unites', 'Les unités', [4, 5, 6]], ['tailles', 'Quelle taille ?', [7, 8]], ['calculer', 'Calculer', [9, 10]]].forEach(([k, titre, l]) =>
    Formats.simple($('#tf-ex-' + k), 'fn-ex-tf-' + k, { id: 'tf-ex-' + k, titre, items: l.map(i => { const [t, o, c, e] = Q[i]; return { t, o, c, e }; }) }));
})();
