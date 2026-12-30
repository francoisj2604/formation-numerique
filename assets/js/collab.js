/* Travailler à plusieurs (U2) : compteur des étapes de la mission de groupe. */
(function () {
  const m = document.querySelector('.co-mission');
  if (!m) return;
  const maj = () => {
    const c = m.querySelectorAll('.wd-chk input'), n = [...c].filter(i => i.checked).length;
    m.querySelector('.co-res').textContent = n === c.length ? 'Bravo, votre guide est terminé !' : `${n} étape${n > 1 ? 's' : ''} sur ${c.length}.`;
  };
  m.addEventListener('change', maj);
  m.addEventListener('click', e => { if (e.target.closest('[data-memo-reset]')) setTimeout(maj, 100); });
  window.addEventListener('load', maj);
})();
