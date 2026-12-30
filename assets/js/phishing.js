/* Entraînement « Repère les 8 pièges » : faux e-mail d'hameçonnage. Chaque passage touché est expliqué aussitôt.
   État mémorisé sur l'appareil (fn-phish). Le badge se gagne dans l'onglet Évaluation. */
(function () {
  'use strict';
  const ex = document.getElementById('mail-phish');
  if (!ex) return;
  const KEY = 'fn-phish', zones = [...ex.querySelectorAll('.ph-z')], total = Number(ex.dataset.total) || 8;
  const etat = ex.querySelector('.ph-etat'), liste = ex.querySelector('.ph-trouves'), fin = ex.querySelector('.ph-fin');
  const lire = () => { try { return JSON.parse(localStorage.getItem(KEY)) || null; } catch (e) { return null; } };
  let st = lire(); if (!st || !Array.isArray(st.m)) st = { m: [], fin: false };   // m = passages touchés, fin = pièges restants affichés
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
  const titre = i => ['L’adresse de l’expéditeur', 'L’objet qui crie', '« Cher utilisateur »', 'Les fautes', 'La menace et le délai', 'Le lien trompeur', 'La demande de mot de passe', 'La pièce jointe'][i] || '';
  const piege = k => Number(zones[k].dataset.i) >= 0;
  function rendre(k) {
    const n = st.m.filter(piege).length, tout = n === total;
    zones.forEach((z, x) => {
      const t = st.m.includes(x);
      z.classList.toggle('ph-ok', t && piege(x)); z.classList.toggle('ph-normal', t && !piege(x)); z.classList.toggle('ph-montre', st.fin && !t && piege(x));
      z.setAttribute('aria-pressed', String(t));
    });
    fin.textContent = 'Montrer les pièges qui restent'; fin.hidden = st.fin || tout || !st.m.length;
    const mot = k == null ? '' : piege(k) ? 'Bien vu, c’est un piège ! ' : 'Ce passage est normal. ';
    etat.textContent = mot + (tout ? 'Bravo, tu as trouvé les 8 pièges !' : `${n} piège${n > 1 ? 's' : ''} trouvé${n > 1 ? 's' : ''} sur ${total}.`);
    liste.innerHTML = zones.filter((z, x) => piege(x) && (st.fin || st.m.includes(x))).map(z => `<li><strong>${titre(Number(z.dataset.i))} :</strong> ${z.dataset.x}</li>`).join('');
  }
  function toucher(k) { if (st.fin || st.m.includes(k)) return; st.m.push(k); save(); rendre(k); }
  zones.forEach((z, k) => {
    z.addEventListener('click', () => toucher(k));
    z.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toucher(k); } });
  });
  fin.addEventListener('click', () => { st.fin = true; save(); rendre(); });
  ex.querySelector('.ph-raz').addEventListener('click', () => { st = { m: [], fin: false }; save(); rendre(); });
  rendre();
})();
