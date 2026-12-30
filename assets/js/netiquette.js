/* La nétiquette : test « avant de publier » (5 questions) */
(function () {
  const form = document.getElementById('net-test');
  if (!form) return;
  const boites = [...form.querySelectorAll('input[type="checkbox"]')];
  const verdict = document.getElementById('net-verdict');
  const maj = () => {
    const n = boites.filter(b => b.checked).length;
    verdict.className = 'net-verdict' + (n === boites.length ? ' ok' : n ? ' encours' : '');
    verdict.textContent = n === boites.length
      ? '5/5 : ton message passe le test. Tu peux l’envoyer !'
      : n ? n + '/5 : relis ou reformule ton message avant de l’envoyer.'
          : 'Coche les questions auxquelles tu réponds « oui ».';
  };
  form.addEventListener('change', maj);
  form.addEventListener('reset', () => setTimeout(maj));
  maj();
})();
