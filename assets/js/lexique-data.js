/* Lexique numérique S1 – données de la page « Mon lexique ».
   Sources : référentiel FMTTN (S1 + rappels du primaire), annexe 2026-2027 (IA) et les documents d'accompagnement WBE.

   Pour ajouter un mot : copie une ligne de MOTS et modifie-la.
   m : le mot · d : la définition · ex : un exemple (facultatif)
   th : le thème (voir THEMES), qui donne l'unité · s : ancien repère interne, plus affiché
   o : origine (facultatif) : "p" = déjà vu en primaire, à revoir · "n" = nouveauté 2026-2027 (annexe IA)
   p : page du site à ouvrir (facultatif) · v : autres façons de l'écrire (pour la recherche) */

/* Les 5 unités du cours (champs du référentiel FMTTN, volet numérique) */
window.LX_CATEGORIES = {
  info: 'U1 · Informations et données',
  comm: 'U2 · Communication et collaboration',
  crea: 'U3 · Création de contenus',
  secu: 'U4 · Sécurité',
  ia: 'U5 · Intelligence artificielle'
};
/* La page de chaque unité */
window.LX_UNITES = { info: 'u1-informations-et-donnees', comm: 'u2-communication-et-collaboration', crea: 'u3-creation-de-contenus', secu: 'u4-securite', ia: 'u5-intelligence-artificielle' };

/* Les thèmes : chaque thème appartient à une catégorie */
window.LX_THEMES = {
  donnees:    { t: 'Les données',                 cat: 'info' },
  materiel:   { t: 'Le matériel (hardware)',      cat: 'info' },
  logiciels:  { t: 'Logiciels et fichiers',       cat: 'info' },
  reseau:     { t: 'Réseau et Internet',          cat: 'info' },
  recherche:  { t: 'Rechercher et s’informer',    cat: 'secu' },
  medias:     { t: 'Info ou intox ?',             cat: 'secu' },
  courriel:   { t: 'Courriel et messagerie',      cat: 'comm' },
  droits:     { t: 'Droits et éthique',           cat: 'comm' },
  texte:      { t: 'Textes et tableaux',         cat: 'crea' },
  multimedia: { t: 'Image, vidéo et animation',   cat: 'crea' },
  prog:       { t: 'Algorithmes et programmation', cat: 'crea' },
  identite:   { t: 'Identité numérique et vie privée', cat: 'secu' },
  securite:   { t: 'Se protéger en ligne',        cat: 'secu' },
  ecologie:   { t: 'Numérique et écologie',       cat: 'secu' },
  bienetre:   { t: 'Bien-être numérique',         cat: 'secu' },
  ia:         { t: 'L’intelligence artificielle', cat: 'ia' }
};

/* Ancien découpage (plus affiché, gardé pour les anciens liens ?s=) */
window.LX_SEQUENCES = {
  1: { t: 'Données et algorithmes', h: 's1-donnees-et-algorithmes' },
  2: { t: 'Info-Intox 3.0', h: 's2-info-intox-3-0' },
  3: { t: 'Stop Motion', h: 's3-stop-motion' },
  4: { t: 'Robotique et algorithme', h: 's4-robotique-et-algorithme' },
  5: { t: 'Bureautique essentielle', h: 's5-maitriser-la-bureautique-essentielle' },
  6: { t: 'Citoyenneté numérique', h: 's6-citoyennete-numerique' }
};

/* Les grands concepts de l'année : chacun regroupe des thèmes et cite ses mots-clés essentiels */
window.LX_CONCEPTS = [
  { id: 'donnee-ia', ic: 'brain', t: 'De la donnée à la décision de l’IA',
    d: 'Un ordinateur ne « pense » pas : il traite des données en suivant des algorithmes. Une IA apprend à partir d’exemples… et peut se tromper.',
    th: ['donnees', 'ia'], s: [1, 2], cles: ['Donnée', 'Algorithme', 'IA générative', 'Prompt', 'Biais', 'Hallucination'] },
  { id: 'programmer', ic: 'branch', t: 'Penser comme un programmeur',
    d: 'Décomposer un problème, l’écrire en étapes (logigramme), le traduire en programme, puis le tester et le corriger.',
    th: ['prog'], s: [1, 4], cles: ['Logigramme', 'Boucle', 'Condition', 'Variable', 'Débogage'] },
  { id: 'verifier', ic: 'search', t: 'Chercher et vérifier l’information',
    d: 'Choisir de bons mots-clés, identifier la source et l’auteur, croiser les sources avant de croire ou de partager.',
    th: ['recherche', 'medias'], s: [2], cles: ['Source', 'Fiabilité', 'Mésinformation', 'Désinformation', 'Deepfake', 'Fact-checking'] },
  { id: 'creer', ic: 'clapper', t: 'Créer des contenus numériques',
    d: 'Mettre en page un document, réaliser une animation, choisir le bon outil et exporter dans le bon format.',
    th: ['texte', 'multimedia'], s: [3, 5], cles: ['Storyboard', 'Montage', 'Marge', 'En-tête', 'Pied de page'] },
  { id: 'communiquer', ic: 'mail', t: 'Communiquer et collaborer',
    d: 'Choisir l’outil adapté à la personne et à la situation, écrire un e-mail correct et respecter la nétiquette.',
    th: ['courriel'], s: [5], cles: ['Destinataire', 'Objet', 'Pièce jointe', 'Cc', 'Cci', 'Nétiquette'] },
  { id: 'fichiers', ic: 'hdd', t: 'Comprendre et organiser son matériel',
    d: 'Distinguer le matériel des logiciels, savoir où sont stockés ses fichiers et les ranger pour les retrouver.',
    th: ['materiel', 'logiciels', 'reseau'], s: [1, 5], cles: ['Hardware', 'Software', 'Mémoire vive', 'Extension', 'Cloud', 'Ko, Mo, Go, To'] },
  { id: 'droits', ic: 'user', t: 'Respecter les droits et protéger son identité',
    d: 'Mes traces construisent mon identité numérique. J’ai des droits sur mes données et mon image, et je respecte ceux des autres.',
    th: ['droits', 'identite'], s: [3, 6], cles: ['Identité numérique', 'Trace numérique', 'Donnée personnelle', 'Droit d’auteur', 'Droit à l’image', 'Droit à l’oubli'] },
  { id: 'proteger', ic: 'lock', t: 'Se protéger et garder l’équilibre',
    d: 'Reconnaître les dangers (hameçonnage, cyberharcèlement…), savoir signaler et bloquer, et garder le contrôle de son temps d’écran.',
    th: ['securite', 'bienetre'], s: [5, 6], cles: ['Hameçonnage', 'Cyberharcèlement', 'Signalement', 'HTTPS', 'Droit à la déconnexion'] }
];

/* Les grands concepts de chaque unité (page « Les grands concepts de l’année ») */
window.LX_ESSENTIELS = {"info": ["Donnée", "Hardware", "Software", "Mémoire vive", "Octet", "Fichier", "Arborescence", "Format", "Exporter", "Cloud", "Internet", "Adresse IP"], "comm": ["E-mail", "Objet", "Pièce jointe", "Cci", "Messagerie instantanée", "Nétiquette", "Droit d’auteur", "Droit à l’image", "Liberté d’expression", "Licence Creative Commons"], "crea": ["Algorithme", "Logigramme", "Boucle", "Condition", "Variable", "Bug", "Storyboard", "Stop motion", "Traitement de texte", "Tableur", "Formule", "Diapositive"], "secu": ["HTTPS", "Identité numérique", "Donnée personnelle", "Cookie", "Mot de passe", "Authentification", "Hameçonnage", "Cyberharcèlement", "Temps d’écran", "Signalétique PEGI", "Désinformation", "Fact-checking", "Impact écologique"], "ia": ["IA (intelligence artificielle)", "IA générative", "Machine Learning", "Données d’entrainement", "Prompt", "Biais", "Hallucination", "Usage transparent de l’IA"]};

/* Mots essentiels : ceux que citent les attendus de 1re secondaire (référentiel FMTTN, volet numérique, et annexe 2026-2027).
   Filtre « Mots essentiels » du lexique. Écrire le mot exactement comme dans LX_MOTS. */
