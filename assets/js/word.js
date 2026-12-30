/* Word sur iPad (U3) : compteur de la checklist de la mission. */
(function () {
  const z = document.querySelector('.wd-mission');
  if (!z) return;
  const maj = () => {
    const n = z.querySelectorAll('input:checked').length, t = z.querySelectorAll('input').length;
    document.getElementById('wd-res').textContent = n === t ? 'Bravo, ta fiche est complète !' : `${n} point${n > 1 ? 's' : ''} sur ${t}.`;
  };
  z.addEventListener('change', maj);
  z.addEventListener('click', e => { if (e.target.closest('[data-memo-reset]')) setTimeout(maj, 100); });
  window.addEventListener('load', maj);
})();
