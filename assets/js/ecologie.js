/* L'impact écologique du numérique : calculateur « mes téléphones en 12 ans ».
   La position du curseur est gardée par [data-memo] (site.js). */
(function () {
  const c = document.getElementById('ec-ans'); if (!c) return;
  const val = document.getElementById('ec-val'), tels = document.getElementById('ec-tels'), bilan = document.getElementById('ec-bilan');
  const TEL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>';
  const maj = () => {
    const ans = +c.value, n = Math.ceil(12 / ans), evite = 6 - n;
    val.textContent = `Je garde chaque téléphone ${ans} an${ans > 1 ? 's' : ''}`;
    c.setAttribute('aria-valuetext', `${ans} an${ans > 1 ? 's' : ''}`);
    c.style.setProperty('--p', (ans - 1) * 20 + '%');
    tels.innerHTML = Array.from({ length: 12 }, (_, i) => `<span class="${i < n ? 'on' : ''}">${TEL}</span>`).join('');
    bilan.innerHTML = `<strong>${n} téléphones</strong> à fabriquer en 12 ans. ` + (evite > 0
      ? `C’est ${evite} de moins qu’en changeant tous les 2 ans.`
      : evite < 0 ? 'C’est deux fois plus qu’en changeant tous les 2 ans !' : 'Et si tu gardais chacun d’eux un an de plus ?');
  };
  c.addEventListener('input', maj); c.addEventListener('change', maj); maj();
})();