window.LX_REFERENTIEL = [
  "Donnée", "Hardware", "Software", "Mémoire vive", "Mémoire morte", "Stockage interne", "Stockage externe", "Périphérique", "Extension", "Favori", "Plateforme", "Fichier", "Format", "Logiciel", "Application", "Système d’exploitation", "Exporter", "Connexion", "Routeur", "Réseau", "Adresse IP", "Serveur", "Web", "Internet", "Octet", "Ko, Mo, Go, To",
  "Réseau socionumérique", "E-mail", "Expéditeur", "Destinataire", "Objet", "Pièce jointe", "Corps du message", "Boîte de réception", "Boîte d’envoi", "Message lu / non lu", "Brouillon", "Dossier", "Courrier indésirable", "Spam", "Cc", "Cci", "Répondre", "Répondre à tous", "Transférer", "Messagerie instantanée", "Conversation de groupe", "Émoticône", "Nétiquette", "Téléverser", "Droit à la vie privée", "Droit à l’oubli", "Droit de retrait", "Liberté d’expression", "Censure", "Modération", "Licence open source", "Droit d’auteur", "Droit à l’image", "Confidentialité", "Anonymat",
  "Traitement de texte", "Marge", "En-tête", "Pied de page", "Liste à puces", "Note de bas de page", "Saut de page", "Alignement", "Page de garde", "Lien hypertexte", "Modèle", "Tutoriel", "Algorithme", "Logigramme", "Programme", "Langage de programmation", "Condition", "Boucle", "Variable", "Test", "Débogage", "Optimisation", "Impact écologique du numérique", "Fake news", "Mésinformation", "Désinformation",
  "Profil", "Signalétique PEGI", "HTTPS", "Signalement", "Blocage", "Identité numérique", "Trace numérique", "Donnée personnelle", "Collecte active", "Collecte passive", "Métadonnée", "Cookie", "Géolocalisation", "Cyberattaque", "Cyberharcèlement", "Cybermanipulation", "Cyberdépendance", "Bien-être numérique", "Captation de l’attention", "Droit à la déconnexion",
  "IA (intelligence artificielle)", "IA générative", "Machine Learning", "Données d’entrainement", "Prompt", "Biais", "Hallucination", "Stéréotype", "Usage transparent de l’IA"
];

