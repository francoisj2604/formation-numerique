/* Les formats de fichiers (U1) : jeu de tri des fichiers par famille + compteur de la mission. */
(function () {
  const z = document.querySelector('[data-tri]');
  if (z) {
    const D = JSON.parse(z.querySelector('.fm-data').textContent);
    const BEST = 'fn-fm-tri-best';
    const $ = s => z.querySelector(s);
    const bacs = [...z.querySelectorAll('.fm-bac')];
    let ordre, i, bons, sel;
    const melange = a => { a = a.slice(); for (let k = a.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [a[k], a[j]] = [a[j], a[k]]; } return a; };
    const lireBest = () => { try { return JSON.parse(localStorage.getItem(BEST)); } catch (e) { return null; } };
    function nom(n) {
      const p = n.lastIndexOf('.');
      return `<span>${n.slice(0, p)}</span><b>${n.slice(p)}</b>`;
    }
    function montrer() {
      const it = ordre[i];
      sel = null;
      $('.fm-compte').textContent = `Fichier ${i + 1} sur ${ordre.length}`;
      $('.fm-score').textContent = `${bons > 1 ? 'Bonnes réponses' : 'Bonne réponse'} : ${bons}`;
      $('.fm-nom').innerHTML = nom(it.n);
      const s = $('[data-suiv]'); s.hidden = false; s.disabled = true; s.textContent = i + 1 < ordre.length ? 'Fichier suivant →' : 'Terminer →';
      bacs.forEach(b => { b.setAttribute('aria-pressed', 'false'); b.disabled = false; b.classList.remove('ok', 'ko'); }); $('.fm-msg').innerHTML = '';
      const f = $('.fm-fichier'); f.classList.remove('entre'); void f.offsetWidth; f.classList.add('entre');
    }
    function depart() {
      ordre = melange(D.items); i = 0; bons = 0;
      bacs.forEach(b => { b.querySelector('.fm-n').textContent = '0'; });
      $('.fm-plateau').hidden = false; $('.fm-fin').hidden = true;
      montrer();
    }
    /* Entraînement : la bonne famille s'affiche dès la réponse */
    function choisir(b) {
      if (sel) return;
      sel = b;
      const it = ordre[i], bon = b.dataset.b === it.c, juste = bacs.find(x => x.dataset.b === it.c), n = juste.querySelector('.fm-n'); n.textContent = +n.textContent + 1;
      if (bon) bons++;
      b.setAttribute('aria-pressed', 'true'); juste.classList.add('ok'); if (!bon) b.classList.add('ko'); bacs.forEach(x => { x.disabled = true; });
      const m = $('.fm-msg'); m.className = 'fm-msg ' + (bon ? 'ok' : 'ko'); m.innerHTML = `<strong>${bon ? 'Exact !' : `Pas tout à fait : c’est la famille ${D.fam[it.c]}.`}</strong> ${it.e}`;
      $('.fm-score').textContent = `${bons > 1 ? 'Bonnes réponses' : 'Bonne réponse'} : ${bons}`;
      const f = [it.c, ...(bon ? [] : [b.dataset.b]), ...Object.keys(D.fam).filter(x => x !== it.c && x !== b.dataset.b)].slice(0, 4);
      window.Revoir && Revoir.noter(z, 'fm-tri', it.n, { x: 'Le jeu de tri', t: `De quelle famille est le fichier <strong>${it.n}</strong> ?`, o: f.map(x => D.fam[x]), c: 0, e: it.e }, f.indexOf(b.dataset.b));
      const s = $('[data-suiv]'); s.disabled = false; s.focus({ preventScroll: true });
    }
    function valider() { if (!sel) return; if (++i < ordre.length) montrer(); else terminer(); }
    function terminer() {
      const t = ordre.length, a = lireBest();
      if (!a || bons > a) { try { localStorage.setItem(BEST, JSON.stringify(bons)); } catch (e) {} }
      $('.fm-plateau').hidden = true; $('.fm-fin').hidden = false;
      $('.fm-fin-t').innerHTML = `<div class="fq-bilan"><p class="cx-final">${bons} / ${t}</p><div><h4 tabindex="-1">${bons === t ? 'Parfait ! Tu reconnais chaque format au premier coup d’œil.' : bons >= t * .75 ? 'Très bien !' : 'Tu progresses : relis les 8 familles, puis rejoue.'}</h4><p>Ton meilleur score : ${Math.max(bons, a || 0)} / ${t}</p></div></div>`;
      $('.fm-fin h4').focus({ preventScroll: true });
    }
    bacs.forEach(b => b.addEventListener('click', () => choisir(b)));
    $('[data-suiv]').addEventListener('click', valider);
    $('[data-rejouer]').addEventListener('click', depart);
    depart();
  }

  const m = document.querySelector('.fm-mission');
  if (m) {
    const maj = () => {
      const n = m.querySelectorAll('input:checked').length, t = m.querySelectorAll('input').length;
      m.querySelector('.fm-res').textContent = n === t ? 'Bravo, mission accomplie !' : `${n} étape${n > 1 ? 's' : ''} sur ${t}.`;
    };
    m.addEventListener('change', maj);
    m.addEventListener('click', e => { if (e.target.closest('[data-memo-reset]')) setTimeout(maj, 100); });
    window.addEventListener('load', maj);
  }
})();
