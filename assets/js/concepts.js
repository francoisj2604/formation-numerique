/* Les grands concepts de l'année : « Je maîtrise » est partagé avec le lexique (clé fn-lexique, liste ok). */
(function () {
  'use strict';
  const KEY = 'fn-lexique';
  const lire = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } };
  const cases = [...document.querySelectorAll('.gc-mot input[data-ok]')];
  if (!cases.length) return;

  function maj() {
    const ok = lire().ok || [];
    cases.forEach(c => { c.checked = ok.includes(c.dataset.ok); c.closest('.gc-mot').classList.toggle('gc-fait', c.checked); });
    document.querySelectorAll('main section[id]').forEach(s => {
      const cpt = s.querySelector('[data-gc-compte]'); if (!cpt) return;
      const l = [...s.querySelectorAll('.gc-mot input[data-ok]')], n = l.filter(c => c.checked).length;
      cpt.textContent = n === l.length ? 'Bravo, tu maîtrises tous les concepts de l’unité !' : n + ' concept' + (n > 1 ? 's' : '') + ' maîtrisé' + (n > 1 ? 's' : '') + ' sur ' + l.length;
    });
  }
  cases.forEach(c => c.addEventListener('change', () => {
    const m = lire(), ok = Array.isArray(m.ok) ? m.ok : [];
    const i = ok.indexOf(c.dataset.ok);
    if (c.checked && i < 0) ok.push(c.dataset.ok);
    if (!c.checked && i >= 0) ok.splice(i, 1);
    m.ok = ok;
    try { localStorage.setItem(KEY, JSON.stringify(m)); } catch (e) {}
    maj();
  }));
  window.addEventListener('storage', e => { if (e.key === KEY) maj(); });
  maj();
})();
