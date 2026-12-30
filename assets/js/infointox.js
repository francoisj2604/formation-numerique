/* Info ou intox (U3) : jeu « trouve les indices d'IA », article modifiable, impression du défi. */
(function () {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const lire = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  const ecrire = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } };

  /* ---------- Trouve les 5 indices ---------- */
  const scene = $('#ii-scene');
  if (scene) {
    const Z = JSON.parse($('#ii-zones').textContent), T = Object.keys(Z).length, K = 'fn-ii-indices';
    let trouves = lire(K, []).filter(k => Z[k]), rates = 0;
    const msg = $('#ii-msg');
    const maj = () => {
      $$('.ii-z', scene).forEach(z => z.classList.toggle('trouve', trouves.includes(z.dataset.z)));
      $('#ii-compte').textContent = `${trouves.length} indice${trouves.length > 1 ? 's' : ''} trouvé${trouves.length > 1 ? 's' : ''} sur ${T}`;
      $('#ii-barre').style.width = (trouves.length / T * 100) + '%';
      $('#ii-trouves').innerHTML = trouves.map(k => `<li><strong>${Z[k][0]}</strong><span>${Z[k][1]}</span></li>`).join('');
      if (trouves.length === T) msg.innerHTML = '<strong>Bravo, tu as tout trouvé !</strong> Retiens bien : ces indices aident, mais seule la <strong>source</strong> permet d’être sûr.';
    };
    scene.addEventListener('click', e => {
      const z = e.target.closest('.ii-z');
      if (z) {
        if (!trouves.includes(z.dataset.z)) { trouves.push(z.dataset.z); ecrire(K, trouves); }
        if (trouves.length < T) msg.textContent = 'Bien vu ! Continue.';
      } else { rates++; msg.textContent = rates > 2 ? 'Ici, rien d’anormal. Regarde les mains, les textes, les objets et la lumière.' : 'Ici, rien d’anormal.'; }
      maj();
    });
    $('#ii-raz').addEventListener('click', () => { trouves = []; rates = 0; ecrire(K, trouves); msg.textContent = ''; maj(); });
    $('#ii-solution').addEventListener('click', () => { trouves = Object.keys(Z); ecrire(K, trouves); maj(); msg.textContent = 'Voici les 5 indices. Touche « Recommencer » pour rejouer.'; });
    maj();
  }

  /* ---------- Article modifiable ---------- */
  const art = $('#ii-article');
  if (art) {
    const orig = art.innerHTML, b = $('#ii-edit'), m = $('#ii-edit-msg');
    const mode = on => {
      art.contentEditable = on ? 'true' : 'false'; art.classList.toggle('edition', on);
      b.setAttribute('aria-pressed', String(on)); b.textContent = on ? 'Terminer la modification' : 'Activer la modification';
      m.innerHTML = on ? 'Touche le titre ou le texte et change-le…' : (art.innerHTML !== orig ? 'Tu vois ? La page semble vraie, mais <strong>tu viens de l’inventer</strong>. Une capture d’écran n’est pas une preuve.' : '');
      if (on) art.querySelector('h4').focus();
    };
    b.addEventListener('click', () => mode(art.contentEditable !== 'true'));
    $('#ii-orig').addEventListener('click', () => { art.innerHTML = orig; mode(false); m.textContent = 'L’article est revenu à l’original.'; });
  }

  /* ---------- Impression du défi ---------- */
  const imp = $('#ii-imprimer');
  if (imp) imp.addEventListener('click', () => {
    document.body.classList.add('ii-imprime');
    const fin = () => { document.body.classList.toggle('ii-imprime', false); window.removeEventListener('afterprint', fin); };
    window.addEventListener('afterprint', fin); window.print();
  });
})();
