/* U4 (vie privée, temps d'écran) : jeu « trouve les indices » générique et compteur du défi 7 jours. */
(function () {
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const lire = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  const ecrire = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } };

  /* ---------- Trouve les indices ([data-indices]) ---------- */
  $$('[data-indices]').forEach(jeu => {
    const Z = JSON.parse(jeu.querySelector('.vi-zones').textContent), T = Object.keys(Z).length, K = 'fn-' + jeu.dataset.indices;
    const q = s => jeu.querySelector(s), msg = q('.vi-msg'), scene = q('.ii-scene-c');
    let trouves = lire(K, []).filter(k => Z[k]), rates = 0;
    const maj = () => {
      $$('.ii-z', scene).forEach(z => z.classList.toggle('trouve', trouves.includes(z.dataset.z)));
      q('.vi-compte').textContent = `${trouves.length} indice${trouves.length > 1 ? 's' : ''} trouvé${trouves.length > 1 ? 's' : ''} sur ${T}`;
      q('.vi-barre').style.width = (trouves.length / T * 100) + '%';
      q('.vi-trouves').innerHTML = trouves.map(k => `<li><strong>${Z[k][0]}</strong><span>${Z[k][1]}</span></li>`).join('');
      if (trouves.length === T) msg.innerHTML = jeu.dataset.fin;
    };
    scene.addEventListener('click', e => {
      const z = e.target.closest('.ii-z');
      if (z) {
        if (!trouves.includes(z.dataset.z)) { trouves.push(z.dataset.z); ecrire(K, trouves); }
        if (trouves.length < T) msg.textContent = 'Bien vu ! Continue.';
      } else { rates++; msg.textContent = rates > 2 ? 'Ici, rien de risqué. ' + jeu.dataset.aide : 'Ici, rien de risqué.'; }
      maj();
    });
    q('[data-raz]').addEventListener('click', () => { trouves = []; rates = 0; ecrire(K, trouves); msg.textContent = ''; maj(); });
    q('[data-sol]').addEventListener('click', () => { trouves = Object.keys(Z); ecrire(K, trouves); maj(); });
    maj();
  });

  /* ---------- Défi 7 jours ---------- */
  const defi = document.querySelector('.te-defi');
  if (defi) {
    const res = defi.querySelector('.te-res');
    const maj = () => {
      const n = $$('.te-jours input:checked', defi).length;
      res.textContent = n === 7 ? 'Défi réussi : 7 jours sur 7, bravo !' : n ? `${n} jour${n > 1 ? 's' : ''} réussi${n > 1 ? 's' : ''} sur 7. Continue !` : '';
    };
    defi.addEventListener('change', maj);
    defi.addEventListener('click', e => { if (e.target.closest('[data-memo-reset]')) setTimeout(maj, 100); });
    window.addEventListener('load', maj);
  }
})();
