/* Gérer mes applications : étapes reliées à l'écran de l'iPad et onglets */
document.querySelectorAll('[data-stu]').forEach(sc => {
  const bs = [...sc.querySelectorAll('.stu-etape')];
  const va = n => { sc.dataset.actif = n; bs.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.e === n))); sc.querySelectorAll('.stu-m').forEach(m => m.classList.toggle('actif', m.dataset.m === n)); };
  bs.forEach(b => b.addEventListener('click', () => va(b.dataset.e)));
  sc.querySelectorAll('.stu-m').forEach(m => m.addEventListener('click', () => va(m.dataset.m)));
  va('1');
});
document.querySelectorAll('[data-stu-onglets]').forEach(bl => {
  const ts = [...bl.querySelectorAll('[role=tab]')];
  const va = t => ts.forEach(x => { const o = x === t; x.setAttribute('aria-selected', String(o)); x.tabIndex = o ? 0 : -1; document.getElementById(x.getAttribute('aria-controls')).hidden = !o; });
  ts.forEach((t, i) => {
    t.addEventListener('click', () => va(t));
    t.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { const n = ts[(i + d + ts.length) % ts.length]; va(n); n.focus(); } });
  });
});
