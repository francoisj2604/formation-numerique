/* Carte mentale (.cm) : les idées sont des listes HTML ; ce script trace les courbes entre elles, d'après leur place réelle à l'écran. */
(function () {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  document.querySelectorAll('.cm').forEach(cm => {
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'cm-traits'); svg.setAttribute('aria-hidden', 'true'); cm.prepend(svg);
    /* Paysage : carte éclatée, bulles placées par --x et --y. Si deux bulles se touchent (texte agrandi, fenêtre étroite), on revient à la carte rangée. */
    let large = 0, corps = '';
    function disposer() {
      const l = cm.clientWidth, f = getComputedStyle(cm).fontSize; if (l === large && f === corps) return; large = l; corps = f;
      cm.classList.toggle('eclate', matchMedia('(min-width: 1001px)').matches);
      if (!cm.classList.contains('eclate')) return;
      const c = cm.getBoundingClientRect(), R = [...cm.querySelectorAll('.cm-0, .cm-1, .cm-2, .cm-3')].map(e => e.getBoundingClientRect());
      if (R.some((a, i) => a.left < c.left - 2 || a.right > c.right + 2 || R.some((b, j) => j > i && a.left < b.right + 3 && b.left < a.right + 3 && a.top < b.bottom + 3 && b.top < a.bottom + 3))) cm.classList.remove('eclate');
    }
    function tracer() {
      if (cm.clientWidth) disposer();
      const c = cm.getBoundingClientRect(); if (!c.width) return;
      const boite = e => { const r = e.getBoundingClientRect(); return { g: r.left - c.left, d: r.right - c.left, h: r.top - c.top, b: r.bottom - c.top, x: (r.left + r.right) / 2 - c.left, y: (r.top + r.bottom) / 2 - c.top }; };
      const centre = boite(cm.querySelector('.cm-0')), empile = getComputedStyle(cm).display === 'flex', petit = empile && matchMedia('(max-width: 640px)').matches;
      let s = ''; centre.rond = true;
      const libre = cm.classList.contains('eclate');
      /* Bord de la bulle dans la direction visée */
      const bord = (n, dx, dy, marge) => { const w = (n.d - n.g) / 2, h = (n.b - n.h) / 2, k = n.rond ? w / Math.hypot(dx, dy) : Math.min(w / Math.abs(dx || .01), h / Math.abs(dy || .01)); const L = Math.hypot(dx, dy); return [n.x + dx * (k + marge / L), n.y + dy * (k + marge / L)]; };
      const fleche = (a, b, ep, cl) => {
        const dx = b.x - a.x, dy = b.y - a.y, [x1, y1] = bord(a, dx, dy, 2), [x2, y2] = bord(b, -dx, -dy, 3), L = Math.hypot(x2 - x1, y2 - y1), v = Math.min(12, L * .1);
        const mx = (x1 + x2) / 2 - (y2 - y1) / L * v, my = (y1 + y2) / 2 + (x2 - x1) / L * v, g = Math.atan2(y2 - my, x2 - mx), t = 5 + ep * 1.6;
        const P = q => `${x2 - t * Math.cos(g + q)} ${y2 - t * Math.sin(g + q)}`;
        s += `<path class="${cl}" stroke-width="${ep}" d="M${x1} ${y1}Q${mx} ${my} ${x2} ${y2}M${P(.5)}L${x2} ${y2}L${P(-.5)}"/>`;
      };
      const trait = (a, b, ep, cl) => {
        if (libre) return fleche(a, b, ep, cl);
        const droite = b.x >= a.x, x1 = droite ? a.d - 3 : a.g + 3, x2 = droite ? b.g + 1 : b.d - 1, m = (x2 - x1) / 2;
        s += `<path class="${cl}" stroke-width="${ep}" d="M${x1} ${a.y}C${x1 + m} ${a.y} ${x2 - m} ${b.y} ${x2} ${b.y}"/>`;
      };
      cm.querySelectorAll('.cm-b').forEach(b => {
        const cl = b.dataset.c, un = boite(b.querySelector('.cm-1'));
        if (!empile) trait(centre, un, 5, cl);
        else {   // écran étroit : « E-mail » est en haut, un trait descend le long du bord gauche jusqu'à chaque branche
          const x = un.g - (petit ? 11 : 18), r = petit ? 9 : 16;
          s += `<path class="${cl}" stroke-width="4" d="M${centre.g} ${centre.y}H${x + r}Q${x} ${centre.y} ${x} ${centre.y + r}V${un.y - r}Q${x} ${un.y} ${x + r} ${un.y}H${un.g}"/>`;
        }
        b.querySelectorAll('.cm-2').forEach(d => {
          const deux = boite(d); if (!petit) trait(un, deux, 3, cl);
          d.parentNode.querySelectorAll('.cm-3').forEach(t => trait(deux, boite(t), 2, cl));
        });
      });
      svg.setAttribute('viewBox', `0 0 ${c.width} ${c.height}`); svg.innerHTML = s;
    }
    new ResizeObserver(tracer).observe(cm);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(tracer);
    addEventListener('beforeprint', tracer);
    new MutationObserver(tracer).observe(document.documentElement, { attributes: true, attributeFilter: ['data-texte'] });
  });
})();
