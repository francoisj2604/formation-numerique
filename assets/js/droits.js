/* Mes droits en ligne : curseurs du débat et message de demande de retrait.
   Les réponses sont gardées sur l'iPad par [data-memo] (site.js). */
(function () {
  const $ = s => document.querySelector(s);

  /* ---------- Débat : l'avis choisi s'écrit au-dessus du curseur ---------- */
  const AVIS = ['Pas du tout d’accord', 'Plutôt pas d’accord', 'Je ne sais pas', 'Plutôt d’accord', 'Tout à fait d’accord'];
  document.querySelectorAll('.dr-curseur input').forEach(c => {
    const val = c.closest('.dr-curseur').querySelector('.dr-val');
    const maj = () => { const t = AVIS[c.value]; val.textContent = t; c.setAttribute('aria-valuetext', t); c.style.setProperty('--p', c.value * 25 + '%'); };
    c.addEventListener('input', maj); maj();
  });

  /* ---------- Message de demande de retrait ---------- */
  const txt = $('#dr-m-txt');
  if (!txt) return;
  const champs = ['qui', 'quoi', 'ou', 'accord'].map(k => $('#dr-m-' + k));
  const ecrire = () => {
    const [qui, quoi, ou, accord] = champs.map(c => c.value.trim());
    txt.textContent = `Bonjour${qui ? ' ' + qui : ''},\n\nJ’ai vu que tu as publié ${quoi || 'une photo de moi'}${ou ? ' ' + ou : ''}. `
      + (accord === 'oui' ? 'J’avais dit oui, mais j’ai changé d’avis.' : 'Tu ne m’avais pas demandé mon accord.')
      + '\n\nPeux-tu supprimer cette publication aujourd’hui, s’il te plaît, et ne plus la partager ?\n\nMerci !';
  };
  champs.forEach(c => { c.addEventListener('input', ecrire); c.addEventListener('change', ecrire); });
  ecrire();
  const b = $('#dr-m-copier');
  b.addEventListener('click', async () => {
    let ok = true;
    try { await navigator.clipboard.writeText(txt.textContent); }
    catch (e) { ok = false; const s = getSelection(), r = document.createRange(); r.selectNodeContents(txt); s.removeAllRanges(); s.addRange(r); }
    b.textContent = ok ? 'Message copié !' : 'Texte sélectionné : touche Copier';
    setTimeout(() => { b.textContent = 'Copier le message'; }, 2500);
  });
})();
