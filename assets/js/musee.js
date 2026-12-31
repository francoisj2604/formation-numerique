/* Musée Mac : appareils à faire tourner (planche de 36 vues chargée au premier geste), 3D ou photo, comparateur, adresses #appareil. */
(function () {
  'use strict';
  const N = 36, COL = 6, L = 720, H = 624;
  document.querySelectorAll('.mu-3d').forEach(z => {
    const img = z.querySelector('img'); let vue = 0, planche = null, prete = false, toile = null, x0 = null, v0 = 0;
    const dessiner = () => {
      if (!prete) return;
      if (!toile) { toile = document.createElement('canvas'); toile.width = L; toile.height = H; toile.setAttribute('aria-hidden', 'true'); img.after(toile); z.classList.add('mu-tourne'); }
      const c = toile.getContext('2d'), v = ((vue % N) + N) % N;
      c.clearRect(0, 0, L, H); c.drawImage(planche, (v % COL) * L, Math.floor(v / COL) * H, L, H, 0, 0, L, H);
    };
    const charger = () => {
      if (planche) return;
      planche = new Image(); z.classList.add('mu-charge');
      planche.onload = () => { prete = true; z.classList.remove('mu-charge'); dessiner(); };
      planche.onerror = () => { planche = null; z.classList.remove('mu-charge'); };
      planche.src = '../assets/img/musee/3d-' + z.dataset['3d'] + '.webp?v=2';
    };
    const pas = d => { charger(); vue += d; z.classList.add('mu-vu'); dessiner(); };
    z.querySelector('.mu-g').addEventListener('click', () => pas(-3));
    z.querySelector('.mu-d').addEventListener('click', () => pas(3));
    z.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; charger(); x0 = e.clientX; v0 = vue; try { z.setPointerCapture(e.pointerId); } catch (_) { /* rien */ } });
    z.addEventListener('pointermove', e => { if (x0 === null) return; const v = v0 + Math.round((e.clientX - x0) / Math.max(8, z.clientWidth / N)); if (v !== vue) { vue = v; z.classList.add('mu-vu'); dessiner(); } });
    ['pointerup', 'pointercancel'].forEach(t => z.addEventListener(t, () => { x0 = null; }));
  });
  document.querySelectorAll('.mu-choix button').forEach(b => b.addEventListener('click', () => {
    const m = b.closest('.mu-voir');
    m.querySelectorAll('.mu-choix button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    m.querySelector('.mu-3d').hidden = b.dataset.v !== '3d'; m.querySelector('.mu-photo').hidden = b.dataset.v !== 'photo';
  }));

  const A = document.getElementById('mu-a'), B = document.getElementById('mu-b');
  if (A && B) {
    const corps = document.querySelector('.mu-cmp tbody'), bilan = document.querySelector('.mu-bilan');
    const lire = id => { const f = document.getElementById(id); return { nom: f.querySelector('h3').textContent, an: +f.dataset.an, ram: +f.dataset.ram, kg: +f.dataset.kg, l: [['Sortie', f.dataset.an]].concat([...f.querySelectorAll('.mu-specs > div')].map(d => [d.firstChild.textContent, d.lastChild.textContent])) }; };
    const comparer = () => {
      const a = lire(A.value), b = lire(B.value);
      corps.replaceChildren(...a.l.map((r, i) => { const tr = document.createElement('tr'), th = document.createElement('th'); th.scope = 'row'; th.textContent = r[0]; tr.append(th, ...[r[1], b.l[i][1]].map(v => { const td = document.createElement('td'); td.textContent = v; return td; })); return tr; }));
      if (A.value === B.value) { bilan.textContent = 'Choisis deux appareils différents.'; return; }
      const g = a.ram >= b.ram ? a : b, p = g === a ? b : a, n = Math.round(g.ram / p.ram), an = Math.abs(a.an - b.an);
      bilan.textContent = (an ? an + (an > 1 ? ' ans' : ' an') + ' les séparent. ' : 'Ils sont sortis la même année. ')
        + (n < 2 ? 'Ils ont à peu près la même mémoire vive à leur sortie.' : 'À sa sortie, ' + g.nom + ' a environ ' + n.toLocaleString('fr-BE') + ' fois plus de mémoire vive que ' + p.nom + '.');
    };
    A.addEventListener('change', comparer); B.addEventListener('change', comparer); comparer();
  }

  const montrer = () => {
    const el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (!el || !el.classList.contains('mu')) return;
    const s = el.closest('main section[id]');
    if (s && s.hidden) { const b = document.querySelector('[data-tab="' + s.id + '"]'); if (b) b.click(); }
    setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 200);
  };
  window.addEventListener('hashchange', montrer);
  if (document.readyState === 'complete') montrer(); else window.addEventListener('load', montrer);
})();
