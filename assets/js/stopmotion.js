/* Page « Mon film en stop motion » : total du storyboard, impression de la fiche,
   calculateur d'images par seconde (avec aperçu animé), checklist.
   Les réponses sont mémorisées par site.js ([data-memo]). */
(function () {
  const $ = id => document.getElementById(id);
  const fiche = $('sm-fiche');
  if (!fiche) return;
  const pluriel = (n, mot) => n + ' ' + mot + (n > 1 ? 's' : '');
  const duree = s => {
    s = Math.round(s * 10) / 10;
    if (s < 60) return String(s).replace('.', ',') + ' seconde' + (s >= 2 ? 's' : '');
    const m = Math.floor(s / 60), r = Math.round(s - m * 60);
    return pluriel(m, 'minute') + (r ? ' ' + r + ' s' : '');
  };

  /* ---------- Storyboard : durée totale ---------- */
  const total = () => {
    let s = 0, n = 0;
    for (let i = 1; i <= 6; i++) { const v = parseFloat($('sm-d' + i).value); if (v > 0) { s += v; n++; } }
    $('sm-total').textContent = n ? `Durée prévue : ${duree(s)} pour ${pluriel(n, 'case')}, soit environ ${s * 12} photos à 12 images par seconde.` : '';
  };
  fiche.addEventListener('input', total); fiche.addEventListener('change', total);

  /* ---------- Impression de la fiche seule ---------- */
  $('sm-imprimer').addEventListener('click', () => {
    document.body.classList.add('sm-imprime');
    const fin = () => { document.body.classList.remove('sm-imprime'); removeEventListener('afterprint', fin); };
    addEventListener('afterprint', fin);
    window.print();
    setTimeout(fin, 1500);
  });

  /* ---------- Calculateur ---------- */
  const fps = () => +(document.querySelector('input[name="sm-fps"]:checked') || { value: 12 }).value;
  const calc = () => {
    const d = +$('sm-duree').value, f = fps(), n = d * f;
    $('sm-duree-v').textContent = duree(d);
    $('sm-res').innerHTML = `<b>${n}</b> photos`;
    const min = Math.round(n * 15 / 60);
    $('sm-temps').textContent = `${d} s × ${f} images par seconde = ${n} photos. À environ 15 secondes par photo, compte ${min >= 60 ? Math.floor(min / 60) + ' h' + (min % 60 ? ' ' + (min % 60) + ' min' : '') : pluriel(min, 'minute')} de prise de vue.`;
    anime();
  };
  const calc2 = () => {
    const n = Math.max(0, +$('sm-nb').value || 0), f = +$('sm-fps2').value;
    $('sm-res2').innerHTML = n ? `Ton film durera <b>${duree(n / f)}</b>.` : '';
  };
  ['sm-duree', 'sm-nb', 'sm-fps2'].forEach(id => { $(id).addEventListener('input', id === 'sm-duree' ? calc : calc2); $(id).addEventListener('change', id === 'sm-duree' ? calc : calc2); });
  document.querySelectorAll('input[name="sm-fps"]').forEach(r => r.addEventListener('change', calc));

  /* Aperçu : la balle traverse l'écran en 2 secondes, à la vitesse choisie (image par image) */
  const balle = $('sm-balle'); let minuterie = null;
  const reduit = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function anime() {
    clearInterval(minuterie);
    const f = fps(), images = f * 2; let k = 0;
    const pose = () => balle.setAttribute('cx', 40 + (320 * k) / images);
    if (reduit) { k = images / 2; pose(); return; }
    minuterie = setInterval(() => { k = (k + 1) % (images + 1); pose(); }, 1000 / f);
  }

  /* ---------- Checklist ---------- */
  const check = document.querySelector('.sm-check');
  const coches = () => {
    const b = check.querySelectorAll('input:checked').length, t = check.querySelectorAll('input').length;
    $('sm-check-res').textContent = b === t ? 'Tout est vérifié : ton film est prêt à être présenté !' : `${b} sur ${t} vérifiés.`;
  };
  check.addEventListener('change', coches);

  // après la restauration des réponses par site.js
  const init = () => { total(); calc(); calc2(); coches(); };
  if (document.readyState === 'complete') init(); else addEventListener('load', init);
})();
