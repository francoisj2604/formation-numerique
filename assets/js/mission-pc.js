/* Mission « Démonter un ordinateur » : compteurs des composants trouvés et des photos prises */
(function () {
  const zone = document.querySelector('.mi');
  if (!zone) return;
  const compter = (sel, sortie, total) => {
    const n = zone.querySelectorAll(sel + ':checked').length;
    const el = document.getElementById(sortie);
    el.textContent = n + ' / ' + total;
    el.classList.toggle('ok', n === total);
  };
  const maj = () => { compter('[data-compo]', 'mi-compteur', 8); compter('[data-photo]', 'mi-compteur-p', 14); };
  zone.addEventListener('change', maj);
  document.addEventListener('DOMContentLoaded', () => setTimeout(maj, 0));
  maj();
})();
