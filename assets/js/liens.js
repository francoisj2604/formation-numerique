/* Liens utiles – pour ajouter un lien, copie une ligne { ... }, et modifie-la.
   name : nom du site · description : courte phrase · categories : thématiques · url : adresse complète */
/* Adresse CSV de la feuille Google publiée sur le web
   (Google Sheets > Fichier > Partager > Publier sur le web > la feuille des liens > « Valeurs séparées par des virgules (.csv) »).
   La première ligne de la feuille doit contenir les titres : Nom, Description, Thématiques, URL (dans n'importe quel ordre).
   Plusieurs thématiques dans une case : séparées par des virgules. Laisse "" pour n'utiliser que la liste ci-dessous. */
window.LIENS_CSV = "https://docs.google.com/spreadsheets/d/e/2PACX-1vQubME4fxCfSeciTtqMtbWJe8Avs1agWp9h5wZ5h0BjJN_kMJLzqwuNGef78fDTQcALJ3aE5Ynr_QqR/pub?output=csv";

/* Liste de secours : affichée si la feuille est vide ou injoignable. */
window.LIENS = [
  { name: "École en Ligne", description: "Portail École en Ligne de l’Athénée Royal de Nivelles pour le suivi scolaire.", categories: ["Athénée Royal de Nivelles"], url: "https://arnivelles.ecoleenligne.be" },
  { name: "Athénée Royal de Nivelles", description: "Site de l’établissement : offre d’enseignement, projets, actualités et contacts.", categories: ["Athénée Royal de Nivelles"], url: "https://www.arnivelles.be" },
  { name: "Microsoft Outlook", description: "Messagerie Microsoft pour consulter ses courriels et gérer son calendrier en ligne.", categories: ["Communication"], url: "https://outlook.office.com" },
  { name: "Microsoft OneDrive", description: "Service Microsoft de stockage, de synchronisation et de partage de fichiers en ligne.", categories: ["Stockage en ligne"], url: "https://onedrive.live.com" },
  { name: "Canva", description: "Outil de création en ligne pour réaliser des présentations, affiches et autres visuels.", categories: ["Création graphique"], url: "https://www.canva.com" },
  { name: "Wikipédia", description: "Encyclopédie collaborative en français.", categories: ["Recherche documentaire"], url: "https://fr.wikipedia.org" },
  { name: "Je décide", description: "Ressources pour aider les jeunes, les parents et les enseignants à protéger la vie privée.", categories: ["Citoyenneté numérique"], url: "https://jedecide.be" },
  { name: "Vikidia", description: "Encyclopédie collaborative destinée notamment aux 8–13 ans.", categories: ["Recherche documentaire"], url: "https://fr.vikidia.org" },
  { name: "La Digitale", description: "Ensemble d’outils numériques libres conçus pour les usages pédagogiques.", categories: ["Outils pédagogiques", "Logiciels libres"], url: "https://ladigitale.dev" },
  { name: "Pexels", description: "Banque de photos et de vidéos gratuites pour illustrer des projets.", categories: ["Banque d’images & Vidéos"], url: "https://www.pexels.com" },
  { name: "Unsplash", description: "Banque de photos et d’illustrations avec des contenus gratuits et payants.", categories: ["Banque d’images & Vidéos"], url: "https://unsplash.com" },
  { name: "Tinkercad", description: "Application de conception 3D, de circuits électroniques et de programmation.", categories: ["Modélisation 3D", "Programmation"], url: "https://www.tinkercad.com" },
  { name: "Compar IA", description: "Plateforme qui permet de comparer les résultats de plusieurs IA.", categories: ["IA"], url: "https://arene.comparia.beta.gouv.fr" },
  { name: "Goodnotes", description: "Plateforme de prise de notes - Version en ligne.", categories: ["Bureautique"], url: "https://web.goodnotes.com/" },
  { name: "Escape-Fake", description: "Jeu interactif sur le thème des fake news.", categories: ["Fake news"], url: "https://jeu.escape-fake.fr" },
  { name: "Padlet", description: "Outil de tableaux collaboratifs pour organiser et partager des idées et des ressources.", categories: ["Partage"], url: "padlet.com" },
  { name: "Framasoft", description: "Services libres pour collaborer en ligne et remplacer les grandes plateformes du web.", categories: ["Outils pédagogiques", "Logiciels libres"], url: "https://degooglisons-internet.org/fr/" },
  { name: "ImgFlip", description: "Outil en ligne pour créer et partager des mèmes et des GIF animés.", categories: ["Création graphique"], url: "https://imgflip.com" },
  { name: "LearningApps", description: "Plateforme pour créer et utiliser des exercices pédagogiques interactifs et multimédias.", categories: ["Outils pédagogiques", "Logiciels libres"], url: "https://learningapps.org/" },
  { name: "Ecosia", description: "Moteur de recherche qui finance des projets environnementaux.", categories: ["Moteur de recherche"], url: "https://www.ecosia.org" },
  { name: "Bien-être numérique ARN", description: "Ressources pour aider les jeunes et les parents à mieux gérer les écrans.", categories: ["Citoyenneté numérique"], url: "https://www.arnivelles.be/bien-etre-numerique" },
  { name: "MakeCode", description: "Éditeur de programmation pour micro:bit : blocs, JavaScript, simulateur intégré.", categories: ["Programmation"], url: "https://makecode.microbit.org" },
  { name: "Scratch", description: "Outil de programmation par blocs pour créer : jeux, animations, histoires interactives.", categories: ["Programmation"], url: "https://scratch.mit.edu" },
  { name: "Quick Draw", description: "Jeu de dessin où une intelligence artificielle tente de reconnaître vos croquis en 20 secondes.", categories: ["IA"], url: "https://quickdraw.withgoogle.com" },
  { name: "Guide d'utilisation iPad - Apple", description: "Guide officiel Apple pour découvrir les fonctionnalités, les apps et les réglages de l’iPad.", categories: ["Aide numérique"], url: "https://support.apple.com/fr-be/guide/ipad/welcome/ipados" },
  { name: "MakeBead", description: "Outil pour transformer des images en modèles de perles à repasser prêts à imprimer.", categories: ["Création graphique"], url: "https://makebead.com/fr/" },
  { name: "La Sonothèque", description: "Banque de sons libres de droit pour bruitages, amabiances, ...", categories: ["Banque de sons"], url: "https://lasonotheque.org" },
  { name: "Pix", description: "Plateforme d'évaluation des compétences numériques.", categories: ["Evaluation des compétences"], url: "https://pix.org/fr/" },
  { name: "Have I been pwned ?", description: "Vérifie si ton adresse e-mail ou ton mot de passe figure dans une fuite de données.", categories: ["Sécurité"], url: "https://haveibeenpwned.com" },
  { name: "Repère le faux", description: "Cinq enquêtes courtes pour apprendre à repérer les pièges en ligne. Sans compte.", categories: ["Fake news"], url: "https://apprendre.zikof.com/repere-le-faux/" },
  { name: "SeriousGame.ch", description: "Des jeux sur les médias et l’information, classés par âge.", categories: ["Fake news", "Citoyenneté numérique"], url: "https://seriousgame.ch/games" },
  { name: "Datak", description: "Jeu : aide un maire à protéger les données des habitants.", categories: ["Citoyenneté numérique", "Sécurité"], url: "https://datak.ch/" },
  { name: "Trace Hunter", description: "Vis une journée numérique et découvre le profil créé avec tes traces.", categories: ["Citoyenneté numérique", "Sécurité"], url: "https://apprendre.zikof.com/trace-hunter/" },
  { name: "FantomApp", description: "L’application de la CNIL pour protéger ses comptes sur les réseaux sociaux.", categories: ["Sécurité", "Citoyenneté numérique"], url: "https://cnil.fr/fr/fantomapp-lapplication-de-la-cnil-pour-se-proteger-sur-les-reseaux-sociaux" },
  { name: "Algoréa", description: "Une aventure pour apprendre à programmer, avec des blocs ou en Python.", categories: ["Programmation"], url: "https://parcours.algorea.org/fr/a/algorea-adventure;a=0/task/editor" },
  { name: "OctoStudio", description: "Application gratuite de l’équipe de Scratch pour créer animations et jeux avec des blocs. Site en partie en anglais.", categories: ["Programmation"], url: "https://octostudio.org/fr/" },
  { name: "Vittascience", description: "Éditeur de blocs en français, compatible avec la micro:bit.", categories: ["Programmation"], url: "https://fr.vittascience.com/code?levels=college" },
  { name: "L’Odyssée de l’Intelligence", description: "Un jeu sur l’histoire de l’IA, en groupe ou en famille (30 à 45 minutes).", categories: ["IA"], url: "https://ia-odysseeenfamille-6972d5.forge.apps.education.fr/" }
];
