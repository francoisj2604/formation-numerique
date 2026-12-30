/* Partie « École en ligne » de Mes identifiants : visite guidée des captures et exercice « Quelle rubrique ? » */
(() => {
  const V = document.getElementById('eel-visite');
  if (V) {
    const viser = (vue, n) => {
      const deja = vue.querySelector(`.eel-pin[data-n="${n}"]`)?.classList.contains('on');
      vue.querySelectorAll('[data-n]').forEach(b => { const on = !deja && b.dataset.n === n; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    };
    V.addEventListener('click', e => {
      const o = e.target.closest('[data-eel]'), r = e.target.closest('[data-n]');
      if (o) {
        V.querySelectorAll('[data-eel]').forEach(b => b.setAttribute('aria-pressed', b === o));
        V.querySelectorAll('[data-vue]').forEach(v => { v.hidden = v.dataset.vue !== o.dataset.eel; });
      } else if (r) viser(r.closest('.eel-vue'), r.dataset.n);
    });
  }
  const J = document.getElementById('eel-jeu');
  if (J) Formats.simple(J, 'fn-ex-eel-jeu', {
    id: 'eel-jeu', f: 'cartes', cats: ['Journal de classe', 'Cahier de cotes', 'Bulletin', 'Absences'], items: [
      ['Que dois-je préparer pour jeudi ?', 0, 'Les tâches et les évaluations à venir sont dans le journal de classe.'],
      ['J’étais malade hier. Qu’a fait la classe en français ?', 0, 'Ouvre l’onglet « Matière vue » du journal de classe.'],
      ['L’évaluation de vendredi prochain est-elle formative ou sommative ?', 0, 'Le journal l’indique avec une couleur : orange pour formative, rouge pour sommative.'],
      ['Combien ai-je eu à mon test de sciences de mardi ?', 1, 'Chaque évaluation encodée apparaît dans le cahier de cotes.'],
      ['Mon prof a-t-il écrit une remarque à côté de la note de mon test ?', 1, 'Dans le cahier de cotes, la dernière colonne s’appelle « Commentaire ».'],
      ['Quel est mon bilan de la période dans tous mes cours ?', 2, 'Le bulletin rassemble tous tes cours.'],
      ['Mon retard de lundi est-il noté comme justifié ?', 3, 'Les retards sont dans la rubrique Absences. Vert veut dire justifié.'],
      ['Combien d’heures de cours ai-je manquées en septembre ?', 3, 'Choisis le mois : tu vois chaque heure manquée.'],
    ].map(([t, c, e]) => ({ t: t.replace(/ ([?:»])/g, '\u00a0$1'), c, e: e.replace(/« /g, '«\u00a0').replace(/ ([?:»])/g, '\u00a0$1') }))
  });
})();
