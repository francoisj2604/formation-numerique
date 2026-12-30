/* Mes identifiants, « Mots de passe oubliés ? » : prépare l'e-mail pour la bonne personne selon le compte choisi.
   Rien n'est envoyé par le site : le message s'ouvre dans l'app de messagerie. Champs mémorisés par site.js ([data-memo]). */
(function () {
  'use strict';
  const form = document.getElementById('mo-form');
  if (!form) return;
  const $ = id => document.getElementById(id);
  const COMPTES = {
    microsoft: {
      a: 'jm.donnay@arnivelles.be', qui: 'M. Donnay', salut: 'Bonjour Monsieur Donnay,', nom: 'compte Microsoft 365',
      info: '<strong>Ce mail doit partir de l’adresse d’un parent.</strong> L’école vérifie ainsi que la demande vient bien de toi. Remplis le formulaire sur l’appareil de ton parent, ou copie le message et transmets-le-lui.',
      compte: 'Ton adresse mail de l’école', ex: 'x.xxx@student.arnivelles.be', parent: true
    },
    apple: {
      a: 'j.francois@arnivelles.be', qui: 'M. François', salut: 'Bonjour Monsieur François,', nom: 'identifiant Apple géré',
      info: 'Envoie ce mail <strong>depuis ton adresse de l’école</strong>. M. François réinitialisera ton mot de passe.',
      compte: 'Ton identifiant Apple', ex: 'x.xxx.yy@appleid.arnivelles.be'
    },
    ecole: {
      a: 'proviseur@arnivelles.be', qui: 'Madame la Proviseure', salut: 'Bonjour Madame la Proviseure,', nom: 'accès à École en ligne',
      info: 'Envoie ce mail <strong>depuis ton adresse de l’école</strong>. Madame la Proviseure pourra renouveler ton accès.',
      manque: [['mdp', 'Mon mot de passe', 'J’ai oublié mon mot de passe pour École en ligne.'], ['id', 'Mon identifiant', 'J’ai oublié mon identifiant pour École en ligne.'], ['feuille', 'La feuille reçue en début d’année', 'J’ai perdu la feuille reçue en début d’année, avec mon identifiant et mon mot de passe pour École en ligne.']]
    },
    cerbere: {
      a: 'j.francois@arnivelles.be', qui: 'M. François', salut: 'Bonjour Monsieur François,', nom: 'compte Cerbère (FWB)',
      info: '<strong>Mot de passe oublié ?</strong> Essaie d’abord de le récupérer toi-même. Si cela ne marche pas, ou s’il te manque ton numéro CF, écris à M. François.',
      lien: true,
      manque: [['cf', 'Mon numéro CF', 'J’ai oublié mon numéro CF : je ne peux plus me connecter à mon compte Cerbère (FWB).'], ['mdp', 'Mon mot de passe', 'J’ai oublié le mot de passe de mon compte Cerbère (FWB) et je n’ai pas réussi à le récupérer sur le site.'], ['deux', 'Mon numéro CF et mon mot de passe', 'J’ai oublié le numéro CF et le mot de passe de mon compte Cerbère (FWB).']]
    }
  };
  const val = id => $(id).value.trim();
  const choix = () => { const r = form.querySelector('input[name="mo-compte"]:checked'); return r ? r.value : ''; };
  const maj1 = s => s.charAt(0).toUpperCase() + s.slice(1);
  let affiche = '';

  function message() {
    const c = COMPTES[choix()], p = val('mo-prenom') || '…', n = val('mo-nom') || '…', cl = val('mo-classe') || '…';
    const id = val('mo-id'), parent = val('mo-parent') || '…';
    let demande;
    if (c.manque) {
      const m = c.manque.find(x => x[0] === $('mo-manque').value) || c.manque[0];
      demande = `${m[2]} Pourriez-vous m’aider, s’il vous plaît ?`;
    } else if (c.parent) demande = `Mon enfant a oublié le mot de passe de son ${c.nom}. Pourriez-vous le réinitialiser, s’il vous plaît ?`;
    else demande = `J’ai oublié le mot de passe de mon ${c.nom}. Pourriez-vous le réinitialiser, s’il vous plaît ?`;
    const infos = [c.parent ? 'Élève :' : '', `Nom : ${n}`, `Prénom : ${p}`, `Classe : ${cl}`, `Compte concerné : ${maj1(c.nom.replace('accès à ', ''))}`];
    if (c.compte && id) infos.push(`Identifiant : ${id}`);
    return {
      c, sujet: `${maj1(c.nom.replace('accès à ', ''))} : aide à la connexion - ${p} ${n} (${cl})`,
      corps: `${c.salut}\n\n${demande}\n\n${infos.filter(Boolean).join('\n')}\n\nMerci beaucoup,\n${c.parent ? parent : p + ' ' + n}`
    };
  }

  function maj() {
    const k = choix(), c = COMPTES[k];
    $('mo-suite').hidden = !c;
    if (!c) { affiche = ''; return; }
    if (affiche !== k) {
      const autre = affiche && $('mo-id').value; affiche = k;
      // Le même champ sert à deux comptes : l'adresse saisie pour l'un ne doit pas partir pour l'autre
      if (autre) { $('mo-id').value = ''; $('mo-id').dispatchEvent(new Event('input', { bubbles: true })); }
      $('mo-info').innerHTML = c.info;
      $('mo-recup').hidden = !c.lien;
      $('mo-z-parent').hidden = !c.parent;
      $('mo-z-id').hidden = !c.compte;
      if (c.compte) { $('mo-id-t').textContent = c.compte; $('mo-id').placeholder = c.ex; }
      $('mo-z-manque').hidden = !c.manque;
      if (c.manque) {
        let garde = $('mo-manque').value;
        try { garde = JSON.parse(localStorage.getItem('fn-mo-manque') || '{}')[k] || garde; } catch (e) { }
        $('mo-manque').innerHTML = c.manque.map(x => `<option value="${x[0]}">${x[1]}</option>`).join('');
        if (c.manque.some(x => x[0] === garde)) $('mo-manque').value = garde;
      }
      $('mo-erreur').hidden = true; $('mo-fait').hidden = true;
    }
    const m = message();
    $('mo-a').textContent = c.qui; $('mo-adr').textContent = c.a;
    $('mo-sujet').textContent = m.sujet; $('mo-corps').textContent = m.corps;
  }
  function choisir(k, focus) {
    const r = form.querySelector(`input[name="mo-compte"][value="${k}"]`); if (!r) return;
    r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true }));
    if (focus) form.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  form.addEventListener('change', e => {
    if (e.target.id === 'mo-manque' && affiche) {
      try { const o = JSON.parse(localStorage.getItem('fn-mo-manque') || '{}'); o[affiche] = e.target.value; localStorage.setItem('fn-mo-manque', JSON.stringify(o)); } catch (x) { }
    }
    maj();
  });
  form.addEventListener('input', () => { $('mo-fait').hidden = true; maj(); });
  document.addEventListener('click', e => { const b = e.target.closest('[data-mdp]'); if (b) setTimeout(() => choisir(b.dataset.mdp, true), 60); });
  form.querySelector('[data-memo-reset]').addEventListener('click', () => setTimeout(() => { if (!choix()) { try { localStorage.removeItem('fn-mo-manque'); } catch (e) { } } maj(); }, 60));

  function verifier() {
    const c = COMPTES[choix()];
    const champs = [['mo-prenom', 'ton prénom'], ['mo-nom', 'ton nom'], ['mo-classe', 'ta classe']];
    if (c.parent) champs.push(['mo-parent', 'le nom de ton parent']);
    const vide = champs.filter(x => !val(x[0]));
    $('mo-erreur').textContent = vide.length ? 'Il manque encore : ' + vide.map(x => x[1]).join(', ') + '.' : '';
    $('mo-erreur').hidden = !vide.length;
    if (vide.length) $(vide[0][0]).focus();
    return !vide.length;
  }
  function dire(t) { $('mo-fait').textContent = t; $('mo-fait').hidden = false; }
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!choix() || !verifier()) return;
    const m = message();
    dire('Ton app de messagerie s’ouvre : relis le message, puis touche Envoyer. Rien ne s’ouvre ? Copie le message.');
    location.href = `mailto:${m.c.a}?subject=${encodeURIComponent(m.sujet)}&body=${encodeURIComponent(m.corps.replace(/\n/g, '\r\n'))}`;
  });
  $('mo-copier').addEventListener('click', async () => {
    if (!choix() || !verifier()) return;
    const m = message();
    try { await navigator.clipboard.writeText(`À : ${m.c.a}\nObjet : ${m.sujet}\n\n${m.corps}`); dire(m.c.parent ? 'Message copié : transmets-le à ton parent, qui l’enverra depuis son adresse.' : `Message copié : colle-le dans un nouveau mail pour ${m.c.a}.`); }
    catch (err) { const r = document.createRange(); r.selectNodeContents($('mo-corps')); const s = getSelection(); s.removeAllRanges(); s.addRange(r); dire('Message sélectionné : touche « Copier ».'); }
  });
  document.addEventListener('DOMContentLoaded', () => setTimeout(maj, 0));
  maj();
})();