window.LX_MOTS = [
  /* ---------- Les données ---------- */
  { m: 'Donnée', th: 'donnees', s: [1, 6], d: 'Information enregistrée sous forme numérique : un nombre, un texte, une image, un son…', ex: 'Ta date de naissance, une photo, un score de jeu.' },
  { m: 'Donnée brute', th: 'donnees', s: [1], d: 'Donnée récoltée telle quelle, pas encore triée ni analysée.', ex: 'La liste de toutes les températures mesurées pendant un mois.' },
  { m: 'Traitement', th: 'donnees', s: [1], d: 'Ce que l’ordinateur fait avec les données : trier, calculer, comparer, classer…', ex: 'Calculer la température moyenne du mois.' },
  { m: 'Sortie', th: 'donnees', s: [1], d: 'Résultat produit après le traitement des données.', ex: 'Le graphique ou la réponse affichée à l’écran.' },

  /* ---------- Intelligence artificielle ---------- */
  { m: 'IA (intelligence artificielle)', th: 'ia', p: 'comment-apprend-une-ia', s: [1, 2, 4], v: 'intelligence artificielle', d: 'Programmes informatiques capables d’imiter certaines capacités humaines : reconnaître, prédire, décider…', ex: 'Le déverrouillage d’un téléphone par reconnaissance du visage.' },
  { m: 'IA générative', th: 'ia', p: 'comment-apprend-une-ia', s: [1, 2, 3], o: 'n', d: 'IA qui crée de nouveaux contenus (texte, image, son, vidéo) à partir d’une demande.', ex: 'ChatGPT, Copilot, un générateur d’images.' },
  { m: 'Machine Learning', th: 'ia', p: 'comment-apprend-une-ia', s: [1], o: 'n', v: 'apprentissage automatique', d: 'Apprentissage automatique : la machine apprend à partir de très nombreux exemples, au lieu de suivre des règles écrites une à une.', ex: 'Lui montrer des milliers de photos de chats pour qu’elle reconnaisse un chat.' },
  { m: 'Données d’entrainement', th: 'ia', p: 'comment-apprend-une-ia', s: [1], o: 'n', v: 'entraînement', d: 'Les exemples utilisés pour « apprendre » à une IA. Ils peuvent contenir des erreurs, des stéréotypes ou des œuvres protégées.', ex: 'Des millions de textes et d’images récupérés sur Internet.' },
  { m: 'Prompt', th: 'ia', p: 'ecrire-un-bon-prompt', s: [1, 2, 3], o: 'n', v: 'requête', d: 'Consigne (requête) écrite que l’on donne à une IA générative. Plus elle est précise, meilleure est la réponse.', ex: '« Explique la photosynthèse en 3 phrases à un élève de 12 ans. »' },
  { m: 'Biais', th: 'ia', p: 'limites-de-lia', s: [1, 2], o: 'n', d: 'Déséquilibre dans les réponses d’une IA, souvent hérité des données qui ont servi à l’entrainer.', ex: 'Une IA de recrutement qui favorise toujours les mêmes profils.' },
  { m: 'Hallucination', th: 'ia', p: 'limites-de-lia', s: [1, 2], o: 'n', d: 'Réponse inventée par une IA, mais présentée comme si elle était vraie.', ex: 'Une IA qui cite un livre qui n’existe pas.' },
  { m: 'Stéréotype', th: 'ia', p: 'limites-de-lia', s: [1, 2], o: 'n', d: 'Idée toute faite et simplifiée sur un groupe de personnes, qu’une IA peut reproduire.', ex: 'Une IA qui dessine toujours un médecin sous les traits d’un homme.' },
  { m: 'Usage transparent de l’IA', th: 'ia', p: 'limites-de-lia', s: [1, 2, 3], o: 'n', v: 'transparence', d: 'Indiquer clairement qu’un texte, une image ou un son a été créé ou aidé par une IA.', ex: 'La mention « Image générée par IA » sous une illustration.' },
  { m: 'Deep Learning', th: 'ia', s: [1], o: 'n', p: 'comment-apprend-une-ia', v: 'apprentissage profond réseau de neurones', d: 'Apprentissage profond : partie du machine learning qui utilise des réseaux de neurones artificiels à plusieurs couches.', ex: 'Face ID reconnaît ton visage grâce au deep learning.' },
  { m: 'Token', th: 'ia', s: [1], o: 'n', p: 'comment-apprend-une-ia', v: 'jeton', d: 'Petit morceau de texte (mot, bout de mot, ponctuation) qu’une IA générative traite un par un.', ex: '« ordinateur » peut être découpé en plusieurs tokens.' },
  { m: 'Modèle (IA)', th: 'ia', s: [1], o: 'n', p: 'comment-apprend-une-ia', v: 'modèle', d: 'Résultat de l’entraînement d’une IA : un ensemble de nombres qui lui permet de faire des prédictions.', ex: 'Le modèle a appris à reconnaître les chats.' },
  { m: 'Méthode ACTIF', th: 'ia', s: [1], o: 'n', p: 'ecrire-un-bon-prompt', v: 'action contexte tonalité identité format', d: 'Les 5 ingrédients d’un bon prompt : Action, Contexte, Tonalité, Identité, Format.', ex: '« Tu es un prof de sciences (I). Explique (A)… »' },

  /* ---------- Algorithmes et programmation ---------- */
  { m: 'Algorithme', th: 'prog', s: [1, 4], o: 'p', d: 'Suite finie d’instructions qui permet de réaliser une tâche.', ex: 'Une recette de cuisine est un algorithme.' },
  { m: 'Logigramme', th: 'prog', s: [1, 4], o: 'p', d: 'Schéma fait de formes et de flèches qui représente un algorithme, étape par étape.', ex: 'Un losange pour une question (oui / non), un rectangle pour une action.' },
  { m: 'Programme', th: 'prog', s: [4], o: 'p', d: 'Suite d’instructions écrite dans un langage que l’ordinateur peut exécuter.', ex: 'Le programme qui fait avancer le robot.' },
  { m: 'Langage de programmation', th: 'prog', s: [4], o: 'p', d: 'Langage que l’ordinateur comprend, avec des blocs ou du texte.', ex: 'Scratch, MakeCode (blocs), Python (texte).' },
  { m: 'Instruction', th: 'prog', s: [4], d: 'Un ordre simple donné à la machine.', ex: '« Avancer de 10 pas. »' },
  { m: 'Séquence d’instructions', th: 'prog', s: [4], d: 'Instructions exécutées l’une après l’autre, dans l’ordre.', ex: 'Avancer, tourner à droite, avancer.' },
  { m: 'Boucle', th: 'prog', s: [1, 4], o: 'p', d: 'Partie d’un programme qui se répète un certain nombre de fois ou tant qu’une condition est vraie.', ex: '« Répéter 4 fois : avancer, tourner. » → un carré.' },
  { m: 'Condition', th: 'prog', s: [1, 4], o: 'p', d: 'Test qui permet au programme de choisir quoi faire : si… alors… sinon…', ex: '« Si obstacle, alors tourner, sinon avancer. »' },
  { m: 'Variable', th: 'prog', s: [1, 4], d: 'Une « boîte » qui porte un nom et garde une valeur qui peut changer pendant le programme.', ex: 'La variable « score » augmente de 1 à chaque point.' },
  { m: 'Capteur', th: 'prog', s: [4], d: 'Composant qui mesure quelque chose (lumière, distance, son, température…) et envoie l’information au programme.', ex: 'Le capteur de lumière du micro:bit.' },
  { m: 'Test', th: 'prog', s: [4], d: 'Exécuter le programme pour vérifier qu’il fait bien ce qui est prévu.', ex: 'Lancer le robot sur le parcours pour voir s’il arrive au bout.' },
  { m: 'Bug', th: 'prog', s: [4], d: 'Erreur dans un programme, qui l’empêche de fonctionner comme prévu.', ex: 'Le robot tourne à gauche au lieu de tourner à droite.' },
  { m: 'Débogage', th: 'prog', s: [4], v: 'déboguer', d: 'Chercher et corriger les erreurs (bugs) d’un programme.', ex: 'Repérer le bloc mal réglé et le corriger.' },
  { m: 'Optimisation', th: 'prog', s: [4], v: 'optimiser', d: 'Améliorer un programme pour qu’il soit plus court, plus clair ou plus rapide.', ex: 'Remplacer 4 fois le même bloc par une boucle.' },

  /* ---------- Matériel ---------- */
  { m: 'Hardware', th: 'materiel', s: [1, 5], v: 'matériel', d: 'Le matériel : les composants physiques d’un appareil informatique, ceux qu’on peut toucher.', ex: 'L’écran, le processeur, le clavier.', p: 'architecture-de-lordinateur' },
  { m: 'Software', th: 'materiel', s: [1, 5], d: 'Mot anglais pour « logiciel » : les programmes, ce qu’on ne peut pas toucher.', ex: 'iPadOS, Goodnotes, Safari.', p: 'architecture-de-lordinateur' },
  { m: 'Périphérique', th: 'materiel', s: [1, 4, 5], d: 'Appareil branché à l’ordinateur pour y faire entrer ou sortir des informations.', ex: 'Clavier, souris, imprimante, casque.', p: 'architecture-de-lordinateur' },
  { m: 'Mémoire vive', th: 'materiel', s: [1, 5], v: 'RAM', d: 'Mémoire temporaire (RAM) où l’appareil garde ce qu’il est en train d’utiliser. Elle s’efface quand on éteint.', ex: 'Les applications ouvertes en ce moment.', p: 'architecture-de-lordinateur' },
  { m: 'Mémoire morte', th: 'materiel', s: [1, 5], v: 'ROM', d: 'Mémoire (ROM) qui garde ses informations même quand l’appareil est éteint. Elle contient les instructions de démarrage.', ex: 'Ce qui permet à l’iPad de s’allumer.', p: 'architecture-de-lordinateur' },
  { m: 'Stockage interne', th: 'materiel', s: [1, 5], d: 'Espace de stockage qui se trouve à l’intérieur de l’appareil.', ex: 'Les 32, 64 ou 128 Go de ton iPad.', p: 'tailles-de-fichiers' },
  { m: 'Stockage externe', th: 'materiel', s: [1, 5], d: 'Support de stockage séparé de l’appareil.', ex: 'Une clé USB, un disque dur externe.', p: 'tailles-de-fichiers' },
  { m: 'Disque dur', th: 'materiel', s: [1, 5], o: 'p', d: 'Support de stockage qui garde les fichiers, même appareil éteint.', ex: 'Le disque dur d’un ordinateur ou un disque externe.', p: 'tailles-de-fichiers' },
  { m: 'Stockage local', th: 'materiel', s: [5], d: 'Fichiers enregistrés sur l’appareil lui-même (et seulement là).', ex: 'Une photo enregistrée « Sur mon iPad ».', p: 'gerer-mes-fichiers' },
  { m: 'Cloud', th: 'materiel', s: [1, 5], o: 'p', v: 'nuage', d: 'Ensemble de serveurs distants, sur Internet, qui stockent tes fichiers et tes applications.', ex: 'OneDrive, iCloud.', p: 'gerer-mes-fichiers' },
  { m: 'Bit', th: 'materiel', s: [1, 5], p: 'tailles-de-fichiers', d: 'La plus petite information d’un ordinateur : elle vaut 0 ou 1. Un octet contient 8 bits.', ex: 'La lettre A s’écrit 01000001 : 8 bits, donc 1 octet.' },
  { m: 'Binaire', th: 'materiel', s: [1], p: 'tailles-de-fichiers', d: 'Façon d’écrire les informations avec seulement deux chiffres : 0 et 1.', ex: '65 s’écrit 01000001 en binaire.' },
  { m: 'Octet', th: 'materiel', s: [1, 5], o: 'n', p: 'tailles-de-fichiers', v: 'byte', d: 'Unité qui mesure la taille d’un fichier ou d’un espace de stockage.', ex: 'Une lettre de texte ≈ 1 octet.' },
  { m: 'Ko, Mo, Go, To', th: 'materiel', s: [1, 5], o: 'n', p: 'tailles-de-fichiers', v: 'kilooctet mégaoctet gigaoctet téraoctet', d: 'Multiples de l’octet. Chacun vaut environ 1 000 fois le précédent : Ko < Mo < Go < To.', ex: 'Une photo ≈ 3 Mo ; un iPad : de 32 à 128 Go ; un gros disque ≈ 1 To.' },
  { m: 'Port', th: 'materiel', s: [1], v: 'prise connecteur', d: 'La prise d’un appareil dans laquelle on branche un câble ou un accessoire.', ex: 'Les ports USB d’un ordinateur ; le port de charge de l’iPad.', p: 'architecture-de-lordinateur#connecteurs' },
  { m: 'Câble', th: 'materiel', s: [1], v: 'fiche cordon', d: 'Fil qui relie deux appareils pour transporter du courant, des données, de l’image ou du son. Il se termine par des fiches.', ex: 'Le câble de charge de l’iPad ; un câble HDMI.', p: 'architecture-de-lordinateur#connecteurs' },
  { m: 'Détrompeur', th: 'materiel', s: [1], d: 'Forme d’une prise ou d’une fiche qui empêche de brancher un câble dans le mauvais port ou dans le mauvais sens.', ex: 'Le coin coupé d’une prise HDMI.', p: 'architecture-de-lordinateur#connecteurs' },
  { m: 'Alimentation', th: 'materiel', s: [1], v: 'bloc d’alimentation chargeur câble secteur', d: 'Le bloc qui transforme le courant de la prise murale et le distribue aux composants de l’ordinateur.', ex: 'Le bloc d’alimentation d’un PC fixe ; le chargeur d’un portable.', p: 'architecture-de-lordinateur#connecteurs' },
  { m: 'USB', th: 'materiel', s: [1], v: 'USB-A USB-B micro-USB clé USB', d: 'La prise la plus courante pour brancher des appareils et des clés. Il existe plusieurs formes : USB-A, USB-B, micro-USB et USB-C.', ex: 'Brancher une souris ou une clé USB (USB-A), une imprimante (USB-B).', p: 'architecture-de-lordinateur#connecteurs' },
  { m: 'USB-C', th: 'materiel', s: [1], v: 'Thunderbolt', d: 'Petite prise ovale et réversible qui sert à charger, transférer des données et même afficher une image.', ex: 'Charger un iPad récent ou un ordinateur portable.', p: 'architecture-de-lordinateur#connecteurs' },
  { m: 'Lightning', th: 'materiel', s: [1], d: 'Ancienne prise d’Apple, plate et réversible, remplacée par l’USB-C depuis 2023.', ex: 'Charger un iPad ou un iPhone d’avant 2023.', p: 'architecture-de-lordinateur#connecteurs' },
  { m: 'HDMI', th: 'materiel', s: [1], d: 'Prise qui transporte l’image et le son vers un écran, une télévision ou un projecteur.', ex: 'Afficher l’écran de l’ordinateur sur la télévision.', p: 'architecture-de-lordinateur#connecteurs' },
  { m: 'DisplayPort', th: 'materiel', s: [1], d: 'Prise vidéo surtout utilisée pour les écrans d’ordinateur. Elle a un seul coin coupé.', ex: 'Relier un PC à un écran.', p: 'architecture-de-lordinateur#connecteurs' },
  { m: 'VGA', th: 'materiel', s: [1], v: 'DVI', d: 'Ancienne prise vidéo bleue à 15 trous et 2 vis. Elle ne transporte pas le son.', ex: 'Brancher un vieux projecteur de classe.', p: 'architecture-de-lordinateur#connecteurs' },
  { m: 'Jack', th: 'materiel', s: [1], v: 'prise casque audio 3,5 mm', d: 'Prise ronde de 3,5 mm pour le son : casque, écouteurs, haut-parleurs ou micro.', ex: 'Sur un PC : vert = casque, rose = micro.', p: 'architecture-de-lordinateur#connecteurs' },
  { m: 'SATA', th: 'materiel', s: [1], d: 'Connecteur en forme de L, à l’intérieur de l’ordinateur, qui relie un disque dur ou un SSD à la carte mère et à l’alimentation.', ex: 'Le câble plat rouge du disque dur.', p: 'architecture-de-lordinateur#connecteurs' },
  { m: 'RJ45', th: 'reseau', s: [1], v: 'Ethernet câble réseau', d: 'Prise presque carrée, avec un clip, pour relier un appareil au réseau par un câble (Ethernet).', ex: 'Brancher l’ordinateur sur la box Internet ou la prise réseau de l’école.', p: 'architecture-de-lordinateur#connecteurs' },

  /* ---------- Logiciels et fichiers ---------- */
  { m: 'Logiciel', th: 'logiciels', s: [3, 5], o: 'p', d: 'Ensemble de programmes qui permettent à un appareil de fonctionner ou de réaliser une tâche.', ex: 'Word, Safari, Keynote.' },
  { m: 'Application', th: 'logiciels', s: [3, 5], o: 'p', v: 'app', d: 'Logiciel conçu pour une tablette ou un smartphone.', ex: 'Goodnotes, Teams, Stop Motion Studio.', p: 'gerer-mes-applications' },
  { m: 'Système d’exploitation', th: 'logiciels', s: [3, 5], o: 'p', v: 'OS', d: 'Ensemble de programmes qui fait fonctionner l’appareil et dirige le matériel.', ex: 'iPadOS, Windows, Android, macOS.' },
  { m: 'Plateforme', th: 'logiciels', s: [3, 5], d: 'Service en ligne qui rassemble des outils, des contenus et des utilisateurs.', ex: 'Teams, YouTube, Canva.' },
  { m: 'Pix', th: 'logiciels', s: [1, 2, 3, 4, 5, 6], o: 'n', d: 'Plateforme en ligne pour tester et développer tes compétences numériques. Les pix sont aussi les points que tu gagnes : 8 pix = 1 niveau.', ex: '896 pix sur 1024 possibles.', p: 'pix-mon-parcours' },
  { m: 'Fichier', th: 'logiciels', s: [3, 5], o: 'p', d: 'Document enregistré : texte, image, vidéo, son…', ex: 'devoir-francais.pdf', p: 'gerer-mes-fichiers' },
  { m: 'Dossier', th: 'logiciels', s: [5], o: 'p', d: 'Contenant qui sert à ranger des fichiers et d’autres dossiers. (Dans une messagerie : un classement de messages.)', ex: 'Le dossier « Sciences » dans OneDrive.', p: 'gerer-mes-fichiers' },
  { m: 'Arborescence', th: 'logiciels', s: [5], d: 'Organisation des dossiers en niveaux, comme les branches d’un arbre.', ex: 'OneDrive › 1re › Sciences › Devoirs', p: 'gerer-mes-fichiers' },
  { m: 'Extension', th: 'logiciels', s: [3, 5], d: 'Les lettres après le point dans le nom d’un fichier ; elles indiquent son type.', ex: '.pdf, .docx, .jpg, .mp4', p: 'gerer-mes-fichiers' },
  { m: 'Format', th: 'logiciels', s: [3, 5], d: 'Le type d’un fichier : il dit comment il est enregistré et quel logiciel peut l’ouvrir.', ex: 'PDF pour un document, JPEG pour une photo, MP4 pour une vidéo.' },
  { m: 'Exporter', th: 'logiciels', s: [3, 5], v: 'exportation', d: 'Enregistrer une copie d’un document dans un format adapté à celui qui va l’ouvrir.', ex: 'Exporter son film Stop Motion en MP4, son affiche Canva en PDF.' },
  { m: 'Téléverser', th: 'logiciels', s: [3, 5], v: 'upload uploader', d: 'Envoyer un fichier de ton appareil vers un service en ligne (en anglais : upload).', ex: 'Déposer ton devoir dans Teams.' },
  { m: 'Navigateur', th: 'logiciels', s: [2, 5], o: 'p', d: 'Application qui permet de visiter des sites web.', ex: 'Safari, Chrome, Firefox.', p: 'explorateur-dinternet' },
  { m: 'Favori', th: 'logiciels', s: [2, 5], d: 'Adresse d’un site enregistrée dans le navigateur pour y revenir en un geste.', ex: 'Le site du cours dans tes favoris Safari.' },
  { m: 'Lien hypertexte', th: 'logiciels', s: [2, 5], o: 'p', v: 'hyperlien', d: 'Texte ou image sur lequel on touche pour aller vers une autre page ou un autre document.', ex: 'Un mot souligné en bleu.' },
  { m: 'URL', th: 'logiciels', s: [2], o: 'p', d: 'L’adresse d’une page web.', ex: 'https://www.arnivelles.be' },
  { m: 'Onglet', th: 'logiciels', s: [2], o: 'p', d: 'Dans un navigateur, chaque page ouverte en même temps a son onglet.', ex: 'Trois onglets ouverts dans Safari.' },

  /* ---------- Réseau et Internet ---------- */
  { m: 'Internet', th: 'reseau', s: [1, 5], o: 'p', d: 'Réseau informatique mondial qui relie des milliards d’appareils.', ex: 'Le Web, les e-mails, les jeux en ligne passent par Internet.', p: 'explorateur-dinternet' },
  { m: 'Web', th: 'reseau', s: [2, 5], o: 'n', d: 'L’ensemble des pages et sites reliés par des liens, que l’on consulte avec un navigateur. C’est un service d’Internet.', ex: 'Wikipédia, le site de l’école.', p: 'explorateur-dinternet' },
  { m: 'Réseau', th: 'reseau', s: [5], d: 'Des appareils reliés entre eux pour échanger des informations.', ex: 'Le Wi-Fi de l’école.' },
  { m: 'Connexion', th: 'reseau', s: [5], d: 'Le lien établi entre un appareil et un réseau ou un service.', ex: 'Se connecter au Wi-Fi ; se connecter à Teams.' },
  { m: 'Routeur', th: 'reseau', s: [5], d: 'Boîtier qui relie les appareils d’une maison ou d’une école à Internet.', ex: 'La « box » Internet.' },
  { m: 'Adresse IP', th: 'reseau', s: [5], d: 'Numéro qui identifie un appareil sur un réseau, comme une adresse postale.', ex: '192.168.1.12' },
  { m: 'Serveur', th: 'reseau', s: [5], o: 'n', d: 'Ordinateur puissant qui stocke des données et rend des services à d’autres appareils.', ex: 'Les serveurs de Microsoft qui gardent tes e-mails.' },
  { m: 'Adresse MAC', th: 'reseau', s: [5], o: 'n', v: 'MAC', d: 'Numéro unique donné par le fabricant à la puce Wi-Fi (ou réseau) d’un appareil. Il sert à le reconnaître dans le réseau local.', ex: 'A4:83:E7:2B:9C:10', p: 'explorateur-dinternet' },
  { m: 'Client', th: 'reseau', s: [5], o: 'n', d: 'Appareil ou application qui demande un service ou une information à un serveur.', ex: 'Ton iPad qui demande une page web au serveur.', p: 'explorateur-dinternet' },
  { m: 'Paquet', th: 'reseau', s: [5], o: 'n', d: 'Petit morceau d’information envoyé sur un réseau. Chaque paquet porte l’adresse de départ et d’arrivée ; ils sont remis dans l’ordre à l’arrivée.', ex: 'Une photo envoyée est découpée en milliers de paquets.', p: 'explorateur-dinternet' },
  { m: 'DNS', th: 'reseau', s: [5], o: 'n', v: 'annuaire', d: 'Service qui traduit le nom d’un site (ecole.be) en adresse IP que les machines comprennent. C’est l’annuaire d’Internet.', ex: 'Le DNS trouve l’adresse IP de wikipedia.org.', p: 'explorateur-dinternet' },

  /* ---------- Rechercher et s'informer ---------- */
  { m: 'Moteur de recherche', th: 'recherche', s: [2], o: 'p', d: 'Service qui trouve des pages web à partir de mots-clés.', ex: 'Google, Ecosia, Qwant.', p: 'rechercher-et-verifier' },
  { m: 'Mot-clé', th: 'recherche', s: [2], o: 'p', v: 'mots-clés', d: 'Mot important que l’on tape pour lancer une recherche.', ex: '« volcan Islande éruption 2024 »', p: 'rechercher-et-verifier' },
  { m: 'Source', th: 'recherche', s: [2], d: 'L’origine d’une information : un site, un média, une personne, un document.', ex: 'Un article du journal Le Soir.', p: 'rechercher-et-verifier' },
  { m: 'Auteur', th: 'recherche', s: [2, 3], d: 'Personne ou organisation qui a créé un contenu.', ex: 'Le journaliste qui a signé l’article.' },
  { m: 'Média', th: 'recherche', s: [2], d: 'Moyen de diffusion de l’information.', ex: 'Journal, télévision, radio, site d’info, réseau social.' },
  { m: 'Fiabilité', th: 'recherche', s: [2], v: 'fiable', d: 'Le fait qu’on puisse faire confiance à une information ou à une source.', ex: 'Une info confirmée par plusieurs médias sérieux est plus fiable.', p: 'rechercher-et-verifier' },
  { m: 'Lien sponsorisé', th: 'recherche', s: [2], v: 'sponsorisé', d: 'Résultat qu’une entreprise a payé pour apparaître en haut d’une recherche : c’est une publicité.', ex: 'La mention « Sponsorisé » devant un résultat Google.', p: 'rechercher-et-verifier' },
  { m: 'Opérateur de recherche', th: 'recherche', s: [2], d: 'Signe tapé avec les mots-clés pour affiner une recherche.', ex: '"frelon asiatique", abeilles -miel, site:rtbf.be', p: 'rechercher-et-verifier' },
  { m: 'Recherche d’image inversée', th: 'recherche', s: [2], d: 'Donner une image à un moteur de recherche pour trouver où et quand elle a déjà été publiée.', ex: 'Google Lens, TinEye.', p: 'rechercher-et-verifier' },
  { m: 'Fait', th: 'recherche', s: [2], d: 'Information qui peut se vérifier (mesurer, dater, compter). Elle peut être vraie ou fausse.', ex: '« Le frelon asiatique a le bout des pattes jaune. »', p: 'rechercher-et-verifier' },
  { m: 'Avis', th: 'recherche', s: [2], v: 'opinion', d: 'Ce que pense une personne. Un avis se discute.', ex: '« Ce documentaire est passionnant. »', p: 'rechercher-et-verifier' },
  { m: 'Réseau socionumérique', th: 'recherche', s: [2, 6], v: 'réseau social réseaux sociaux', d: 'Plateforme pour publier, partager et échanger avec une communauté.', ex: 'Instagram, TikTok, Snapchat.' },

  /* ---------- Info ou intox ? ---------- */
  { m: 'Fake news', th: 'medias', s: [2], o: 'n', v: 'infox fausse nouvelle', d: 'Information fausse ou trompeuse présentée comme vraie.', ex: 'Une fausse « alerte » qui circule sur les réseaux.' },
  { m: 'Mésinformation', th: 'medias', s: [2], o: 'n', d: 'Fausse information partagée sans vouloir tromper (on y croit soi-même).', ex: 'Partager une fausse info en pensant aider ses amis.' },
  { m: 'Désinformation', th: 'medias', s: [2], o: 'n', d: 'Fausse information diffusée volontairement pour tromper.', ex: 'Une fausse photo publiée pour faire peur ou faire vendre.' },
  { m: 'Canular', th: 'medias', s: [2], d: 'Contenu fabriqué pour piéger ou faire rire.', ex: 'Un faux article du 1er avril.' },
  { m: 'Satire', th: 'medias', s: [2], d: 'Contenu humoristique qui imite l’information pour critiquer ou faire réfléchir.', ex: 'Un site d’actualités parodiques.', p: 'rechercher-et-verifier' },
  { m: 'Deepfake', th: 'medias', s: [2], o: 'n', v: 'hypertrucage', d: 'Vidéo, image ou voix truquée par une IA pour faire croire qu’une personne a dit ou fait quelque chose.', ex: 'Une fausse vidéo d’une star qui fait la promo d’une arnaque.' },
  { m: 'Fact-checking', th: 'medias', s: [2], v: 'vérification des faits', d: 'Vérifier une information en la comparant à d’autres sources fiables.', ex: 'Rechercher l’image d’origine pour voir si elle a été modifiée.', p: 'rechercher-et-verifier' },
  { m: 'Manipulation', th: 'medias', s: [2], d: 'Procédé qui cherche à orienter ce que l’on pense ou ressent, sans qu’on s’en rende compte.', ex: 'Un titre choc pour faire cliquer.' },
  { m: 'Indice', th: 'medias', s: [2], d: 'Élément qui aide à juger si une information est vraie ou fausse.', ex: 'La date, l’auteur, une URL étrange, des fautes, une photo floue.' },

  /* ---------- Courriel et messagerie ---------- */
  { m: 'E-mail', th: 'courriel', s: [5], v: 'courriel mail', d: 'Message électronique envoyé d’une adresse mail à une autre (en français : courriel).', ex: 'prenom.nom@student.arnivelles.be', p: 'maitriser-les-e-mails' },
  { m: 'Expéditeur', th: 'courriel', s: [5], d: 'La personne qui envoie le message.', ex: 'Ton professeur qui t’écrit.', p: 'maitriser-les-e-mails' },
  { m: 'Destinataire', th: 'courriel', s: [5], d: 'La personne qui reçoit le message (champ « À »).', ex: 'L’adresse de ton professeur.', p: 'maitriser-les-e-mails' },
  { m: 'Objet', th: 'courriel', s: [5], d: 'Titre court qui résume le contenu du message.', ex: '« Devoir de sciences – Lucas 1A »', p: 'maitriser-les-e-mails' },
  { m: 'Corps du message', th: 'courriel', s: [5], d: 'Le texte principal de l’e-mail : salutation, message, formule de politesse, signature.', ex: '« Bonjour Madame, … Bonne journée, Lucas »', p: 'maitriser-les-e-mails' },
  { m: 'Pièce jointe', th: 'courriel', s: [5], d: 'Fichier ajouté à un e-mail (symbole du trombone).', ex: 'Un PDF joint au message.', p: 'maitriser-les-e-mails' },
  { m: 'Cc', th: 'courriel', s: [5], v: 'copie carbone', d: 'Copie : la personne reçoit aussi le message, et tous les destinataires voient son adresse.', ex: 'Mettre ton titulaire en Cc.', p: 'maitriser-les-e-mails' },
  { m: 'Cci', th: 'courriel', s: [5], v: 'copie cachée', d: 'Copie cachée : la personne reçoit le message, mais les autres ne voient pas son adresse.', ex: 'Écrire à toute la classe sans dévoiler les adresses.', p: 'maitriser-les-e-mails' },
  { m: 'Répondre', th: 'courriel', s: [5], d: 'Envoyer une réponse uniquement à l’expéditeur.', ex: 'Remercier ton professeur.', p: 'maitriser-les-e-mails' },
  { m: 'Répondre à tous', th: 'courriel', s: [5], d: 'Envoyer la réponse à l’expéditeur et à toutes les personnes qui ont reçu le message.', ex: 'Répondre à un message envoyé à tout le groupe projet.', p: 'maitriser-les-e-mails' },
  { m: 'Transférer', th: 'courriel', s: [5], d: 'Envoyer un message reçu à une autre personne.', ex: 'Transférer une info de l’école à tes parents.', p: 'maitriser-les-e-mails' },
  { m: 'Boîte de réception', th: 'courriel', s: [5], d: 'Dossier où arrivent les messages reçus.', ex: 'Le premier dossier d’Outlook.', p: 'maitriser-les-e-mails' },
  { m: 'Boîte d’envoi', th: 'courriel', s: [5], v: 'éléments envoyés', d: 'Dossier où sont rangés les messages envoyés (ou en attente d’envoi).', ex: '« Éléments envoyés » dans Outlook.', p: 'maitriser-les-e-mails' },
  { m: 'Message lu / non lu', th: 'courriel', s: [5], d: 'Un message non lu est affiché en gras ; il devient « lu » quand on l’ouvre.', ex: 'Marquer comme non lu pour y repenser plus tard.', p: 'maitriser-les-e-mails' },
  { m: 'Brouillon', th: 'courriel', s: [5], d: 'Message commencé mais pas encore envoyé.', ex: 'Le dossier « Brouillons ».', p: 'maitriser-les-e-mails' },
  { m: 'Courrier indésirable', th: 'courriel', s: [5], d: 'Dossier où arrivent les messages jugés suspects ou publicitaires.', ex: 'Vérifier ce dossier si un message attendu n’arrive pas.', p: 'maitriser-les-e-mails' },
  { m: 'Spam', th: 'courriel', s: [5], o: 'p', d: 'Message non désiré envoyé en masse, souvent publicitaire ou piégé.', ex: '« Vous avez gagné un iPhone ! »', p: 'maitriser-les-e-mails' },
  { m: 'Messagerie instantanée', th: 'courriel', s: [5], v: 'chat tchat', d: 'Échange de messages courts en direct (chat).', ex: 'La conversation Teams de ta classe, WhatsApp.', p: 'communiquer-a-lere-du-numerique' },
  { m: 'Conversation de groupe', th: 'courriel', s: [5], d: 'Discussion de messagerie instantanée à plusieurs personnes.', ex: 'Le groupe Teams de ton projet.', p: 'activite-messagerie-instantanee' },
  { m: 'Émoticône', th: 'courriel', s: [5], v: 'emoji smiley', d: 'Petit symbole ou image qui exprime une émotion.', ex: '😀 👍' },
  { m: 'Nétiquette', th: 'courriel', s: [5, 6], o: 'p', d: 'Règles de politesse et de bonne conduite dans les échanges numériques.', ex: 'Dire bonjour, ne pas écrire EN MAJUSCULES, relire avant d’envoyer.', p: 'netiquette' },

  /* ---------- Numérique et écologie, recommandations, objets connectés ---------- */
  { m: 'Impact écologique', th: 'ecologie', s: [3], v: 'impact environnemental', d: 'Effets d’un objet ou d’une activité sur la nature : pollution, déchets, eau et énergie utilisées.', ex: 'Fabriquer un smartphone demande 70 matériaux différents.', p: 'impact-ecologique' },
  { m: 'Empreinte carbone', th: 'ecologie', s: [3], d: 'Quantité de gaz rejetés qui réchauffent la planète, pour un objet ou une activité.', p: 'impact-ecologique' },
  { m: 'Centre de données', th: 'ecologie', s: [3], v: 'data center', d: 'Bâtiment rempli d’ordinateurs qui gardent et traitent des données jour et nuit.', ex: 'Les vidéos que tu regardes en ligne sont dans un centre de données.', p: 'impact-ecologique' },
  { m: 'Sobriété numérique', th: 'ecologie', s: [3], d: 'Utiliser le numérique quand c’est utile, sans excès, et garder ses appareils plus longtemps.', ex: 'Écouter une chanson sans lancer le clip.', p: 'impact-ecologique' },
  { m: 'Reconditionné', th: 'ecologie', s: [3], v: 'reconditionnée', d: 'Se dit d’un appareil déjà utilisé, vérifié et remis en état avant d’être revendu.', p: 'impact-ecologique' },
  { m: 'Objet connecté', th: 'identite', s: [6], d: 'Objet qui envoie ou reçoit des informations par Internet ou par ton téléphone.', ex: 'Une montre, une enceinte, une télévision.', p: 'ma-vie-privee' },
  { m: 'Algorithme de recommandation', th: 'medias', s: [2], d: 'Suite d’instructions qui choisit les contenus à te montrer d’après tes habitudes.', ex: 'Les vidéos proposées quand tu ouvres une appli.', p: 'communiquer-a-lere-du-numerique' },
  { m: 'Bulle de filtres', th: 'medias', s: [2], d: 'Situation où une appli te montre surtout ce qui te plait déjà, et cache le reste.', p: 'communiquer-a-lere-du-numerique' },

  /* ---------- Traitement de texte ---------- */
  { m: 'Traitement de texte', th: 'texte', s: [5], d: 'Logiciel pour écrire et mettre en page des documents.', ex: 'Word, Pages.' },
  { m: 'Tableur', th: 'texte', p: 'premiers-pas-tableur', s: [5], v: 'feuille de calcul', d: 'Logiciel qui range des informations dans un tableau et fait des calculs.', ex: 'Numbers, Excel, Google Sheets.' },
  { m: 'Cellule', th: 'texte', p: 'premiers-pas-tableur', s: [5], o: 'n', d: 'Case d’un tableur. Son adresse donne la lettre de la colonne, puis le numéro de la ligne.', ex: 'B3 : colonne B, ligne 3.' },
  { m: 'Formule', th: 'texte', p: 'premiers-pas-tableur', s: [5], o: 'n', d: 'Calcul écrit dans une cellule. Il commence par le signe = et se met à jour tout seul.', ex: '=SOMME(D2:D5)' },
  { m: 'Graphique', th: 'texte', p: 'premiers-pas-tableur', s: [5], o: 'n', d: 'Dessin qui représente des nombres pour les comprendre d’un coup d’œil.', ex: 'Des colonnes, des secteurs ou une courbe.' },
  { m: 'Diapositive', th: 'texte', p: 'presenter-avec-keynote', s: [5], v: 'diapo', d: 'Page d’une présentation, montrée sur un grand écran. Elle contient une seule idée.', ex: 'Un titre, une photo et trois mots.' },
  { m: 'Transition', th: 'texte', p: 'presenter-avec-keynote', s: [5], o: 'n', d: 'Effet qui accompagne le passage d’une diapositive à la suivante.', ex: 'Un fondu.' },
  { m: 'Notes de l’intervenant', th: 'texte', p: 'presenter-avec-keynote', s: [5], d: 'Mots-clés que la personne qui présente peut lire, sans les montrer à la classe.' },
  { m: 'Marge', th: 'texte', s: [5], d: 'Espace blanc laissé autour du texte, sur les bords de la page.' },
  { m: 'En-tête', th: 'texte', s: [5], v: 'entête', d: 'Zone en haut de chaque page, qui se répète sur toutes les pages.', ex: 'Ton nom et ta classe.' },
  { m: 'Pied de page', th: 'texte', s: [5], d: 'Zone en bas de chaque page, qui se répète sur toutes les pages.', ex: 'Le numéro de page.' },
  { m: 'Liste à puces', th: 'texte', s: [5], v: 'puces', d: 'Liste dont chaque élément commence par un symbole (•) ou un numéro.' },
  { m: 'Note de bas de page', th: 'texte', s: [5], d: 'Petite note numérotée en bas de la page, pour expliquer un mot ou citer une source.' },
  { m: 'Saut de page', th: 'texte', s: [5], d: 'Commande qui fait commencer la suite du texte sur une nouvelle page.' },
  { m: 'Alignement', th: 'texte', s: [5], o: 'p', d: 'Position du texte dans la ligne : à gauche, centré, à droite ou justifié.' },
  { m: 'Page de garde', th: 'texte', s: [5], d: 'Première page d’un document : titre, nom, classe, date.' },
  { m: 'Modèle', th: 'texte', s: [3, 5], o: 'n', v: 'template', d: 'Document déjà mis en forme que l’on complète (en anglais : template).', ex: 'Un modèle d’affiche dans Canva.', p: 'canva' },
  { m: 'Tutoriel', th: 'texte', s: [3, 5], o: 'n', d: 'Suite d’étapes expliquées pour apprendre à faire quelque chose.', ex: 'Une vidéo qui montre comment monter un film.' },

  /* ---------- Image, vidéo et animation ---------- */
  { m: 'Animation', th: 'multimedia', s: [3], d: 'Suite d’images qui, montrées rapidement, donnent l’illusion du mouvement.' },
  { m: 'Stop motion', th: 'multimedia', s: [3], d: 'Technique d’animation : on photographie un objet, on le déplace un tout petit peu, et on recommence.', ex: 'Un film avec des personnages en pâte à modeler.' },
  { m: 'Image (d’animation)', th: 'multimedia', s: [3], v: 'photogramme', d: 'Chaque photo qui compose l’animation. On en montre plusieurs par seconde.', ex: '12 images par seconde.' },
  { m: 'Plan', th: 'multimedia', s: [3], d: 'Morceau de film tourné sans interruption, avec un même point de vue.', ex: 'Le plan où le personnage entre dans la pièce.' },
  { m: 'Cadrage', th: 'multimedia', s: [3], d: 'Ce que l’on choisit de montrer dans l’image, et comment.', ex: 'Gros plan sur un visage, plan large sur le décor.' },
  { m: 'Storyboard', th: 'multimedia', s: [3], d: 'Suite de dessins qui prépare le film plan par plan, comme une bande dessinée.' },
  { m: 'Montage', th: 'multimedia', s: [3], d: 'Assembler les images, les sons et les titres dans le bon ordre.' },

  /* ---------- Droits et éthique ---------- */
  { m: 'Droit d’auteur', th: 'droits', s: [3, 6], o: 'n', d: 'Droit du créateur sur son œuvre : on ne peut pas l’utiliser sans son autorisation.', ex: 'Une musique protégée dans ta vidéo.', p: 'creative-commons' },
  { m: 'Droit à l’image', th: 'droits', s: [3, 6], o: 'p', v: 'droit à la voix', d: 'Chacun peut refuser qu’on diffuse une photo, une vidéo ou un enregistrement de sa voix.', ex: 'Demander l’accord avant de publier la photo d’un ami.', p: 'mes-droits-en-ligne' },
  { m: 'Licence Creative Commons', th: 'droits', s: [3, 6], v: 'CC', d: 'Licence qui indique ce qu’on a le droit de faire avec une œuvre : la partager, la modifier, l’utiliser…', ex: 'CC BY : libre, en citant l’auteur.', p: 'creative-commons' },
  { m: 'Licence open source', th: 'droits', s: [3, 6], d: 'Licence d’un logiciel dont le code peut être lu, modifié et partagé par tous.', ex: 'LibreOffice, Firefox, les outils de La Digitale.', p: 'gratuit-ou-payant' },
  { m: 'Liberté d’expression', th: 'droits', s: [6], d: 'Droit de dire ce que l’on pense, dans le respect de la loi et des autres.', p: 'mes-droits-en-ligne' },
  { m: 'Censure', th: 'droits', s: [6], d: 'Interdiction ou suppression d’un contenu par une autorité.', p: 'mes-droits-en-ligne' },
  { m: 'Modération', th: 'droits', s: [6], d: 'Contrôle des contenus publiés sur une plateforme, pour retirer ceux qui ne respectent pas les règles.', ex: 'Un commentaire haineux supprimé par les modérateurs.', p: 'mes-droits-en-ligne' },
  { m: 'Droit à la vie privée', th: 'droits', s: [5, 6], d: 'Droit de garder pour soi ses informations personnelles et sa vie intime.' },
  { m: 'Droit à l’oubli', th: 'droits', s: [1, 5, 6], d: 'Droit de demander qu’on efface des informations sur toi en ligne.', ex: 'Demander à un moteur de recherche de retirer un vieux lien.', p: 'mes-droits-en-ligne' },
  { m: 'Droit de retrait', th: 'droits', s: [6], d: 'Droit de demander qu’un contenu qui te concerne soit retiré.', ex: 'Demander de retirer une photo de toi publiée sans accord.', p: 'mes-droits-en-ligne' },
  { m: 'Droit d’accès', th: 'droits', s: [6], d: 'Droit de savoir quelles données une entreprise possède sur toi.' },
  { m: 'Consentement', th: 'droits', s: [6], d: 'Accord donné librement, avant qu’on utilise tes données ou ton image.', ex: 'Cocher « J’accepte » ou refuser les cookies.', p: 'mes-droits-en-ligne' },
  { m: 'RGPD', th: 'droits', s: [1, 6], d: 'Règlement Général sur la Protection des Données : la loi européenne qui protège les données personnelles.' },
  { m: 'Impact écologique du numérique', th: 'droits', s: [3, 6], o: 'n', v: 'écologie environnement', d: 'Effet des usages numériques sur l’environnement : fabrication des appareils, électricité, déchets.', ex: 'Regarder une vidéo en streaming consomme de l’énergie.' },

  /* ---------- Identité numérique et vie privée ---------- */
  { m: 'Identité numérique', th: 'identite', s: [6], o: 'p', d: 'Tout ce qui te représente en ligne : profils, publications, traces, identifiants, et ce que les autres publient sur toi.', p: 'mes-identifiants' },
  { m: 'Trace numérique', th: 'identite', s: [6], v: 'traces', d: 'Information laissée chaque fois qu’on utilise un appareil ou Internet, volontairement ou non.', ex: 'Un like, une recherche, une position GPS.' },
  { m: 'Donnée personnelle', th: 'identite', s: [1, 6], d: 'Information qui permet de t’identifier, directement ou indirectement.', ex: 'Nom, adresse, photo, numéro de téléphone.' },
  { m: 'Collecte active', th: 'identite', s: [6], d: 'Données que tu donnes toi-même : profil, formulaire, message, tag…' },
  { m: 'Collecte passive', th: 'identite', s: [6], d: 'Données récoltées sans que tu t’en rendes compte : cookies, géolocalisation, métadonnées…' },
  { m: 'Profil', th: 'identite', s: [6], d: 'La page qui te présente sur un service : photo, pseudo, informations.' },
  { m: 'Confidentialité', th: 'identite', s: [5, 6], d: 'Le fait de garder une information secrète ou réservée à certaines personnes.', ex: 'Régler qui peut voir ton profil (paramètres de confidentialité).' },
  { m: 'Anonymat', th: 'identite', s: [3, 6], v: 'anonyme', d: 'Le fait de ne pas révéler son identité.', ex: 'Utiliser un pseudo sans ton nom de famille.' },
  { m: 'Géolocalisation', th: 'identite', s: [6], d: 'Repérage de la position de ton appareil ; elle peut révéler où tu te trouves.', ex: 'Une photo publiée avec le lieu.' },
  { m: 'Cookie', th: 'identite', s: [6], o: 'p', d: 'Petit fichier enregistré par un site sur ton appareil : il retient tes préférences, mais peut aussi servir à la publicité.', ex: 'La fenêtre « Accepter / Refuser les cookies ».' },
  { m: 'Métadonnée', th: 'identite', s: [6], d: 'Information cachée dans un fichier : date, lieu, appareil utilisé…', ex: 'Le lieu enregistré dans une photo.' },
  { m: 'E-réputation', th: 'identite', s: [6], v: 'réputation', d: 'L’image de toi qui ressort d’Internet, d’après ce qui est publié sur toi.' },

  /* ---------- Se protéger en ligne ---------- */
  { m: 'Mot de passe', th: 'securite', s: [5], o: 'p', d: 'Code secret qui protège un compte. Il doit être long, unique et gardé pour soi.', p: 'mes-mots-de-passe' },
  { m: 'Authentification', th: 'securite', s: [5], o: 'p', d: 'Prouver que c’est bien toi : mot de passe, code reçu, empreinte, visage.', ex: 'Se connecter à Teams avec son adresse et son mot de passe.', p: 'mes-identifiants' },
  { m: 'Sauvegarde', th: 'securite', s: [5], o: 'p', d: 'Copie de tes fichiers, gardée ailleurs, pour ne pas les perdre.', ex: 'Tes documents synchronisés dans OneDrive.', p: 'gerer-mes-fichiers' },
  { m: 'Wi-Fi public', th: 'securite', s: [6], v: 'wifi public hotspot faux réseau', d: 'Wi-Fi ouvert à tout le monde, dans une gare ou un café. On ne sait pas toujours qui l’a installé.', ex: 'Demander le nom exact du réseau à un employé.', p: 'ma-vie-privee' },
  { m: 'Navigation privée', th: 'securite', s: [6], v: 'mode incognito privé', d: 'Mode du navigateur qui n’enregistre pas l’historique sur l’appareil. Il ne rend pas invisible sur Internet.', ex: 'Un onglet privé dans Safari.', p: 'ma-vie-privee' },
  { m: 'HTTPS', th: 'securite', s: [2, 6], v: 'HTTP cadenas', d: 'Façon sécurisée d’échanger avec un site (le « S » = sécurisé) : les données sont chiffrées. HTTP ne l’est pas.', ex: 'Le cadenas à côté de l’adresse dans Safari.', p: 'explorateur-dinternet' },
  { m: 'Hameçonnage', th: 'securite', s: [5, 6], o: 'p', v: 'phishing', d: 'Faux message qui imite un service connu pour te voler tes identifiants ou tes données.', ex: '« Votre compte va être bloqué, cliquez ici. »', p: 'maitriser-les-e-mails' },
  { m: 'Piratage', th: 'securite', s: [6], o: 'p', d: 'Accès à un appareil ou à un compte sans autorisation.' },
  { m: 'Cyberattaque', th: 'securite', s: [6], o: 'p', d: 'Action menée en ligne pour attaquer un appareil, un réseau ou voler des données.' },
  { m: 'Cyberharcèlement', th: 'securite', s: [6], o: 'p', d: 'Comportement méchant répété en ligne envers une personne ou un groupe (moqueries, menaces, exclusion…).', ex: 'En parler à un adulte, signaler, bloquer, garder des preuves.' },
  { m: 'Usurpation d’identité', th: 'securite', s: [6], v: 'faux profil', d: 'Quand quelqu’un se fait passer pour toi en ligne, en utilisant ton nom, ta photo ou ton compte.', ex: 'Un faux profil créé avec tes photos.' },
  { m: 'Cybermanipulation', th: 'securite', s: [2, 6], d: 'Manipulation de personnes en ligne : faux profils, chantage, pression pour obtenir quelque chose.' },
  { m: 'Signalement', th: 'securite', s: [6], v: 'signaler', d: 'Prévenir la plateforme qu’un contenu ou un compte pose problème.', ex: 'Le bouton « Signaler » d’une publication.' },
  { m: 'Blocage', th: 'securite', s: [6], v: 'bloquer', d: 'Empêcher un compte de te contacter ou de voir ton profil.' },
  { m: 'Signalétique PEGI', th: 'securite', s: [6], v: 'PEGI', d: 'Logos sur les jeux vidéo qui indiquent l’âge minimum conseillé et le type de contenu (violence, peur…).', ex: 'PEGI 12, PEGI 16.', p: 'pegi' },

  /* ---------- Bien-être numérique ---------- */
  { m: 'Bien-être numérique', th: 'bienetre', s: [6], d: 'Utiliser le numérique d’une façon qui ne nuit ni à ta santé, ni à ton sommeil, ni à tes relations.' },
  { m: 'Temps d’écran', th: 'bienetre', s: [6], d: 'Le temps passé devant les écrans ; l’iPad peut le mesurer.', ex: 'Réglages › Temps d’écran.', p: 'comment-utiliser-mon-ipad' },
  { m: 'Captation de l’attention', th: 'bienetre', s: [6], o: 'n', v: 'attention', d: 'Techniques des applications pour te garder le plus longtemps possible : défilement infini, notifications, séries de jours (flammes)…' },
  { m: 'Droit à la déconnexion', th: 'bienetre', s: [6], o: 'n', d: 'Droit de ne pas être joignable en permanence, pour soi et pour les autres.', ex: 'Ne pas envoyer de messages au groupe classe à minuit.' },
  { m: 'Cyberdépendance', th: 'bienetre', s: [6], o: 'p', d: 'Difficulté à se passer des écrans ou d’une application.' },
  /* Comment utiliser mon iPad ? */
  { m: 'Wi-Fi', th: 'reseau', s: [1, 5], o: 'p', v: 'wifi', d: 'Connexion sans fil qui relie un appareil à un réseau, et donc à Internet, grâce à une borne ou une box.', ex: 'Réglages › Wi-Fi.', p: 'comment-utiliser-mon-ipad' },
  { m: 'Bluetooth', th: 'reseau', s: [1, 5], d: 'Connexion sans fil à courte distance (quelques mètres) entre deux appareils. Elle ne donne pas accès à Internet.', ex: 'Un casque ou un clavier sans fil.', p: 'comment-utiliser-mon-ipad' },
  { m: 'AirDrop', th: 'reseau', s: [1], d: 'Fonction Apple qui envoie une photo ou un fichier à un iPad, un iPhone ou un Mac tout proche, sans Internet.', ex: 'Partager › AirDrop › le nom de ton camarade.', p: 'comment-utiliser-mon-ipad' },
  { m: 'AirPlay', th: 'reseau', s: [1], v: 'recopie de l’écran', d: 'Fonction Apple qui affiche l’écran de l’iPad sur un autre écran, sans fil.', ex: 'Projeter son travail sur le tableau interactif.', p: 'comment-utiliser-mon-ipad' },
  { m: 'Centre de contrôle', th: 'logiciels', s: [1], d: 'Panneau de l’iPad qui regroupe les réglages rapides : Wi-Fi, luminosité, volume, projection…', ex: 'Balayer vers le bas depuis le coin en haut à droite.', p: 'comment-utiliser-mon-ipad' },
  { m: 'Capture d’écran', th: 'multimedia', s: [1, 3], v: 'screenshot', d: 'Image de ce qui est affiché à l’écran à un moment précis.', ex: 'Bouton supérieur + volume + en même temps.', p: 'comment-utiliser-mon-ipad' },
  { m: 'Notification', th: 'bienetre', s: [1, 6], d: 'Message court qu’une app affiche pour te prévenir de quelque chose.', ex: 'Un nouveau message dans Teams.', p: 'comment-utiliser-mon-ipad' },
  { m: 'Mode concentration', th: 'bienetre', s: [1, 6], v: 'concentration, ne pas déranger', d: 'Réglage qui coupe les notifications non utiles pendant le travail ou le sommeil.', ex: '« Ne pas déranger » pendant les devoirs.', p: 'comment-utiliser-mon-ipad' },
  { m: 'Accessibilité', th: 'droits', s: [1], d: 'Ensemble de réglages qui adaptent l’appareil aux besoins de chacun : lecture à voix haute, texte agrandi, dictée…', ex: 'Réglages › Accessibilité.', p: 'comment-utiliser-mon-ipad' },
  { m: 'Batterie', th: 'materiel', s: [1], d: 'Réserve d’énergie rechargeable qui fait fonctionner un appareil sans fil électrique.', ex: 'Le matin : au moins 80 %.', p: 'comment-utiliser-mon-ipad' },
  { m: 'Mode économie d’énergie', th: 'materiel', s: [1], d: 'Réglage qui réduit certaines activités de l’appareil pour que la batterie dure plus longtemps.', ex: 'L’icône de la batterie devient jaune.', p: 'comment-utiliser-mon-ipad' },
];
