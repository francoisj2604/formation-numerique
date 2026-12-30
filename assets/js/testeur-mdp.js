/* Simulateur « Ton mot de passe tiendrait combien de temps ? » (intégré à Mes mots de passe).
   Aucun mot de passe n'est envoyé ou stocké par ce script. */
(function () {
  "use strict";
  const labo = document.querySelector(".mdp-labo");
  if (!labo) return;
  const element = id => document.getElementById("tm-" + id);
  const saisie = element("saisie");

  const ESSAIS_PAR_SECONDE = 1000000000;
  const SECONDES_PAR_AN = 31557600;
  const niveaux = ["Nul", "Médiocre", "Moyen", "Bon", "Excellent"];
  const couleurs = ["#b33f43", "#a85421", "#8b6b12", "#27715d", "#146b83"];
  const motsCourants = ["password", "motdepasse", "azerty", "qwerty", "soleil", "bonjour", "football", "dragon", "admin", "welcome", "bienvenue", "iloveyou", "princesse", "chocolat", "123456", "abcdef"];
  const formatNombre = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 1 });

  function analyser(texte) {
    const caracteres = Array.from(texte);
    const longueur = caracteres.length;
    const familles = [/\p{Ll}/u.test(texte), /\p{Lu}/u.test(texte), /[0-9]/.test(texte), /[^\p{L}0-9]/u.test(texte)];
    const tailles = [26, 26, 10, 33];
    let alphabet = familles.reduce((t, p, i) => t + (p ? tailles[i] : 0), 0);
    alphabet += new Set(caracteres.filter(c => !/[\x20-\x7e]/.test(c))).size;
    let logPossibilites = longueur * Math.log10(Math.max(alphabet, 1));
    const alertes = [];
    const normalise = texte.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
      .replace(/[@4]/g, "a").replace(/[03]/g, c => c === "0" ? "o" : "e").replace(/[1!]/g, "i").replace(/[$5]/g, "s").replace(/[^a-z]/g, "");
    if (motsCourants.some(m => texte.toLowerCase().includes(m) || normalise.includes(m))) {
      logPossibilites = Math.min(logPossibilites, 6 + Math.max(0, longueur - 12) * 0.4);
      alertes.push("Un mot courant ou une suite connue apparaît dans ta saisie.");
    }
    if (longueur && new Set(caracteres).size <= 2) {
      logPossibilites = Math.min(logPossibilites, Math.log10(Math.max(alphabet, 1) * longueur * 10));
      alertes.push("Très peu de caractères différents : les répétitions se devinent vite.");
    }
    if (/^(.{1,6})\1+$/u.test(texte)) { logPossibilites = Math.min(logPossibilites, 6); alertes.push("Un même bloc se répète."); }
    const suites = ["01234567890123456789", "98765432109876543210", "abcdefghijklmnopqrstuvwxyz", "zyxwvutsrqponmlkjihgfedcba", "azertyuiop", "qwertyuiop"];
    if (longueur >= 4 && suites.some(s => s.includes(texte.toLowerCase()))) { logPossibilites = Math.min(logPossibilites, 3); alertes.push("Cette suite est facile à essayer en priorité."); }
    if (/(?:19|20)\d{2}/.test(texte)) { logPossibilites = Math.max(0, logPossibilites - 2); alertes.push("Une année est prévisible, même avec un symbole ajouté."); }
    return { longueur, familles, logPossibilites, alertes };
  }

  function formaterDuree(logSecondes) {
    if (logSecondes < 0) return "Moins de 1 seconde";
    const logAnnees = logSecondes - Math.log10(SECONDES_PAR_AN);
    const grandesUnites = [[24, "quadrillion", "quadrillions"], [21, "trilliard", "trilliards"], [18, "trillion", "trillions"], [15, "billiard", "billiards"], [12, "billion", "billions"], [9, "milliard", "milliards"], [6, "million", "millions"]];
    if (logAnnees >= 27) return "Plus de 999 quadrillions d’années";
    for (const [p, s, pl] of grandesUnites) {
      if (logAnnees < p - 1) continue;
      const arrondi = Number((10 ** (logAnnees - p)).toFixed(1));
      if (arrondi >= 1) return `${formatNombre.format(arrondi)} ${arrondi === 1 ? s : pl} d’années`;
    }
    const unites = [[SECONDES_PAR_AN, "an", "ans"], [86400, "jour", "jours"], [3600, "heure", "heures"], [60, "minute", "minutes"], [1, "seconde", "secondes"]];
    for (const [sec, s, pl] of unites) {
      if (logSecondes >= Math.log10(sec)) {
        const v = 10 ** (logSecondes - Math.log10(sec));
        return `${formatNombre.format(v)} ${v < 2 ? s : pl}`;
      }
    }
  }

  const libelles = { minuscules: "Minuscules · a–z", majuscules: "Majuscules · A–Z", chiffres: "Chiffres · 0–9", symboles: "Symboles / espaces · ! ?" };

  function actualiser() {
    const a = analyser(saisie.value);
    const nb = a.familles.filter(Boolean).length;
    element("longueur").textContent = `${a.longueur} caractère${a.longueur > 1 ? "s" : ""} / 128`;
    element("familles").textContent = `${nb} / 4 familles`;
    ["minuscules", "majuscules", "chiffres", "symboles"].forEach((id, i) => {
      const b = element(id); const p = a.familles[i];
      b.classList.toggle("presente", p);
      b.textContent = (p ? "✓ " : "○ ") + libelles[id];
    });
    const logSecondes = a.logPossibilites - Math.log10(2) - Math.log10(ESSAIS_PAR_SECONDE);
    let niveau = -1;
    if (a.longueur > 0) {
      if (logSecondes < 0) niveau = 0;
      else if (logSecondes < 3) niveau = 1;
      else if (logSecondes < Math.log10(86400)) niveau = 2;
      else if (logSecondes < Math.log10(SECONDES_PAR_AN) + 2) niveau = 3;
      else niveau = 4;
    }
    element("resultat").style.setProperty("--niveau", niveau < 0 ? "#647580" : couleurs[niveau]);
    element("niveau").textContent = niveau < 0 ? "Prêt pour le test ?" : niveaux[niveau];
    element("duree").textContent = a.longueur ? formaterDuree(logSecondes) : "— seconde";
    labo.querySelectorAll(".mdp-jauge span").forEach((b, i) => b.classList.toggle("active", i <= niveau));
    element("titre-bouclier").textContent = niveau < 0 ? "Bouclier en attente d’un test" : "Bouclier : niveau " + niveaux[niveau];
    element("fissure").setAttribute("visibility", niveau === 0 ? "visible" : "hidden");
    element("etoile").setAttribute("visibility", niveau === 4 ? "visible" : "hidden");
    const expressions = ["M54 98Q70 76 86 98", "M54 94Q70 82 86 94", "M54 89h32", "M54 84Q70 101 86 84", "M50 81Q70 110 90 81"];
    element("bouche").setAttribute("d", niveau < 0 ? "M54 89h32" : expressions[niveau]);
    let conseil;
    if (!a.longueur) conseil = "Commence par inventer un mot de passe. Observe ensuite ce qui change quand tu l’allonges.";
    else if (a.alertes.length) conseil = a.alertes.join(" ") + " Essaie une idée moins prévisible.";
    else if (a.longueur < 12) conseil = "Essaie de l’allonger, puis compare le temps obtenu.";
    else conseil = "La longueur aide ! Ce résultat suppose un choix imprévisible : une phrase connue peut être devinée bien plus vite.";
    element("conseil").textContent = conseil;
  }

  saisie.addEventListener("input", actualiser);
  element("visibilite").addEventListener("click", () => {
    const afficher = saisie.type === "password";
    saisie.type = afficher ? "text" : "password";
    element("visibilite").textContent = afficher ? "Masquer" : "Afficher";
    element("visibilite").setAttribute("aria-pressed", String(afficher));
  });
  labo.querySelectorAll("[data-exemple]").forEach(b => b.addEventListener("click", () => { saisie.value = b.dataset.exemple; actualiser(); saisie.focus(); }));
  element("reinitialiser").addEventListener("click", () => {
    saisie.value = ""; saisie.type = "password";
    element("visibilite").textContent = "Afficher"; element("visibilite").setAttribute("aria-pressed", "false");
    actualiser(); saisie.focus();
  });
  actualiser();
})();
