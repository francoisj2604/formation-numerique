/* Gérer mes fichiers : noms de fichiers personnalisés pour l'activité */
(function () {
  const champs = ['classe', 'nom', 'prenom'].map(k => document.getElementById('fi-' + k));
  if (champs.some(c => !c)) return;
  const propre = (v, defaut) => {
    const t = v.trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9-]+/g, '_').replace(/^_+|_+$/g, '');
    return t || defaut;
  };
  const maj = () => {
    const [c, n, p] = [propre(champs[0].value, 'Classe'), propre(champs[1].value, 'Nom'), propre(champs[2].value, 'Prenom')];
    document.querySelectorAll('code.fi-nom[data-nom]').forEach(el => { el.textContent = `${c}_${n}_${p}_${el.dataset.nom}.pdf`; });
  };
  champs.forEach(c => c.addEventListener('input', maj));
  maj();
})();
