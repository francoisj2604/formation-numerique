/* Évaluations : UN test par page, dans le dernier onglet « Évaluation ». C'est lui, et lui seul, qui donne le badge.
   Les exercices des autres parties sont des entraînements : correction immédiate, autant d'essais que l'élève veut.
   Une évaluation = des notions ; chaque notion reprend une partie de la page (tab) où l'élève s'est entraîné.
   Questions nouvelles, sur les mêmes notions que les entraînements : ne pas recopier celles qui viennent d'être corrigées.
   q : [question, [bonne réponse, autres réponses…], explication (seulement dans « Mes erreurs à revoir »), format facultatif]
   Formats variés (modèle : que-faire-si) : notions sans q, puis etapes: […], décrites en tête de epreuve.js.
   Nouvelle page : ajouter ici, dans EPREUVES (jedi.js, ev: true), puis lancer outils/evaluations.py et outils/liste_exercices.py. */
window.EVALUATIONS = {
  /* ---- Unité 1 ---- */
  'architecture-de-lordinateur': {
    id: 'ar-eval', parfait: 'Parfait ! L’intérieur d’un ordinateur n’a plus de secret pour toi.',
    notions: [
      { t: 'Connaître le rôle des pièces', tab: 'explorer' },
      { t: 'Distinguer matériel et logiciel', tab: 'comparer' },
      { t: 'Reconnaître les trois mémoires', tab: 'comparer' },
      { t: 'Choisir le bon stockage', tab: 'comparer' },
      { t: 'Brancher les appareils', tab: 'connecteurs' },
      { t: 'Démonter en sécurité', tab: 'mission' }
    ],
    etapes: [
      { f: 'placer', t: 'Voici une vraie carte mère. Pose chaque étiquette au bon endroit.', img: 'archi-carte-mere', credit: 'Photo : Darkone / Wikimedia Commons, CC BY-SA 2.5 (repères ajoutés).',
        reperes: ['', 'support du processeur', 'pile', 'ports externes', 'emplacements de RAM'], points: [[75, 26], [34, 59], [93, 60, 84.5, 38.5], [66, 84, 57, 66], [29, 38], [44, 13, 49, 38]],
        cartes: [['Ici se fixe la pièce qui fait tous les calculs.', 1], ['Ici s’enfoncent les barrettes de mémoire vive.', 4], ['Elle garde l’heure quand le PC est débranché.', 2], ['Ici, on branche la souris ou l’écran.', 3]], par: [[0, 1], [2, 3]],
        pts: [
          [0, 'Quelle pièce se fixe sur le grand support carré de la carte mère ?', ['Le processeur', 'La barrette de RAM', 'Le disque dur'], 'Le processeur fait les calculs. La RAM va dans les emplacements longs et fins, juste à côté.'],
          [0, 'Quel élément de la carte mère garde l’heure quand le PC est débranché ?', ['La pile', 'Le radiateur', 'Le port USB'], 'La pile ronde et plate alimente l’horloge. Elle ne garde pas tes fichiers.']
        ] },
      { f: 'placer', t: 'Quelle prise utilises-tu pour chaque branchement ?', cibles: ['cx:hdmi', 'cx:rj45', 'cx:usbb', 'cx:vga', 'cx:jack', 'cx:dp', 'cx:usba', 'cx:c13'],
        cartes: [['Une télévision, avec l’image et le son', 0], ['Le câble réseau de l’école', 1], ['Le vieux projecteur, sans le son', 3], ['L’imprimante', 2], ['Un casque avec un fil', 4]], par: [[0, 1, 2], [3, 4]],
        pts: [
          [4, 'Quelle prise envoie l’image ET le son vers une télévision ?', ['HDMI', 'VGA', 'RJ45'], 'Le VGA, bleu et ancien, ne transporte que l’image. Le RJ45 sert au réseau.'],
          [4, 'Quelle prise presque carrée trouve-t-on souvent sur une imprimante ?', ['USB-B', 'USB-A', 'Jack'], 'L’USB-A est le rectangle plat des clés USB. Le jack sert au son.']
        ] },
      { f: 'trous', t: 'Tu ouvres une photo sur ton ordinateur. Raconte ce qui se passe.',
        texte: 'La photo est rangée dans le ___. Elle est d’abord copiée dans la ___, bien plus rapide. Le ___ fait alors les calculs. Toutes ces pièces échangent leurs informations grâce à la ___.',
        mots: ['SSD', 'RAM', 'processeur', 'carte mère'], pieges: ['ROM', 'clavier', 'alimentation', 'pile'], par: [[0, 1], [2, 3]],
        pts: [
          [2, 'Quand tu ouvres une photo, quel chemin prennent ses données ?', ['Du SSD vers la RAM', 'De la RAM vers la ROM', 'De la ROM vers le SSD'], 'Le SSD garde la photo. La RAM l’accueille pendant que tu la regardes.'],
          [0, 'Quelle pièce relie toutes les autres entre elles ?', ['La carte mère', 'Le processeur', 'Le bloc d’alimentation'], 'Le processeur calcule, mais c’est la carte mère qui fait circuler les informations.']
        ] },
      { f: 'classer', t: 'Dans quelle mémoire se trouve chaque élément ?', boites: ['RAM', 'ROM', 'Stockage'], par: [[0, 1, 2], [3, 4, 5]],
        cartes: [
          ['La phrase que tu viens de taper, pas encore enregistrée', 0], ['Les toutes premières instructions au démarrage', 1], ['La page web affichée en ce moment', 0],
          ['L’app Keynote, quand l’iPad est éteint', 2], ['Les photos gardées sur une clé USB', 2], ['Ton exposé de la semaine passée', 2]
        ],
        pts: [
          [2, 'L’ordinateur s’éteint d’un coup. Pourquoi ta dernière phrase, pas encore enregistrée, a-t-elle disparu ?', ['Elle était seulement dans la RAM', 'Elle était dans la ROM', 'Le processeur l’a effacée'], 'La RAM se vide sans courant. Enregistrer, c’est copier ton travail dans le stockage.'],
          [3, 'Où se trouve une app installée quand l’iPad est éteint ?', ['Dans le stockage', 'Dans la RAM', 'Dans la ROM'], 'Le stockage garde les apps et les fichiers, même sans courant.']
        ] },
      { f: 'cocher', t: 'Dans cette liste, quels éléments sont des logiciels ?', o: [['iPadOS', 1], ['Le navigateur Safari', 1], ['L’app Calculatrice', 1], ['La webcam', 0], ['Une barrette de RAM', 0], ['Le SSD', 0]],
        pts: [
          [1, 'Dans quelle liste n’y a-t-il que des logiciels ?', ['iPadOS, Safari, Calculatrice', 'iPadOS, webcam, Safari', 'SSD, RAM, Calculatrice'], 'Un logiciel est un programme : on ne peut pas le toucher.'],
          [1, 'Le SSD contient Windows. Est-il un logiciel ?', ['Non, c’est du matériel qui contient un logiciel', 'Oui, puisque Windows est dedans', 'Oui, mais seulement quand il est allumé'], 'On peut toucher le SSD : c’est du matériel. Windows, lui, est un logiciel.']
        ] },
      { f: 'qcm', pts: [[3, 'Ton ordinateur n’a plus de place pour tes photos. Un ami te conseille d’ajouter de la RAM. Que lui réponds-tu ?', ['La RAM ne garde pas les photos : il me faut un SSD externe', 'Bonne idée : la RAM sert à garder plus de fichiers', 'Il vaut mieux changer le processeur, il range les photos'], 'Plus de RAM aide à ouvrir beaucoup d’apps. Pour garder des fichiers, il faut du stockage.']] },
      { f: 'ordre', t: 'Tu dois retirer une barrette de RAM. Mets les étapes dans l’ordre.', par: [[0, 1, 2], [3, 4, 5]],
        o: ['Éteindre et débrancher l’ordinateur', 'Appuyer 5 secondes sur le bouton marche', 'Dévisser et retirer le panneau', 'Toucher le métal du boîtier, juste avant la pièce', 'Écarter les clips aux deux bouts', 'Soulever la barrette tout droit'],
        pts: [
          [5, 'L’ordinateur est débranché, mais encore fermé. Pourquoi appuyer 5 secondes sur le bouton marche ?', ['Pour vider le courant qui reste', 'Pour vérifier qu’il fonctionne', 'Pour ouvrir le boîtier'], 'Il reste un peu de courant dans les circuits, même sans la prise.'],
          [5, 'Que fais-tu juste avant de prendre une pièce ?', ['Je touche le métal du boîtier', 'Je mouille mes mains', 'Je rebranche l’ordinateur'], 'Ton corps se décharge de son électricité statique, qui peut abîmer les puces.']
        ] },
      { f: 'qcm', pts: [[5, 'L’ordinateur est éteint et débranché. Quelle pièce ne faut-il quand même jamais ouvrir ?', ['Le bloc d’alimentation', 'Le lecteur DVD', 'Le système de refroidissement'], 'Même débranché, il peut garder une charge électrique dangereuse.']] },
      { f: 'ecrire', label: 'Le nom du câble', bon: ['ethernet', 'câble ethernet', 'réseau', 'câble réseau', 'rj45', 'câble rj45'], t: 'Le Wi-Fi du local est en panne, mais il y a une prise réseau au mur. Comment s’appelle le câble dont tu as besoin ?',
        pts: [[4, 'Sans Wi-Fi, quel câble relie un ordinateur au réseau ?', ['Le câble Ethernet (RJ45)', 'Le câble HDMI', 'Le câble trèfle'], 'Le câble réseau, ou Ethernet, a une fiche RJ45 avec un petit clip.']] }
    ]
  },
  'tailles-de-fichiers': {
    id: 'tf-eval', parfait: 'Parfait ! Bits, octets et gigaoctets : tu maîtrises tout.',
    notions: [
      { t: 'Comprendre le bit', tab: 'bit' },
      { t: 'Comprendre l’octet', tab: 'octet' },
      { t: 'Ranger les unités', tab: 'unites' },
      { t: 'Convertir une taille', tab: 'calculer' },
      { t: 'Estimer la taille d’un fichier', tab: 'tailles' },
      { t: 'Savoir si ça tient', tab: 'calculer' }
    ],
    etapes: [
      { f: 'bits', nombre: 37, t: 'Allume les bonnes lampes pour écrire le nombre 37.',
        pts: [[0, 'Quelles lampes allumes-tu pour écrire 37 ?', ['32, 4 et 1', '32 et 8', '16, 8 et 4'], '32 + 4 + 1 = 37. En binaire, cela s’écrit 00100101.']] },
      { f: 'qcm', pts: [[0, 'Avec 4 bits, on obtient 16 possibilités. Et avec 5 bits ?', ['32', '17', '20'], 'Chaque bit en plus double les possibilités : 16 × 2 = 32.']] },
      { f: 'ecrire', nombre: true, label: 'Nombre d’octets', large: 8, bon: ['5', '5 octets', '5 o'], t: 'Combien d’octets faut-il pour écrire le mot « fête » ? Attention à l’accent.',
        pts: [[1, 'Combien d’octets faut-il pour écrire « fête » ?', ['5', '4', '8'], 'Les lettres f, t et e prennent 1 octet chacune. La lettre accentuée ê en prend 2.']] },
      { f: 'trous', t: 'Complète ce texte sur le bit et l’octet.', texte: 'Un octet contient ___ bits. En anglais, il s’appelle un ___. Quand on écrit 100 Mb/s, le b est une lettre ___ : on parle donc de mégabits, et pas de ___.',
        mots: ['8', 'byte', 'minuscule', 'mégaoctets'], pieges: ['10', 'bit', 'majuscule', 'kilobits'], par: [[0, 1], [2, 3]],
        pts: [
          [1, 'Comment dit-on « octet » en anglais ?', ['Byte', 'Bit', 'Giga'], 'Un byte contient 8 bits. Les deux mots se ressemblent, mais ne veulent pas dire la même chose.'],
          [1, 'Que mesure-t-on avec 100 Mb/s, avec un petit b ?', ['100 mégabits par seconde', '100 mégaoctets par seconde', '100 mégabytes par seconde'], 'Petit b : bit. Grand B : byte, donc octet.']
        ] },
      { f: 'ordre', t: 'Range ces tailles de la plus petite à la plus grande. Lis bien les unités !', par: [[0, 1, 2], [3, 4, 5]], o: ['900 octets', '45 Ko', '3 000 Ko', '12 Mo', '1 500 Mo', '2 Go'],
        pts: [
          [2, 'Laquelle de ces tailles est la plus petite ?', ['900 octets', '45 Ko', '3 Mo'], '45 Ko, c’est déjà 45 000 octets. On regarde l’unité avant le nombre.'],
          [2, 'Laquelle de ces tailles est la plus grande ?', ['2 Go', '1 500 Mo', '3 000 Ko'], '2 Go = 2 000 Mo. Et 3 000 Ko ne font que 3 Mo.']
        ] },
      { f: 'qcm', pts: [[2, 'Trois disques sont en vente. Lequel garde le plus de fichiers ?', ['Un disque de 0,5 To', 'Un disque de 256 Go', 'Un disque de 120 000 Mo'], '0,5 To = 500 Go. Et 120 000 Mo = 120 Go.']] },
      { f: 'ecrire', nombre: true, label: 'En Mo', large: 10, bon: ['2500', '2500 Mo'], t: 'Un jeu pèse 2,5 Go. Combien de Mo est-ce, environ ?',
        pts: [[3, 'Un jeu pèse 2,5 Go. Combien de Mo est-ce, environ ?', ['2 500 Mo', '250 Mo', '25 000 Mo'], 'Vers une unité plus petite, on multiplie par 1 000.']] },
      { f: 'ecrire', nombre: true, label: 'En Mo', large: 10, bon: ['750', '750 Mo'], t: 'Une vidéo pèse 750 000 Ko. Combien de Mo est-ce, environ ?',
        pts: [[3, 'Une vidéo pèse 750 000 Ko. Combien de Mo est-ce, environ ?', ['750 Mo', '75 Mo', '7,5 Mo'], 'Vers une unité plus grande, on divise par 1 000.']] },
      { f: 'classer', t: 'Dans quelle unité mesure-t-on d’habitude ces fichiers ?', boites: ['En Ko', 'En Mo', 'En Go'], par: [[0, 1, 2], [3, 4, 5]],
        cartes: [['Un document Word d’une page', 0], ['Une photo prise avec l’iPad', 1], ['Un film HD de deux heures', 2], ['Une page de texte simple', 0], ['Une chanson de 3 minutes', 1], ['Un gros jeu vidéo', 2]],
        pts: [
          [4, 'Quelle est la taille habituelle d’une photo prise avec l’iPad ?', ['Environ 3 Mo', 'Environ 3 Ko', 'Environ 3 Go'], 'Une photo contient des millions de points de couleur : bien plus qu’une page de texte.'],
          [4, 'Lequel de ces fichiers se mesure en Go ?', ['Un gros jeu vidéo', 'Une chanson de 3 minutes', 'Une page de texte'], 'Une chanson pèse quelques Mo et une page de texte quelques Ko.']
        ] },
      { f: 'stockage', t: 'Une mise à jour demande 3,5 Go de libre. Fais assez de place en supprimant le moins d’éléments possible.', etat: 'Il ne reste presque plus de place. Voici ce qui en prend le plus.', besoin: 3500, bons: [0, 2],
        elements: [
          ['Film de vacances', '1,8 Go', 1800, 'Déjà copié sur l’ordinateur', 'clips'], ['300 photos', '950 Mo', 950, 'Déjà copiées sur l’ordinateur', 'camera'], ['Swift Playground', '2 100 Mo', 2100, 'Pas ouvert depuis six mois', 'swift-playground'],
          ['Exposé en vidéo', '2 400 Mo', 2400, 'À rendre demain, pas de copie', 'imovie', 1], ['Podcasts', '640 000 Ko', 640, 'Déjà écoutés', 'podcasts'], ['500 notes', '15 Mo', 15, 'Tes résumés de cours', 'notes', 1]
        ],
        attendu: ['Avoir au moins 3,5 Go sans toucher aux travaux d’école', 'Supprimer seulement le film (1,8 Go) et Swift Playground (2 100 Mo)'],
        pts: [
          [5, 'Tu supprimes un film de 1,8 Go et une app de 2 100 Mo. Quelle place gagnes-tu ?', ['3,9 Go', '2,28 Go', '390 Mo'], '2 100 Mo = 2,1 Go, et 1,8 + 2,1 = 3,9 Go. On compte toujours dans la même unité.'],
          [5, 'Pour gagner beaucoup de place, que supprimes-tu d’abord ?', ['Les gros éléments déjà copiés ailleurs', 'Les notes, car il y en a 500', 'Le travail à rendre demain, car il est lourd'], 'Le nombre de fichiers compte peu : 500 notes pèsent bien moins qu’un seul film.']
        ] },
      { f: 'ecrire', nombre: true, label: 'Nombre de photos', large: 10, bon: ['1000', '1000 photos'], t: 'Une photo pèse 3 Mo. Combien de photos tiennent, environ, dans 3 Go ?',
        pts: [[5, 'Combien de photos de 3 Mo tiennent, environ, dans 3 Go ?', ['1 000', '100', '9'], '3 Go = 3 000 Mo, et 3 000 ÷ 3 = 1 000.']] }
    ]
  },
  'gerer-mes-fichiers': {
    id: 'fi-eval', parfait: 'Parfait ! Tes fichiers sont entre de bonnes mains.',
    notions: [
      { t: 'Choisir où garder ses fichiers', tab: 'ou' },
      { t: 'Enregistrer un document', tab: 'enregistrer' },
      { t: 'Ranger dans des dossiers', tab: 'organiser' },
      { t: 'Donner un bon nom', tab: 'nommer' },
      { t: 'Retrouver un téléchargement', tab: 'telecharger' },
      { t: 'Garder de bonnes habitudes', tab: 'pratiques' }
    ],
    etapes: [
      { f: 'fichiers', t: 'Range les téléchargements : chaque document dans le dossier de son cours, sans copie inutile. Donne aussi à « Document1 » un nom qui indique le cours et le sujet.',
        dossiers: ['Téléchargements', 'Français', 'Géographie', 'Sciences'],
        fichiers: [
          { nom: 'Document1', ext: 'pdf', d: 0, c: 'une leçon de sciences sur les volcans.' },
          { nom: 'carte-europe', ext: 'jpg', d: 0, c: 'une carte de l’Europe, pour la géographie.' },
          { nom: 'carte-europe (1)', ext: 'jpg', d: 0, c: 'exactement la même image que « carte-europe ».' },
          { nom: 'Francais_Expose_loup', ext: 'docx', d: 1, c: 'ton exposé de français sur le loup.' }
        ],
        juge: f => [f[0].d === 3, /scien/.test(f[0].nom) && /volcan/.test(f[0].nom), [f[1], f[2]].some(x => x.d === 2) && ![f[1], f[2]].some(x => x.d === 0 || x.d === 1 || x.d === 3), f.filter(x => x.d === -1).length === 1 && f[0].d >= 0 && f[3].d === 1],
        attendu: ['« Document1 » est dans Sciences', 'Son nouveau nom contient « sciences » et « volcans »', 'La carte est dans Géographie', 'Une seule des deux cartes est supprimée, et rien d’autre'],
        pts: [
          [2, 'Une leçon de sciences s’appelle « Document1.pdf ». Dans quel dossier la ranges-tu ?', ['Sciences', 'Documents', 'PDF'], 'On range par cours, et pas par type de fichier.'],
          [3, 'Quel est le meilleur nom pour une leçon de sciences sur les volcans ?', ['Sciences_Volcans.pdf', 'Volcans.pdf', 'Document1_sciences.pdf'], 'Un bon nom indique le cours et le sujet, sans devoir ouvrir le fichier.'],
          [2, 'Où ranges-tu une carte de l’Europe téléchargée ?', ['Dans Géographie', 'Dans Téléchargements', 'Dans Images'], 'Téléchargements est un lieu de passage. La carte va dans le dossier de son cours.'],
          [5, 'Le même fichier se trouve deux fois dans Téléchargements. Que fais-tu ?', ['J’en garde un et je supprime l’autre', 'Je garde les deux, par sécurité', 'Je supprime les deux'], 'Les copies inutiles prennent de la place, et on ne sait plus laquelle est la bonne.']
        ] },
      { f: 'classer', t: '« Sur mon iPad » ou dans le cloud (OneDrive, iCloud Drive) ? Range chaque phrase.', boites: ['Sur mon iPad', 'Dans le cloud'], par: [[0, 1, 2], [3, 4]],
        cartes: [['Ton travail est perdu si l’iPad tombe en panne.', 0], ['Tu continues ton travail sur un PC de l’école.', 1], ['Le fichier est gardé sur des serveurs, loin de toi.', 1], ['Aucun compte n’est nécessaire.', 0], ['Si tu supprimes le fichier ici, il disparaît aussi de tes autres appareils.', 1]],
        pts: [
          [0, 'Ton iPad est perdu. Quel travail peux-tu encore ouvrir sur un PC ?', ['Celui de OneDrive', 'Celui de « Sur mon iPad »', 'Aucun des deux'], 'OneDrive garde tes fichiers sur des serveurs, pas seulement sur ton iPad.'],
          [0, 'Tu supprimes un fichier d’iCloud Drive sur ton iPad. Que devient-il sur ton autre appareil ?', ['Il disparaît aussi', 'Il reste, car c’est une copie', 'Il passe dans « Sur mon iPad »'], 'Le cloud est synchronisé : un changement se fait partout.']
        ] },
      { f: 'ordre', t: 'Tu reçois un PDF par e-mail. Mets les étapes dans l’ordre pour l’enregistrer.', par: [[0, 1, 2], [3, 4, 5]],
        o: ['Ouvrir le document', 'Toucher le carré avec une flèche vers le haut', 'Choisir « Enregistrer dans Fichiers »', 'Choisir OneDrive', 'Ouvrir le dossier du cours', 'Vérifier le nom, puis toucher « Enregistrer »'],
        pts: [
          [1, 'Tu as ouvert un PDF reçu par e-mail. Que touches-tu pour l’enregistrer ?', ['Le bouton de partage, puis « Enregistrer dans Fichiers »', 'La loupe, puis « Rechercher »', 'La corbeille, puis « Récupérer »'], 'Le bouton de partage est le carré avec une flèche vers le haut.'],
          [1, 'Tu enregistres un document. Que vérifies-tu juste avant de toucher « Enregistrer » ?', ['Le dossier et le nom du fichier', 'La batterie de l’iPad', 'La couleur du dossier'], 'Dix secondes maintenant t’évitent de longues recherches plus tard.']
        ] },
      { f: 'qcm', pts: [[1, 'Tu as copié dans tes notes le lien d’un document partagé par ton groupe. Un élève supprime ce document. Que te reste-t-il ?', ['Rien : le lien ne s’ouvre plus', 'Une copie, car j’avais le lien', 'Le document, mais sans les images'], 'Un lien est seulement une adresse. Pour garder le document, il faut enregistrer le fichier.']] },
      { f: 'trous', t: 'Complète ces conseils pour les téléchargements.', texte: 'Une fiche venue de Safari arrive d’habitude dans le dossier ___. Tu ne la vois pas ? Essaie la loupe, ou la rubrique ___, qui montre les derniers fichiers utilisés. Ensuite, ___ la fiche avec un nom clair et ___-la dans le dossier de son cours.',
        mots: ['Téléchargements', 'Récents', 'renomme', 'déplace'], pieges: ['Corbeille', 'Favoris', 'imprime', 'duplique'], par: [[0, 1], [2, 3]],
        pts: [
          [4, 'Quelle rubrique de Fichiers montre les derniers fichiers utilisés ?', ['Récents', 'Favoris', 'Tags'], 'Les favoris, eux, gardent tes dossiers importants.'],
          [4, 'Tu as retrouvé une fiche dans Téléchargements. Que fais-tu ensuite ?', ['Je la renomme et je la déplace', 'Je la laisse là pour la prochaine fois', 'Je la télécharge une seconde fois'], 'Téléchargements se remplit vite : on range chaque document dans son cours.']
        ] },
      { f: 'cocher', t: 'Quels noms permettent de savoir le cours ET le sujet, sans ouvrir le fichier ?', o: [['Maths_Exercice_12_Fractions.pdf', 1], ['Histoire_Chateau_fort.jpeg', 1], ['Neerlandais_Vocabulaire_ecole.docx', 1], ['Final_final2.pdf', 0], ['Exercice_important_mardi.docx', 0], ['IMG_4471_ecole.jpeg', 0]],
        pts: [
          [3, 'Quel nom indique le cours et le sujet ?', ['Histoire_Chateau_fort.jpeg', 'Photo_ecole_mardi.jpeg', 'IMG_4471_ecole.jpeg'], 'Dans deux mois, tu sauras encore ce que contient ce fichier.'],
          [3, 'Pourquoi « Exercice_important_mardi.docx » est-il un mauvais nom ?', ['On ne sait ni le cours ni le sujet', 'Il est écrit avec des traits bas', 'Il se termine par .docx'], 'Dans un mois, tu auras oublié de quel mardi il s’agit.']
        ] },
      { f: 'qcm', pts: [[5, 'Dans le train, sans Internet, tu modifies ton exposé gardé dans OneDrive. À l’école, le PC montre l’ancienne version. Pourquoi ?', ['Ton iPad n’a pas encore synchronisé le fichier', 'OneDrive garde seulement la première version', 'Le PC ne peut pas lire un fichier modifié sur iPad'], 'Reconnecte ton iPad au Wi-Fi et vérifie la synchronisation avant de changer d’appareil.']] }
    ]
  },
  'les-formats-de-fichiers': {
    id: 'fm-eval', parfait: 'Parfait ! Aucun format ne te résiste.',
    notions: [
      { t: 'Lire le nom d’un fichier', tab: 'decouvrir' },
      { t: 'Reconnaître la famille', tab: 'trier' },
      { t: 'Trouver la bonne app', tab: 'logiciels' },
      { t: 'Connaître les équivalences', tab: 'logiciels' },
      { t: 'Enregistrer ou exporter', tab: 'exporter' },
      { t: 'Choisir le format adapté', tab: 'exporter' }
    ],
    etapes: [
      { f: 'exporter', t: 'Ton affiche est prête. L’imprimerie veut un fichier où rien ne peut bouger. Noé, qui a un PC avec Word, doit encore corriger le texte. Envoie la bonne copie à chacun.',
        doc: 'Affiche tournoi', page: '<strong>Tournoi de ping-pong</strong><p>Mercredi 13 h 30</p><p>Salle de gym</p><p>Inscris-toi avant lundi !</p>',
        formats: [['PDF', 'Exporter en PDF'], ['Word', 'Exporter en Word'], ['EPUB', 'Exporter en EPUB'], ['Pages', 'Envoyer le document Pages']], vers: [['l’imprimerie', 'PDF'], ['Noé', 'Word']],
        attendu: ['La copie PDF va à l’imprimerie', 'La copie Word va à Noé'],
        pts: [
          [5, 'L’imprimerie veut une affiche où rien ne peut bouger. Quel format envoies-tu ?', ['PDF', 'Word', 'Pages'], 'Le PDF fige la mise en page : il s’affiche partout de la même façon.'],
          [5, 'Noé doit corriger ton texte sur un PC, avec Word. Quelle copie lui envoies-tu ?', ['Une copie Word', 'Une copie PDF', 'Le document Pages'], 'Word ouvre et modifie un .docx. Il ne sait pas lire un .pages.']
        ] },
      { f: 'reperer', fichiers: true, avec: 'La clé USB de la classe', t: 'Yanis a un PC, sans aucune app d’Apple. Quels fichiers ne pourra-t-il sans doute pas ouvrir ?',
        messages: [['budget.numbers', 1], ['expose-volcans.key', 1], ['lettre-au-directeur.pages', 1], ['plan-de-classe.pdf', 0], ['notes.xlsx', 0], ['sortie-zoo.jpg', 0], ['invitation.docx', 0], ['chant.mp3', 0]],
        pts: [
          [3, 'Quels formats posent problème sur un PC sans app d’Apple ?', ['.pages, .key et .numbers', '.pdf, .jpg et .mp3', '.docx, .pptx et .xlsx'], 'Ces trois formats viennent des apps d’Apple. On exporte donc une copie avant de partager.'],
          [3, 'Lequel de ces fichiers s’ouvre sur presque tous les appareils ?', ['plan.pdf', 'plan.key', 'plan.pages'], 'Le PDF, les images .jpg et le son .mp3 se lisent presque partout.']
        ] },
      { f: 'classer', t: 'Dans quelle famille va chaque fichier ? Regarde seulement la fin du nom !', boites: ['Image', 'Son', 'Vidéo', 'Texte'], par: [[0, 1, 2], [3, 4, 5]],
        cartes: [['film-prefere.docx', 3], ['photo-de-groupe.mp4', 2], ['chanson-du-chat.png', 0], ['video-gag.gif', 0], ['texte-lu-par-lea.wav', 1], ['musique-de-fete.mov', 2]],
        pts: [
          [1, 'À quelle famille appartient « photo-de-groupe.mp4 » ?', ['Vidéo', 'Image', 'Son'], 'Le nom peut tromper. C’est l’extension .mp4 qui indique la famille.'],
          [1, 'À quelle famille appartient « texte-lu-par-lea.wav » ?', ['Son', 'Texte', 'Vidéo'], '.wav est un format de son, même si le nom parle d’un texte.']
        ] },
      { f: 'placer', t: 'Sur ton iPad, quelle app te permet de modifier chaque fichier ?', cibles: ['app:pages|Pages', 'app:numbers|Numbers', 'app:keynote|Keynote', 'app:garageband|GarageBand', 'app:imovie|iMovie', 'app:livres|Livres'],
        cartes: [['points-tournoi.xlsx', 1], ['expose-loup.pptx', 2], ['recit.docx', 0], ['melodie.wav', 3], ['montage-sortie.mov', 4]], par: [[0, 1, 2], [3, 4]],
        pts: [
          [2, 'Sans Excel, quelle app de l’iPad peut modifier « points.xlsx » ?', ['Numbers', 'Pages', 'Keynote'], '.xlsx est un tableur. Dans la suite d’Apple, le tableur s’appelle Numbers.'],
          [2, 'Quelle app ouvres-tu pour travailler un fichier .wav ?', ['GarageBand', 'iMovie', 'Livres'], '.wav est un son. GarageBand sert à créer et modifier des sons.']
        ] },
      { f: 'ecrire', label: 'L’extension', bon: ['pages', '.pages'], t: 'Un fichier s’appelle « club.photo.2026.pages ». Quelle est son extension ?',
        pts: [[0, 'Quelle est l’extension de « club.photo.2026.pages » ?', ['.pages', '.photo', '.2026'], 'L’extension est toujours après le dernier point.']] },
      { f: 'qcm', pts: [[0, 'Le professeur demande un PDF. Noa change la fin du nom : « expose.docx » devient « expose.pdf ». Que reçoit le professeur ?', ['Un fichier Word mal étiqueté, qui risque de ne pas s’ouvrir', 'Un vrai PDF, avec la même mise en page', 'Deux fichiers : un Word et un PDF'], 'Changer l’extension ne transforme pas le fichier. Pour obtenir un PDF, il faut exporter.']] },
      { f: 'trous', t: 'Complète : enregistrer ou exporter ?', texte: '« ___ », c’est garder ton travail pour le modifier plus tard dans la même app. « ___ », c’est créer une copie dans un autre ___. Après l’export, ton fichier d’origine reste ___.',
        mots: ['Enregistrer', 'Exporter', 'format', 'intact'], pieges: ['Renommer', 'Supprimer', 'dossier', 'vide'], par: [[0, 1], [2, 3]],
        pts: [
          [4, 'Quelle action crée une copie dans un autre format ?', ['Exporter', 'Enregistrer', 'Renommer'], 'Enregistrer garde le format de l’app.'],
          [4, 'Tu as exporté ton document Pages en PDF. Tu vois une faute. Que fais-tu ?', ['Je corrige dans Pages, puis j’exporte encore', 'Je corrige dans le PDF, Pages suivra', 'Je recommence tout : le document Pages est perdu'], 'L’original est intact. Le PDF est une copie : il ne change pas tout seul.']
        ] }
    ]
  },
  'explorateur-dinternet': {
    id: 'xp-eval', parfait: 'Parfait ! Tu sais comment une page arrive jusqu’à toi.',
    notions: [
      { t: 'Savoir qui fait quoi', tab: 'bases' },
      { t: 'Distinguer adresse IP et adresse MAC', tab: 'bases' },
      { t: 'Trouver la cause d’une panne', tab: 'bases' },
      { t: 'Comprendre le DNS et les paquets', tab: 'bases' },
      { t: 'Suivre le voyage d’une page', tab: 'lab' },
      { t: 'Comparer HTTP et HTTPS', tab: 'compare' }
    ],
    etapes: [
      { f: 'enquete', t: 'Le site du club ne s’affiche pas sur ton iPad. Trouve d’où vient la panne.', url: 'club-de-judo.example', ecran: 'Safari ne peut pas ouvrir la page.',
        tests: [['Ouvrir un autre site sur ton iPad', 'Il s’ouvre tout de suite.', 1], ['Ouvrir le site du club sur un autre appareil, avec un autre réseau', 'Il ne s’ouvre pas non plus.', 1], ['Regarder la batterie de l’iPad', 'Il reste 82 %.', 0], ['Augmenter la luminosité de l’écran', 'La page ne s’affiche toujours pas.', 0]],
        causes: ['Le serveur du club', 'La box de la maison', 'Le Wi-Fi de ton iPad', 'L’écran de ton iPad'],
        attendu: ['Conclure : le serveur du club', 'Avoir testé un autre site ET un autre appareil'],
        pts: [
          [2, 'Un seul site ne s’ouvre pas, sur aucun appareil. D’où vient sans doute la panne ?', ['Du serveur de ce site', 'De ta box', 'De ton iPad'], 'Si les autres sites marchent, ta connexion est bonne. Le problème est chez ce site.'],
          [2, 'Un site ne s’ouvre pas. Quels tests t’aident à trouver la cause ?', ['Essayer un autre site, puis un autre appareil', 'Regarder la batterie, puis la luminosité', 'Changer le nom de l’iPad, puis le fond d’écran'], 'On change une seule chose à la fois et on regarde ce qui marche encore.']
        ] },
      { f: 'ordre', t: 'Tu tapes l’adresse d’un site en HTTPS. Remets le voyage dans l’ordre.', par: [[0, 1, 2], [3, 4, 5]],
        o: ['L’iPad demande au DNS l’adresse IP du site', 'Le DNS répond avec l’adresse IP', 'L’iPad et le serveur ouvrent une connexion protégée', 'L’iPad demande la page', 'Le serveur envoie la page en paquets', 'L’iPad remet les paquets en ordre et affiche la page'],
        pts: [
          [4, 'Que doit connaître ton iPad avant de contacter le serveur d’un site ?', ['Son adresse IP', 'Son adresse MAC', 'Son mot de passe'], 'C’est le DNS qui la donne : il est donc interrogé en premier.'],
          [4, 'Que se passe-t-il juste après l’ouverture de la connexion ?', ['L’iPad demande la page', 'Le DNS envoie la page', 'L’iPad affiche la page'], 'Le serveur n’envoie rien tant que la page n’est pas demandée.']
        ] },
      { f: 'classer', t: 'Adresse IP ou adresse MAC ? Range chaque carte.', boites: ['Adresse IP', 'Adresse MAC'], par: [[0, 1, 2], [3, 4, 5]],
        cartes: [['10.0.0.42', 0], ['Elle change quand tu passes de la maison à l’école.', 0], ['Elle est donnée par le fabricant.', 1], ['B8:27:EB:4F:10:9A', 1], ['Elle est donnée par le routeur.', 0], ['Elle dit qui est l’appareil, pas où il se trouve.', 1]],
        pts: [
          [1, 'Quelle adresse ton ordinateur portable reçoit-il du routeur quand il change de lieu ?', ['Une nouvelle adresse IP', 'Une nouvelle adresse MAC', 'Un nouveau nom de domaine'], 'L’adresse IP dit où se trouve l’appareil : elle change avec le réseau.'],
          [1, 'À quoi reconnais-tu une adresse MAC ?', ['Six paires de chiffres et de lettres', 'Quatre nombres séparés par des points', 'Un nom suivi de .be'], 'Par exemple B8:27:EB:4F:10:9A. Quatre nombres avec des points, c’est une adresse IP.']
        ] },
      { f: 'trous', t: 'Qui fait quoi ? Complète.', texte: 'Ton iPad est le ___ : il demande une page. Le ___ de la maison choisit par où passe la demande. La page est gardée sur un ___, allumé jour et nuit. Et pour trouver son adresse IP à partir de son nom, il y a le ___.',
        mots: ['client', 'routeur', 'serveur', 'DNS'], pieges: ['paquet', 'clavier', 'fabricant', 'HTTPS'], par: [[0, 1, 2], [3]],
        pts: [
          [0, 'Quel rôle joue ton iPad quand tu ouvres un site ?', ['Le client', 'Le serveur', 'Le routeur'], 'Le client demande, le routeur aiguille, le serveur répond.'],
          [3, 'Qui traduit « musee.be » en adresse IP ?', ['Le DNS', 'Le routeur', 'Le HTTPS'], 'Le DNS ressemble aux contacts de ton téléphone : un nom d’un côté, un numéro de l’autre.']
        ] },
      { f: 'qcm', pts: [[3, 'Une photo voyage en 4 paquets. Ils arrivent dans cet ordre : 1, 3, 4, puis 2. Que fait ton iPad ?', ['Il les remet dans l’ordre grâce à leurs numéros', 'Il affiche la photo avec les morceaux mélangés', 'Il garde seulement le premier paquet'], 'Les paquets peuvent prendre des chemins différents. Leur numéro permet de tout reconstruire.']] },
      { f: 'cocher', t: 'Un site en HTTPS te promet un iPad gratuit. Que garantit vraiment le HTTPS ?', o: [['Les messages échangés avec le site sont chiffrés', 1], ['Une personne sur le même Wi-Fi ne peut pas lire ce que tu écris', 1], ['Le site est honnête', 0], ['Le cadeau existe vraiment', 0], ['Les informations du site sont vraies', 0]],
        pts: [
          [5, 'Que protège le HTTPS ?', ['Ce qui voyage entre toi et le site', 'Toi, contre tous les sites malhonnêtes', 'Ton iPad, contre les pannes'], 'Le contenu est chiffré : on ne peut pas le lire en chemin.'],
          [5, 'Un site malhonnête peut-il être en HTTPS ?', ['Oui, HTTPS ne dit rien de son honnêteté', 'Non, HTTPS est réservé aux sites sérieux', 'Non, Safari bloque toujours ces sites'], 'HTTPS protège le trajet, pas la personne au bout. Vérifie aussi le nom du site.']
        ] },
      { f: 'qcm', pts: [[2, 'Dans le salon, tout le monde a Internet, sauf toi : aucun site ne s’ouvre sur ton iPad. Que vérifies-tu d’abord ?', ['Que ton iPad est bien connecté au Wi-Fi', 'Que la box est allumée', 'Que le serveur du site fonctionne'], 'La box marche pour les autres, et aucun site ne s’ouvre : le problème est sur ton iPad.']] },
      { f: 'qcm', pts: [[0, 'Tu éteins ton iPad le soir. Le site du musée reste-t-il en ligne ?', ['Oui, il est gardé sur un serveur', 'Non, il était dans mon iPad', 'Non, le routeur l’efface la nuit'], 'Ton iPad reçoit seulement une copie de la page. Le site, lui, est sur un serveur.']] }
    ]
  },
  /* ---- Unité 2 ---- */
  'maitriser-les-e-mails': {
    id: 'ml-eval', parfait: 'Parfait ! Ta boîte mail est entre de bonnes mains.',
    notions: [
      { t: 'Lire une adresse e-mail', tab: 'decouvrir' },
      { t: 'Choisir À, Cc ou Cci', tab: 'rediger' },
      { t: 'Rédiger un message clair', tab: 'rediger' },
      { t: 'Se repérer dans la messagerie', tab: 'gerer' },
      { t: 'Répondre, transférer, ranger', tab: 'traiter' },
      { t: 'Repérer un e-mail suspect', tab: 'suspect' }
    ],
    etapes: [
      { f: 'rediger', app: 'mail', titre: 'Nouveau message', t: 'Demande à M. Renard un local pour le tournoi d’échecs. Tiens la directrice au courant. Les douze joueurs reçoivent aussi le message, mais personne ne doit voir leurs adresses.',
        contacts: ['Les 12 joueurs', 'M. Renard', 'Mme Leroy, directrice'], par: [[0, 1], [2], [3, 5], [4, 6]],
        champs: [
          { l: 'À', c: [1] }, { l: 'Cc', c: [2] }, { l: 'Cci', c: [0] },
          { l: 'Objet', o: ['Demande de local pour le tournoi d’échecs', 'Une question très importante', 'Mercredi !!!'] },
          { l: 'Début', o: ['Bonjour Monsieur,', 'Coucou tout le monde !', 'M. Renard !'] },
          { l: 'Demande', o: ['Pourrions-nous utiliser le local 12 ce mercredi, de 13 h 30 à 15 h ?', 'Pourrions-nous avoir un local un de ces jours pour le tournoi ?', 'Il nous faut le local 12, dites-moi vite si c’est bon.'] },
          { l: 'Fin', o: ['Merci d’avance. Inès Dubois, 1re B', 'Merci d’avance. Votre élève préférée', 'Répondez-moi aujourd’hui. Inès'] }
        ],
        pts: [
          [1, 'Tu écris à M. Renard et tu veux tenir la directrice au courant. Quels champs utilises-tu ?', ['À pour M. Renard, Cc pour la directrice', 'Cc pour M. Renard, À pour la directrice', 'Cci pour les deux'], 'À : la personne qui doit répondre. Cc : celle que tu informes, à la vue de tous.'],
          [1, 'Douze joueurs reçoivent ton message, sans que personne voie leurs adresses. Quel champ choisis-tu ?', ['Cci', 'Cc', 'À'], 'Avec Cci, la copie est cachée : aucune adresse n’est montrée aux autres.'],
          [2, 'Quelle demande permet à un professeur de répondre tout de suite ?', ['« Le local 12, ce mercredi de 13 h 30 à 15 h ? »', '« Un local, un de ces jours, pour un tournoi ? »', '« Le local 12, dites-moi vite si c’est bon ! »'], 'Le lieu, le jour et l’heure sont donnés, et la question reste polie.'],
          [2, 'Quelle fin de message convient pour un professeur ?', ['« Merci d’avance. Inès Dubois, 1re B »', '« Merci d’avance. Votre élève préférée »', '« Répondez-moi aujourd’hui. Inès »'], 'Une formule polie, puis prénom, nom et classe : le professeur sait qui lui écrit.']
        ] },
      { f: 'boite', t: 'Tu es élève en 1re B. Traite ces cinq messages : choisis le bon geste pour chacun.', actions: ['Répondre', 'Répondre à tous', 'Transférer', 'Archiver', 'Signaler'], par: [[0, 1], [2, 3], [4]],
        mails: [
          { de: 'Mme Simon', adr: 'simon@ecole.be', a: 'les 60 élèves de 1re', objet: 'Ton stage de sport', corps: 'Bonjour,<br>Quel sport choisis-tu ? Chaque réponse est personnelle : elle ne regarde que toi et moi.', r: 0 },
          { de: 'Adam', adr: 'adam@ecole.be', a: 'toi, Lina, Hugo', objet: 'Expo : quelle heure ?', corps: 'Salut,<br>On se retrouve à quelle heure demain ? On doit tous être au courant de l’heure de chacun.', r: 1 },
          { de: 'Secrétariat', adr: 'secretariat@ecole.be', a: 'toi', objet: 'Papier à faire signer', corps: 'Bonjour,<br>Un de tes parents doit recevoir ce document et le signer. Nous n’avons pas son adresse.', r: 2 },
          { de: 'M. Petit', adr: 'petit@ecole.be', a: 'la classe de 1re B', objet: 'Matière de l’examen de juin', corps: 'Bonjour,<br>Voici la liste des chapitres. Il n’y a rien à faire maintenant, mais tu en auras besoin en juin.', r: 3 },
          { de: 'Aide e-classe', adr: 'aide@ecole.be.compte-verif.com', a: 'toi', objet: 'Ton compte se termine ce soir', corps: 'Bonjour,<br>Pour garder ton compte, renvoie-nous ton mot de passe avant 20 h. Merci pour ta confiance.', r: 4 }
        ],
        pts: [
          [4, 'Adam demande à tout le groupe : « On se voit à quelle heure ? » Chacun doit connaître l’heure des autres. Quel bouton choisis-tu ?', ['Répondre à tous', 'Répondre', 'Transférer'], '« Répondre » enverrait ta réponse à Adam seulement. Les autres ne sauraient rien.'],
          [4, 'Un parent doit recevoir un document que le secrétariat t’a envoyé. Que fais-tu ?', ['Je transfère le message', 'Je réponds à tous', 'J’archive le message'], 'Transférer envoie le message reçu à une nouvelle personne.'],
          [5, 'Un message vient de « aide@ecole.be.compte-verif.com » et demande ton mot de passe. Que fais-tu ?', ['Je le signale', 'Je réponds avec mon mot de passe', 'Je l’archive pour ce soir'], 'Le vrai domaine est compte-verif.com, pas ecole.be. Et personne ne demande un mot de passe par e-mail.']
        ] },
      { f: 'cocher', t: 'Quelles adresses e-mail sont bien écrites, selon les conseils du cours ?', o: [['club_photo7@musee.org', 1], ['l.petit-jean@ecole.be', 1], ['info@piscine-nivelles.be', 1], ['tom@petit@ecole.be', 0], ['zoé.martin@ecole.be', 0], ['nour.benali.ecole.be', 0]],
        pts: [
          [0, 'Quelle adresse est bien écrite ?', ['club_photo7@musee.org', 'club photo7@musee.org', 'club_photo7.musee.org'], 'Le tiret bas et les chiffres sont permis. L’espace, non, et il faut toujours une arobase.'],
          [0, 'Pourquoi « tom@petit@ecole.be » ne peut-elle pas fonctionner ?', ['Il y a deux arobases', 'Il manque une majuscule', 'Il manque un chiffre'], 'Une adresse contient une seule arobase, entre le nom d’utilisateur et le domaine.']
        ] },
      { f: 'classer', t: 'Dans quel dossier se trouve chaque message ?', boites: ['Brouillons', 'Boîte d’envoi', 'Envoyés', 'Spam'], par: [[0, 1, 2], [3, 4, 5]],
        cartes: [['Écrit dans le train sans Internet. Tu as touché « Envoyer ».', 1], ['Commencé hier soir, puis laissé de côté.', 0], ['Ton travail, bien parti ce matin.', 2], ['Une fausse loterie, écartée par ta messagerie.', 3], ['Il attend le retour du Wi-Fi pour partir.', 1], ['Prêt, mais tu n’as pas encore touché « Envoyer ».', 0]],
        pts: [
          [3, 'Sans Internet, tu touches « Envoyer ». Où se trouve ton message ?', ['Dans la boîte d’envoi', 'Dans les éléments envoyés', 'Dans les brouillons'], 'Il attend dans la boîte d’envoi. Il partira au retour du réseau.'],
          [3, 'Ton message est prêt, mais tu n’as pas touché « Envoyer ». Où se trouve-t-il ?', ['Dans les brouillons', 'Dans la boîte d’envoi', 'Dans les éléments envoyés'], 'Tant que tu n’as pas demandé l’envoi, c’est un brouillon.']
        ] },
      { f: 'cocher', t: 'Quels liens mènent vraiment au site bibliotheque.be ?', o: [['https://www.bibliotheque.be/livres', 1], ['https://jeunes.bibliotheque.be', 1], ['https://bibliotheque.be/compte/aide', 1], ['https://bibliotheque.be.mon-livre.com', 0], ['https://bibliotheque-be.info', 0], ['https://www.biblioteque.be/livres', 0]],
        pts: [
          [5, 'Quel lien mène vraiment à bibliotheque.be ?', ['https://jeunes.bibliotheque.be', 'https://bibliotheque.be.mon-livre.com', 'https://bibliotheque-be.info'], 'Le vrai nom du site est juste avant le premier « / ». Ici : bibliotheque.be.'],
          [5, 'Pourquoi « www.biblioteque.be » est-il suspect ?', ['Il manque une lettre au nom', 'Il commence par www', 'Il se termine par .be'], 'Une seule lettre change, et c’est un autre site. Les pirates comptent sur ta lecture rapide.']
        ] },
      { f: 'ecrire', label: 'Le nom de domaine', large: 16, bon: ['musee-tintin.org', '@musee-tintin.org'], t: 'Voici une adresse : visites.ecoles@musee-tintin.org. Écris son nom de domaine.',
        pts: [[0, 'Quel est le nom de domaine de « visites.ecoles@musee-tintin.org » ?', ['musee-tintin.org', 'visites.ecoles', '.org'], 'C’est tout ce qui suit l’arobase : le nom et son extension.']] },
      { f: 'qcm', pts: [[2, 'Tu viens d’envoyer ton exposé à ta professeure. Aïe : tu as oublié la pièce jointe ! Que fais-tu ?', ['J’envoie un second e-mail poli, avec le fichier', 'J’attends qu’elle me le réclame', 'Je renvoie le même e-mail, en espérant que le fichier suive'], 'Une phrase suffit : « Voici le fichier oublié. » Et la prochaine fois, relis avant d’envoyer.']] }
    ]
  },
  'communiquer-a-lere-du-numerique': {
    id: 'cm-eval', parfait: 'Parfait ! Tu choisis le bon outil et tu gardes le contrôle.',
    notions: [
      { t: 'Choisir entre message et e-mail', tab: 'choisir' },
      { t: 'Adapter son message', tab: 'pratiques' },
      { t: 'Repérer les pièges d’une appli', tab: 'snapchat' },
      { t: 'Garder le contrôle', tab: 'snapchat' },
      { t: 'Comprendre les recommandations', tab: 'recommandations' },
      { t: 'Suivre le trajet d’un e-mail', tab: 'fournisseurs' }
    ],
    etapes: [
      { f: 'reglages', titre: 'Réglages de l’appli', t: 'Zoé aime son appli de photos, mais elle veut trois choses : que ses amis ne voient plus où elle est, que l’appli ne l’appelle plus sans arrêt, et que les inconnus ne puissent plus lui écrire.',
        lignes: [['Mode fantôme', 'Cache ta position sur la carte', 0, 1], ['Notifications', 'Un son et un message à chaque nouveauté', 1, 0], ['Qui peut m’écrire ?', '', 0, 1, ['Tout le monde', 'Mes amis']], ['Mode sombre', 'Fond noir, texte clair', 0, 0], ['Enregistrer mes photos', 'Garde une copie sur ton appareil', 1, 1]],
        attendu: ['Mode fantôme activé, notifications coupées, « Mes amis » choisi', 'Aucun autre réglage changé'],
        pts: [
          [3, 'Tu ne veux plus que tes amis voient ta position. Quel réglage changes-tu ?', ['J’active le mode fantôme', 'Je coupe le mode sombre', 'Je coupe les notifications'], 'Le mode fantôme cache ta position à tes amis.'],
          [3, 'Une appli t’appelle sans arrêt. Que règles-tu ?', ['Je coupe ses notifications', 'J’active le mode sombre', 'Je baisse la luminosité'], 'Sans notifications, c’est toi qui décides quand tu ouvres l’appli.']
        ] },
      { f: 'qcm', pts: [[3, 'Le mode fantôme est activé. Qui peut encore recevoir ta position ?', ['L’appli elle-même', 'Tous mes amis', 'Absolument personne'], 'Tes amis ne te voient plus. Pour ne rien envoyer du tout, bloque la localisation dans les réglages de l’appareil.']] },
      { f: 'moderer', titre: 'Mon fil de vidéos', t: 'Tu veux voir plus de vidéos de dessin et moins de vidéos de farces. Que fais-tu devant chaque vidéo ?', actions: ['Regarder en entier', 'Commenter « Nul ! »', 'Pas intéressé'], par: [[0, 1, 2], [3, 4]],
        posts: [['', 'Un dragon en cinq coups de crayon', 0], ['', 'Trois erreurs à éviter à l’aquarelle', 0], ['', 'Ombres et lumière : ma méthode', 0], ['', 'Il cache un faux serpent dans le lit', 2], ['', 'On piège le voisin avec un ballon d’eau', 2]],
        pts: [
          [4, 'Quel geste dit à l’appli que tu aimes un genre de vidéo ?', ['La regarder jusqu’au bout', 'La passer après deux secondes', 'Fermer l’appli'], 'L’algorithme note ce que tu regardes en entier, puis propose des vidéos du même genre.'],
          [4, 'Une vidéo t’énerve. Pourquoi ne pas écrire « Nul ! » en commentaire ?', ['L’appli y voit un signe d’intérêt', 'Le commentaire efface la vidéo', 'Le commentaire coupe le son'], 'Tu as réagi : l’appli risque d’en proposer d’autres. « Pas intéressé » est plus clair.']
        ] },
      { f: 'qcm', pts: [[4, 'Deux amis ouvrent la même appli à la même seconde. Pourquoi ne voient-ils pas les mêmes vidéos ?', ['L’appli a observé des goûts différents chez chacun', 'Les vidéos sont tirées au hasard', 'L’un des deux a un appareil plus récent'], 'Chaque geste donne un indice. Peu à peu, chaque fil devient différent.']] },
      { f: 'classer', t: 'Quel outil est le plus adapté ? Pense à la personne, à l’urgence et à la trace.', boites: ['Messagerie', 'E-mail'], par: [[0, 1, 2], [3, 4, 5]],
        cartes: [['Dire à Adam que ton train a dix minutes de retard', 0], ['Rendre un dossier de dix pages à ta professeure', 1], ['Choisir vite un film avec trois amis', 0], ['Expliquer une longue absence à la direction', 1], ['T’inscrire au club de tennis, avec un document à joindre', 1], ['Demander à une amie la page du devoir de demain', 0]],
        pts: [
          [0, 'Ton train a dix minutes de retard et Adam t’attend. Quel outil choisis-tu ?', ['La messagerie', 'L’e-mail', 'Une lettre'], 'C’est court, urgent et pour un ami.'],
          [0, 'Tu dois expliquer une longue absence à la direction. Quel outil choisis-tu ?', ['L’e-mail', 'Un message éphémère', 'Un message vocal'], 'Le message est officiel et détaillé, et il faut en garder une trace.']
        ] },
      { f: 'reperer', avec: 'E-mail à la direction', aide: 'Touche toutes les phrases à changer. Touche encore pour annuler.', t: 'Nina écrit à la direction de l’école. Quelles phrases doit-elle changer ?',
        messages: [['Slt !', 1], ['Je vous écris au sujet de mon casier.', 0], ['Il ne ferme plus depuis lundi.', 0], ['C’est trop la honte, faites qqch.', 1], ['Pourriez-vous demander une réparation ?', 0], ['Répondez vite svp !!!', 1], ['Nina Roland, 1re C', 0]],
        pts: [
          [1, 'Quelle phrase ne convient pas dans un e-mail à la direction ?', ['« C’est trop la honte, faites qqch. »', '« Il ne ferme plus depuis lundi. »', '« Je vous écris au sujet de mon casier. »'], 'On écrit en phrases complètes, sans abréviations, quand le message est officiel.'],
          [1, 'Quelle phrase peut rester dans un e-mail à la direction ?', ['« Pourriez-vous demander une réparation ? »', '« Répondez vite svp !!! »', '« Slt ! »'], 'La demande est claire et polie.']
        ] },
      { f: 'classer', t: 'Quel mécanisme de l’appli se cache derrière chaque histoire ?', boites: ['Flammes', 'Carte', 'Filtres', 'Messages éphémères'], par: [[0, 1, 2], [3, 4, 5]],
        cartes: [['Noé envoie une photo de son plafond à 23 h 55.', 0], ['Lina découvre une fête où elle n’est pas invitée.', 1], ['Sami trouve son vrai visage moins beau qu’avant.', 2], ['Une photo gênante réapparaît, alors qu’elle avait disparu.', 3], ['Un contact devine quand la maison de Tom est vide.', 1], ['En vacances, Ana cherche du Wi-Fi pour sauver un nombre.', 0]],
        pts: [
          [2, 'Noé envoie chaque soir une photo de son plafond. Quel mécanisme l’y pousse ?', ['Les flammes', 'Les filtres', 'La carte'], 'Il n’a rien à dire : il a peur de perdre son compteur.'],
          [2, 'Une photo « effacée » réapparaît. Comment est-ce possible ?', ['Quelqu’un a fait une capture d’écran', 'La carte l’a enregistrée', 'Un filtre l’a rendue visible'], 'Un message éphémère peut être copié avant de disparaître.']
        ] },
      { f: 'ordre', t: 'Tu écris à emma@outlook.com. Remets le trajet de ton e-mail dans l’ordre.', par: [[0, 1, 2], [3, 4, 5]],
        o: ['Tu touches « Envoyer »', 'Le serveur de ton fournisseur reçoit le message', 'Ce serveur lit « outlook.com » dans l’adresse', 'Il transmet le message au serveur d’Outlook', 'Le message est déposé dans la boîte d’Emma', 'Emma ouvre sa messagerie et lit ton message'],
        pts: [
          [5, 'Comment ton fournisseur sait-il où envoyer un e-mail pour emma@outlook.com ?', ['Il lit le nom de domaine, outlook.com', 'Il lit le prénom, emma', 'Il lit l’objet du message'], 'Le nom de domaine indique le fournisseur du destinataire.'],
          [5, 'L’iPad d’Emma est éteint quand ton e-mail arrive. Où attend-il ?', ['Sur le serveur de son fournisseur', 'Sur ton iPad', 'Dans son iPad éteint'], 'Le serveur garde le message. Emma le lira quand elle ouvrira sa messagerie.']
        ] }
    ]
  },
  'travailler-a-plusieurs': {
    id: 'co-eval', parfait: 'Parfait ! Toute équipe voudrait travailler avec toi.',
    notions: [
      { t: 'Choisir le bon outil', tab: 'outil' },
      { t: 'Partager un document', tab: 'coecrire' },
      { t: 'Respecter le travail des autres', tab: 'coecrire' },
      { t: 'Se partager les rôles', tab: 'ensemble' },
      { t: 'Écrire un message utile', tab: 'ensemble' },
      { t: 'Créer un sondage respectueux', tab: 'collecter' }
    ],
    etapes: [
      { f: 'reglages', app: 'keynote', titre: 'Partager « Expo volcans »', t: 'Tu partages la présentation avec les trois autres élèves de ton groupe. Ils entrent grâce à un lien et ils doivent pouvoir écrire. Personne d’autre ne doit recevoir ce lien.',
        lignes: [['Qui a accès ?', '', 0, 1, ['Moi seulement', 'Toute personne disposant du lien']], ['Que peuvent-ils faire ?', '', 0, 1, ['Lire', 'Modifier']], ['Où coller le lien ?', '', 0, 1, ['Canal Général', 'Canal du groupe']], ['Afficher qui participe', 'Montre en couleur où les autres écrivent', 1, 1], ['Lancer la présentation en boucle', 'Elle recommence toute seule à la fin', 0, 0]],
        attendu: ['Accès par le lien, droit de modifier, lien collé dans le canal du groupe', 'Aucun autre réglage changé'],
        pts: [
          [1, 'Ton groupe ouvre ta présentation, mais personne ne peut écrire. Quel réglage changes-tu ?', ['« Lire » devient « Modifier »', '« Afficher qui participe » est coupé', 'La présentation passe en boucle'], 'Avec « Lire », les autres voient le fichier sans pouvoir y travailler.'],
          [1, 'Pourquoi ne pas coller le lien dans le canal Général ?', ['Toute personne qui a le lien peut entrer', 'Le lien ne fonctionne pas dans Teams', 'Le canal Général efface les liens'], 'Le lien ouvre la porte du fichier. Il reste donc dans le canal du groupe.']
        ] },
      { f: 'qcm', pts: [[1, 'La veille de l’exposé, vous trouvez quatre fichiers : « expo », « expo2 », « expo_final » et « expo_VRAI_final ». Comment l’éviter la prochaine fois ?', ['Travailler tous dans un seul fichier partagé', 'S’envoyer le fichier chaque soir', 'Donner des noms encore plus précis aux copies'], 'Avec un seul fichier, la bonne version est toujours celle qu’on ouvre.']] },
      { f: 'moderer', app: 'keynote', titre: 'Expo volcans', t: 'Vous travaillez dans la même présentation. Que fais-tu dans chaque cas ?', actions: ['Modifier', 'Commenter', 'Ancienne version'], par: [[0, 1, 2], [3, 4]],
        posts: [['', 'La diapo de Léo te semble trop longue.', 1], ['', 'Il y a une faute dans ta propre diapo.', 0], ['', 'Tu ne comprends pas la phrase de Nour.', 1], ['', 'Une diapo entière a disparu pendant la nuit.', 2], ['', 'Quelqu’un a remplacé tous les textes par « blabla ».', 2]],
        pts: [
          [2, 'La diapo de Léo te semble trop longue. Que fais-tu ?', ['Je laisse un commentaire', 'Je coupe la moitié du texte', 'Je refais sa diapo'], 'Tu proposes, et Léo décide : c’est sa partie.'],
          [2, 'Une diapo a disparu pendant la nuit. Que fais-tu ?', ['J’ouvre une ancienne version', 'Je recommence toute la présentation', 'J’écris un commentaire fâché'], 'Le fichier garde ses versions précédentes. On peut en restaurer une.']
        ] },
      { f: 'classer', t: 'Qui parle ? Range chaque phrase chez le bon rôle.', boites: ['Capitaine', 'Messager', 'Vérificateur', 'Designer'], par: [[0, 1, 2], [3, 4, 5]],
        cartes: [['« Il reste deux jours. Qui a encore besoin de temps ? »', 0], ['« Cette photo, on a le droit de l’utiliser ? »', 2], ['« Résumé pour le canal : Nour fait l’intro, Léo la fin. »', 1], ['« Même police partout, et des titres orange. »', 3], ['« Ce chiffre vient d’où ? Je ne trouve pas la source. »', 2], ['« On commence par le plan, puis les images. »', 0]],
        pts: [
          [3, 'Qui demande : « Cette photo, on a le droit de l’utiliser ? »', ['Le vérificateur', 'Le designer', 'Le messager'], 'Le designer choisit les images, mais le vérificateur contrôle les droits et les sources.'],
          [3, 'Qui demande : « Il reste deux jours. Qui a encore besoin de temps ? »', ['Le capitaine', 'Le messager', 'Le vérificateur'], 'Le capitaine organise le travail et surveille les délais.']
        ] },
      { f: 'qcm', pts: [[3, 'La designer a choisi les couleurs et les polices. Elle dit : « J’ai fini ! » Que lui répond le groupe ?', ['« Il te reste ta partie du contenu à créer »', '« Bravo, tu peux te reposer jusqu’à l’exposé »', '« Alors, refais aussi les diapos des autres »'], 'Chaque rôle s’ajoute au travail : tout le monde crée sa partie.']] },
      { f: 'rediger', app: 'teams', titre: 'Canal du groupe 3', t: 'Le groupe vient de se mettre d’accord. Écris le message qui permet à chacun de commencer.', par: [[0], [1, 2]],
        champs: [
          { l: 'Qui fait quoi ?', o: ['Nora écrit l’intro, Sam cherche trois images, je fais la fin.', 'On se partage tout de façon équitable, comme on a dit.', 'Il faut une intro, trois images et une fin.'] },
          { l: 'Pour quand ?', o: ['À terminer pour mardi, 18 h.', 'À terminer le plus vite possible.', 'À terminer avant l’exposé, évidemment.'] },
          { l: 'Et ensuite ?', o: ['On relit ensemble mercredi à midi, dans le fichier partagé.', 'Après, on verra bien.', 'Envoyez-moi vos fichiers, je collerai tout.'] }
        ],
        pts: [
          [4, 'Quel message dit clairement qui fait quoi ?', ['« Nora écrit l’intro, Sam cherche trois images. »', '« On se partage tout de façon équitable. »', '« Il faut une intro et trois images. »'], 'La troisième phrase dit quoi faire, mais pas qui le fait.'],
          [4, 'Quel délai aide vraiment le groupe ?', ['« Pour mardi, 18 h »', '« Le plus vite possible »', '« Avant l’exposé »'], 'Un jour et une heure : tout le monde comprend la même chose.']
        ] },
      { f: 'classer', t: 'Quel outil choisis-tu ?', boites: ['E-mail', 'Message Teams', 'Document partagé', 'Sondage'], par: [[0, 1, 2], [3, 4, 5]],
        cartes: [['Demander à un musée une visite pour la classe', 0], ['Savoir quel jour convient à 24 élèves', 3], ['Écrire une histoire à quatre', 2], ['Dire à ton groupe : « Le local a changé »', 1], ['Préparer les diapos d’un exposé à trois', 2], ['Connaître l’activité préférée de toute l’école', 3]],
        pts: [
          [0, 'Tu demandes à un musée une visite pour la classe. Quel outil choisis-tu ?', ['Un e-mail', 'Un message Teams', 'Un document partagé'], 'Le musée est en dehors de l’école, et la demande est officielle.'],
          [0, 'Tu veux savoir quel jour convient à 24 élèves. Quel outil choisis-tu ?', ['Un sondage', 'Un e-mail à chacun', 'Un document partagé'], 'Le sondage récolte les réponses et les compte pour toi.']
        ] },
      { f: 'cocher', t: 'Tu prépares un sondage anonyme sur le petit-déjeuner. Quelles questions peux-tu garder ?', o: [['Combien de matins par semaine manges-tu avant l’école ?', 1], ['Que bois-tu le plus souvent le matin ?', 1], ['Où manges-tu : à la maison, en route ou à l’école ?', 1], ['Quels sont ton nom et ta classe ?', 0], ['Pourquoi les céréales sont-elles le meilleur choix ?', 0], ['Quelle est l’adresse de ta maison ?', 0]],
        pts: [
          [5, 'Quelle question peux-tu garder dans un sondage anonyme ?', ['« Que bois-tu le plus souvent le matin ? »', '« Quels sont ton nom et ta classe ? »', '« Quelle est l’adresse de ta maison ? »'], 'On demande seulement ce qui sert au sondage.'],
          [5, 'Quel est le problème de « Pourquoi les céréales sont-elles le meilleur choix ? »', ['Elle pousse vers une réponse', 'Elle est trop courte', 'Elle demande une donnée privée'], 'Elle affirme déjà que les céréales sont les meilleures : elle n’est pas neutre.']
        ] }
    ]
  },
  'netiquette': {
    id: 'nt-eval', parfait: 'Parfait ! Les autres ont de la chance de discuter avec toi.',
    notions: [
      { t: 'Savoir ce qu’est la nétiquette', tab: 'definition' },
      { t: 'L’appliquer partout', tab: 'ou' },
      { t: 'Respecter les règles d’or', tab: 'regles' },
      { t: 'Éviter les malentendus', tab: 'malentendus' },
      { t: 'Mesurer les conséquences', tab: 'pourquoi' },
      { t: 'Réfléchir avant d’envoyer', tab: 'questions' }
    ],
    etapes: [
      { f: 'rediger', app: 'teams', titre: 'Message à M. Lambert', t: 'Il est 22 h. Tu n’as pas compris la consigne 2 du devoir. Écris à ton professeur, M. Lambert.', par: [[0, 2], [1], [3]],
        champs: [
          { l: 'Début', o: ['Bonjour Monsieur,', 'Monsieur !!!', 'Hé, une petite question :'] },
          { l: 'Question', o: ['Pourriez-vous m’expliquer la consigne 2, s’il vous plaît ?', 'Votre consigne 2 n’est pas claire du tout.', 'Je n’ai RIEN compris au devoir.'] },
          { l: 'Fin', o: ['Merci et bonne journée. Yanis, 1re D', 'Merci de répondre ce soir. Yanis', 'Yanis 😂'] },
          { l: 'Envoi', o: ['Programmer pour demain, 8 h', 'Envoyer maintenant', 'Envoyer maintenant, puis relancer dans une heure'] }
        ],
        pts: [
          [2, 'Quel message est poli pour un professeur ?', ['« Bonjour Monsieur, … Merci et bonne journée. »', '« Monsieur !!! … Merci de répondre ce soir. »', '« Hé, une petite question : … »'], 'On salue, on remercie, et on ne met pas de pression.'],
          [3, 'Comment dire que tu n’as pas compris, sans blesser personne ?', ['« Pourriez-vous m’expliquer la consigne 2 ? »', '« Votre consigne 2 n’est pas claire du tout. »', '« Je n’ai RIEN compris au devoir. »'], 'La question parle de ton besoin, sans reproche et sans crier en majuscules.'],
          [2, 'Il est 22 h et ta question peut attendre. Que fais-tu ?', ['Je programme l’envoi pour demain matin', 'J’envoie maintenant et je relance dans une heure', 'J’appelle le professeur'], 'Respecter le temps des autres fait partie des règles d’or.']
        ] },
      { f: 'reperer', avec: 'Groupe « Expo de sciences »', t: 'Dans ce groupe, quels messages ne respectent pas la nétiquette ?',
        messages: [['J’ai déposé mes trois images dans le dossier.', 0], ['POURQUOI PERSONNE NE RÉPOND ???', 1], ['Je préfère l’autre plan : il me semble plus clair.', 0], ['Voici le numéro privé de Lina, appelez-la tous !', 1], ['J’ai effacé la page de Tom, elle ne servait à rien.', 1], ['Je suis au sport, je réponds demain.', 0], ['Douzième vidéo de chat de la soirée 😹', 1]],
        pts: [
          [2, 'Quel message ne respecte pas la nétiquette ?', ['« J’ai effacé la page de Tom. »', '« Je préfère l’autre plan, il est plus clair. »', '« Je suis au sport, je réponds demain. »'], 'On ne modifie pas le travail des autres sans leur accord.'],
          [2, '« Je ne suis pas d’accord, je préfère l’autre plan. » Ce message est-il un problème ?', ['Non, on peut donner un avis avec respect', 'Oui, il faut toujours être d’accord', 'Oui, on ne parle jamais d’un plan'], 'La nétiquette n’interdit pas le désaccord. Elle demande de le dire sans blesser.']
        ] },
      { f: 'trous', t: 'Complète ces phrases sur la nétiquette.', texte: 'Dans « nétiquette », « net » veut dire ___ et « étiquette » veut dire règles de ___. Elle vaut aussi dans les ___, même contre un adversaire. En ___, elle demande de couper son micro quand quelqu’un parle.',
        mots: ['Internet', 'politesse', 'jeux en ligne', 'visioconférence'], pieges: ['propre', 'grammaire', 'mots de passe', 'boîte d’envoi'], par: [[0, 1], [2, 3]],
        pts: [
          [0, 'D’où vient le mot « nétiquette » ?', ['D’Internet et des règles de politesse', 'De « net », comme propre', 'D’une étiquette collée sur l’iPad'], 'Net, pour Internet. Étiquette, pour les bonnes manières.'],
          [1, 'La nétiquette s’applique-t-elle dans un jeu, contre un adversaire ?', ['Oui, il y a une vraie personne derrière', 'Non, c’est seulement un jeu', 'Non, sauf si on perd'], 'Elle vaut partout où tu communiques avec quelqu’un.']
        ] },
      { f: 'qcm', pts: [[0, 'Laquelle de ces phrases décrit le mieux la nétiquette ?', ['Des règles de respect que chacun applique en ligne', 'Un logiciel qui bloque les messages méchants', 'Une liste de mots interdits par l’école'], 'Aucun logiciel ne le fait à ta place : c’est ta façon de te conduire en ligne.']] },
      { f: 'qcm', pts: [[1, 'Tu as une question sur le devoir de sciences. Où la publies-tu dans Teams ?', ['Dans le canal du cours de sciences', 'Dans le canal Général, pour que tout le monde la voie', 'Dans tous les canaux, pour avoir une réponse plus vite'], 'Un message au bon endroit évite de déranger ceux qui ne sont pas concernés.']] },
      { f: 'classer', t: 'À l’écrit, on n’entend pas la voix. Quels messages risquent d’être mal compris ?', boites: ['Message clair', 'Risque de malentendu'], par: [[0, 1, 2], [3, 4, 5]],
        cartes: [['Bien joué, comme d’habitude…', 1], ['Merci, ton schéma m’a beaucoup aidé.', 0], ['On fera sans toi, alors.', 1], ['Je serai en retard, commencez sans moi.', 0], ['Tu as fait ça tout seul ? 😂', 1], ['Peux-tu ajouter la date à la page 2 ?', 0]],
        pts: [
          [3, 'Pourquoi « Bien joué, comme d’habitude… » peut-il être mal compris ?', ['On ne sait pas si c’est un compliment ou une moquerie', 'La phrase est trop longue', 'Il manque un emoji'], 'En face, ta voix donnerait la réponse. À l’écrit, l’autre doit deviner.'],
          [3, 'Quel message risque de vexer quelqu’un sans le vouloir ?', ['« Tu as fait ça tout seul ? 😂 »', '« Peux-tu ajouter la date à la page 2 ? »', '« Merci, ton schéma m’a beaucoup aidé. »'], 'L’emoji peut montrer de l’admiration ou une moquerie : impossible à savoir.']
        ] },
      { f: 'cocher', t: 'Tout un groupe respecte la nétiquette pendant un an. Quels effets peut-on attendre ?', o: [['Moins de disputes dans le groupe', 1], ['Une image positive de chacun', 1], ['Moins de risques de cyberharcèlement', 1], ['Plus aucun désaccord, jamais', 0], ['Des comptes impossibles à pirater', 0], ['Des anciens messages qui s’effacent tout seuls', 0]],
        pts: [
          [4, 'Quel effet peut avoir la nétiquette sur toi ?', ['Elle donne une image positive de toi', 'Elle rend ton compte impossible à pirater', 'Elle efface tes anciens messages'], 'Tes messages et tes commentaires participent à ton identité numérique.'],
          [4, 'Avec la nétiquette, y a-t-il encore des désaccords ?', ['Oui, mais ils se règlent avec respect', 'Non, tout le monde pense pareil', 'Non, les désaccords sont supprimés'], 'On peut ne pas être d’accord et rester respectueux.']
        ] },
      { f: 'moderer', titre: 'Messages prêts à partir', t: 'Que fais-tu avant d’envoyer chaque message ?', actions: ['Envoyer', 'Vérifier', 'Demander l’accord', 'Renoncer'], par: [[0, 1, 2], [3, 4]],
        posts: [['À la classe :', '« Pas de cours demain ! » (un élève l’a entendu au couloir)', 1], ['À la chorale :', '« La répétition est au local 5. » (la professeure vient de te le confirmer)', 0], ['À la classe :', '« Regardez Tom qui dort dans le bus ! » (avec une photo)', 2], ['À Karim :', '« Ta nouvelle coiffure est ridicule. »', 3], ['À tes amis :', '« Cette boisson rend plus intelligent ! » (vu dans une publicité)', 1]],
        pts: [
          [5, 'Tu as une photo de Tom qui dort dans le bus. Que fais-tu avant de l’envoyer à la classe ?', ['Je demande l’accord de Tom', 'Je vérifie que la photo est nette', 'Je l’envoie, elle n’est pas méchante'], 'C’est son image. S’il refuse, tu ne l’envoies pas.'],
          [5, 'Une publicité dit : « Cette boisson rend plus intelligent ! » Que fais-tu avant de partager ?', ['Je vérifie l’information', 'Je partage, puisque c’est écrit', 'Je demande l’accord de la boisson'], '« Est-ce vrai ? » : une publicité cherche à vendre, pas à informer.']
        ] }
    ]
  },
  'mes-droits-en-ligne': {
    id: 'dr-eval', parfait: 'Parfait ! Tu connais tes droits et tu respectes ceux des autres.',
    notions: [
      { t: 'Demander l’accord pour une image', tab: 'droits' },
      { t: 'Protéger la vie privée', tab: 'droits' },
      { t: 'Faire retirer une photo', tab: 'retirer' },
      { t: 'Connaître la liberté d’expression', tab: 'expression' },
      { t: 'Distinguer modération et censure', tab: 'expression' },
      { t: 'Reconnaître ce qui est interdit', tab: 'jeu' }
    ],
    etapes: [
      { f: 'moderer', titre: 'Forum du club de jeux', t: 'Tu surveilles le forum d’un club de jeux. Quels messages laisses-tu, et lesquels retires-tu ?', regles: 'Règlement du forum : on respecte la loi et les personnes. Les avis sont libres.', actions: ['Laisser', 'Retirer'], par: [[0, 1, 2], [3, 4, 5]],
        posts: [['Sam :', 'Ce jeu est trop long, je me suis ennuyé.', 0], ['Ana :', 'Je trouve le nouveau règlement injuste.', 0], ['Hugo :', 'Mon dessin : le ministre des Jeux en escargot !', 0], ['Max :', 'Karim, si tu gagnes encore, tu vas le regretter demain.', 1], ['Léa :', 'Karim habite au 12, rue du Parc. Allez sonner !', 1], ['Noé :', 'C’est Zoé qui a volé la caisse. Pas de preuve, mais je le sens.', 1]],
        pts: [
          [3, 'Un membre écrit : « Je trouve le nouveau règlement injuste. » Que fais-tu ?', ['Je laisse le message', 'Je retire le message', 'Je bloque son compte'], 'Critiquer une décision fait partie de la liberté d’expression.'],
          [5, '« C’est Zoé qui a volé la caisse. Pas de preuve, mais je le sens. » Pourquoi retirer ce message ?', ['Il accuse quelqu’un sans preuve', 'Il donne un avis négatif', 'Il parle d’argent'], 'La loi interdit de salir la réputation de quelqu’un avec une accusation sans preuve.']
        ] },
      { f: 'rediger', app: 'messages', titre: 'Faire retirer une photo', t: 'Tom a publié une photo de toi. Tu ne lui avais rien permis. Demande-lui de la retirer.', par: [[0, 1], [2]],
        champs: [
          { l: 'Où écrire ?', o: ['Dans un message privé à Tom', 'En commentaire, sous la photo', 'Dans le groupe de la classe'] },
          { l: 'Demande', o: ['Peux-tu retirer la photo de moi publiée samedi ?', 'Retire cette photo, ou je publie une photo de toi !', 'Tu devrais faire attention à ce que tu publies.'] },
          { l: 'Raison', o: ['Je n’ai pas donné mon accord pour la publier.', 'Les autres photos de moi sont mieux.', 'Tu n’avais pas le droit de prendre ton téléphone.'] }
        ],
        pts: [
          [2, 'Tu veux que Tom retire une photo de toi. Comment commences-tu ?', ['Je lui demande calmement, en privé', 'Je le menace dans le groupe de classe', 'Je publie une photo de lui'], 'Beaucoup de photos sont publiées sans mauvaise intention. Un message calme suffit souvent.'],
          [0, 'Quelle raison te donne le droit de demander le retrait d’une photo de toi ?', ['Je n’ai pas donné mon accord', 'La photo est floue', 'La photo a peu de likes'], 'Le droit à l’image : on demande l’accord avant de publier.']
        ] },
      { f: 'ordre', t: 'Demander à la personne ne suffit pas toujours. Remets les étapes du cours dans l’ordre.', par: [[0, 1], [2, 3, 4]],
        o: ['Garder une preuve : capture, compte et date', 'Demander gentiment, en privé', 'Signaler la photo dans l’application', 'En parler à un adulte', 'Demander l’effacement au site'],
        pts: [
          [2, 'Pourquoi faire une capture d’écran avant toute chose ?', ['La photo peut disparaître, et la preuve avec elle', 'La capture supprime la photo du site', 'La capture prévient la police'], 'La preuve te servira si la personne refuse ou recommence.'],
          [2, 'Tom refuse de retirer la photo. Quelle est l’étape suivante ?', ['Signaler la photo dans l’application', 'Demander tout de suite l’effacement au site', 'Attendre un an'], 'La plateforme vérifie et peut retirer la photo. Un adulte peut ensuite t’aider.']
        ] },
      { f: 'qcm', pts: [[2, 'Un inconnu écrit : « Donne-moi 50 €, ou je publie ta photo intime. » Quelle étape vient tout de suite ?', ['En parler à un adulte', 'Lui demander gentiment d’arrêter', 'Payer, puis bloquer le compte'], 'Avec une menace ou une photo intime, on ne négocie pas et on ne reste pas seul. Child Focus aide aussi, gratuitement.']] },
      { f: 'classer', t: 'Quel droit te protège dans chaque situation ?', boites: ['Droit à l’image', 'Vie privée', 'Droit à l’oubli'], par: [[0, 1], [2, 3, 4, 5]],
        cartes: [['Le club veut mettre ta photo sur son affiche.', 0], ['Un ami veut publier une vidéo où on te voit danser.', 0], ['Un élève lit tes messages sur ton iPad.', 1], ['Quelqu’un raconte ta maladie à toute la classe.', 1], ['Un vieux compte de jeu garde encore tes données.', 2], ['Un moteur de recherche montre un très ancien article sur toi.', 2]],
        pts: [
          [0, 'Un ami veut publier une vidéo où on te voit danser. Quel droit te protège ?', ['Le droit à l’image', 'Le droit à l’oubli', 'La liberté d’expression'], 'On demande ton accord avant de publier ton image, en photo ou en vidéo.'],
          [1, 'Quelqu’un raconte ta maladie à toute la classe. Quel droit n’est pas respecté ?', ['Le droit à la vie privée', 'Le droit à l’image', 'Le droit à l’oubli'], 'Ta santé, ta famille et tes messages ne regardent que toi et les personnes que tu choisis.']
        ] },
      { f: 'ecrire', nombre: true, label: 'Âge', large: 8, bon: ['13', '13 ans', 'treize', 'treize ans'], t: 'En Belgique, à partir de quel âge peux-tu accepter seul qu’un service en ligne utilise tes données ?',
        pts: [[1, 'En Belgique, à partir de quel âge peux-tu accepter seul qu’un service en ligne utilise tes données ?', ['13 ans', '10 ans', '18 ans'], 'Avant 13 ans, tes parents décident avec toi.']] },
      { f: 'trous', t: 'Complète ces phrases sur la liberté d’expression.', texte: 'La liberté d’expression te permet de donner ton ___, même ___. En Belgique, elle est protégée par la ___. Mais la loi interdit par exemple les ___, aussi sur Internet.',
        mots: ['avis', 'négatif', 'Constitution', 'menaces'], pieges: ['mot de passe', 'illégal', 'nétiquette', 'caricatures'], par: [[0, 1, 2], [3]],
        pts: [
          [3, 'En Belgique, quel texte protège la liberté d’expression ?', ['La Constitution', 'La nétiquette', 'Le règlement de chaque appli'], 'La Constitution est la loi la plus importante du pays.'],
          [5, 'Qu’est-ce que la loi interdit, même en ligne ?', ['Les menaces', 'Les caricatures', 'Les avis négatifs'], 'On peut se moquer d’une idée ou critiquer, mais pas menacer quelqu’un.']
        ] },
      { f: 'classer', t: 'Modération, censure, ou ni l’un ni l’autre ?', boites: ['Modération', 'Censure', 'Ni l’un ni l’autre'], par: [[0, 1, 2], [3, 4, 5]],
        cartes: [['Un jeu bloque les insultes, comme l’annonce son règlement.', 0], ['Un gouvernement fait fermer un journal qui le critique.', 1], ['Ta vidéo ne s’affiche pas : le Wi-Fi est coupé.', 2], ['Une appli retire une menace et explique pourquoi.', 0], ['Un pouvoir bloque les sites qui annoncent une manifestation.', 1], ['Une amie choisit de ne pas partager ton message.', 2]],
        pts: [
          [4, 'Un gouvernement fait fermer un journal qui le critique. De quoi s’agit-il ?', ['De censure', 'De modération', 'D’un droit de retrait'], 'Une autorité empêche des informations de circuler parce qu’elles la dérangent.'],
          [4, 'Une appli retire une menace et explique pourquoi. De quoi s’agit-il ?', ['De modération', 'De censure', 'D’une panne'], 'L’appli applique des règles connues, et tu peux contester sa décision.']
        ] }
    ]
  },
  /* ---- Unité 3 ---- */
  'word-sur-ipad': {
    id: 'wd-eval', parfait: 'Parfait ! Tes documents donnent envie d’être lus.',
    notions: [
      { t: 'Se repérer dans Word', tab: 'decouvrir' },
      { t: 'Utiliser les styles', tab: 'mise-en-page' },
      { t: 'Rendre une page claire', tab: 'mise-en-page' },
      { t: 'Organiser un long document', tab: 'mise-en-page' },
      { t: 'Choisir entre Word et PDF', tab: 'pdf' },
      { t: 'Partager son document', tab: 'partager' }
    ],
    etapes: [
      { f: 'styler', app: 'word', titre: 'Loups', t: 'Mets cette page en forme : un grand titre, deux parties et une liste à puces pour les trois animaux chassés.', styles: ['Normal', 'Titre 1', 'Titre 2', 'Puces'], par: [[0], [1, 2, 3], [4, 5, 6, 7]],
        lignes: [['La vie des loups', 1], ['Où vivent-ils ?', 2], ['Les loups vivent en groupe, dans les forêts et les montagnes.', 0], ['Que mangent-ils ?', 2], ['Ils chassent surtout ces animaux :', 0], ['le cerf', 3], ['le chevreuil', 3], ['le sanglier', 3]],
        pts: [
          [1, 'Quel style convient au grand titre d’un exposé ?', ['Titre 1', 'Titre 2', 'Normal'], 'Titre 1 est réservé au titre le plus important.'],
          [1, '« Où vivent-ils ? » et « Que mangent-ils ? » sont deux parties de ton exposé. Quel style choisis-tu ?', ['Titre 2 pour les deux', 'Titre 1, puis Titre 2', 'Normal, en gras et en grand'], 'Deux titres de même importance reçoivent le même style.'],
          [2, 'Ton texte cite trois animaux. Comment les présentes-tu pour qu’on les voie vite ?', ['Avec une liste à puces', 'Avec trois styles Titre 1', 'Avec trois polices'], 'Dans une liste, chaque élément a sa ligne.']
        ] },
      { f: 'classer', t: 'Dans quel onglet de Word trouves-tu chaque outil ?', boites: ['Accueil', 'Insérer', 'Mise en page', 'Révision'], par: [[0, 1, 2], [3, 4, 5]],
        cartes: [['Passer la feuille à l’horizontale', 2], ['Laisser un commentaire', 3], ['Ajouter un pied de page', 1], ['Changer la couleur d’un mot', 0], ['Élargir les marges', 2], ['Ajouter un tableau', 1]],
        pts: [
          [0, 'Ton tableau est trop large : il te faut une feuille à l’horizontale. Quel onglet ouvres-tu ?', ['Mise en page', 'Insérer', 'Accueil'], 'Mise en page règle la feuille elle-même : marges et orientation.'],
          [0, 'Tu veux changer la couleur d’un mot. Quel onglet ouvres-tu ?', ['Accueil', 'Révision', 'Insérer'], 'La mise en forme du texte se trouve dans Accueil.']
        ] },
      { f: 'classer', t: 'Tu rends un travail de huit pages. Quel outil règle chaque problème ?', boites: ['Page de garde', 'Saut de page', 'En-tête ou pied de page', 'Note de bas de page'], par: [[0, 1, 2], [3, 4, 5]],
        cartes: [['Expliquer « lave » sans couper la phrase', 3], ['Voir ta classe en bas des huit pages', 2], ['Commencer le chapitre 2 en haut d’une feuille', 1], ['Montrer le titre et ton nom avant le texte', 0], ['Voir le numéro de chaque page', 2], ['Indiquer la source d’un chiffre, tout en bas', 3]],
        pts: [
          [3, 'Le chapitre 2 doit commencer en haut d’une nouvelle feuille. Qu’insères-tu ?', ['Un saut de page', 'Dix lignes vides', 'Une note de bas de page'], 'Avec des lignes vides, tout se décale dès que tu ajoutes un mot.'],
          [3, 'Tu veux voir ta classe en bas des huit pages. Où l’écris-tu ?', ['Dans le pied de page', 'À la main, huit fois', 'Dans la page de garde'], 'Tu l’écris une seule fois : Word répète le pied de page partout.']
        ] },
      { f: 'reperer', avec: 'La fiche de Tom', aide: 'Touche tout ce que Tom doit changer. Touche encore pour annuler.', t: 'Tom te décrit sa fiche. Que doit-il changer pour qu’elle soit claire ?',
        messages: [['Mes trois sous-titres sont de trois couleurs différentes.', 1], ['J’ai laissé un espace entre les blocs.', 0], ['Mon texte forme un seul paragraphe de trente lignes.', 1], ['J’utilise deux polices.', 0], ['Mon image montre le sujet, avec sa source.', 0], ['J’ai mis un chaton pour remplir un vide.', 1]],
        pts: [
          [2, 'Que faut-il changer dans une fiche ?', ['Un paragraphe de trente lignes', 'Une image du sujet, avec sa source', 'Un espace entre deux blocs'], 'Des paragraphes courts laissent respirer la page.'],
          [2, 'Qu’est-ce qui rend une fiche plus claire ?', ['Laisser de l’espace entre les blocs', 'Une couleur différente par sous-titre', 'Une image drôle pour remplir un vide'], 'Le vide n’est pas perdu : il aide l’œil à se repérer.']
        ] },
      { f: 'reglages', app: 'word', titre: 'Partager « Exposé loups »', t: 'Lina écrit l’exposé avec toi. Ton professeur doit pouvoir le lire, mais pas changer le texte.',
        lignes: [['Lina', 'lina@ecole.be', 0, 1, ['Peut afficher', 'Peut modifier']], ['Ton professeur', 'prof@ecole.be', 1, 0, ['Peut afficher', 'Peut modifier']], ['Enregistrement automatique', 'Dans OneDrive', 1, 1], ['Nom du document', '', 0, 0, ['Exposé loups', 'Document1']]],
        attendu: ['Lina peut modifier, le professeur peut afficher', 'Aucun autre réglage changé'],
        pts: [
          [5, 'Ton professeur doit lire ton exposé sans changer le texte. Quel droit lui donnes-tu ?', ['Peut afficher', 'Peut modifier', 'Aucun droit'], 'Avec « Peut afficher », on lit sans toucher au texte.'],
          [5, 'Tu travailles sur « Exposé loups ». Pourquoi ne pas le renommer « Document1 » ?', ['Le nom ne dirait plus rien du contenu', 'Word supprimerait le texte', 'Lina ne pourrait plus écrire'], 'Un nom clair aide tout le groupe à retrouver le fichier.']
        ] },
      { f: 'classer', t: 'Quel fichier choisis-tu dans chaque cas ?', boites: ['.docx', '.pdf'], par: [[0, 1, 2], [3, 4]],
        cartes: [['Ta tante n’a pas Word et veut lire ton histoire.', 1], ['Tu finiras ton texte demain.', 0], ['Tu remets la version finale au professeur.', 1], ['Noé doit ajouter sa partie.', 0], ['L’affiche doit rester identique sur tous les écrans.', 1]],
        pts: [
          [4, 'Tu finiras ton texte demain. Quel fichier gardes-tu ?', ['Le .docx', 'Le .pdf seulement', 'Une photo de l’écran'], 'Le .docx reste facile à modifier.'],
          [4, 'Une affiche doit rester identique sur tous les écrans. Quel format choisis-tu ?', ['PDF', 'Word', 'Texte sans mise en page'], 'Le PDF fige la mise en page.']
        ] },
      { f: 'qcm', pts: [[4, 'Tu trouves une faute dans le PDF que tu viens d’exporter. Que fais-tu ?', ['Je corrige le .docx, puis j’exporte à nouveau', 'Je renomme le PDF en .docx', 'Je l’écris en commentaire dans Teams'], 'Renommer un fichier ne le transforme pas. L’original reste le .docx.']] }
    ]
  },
  'premiers-pas-tableur': {
    id: 'tb-eval', parfait: 'Parfait ! Tu fais calculer le tableur à ta place.',
    notions: [
      { t: 'Trouver une cellule', tab: 'decouvrir' },
      { t: 'Écrire une formule', tab: 'calculer' },
      { t: 'Utiliser une fonction', tab: 'calculer' },
      { t: 'Profiter du calcul automatique', tab: 'calculer' },
      { t: 'Choisir le bon graphique', tab: 'graphique' },
      { t: 'Présenter une enquête', tab: 'mission' }
    ],
    etapes: [
      { f: 'tableur', app: 'numbers', titre: 'Sortie à la mer', cols: 4, ligs: 5, t: 'Complète les cellules en couleur avec des formules : le total de chaque ligne, puis le total de toute la sortie. Si un prix change, tout doit se recalculer.',
        cellules: { A1: 'Dépense', B1: 'Nombre', C1: 'Prix (€)', D1: 'Total (€)', A2: 'Train', B2: '24', C2: '8', A3: 'Pique-nique', B3: '26', C3: '4,5', A4: 'Musée', B4: '24', C4: '3', A5: 'À payer' },
        cibles: [['D2', '=B2*C2'], ['D3', '=B3*C3'], ['D4', '=B4*C4'], ['D5', '=SOMME(D2:D4)']], par: [[0], [1, 2], [3]],
        pts: [
          [1, 'Le nombre est en B2 et le prix en C2. Quelle formule donne le total de la ligne ?', ['=B2*C2', '=B2+C2', 'B2*C2'], 'On multiplie, et la formule commence par =.'],
          [1, 'La ligne 2 contient =B2*C2. Quelle formule écris-tu à la ligne 3 ?', ['=B3*C3', '=B2*C3', '=B2*C2'], 'Même calcul, avec les cellules de la ligne 3.'],
          [2, 'Quelle formule additionne D2, D3 et D4 ?', ['=SOMME(D2:D4)', '=D2+D4', '=SOMME(D2;D4)'], 'Les deux-points veulent dire « jusqu’à » : D3 est compris.']
        ] },
      { f: 'ecrire', label: 'La cellule', large: 8, bon: ['D7'], t: 'Pars de la cellule B4. Descends de trois lignes, puis va deux colonnes à droite. Où arrives-tu ?',
        pts: [[0, 'Tu pars de B4, tu descends de trois lignes, puis tu vas deux colonnes à droite. Où arrives-tu ?', ['D7', 'E6', 'D1'], 'Trois lignes plus bas : B7. Deux colonnes à droite : C, puis D.']] },
      { f: 'ecrire', nombre: true, label: 'Nombre de cellules', large: 8, bon: ['5', 'cinq'], t: 'Combien de cellules y a-t-il dans C3:C7 ?',
        pts: [[0, 'Combien de cellules y a-t-il dans C3:C7 ?', ['5', '4', '2'], 'C3, C4, C5, C6 et C7 : la première et la dernière comptent aussi.']] },
      { f: 'tableur', app: 'numbers', titre: 'Mes points', cols: 3, ligs: 6, t: 'Yanis a cinq notes sur 10. Écris en C2 la formule qui calcule sa moyenne.',
        cellules: { A1: 'Cours', B1: 'Note', C1: 'Moyenne', A2: 'Math', B2: '7', A3: 'Français', B3: '8', A4: 'Sciences', B4: '6', A5: 'Anglais', B5: '9', A6: 'Histoire', B6: '5' },
        cibles: [['C2', '=MOYENNE(B2:B6)']], par: [[0]],
        pts: [[2, 'Cinq notes vont de B2 à B6. Quelle formule calcule la moyenne ?', ['=MOYENNE(B2:B6)', '=SOMME(B2:B6)', '=MOYENNE(B2;B6)'], 'MOYENNE additionne les cinq notes, puis divise par cinq.']] },
      { f: 'cocher', t: 'Le total est calculé par =SOMME(B2:B9). Dans quels cas se met-il à jour tout seul ?', o: [['Tu corriges le nombre en B4.', 1], ['Tu effaces le nombre en B9.', 1], ['Tu écris un nombre dans B7, qui était vide.', 1], ['Tu écris un nombre en B12.', 0], ['Tu changes le titre de la colonne.', 0], ['Tu remplaces la formule par 45.', 0]],
        pts: [
          [3, 'Le total est =SOMME(B2:B9). Quel changement le met à jour ?', ['Corriger le nombre en B4', 'Écrire un nombre en B12', 'Changer le titre de la colonne'], 'La formule surveille toutes les cellules de B2 à B9.'],
          [3, 'Tu remplaces la formule du total par le nombre 45. Que se passe-t-il si un prix change ?', ['Le total reste à 45', 'Le total se recalcule', 'La feuille se ferme'], 'Un nombre tapé à la main ne suit plus rien.']
        ] },
      { f: 'atelier', apercu: 'graphe', app: 'numbers', titre: 'Enquête : ton moyen de transport', t: 'Ta classe a voté. Tu veux comparer les nombres de voix et montrer d’abord le moyen le plus choisi. Prépare ton graphique.', donnees: [['Bus', 6], ['Vélo', 3], ['Voiture', 9], ['À pied', 4], ['Train', 2]], par: [[0], [1, 2]],
        champs: [
          { c: 'type', l: 'Graphique', o: ['Colonnes', 'Courbe'], d: ['colonnes', 'courbe'] },
          { c: 'tri', l: 'Ordre', o: ['Du plus grand au plus petit', 'Ordre alphabétique', 'Ordre des réponses reçues'], d: [0, 1, 2] },
          { c: 'titre', l: 'Titre', o: ['Comment venez-vous à l’école ? (24 élèves)', 'Mon super graphique', 'Les réponses de Tom, Lina, Hugo…'] }
        ],
        pts: [
          [4, 'Tu compares le nombre de voix de cinq moyens de transport. Quel graphique choisis-tu ?', ['Des colonnes', 'Une courbe', 'Aucun, une phrase suffit'], 'La courbe relie des moments. Entre « Bus » et « Vélo », il n’y a pas d’évolution.'],
          [5, 'Quel titre aide à comprendre ton graphique ?', ['« Comment venez-vous à l’école ? (24 élèves) »', '« Mon super graphique »', '« Les réponses de Tom, Lina, Hugo… »'], 'Le titre dit la question et le nombre de réponses, sans citer personne.']
        ] },
      { f: 'classer', t: 'Quel graphique choisis-tu dans chaque situation ?', boites: ['Colonnes', 'Secteurs', 'Courbe'], par: [[0, 1, 2, 3]],
        cartes: [['La température, heure par heure', 2], ['Les parts de ton argent de poche', 1], ['Les buts marqués par six équipes', 0], ['Ta taille depuis tes 5 ans', 2]],
        pts: [[4, 'Tu montres ta taille, année après année. Quel graphique choisis-tu ?', ['Une courbe', 'Des secteurs', 'Aucun graphique ne convient'], 'La courbe montre ce qui change avec le temps.']] },
      { f: 'reperer', avec: 'L’enquête de Nour', aide: 'Touche toutes les erreurs. Touche encore pour annuler.', t: 'Nour raconte son enquête sur les animaux préférés. Quelles erreurs doit-elle corriger ?',
        messages: [['J’ai proposé quatre réponses.', 0], ['J’ai noté le nom de chaque élève à côté de son vote.', 1], ['J’ai écrit « 7 voix » dans la cellule du nombre.', 1], ['Chaque colonne a un titre.', 0], ['J’ai trié du plus grand au plus petit.', 0], ['J’ai additionné tout à la main.', 1]],
        pts: [
          [5, 'Pourquoi ne pas écrire « 7 voix » dans la cellule du nombre ?', ['Le tableur y voit du texte', 'La cellule devient trop petite', 'Le mot « voix » est interdit'], 'Écris 7, et mets « Voix » en titre de la colonne.'],
          [5, 'Que ne faut-il pas noter dans une enquête de classe ?', ['Le nom de chaque votant', 'Le nombre de voix', 'Le titre des colonnes'], 'Le résultat n’a pas besoin des noms : chacun vote librement.']
        ] }
    ]
  },
  'presenter-avec-keynote': {
    id: 'ky-eval', parfait: 'Parfait ! Tu es prêt à captiver la classe.',
    notions: [
      { t: 'Construire son exposé', tab: 'preparer' },
      { t: 'Créer une diapositive claire', tab: 'diapos' },
      { t: 'Placer ses idées au bon endroit', tab: 'diapos' },
      { t: 'Animer sans distraire', tab: 'animer' },
      { t: 'Utiliser Keynote', tab: 'app' },
      { t: 'Parler devant la classe', tab: 'oral' }
    ],
    etapes: [
      { f: 'atelier', apercu: 'diapo', app: 'keynote', titre: 'Exposé Ada', sujet: 'Ada Lovelace', t: 'Construis une diapositive que la classe comprend en quelques secondes, même depuis le dernier banc.', par: [[0], [1, 2]],
        champs: [
          { c: 'texte', l: 'Texte', o: ['Quelques mots', 'Mes phrases complètes', 'Toute la page du livre'], d: ['<p>Mathématicienne</p><p>Vers 1843</p><p>Un algorithme</p>', '<p class="serre" style="font-size:3.1cqw">Ada Lovelace est une mathématicienne anglaise. Vers 1843, elle écrit un algorithme destiné à la machine de Charles Babbage. On la considère comme la première programmeuse de l’histoire. Je vais maintenant vous raconter sa vie.</p>', '<p class="serre">Ada Lovelace est une mathématicienne anglaise née en 1815 et morte en 1852. Vers 1843, elle écrit un algorithme destiné à la machine de Charles Babbage, une machine à calculer qui ne sera jamais terminée. Elle comprend que cette machine pourrait faire bien plus que des calculs. On la considère aujourd’hui comme la première programmeuse de l’histoire, et son prénom a été donné à un langage de programmation, longtemps après sa mort. Son père était un poète célèbre et sa mère aimait les mathématiques.</p>'] },
          { c: 'couleurs', l: 'Couleurs', o: ['Bleu nuit sur blanc', 'Jaune pâle sur blanc', 'Rouge sur vert'], d: ['background:#fff;color:#17324d', 'background:#fff;color:#f4e27a', 'background:#3f9b4f;color:#c62020'] },
          { c: 'image', l: 'Image', o: ['Un portrait d’Ada', 'Un robot qui danse', 'Un smiley'], d: ['<img src="../assets/img/lt/lovelace.webp" alt="">', '🤖', '🤩'] }
        ],
        pts: [
          [1, 'Quel texte mets-tu à l’écran pendant ton exposé ?', ['Quelques mots', 'Toutes mes phrases', 'La page du livre'], 'La classe lit quelques mots d’un coup d’œil, puis elle t’écoute.'],
          [1, 'Quelles couleurs se lisent bien depuis le dernier banc ?', ['Bleu nuit sur blanc', 'Jaune pâle sur blanc', 'Rouge sur vert'], 'Il faut un grand écart entre une couleur foncée et une couleur claire.']
        ] },
      { f: 'ordre', t: 'Exposé sur les abysses, le fond des océans. Remets les phrases dans l’ordre.', par: [[0, 1], [2, 3, 4]],
        o: ['« Quel animal fabrique sa propre lumière ? »', '« Je vais vous parler des abysses, le fond des océans. »', '« Première idée : là-bas, il fait toujours noir. »', '« Alors, qui s’éclaire tout seul ? Le poisson-lanterne ! »', '« Merci. Avez-vous des questions ? »'],
        pts: [
          [0, 'Quelle phrase ouvre le mieux un exposé sur les abysses ?', ['« Quel animal fabrique sa propre lumière ? »', '« Merci. Avez-vous des questions ? »', '« Première idée : là-bas, il fait noir. »'], 'Une question surprenante donne envie d’écouter.'],
          [0, 'Tu as posé une question au début. Que fais-tu à la fin de l’exposé ?', ['J’y réponds', 'Je la répète sans répondre', 'J’en pose dix autres'], 'La boucle est fermée : la classe attendait cette réponse.']
        ] },
      { f: 'classer', t: 'Exposé sur le chocolat : où va chaque élément ?', boites: ['À l’écran', 'Dans mes notes', 'À enlever'], par: [[0, 1, 2], [3, 4, 5]],
        cartes: [['La carte des pays où pousse le cacao', 0], ['« Raconter ma visite à la chocolaterie »', 1], ['Un feu d’artifice qui tourne en boucle', 2], ['« Photo : nom de l’auteur »', 0], ['« Respirer et parler lentement »', 1], ['L’histoire de ton chien', 2]],
        pts: [
          [2, 'Où écris-tu « Raconter ma visite à la chocolaterie » ?', ['Dans mes notes', 'À l’écran', 'Nulle part, c’est à enlever'], 'C’est un rappel pour toi. La classe, elle, entendra l’histoire.'],
          [2, 'Où places-tu le nom de l’auteur d’une photo ?', ['À l’écran, près de la photo', 'Dans mes notes seulement', 'Dans le nom du fichier'], 'La source doit être visible par le public.']
        ] },
      { f: 'reglages', app: 'keynote', titre: 'Transitions', t: 'La plupart des transitions de cet exposé sont déjà simples et pareilles. Corrige seulement celles qui distraient.',
        lignes: [['Diapositive 1', '', 0, 0, ['Fondu', 'Cube', 'Confettis']], ['Diapositive 2', '', 1, 0, ['Fondu', 'Cube', 'Confettis']], ['Diapositive 3', '', 0, 0, ['Fondu', 'Cube', 'Confettis']], ['Diapositive 4', '', 2, 0, ['Fondu', 'Cube', 'Confettis']], ['Diapositive 5', '', 0, 0, ['Fondu', 'Cube', 'Confettis']]],
        attendu: ['« Fondu » partout', 'Les diapositives déjà bonnes n’ont pas changé'],
        pts: [
          [3, 'Trois transitions sont en « Fondu », une en « Cube » et une en « Confettis ». Que fais-tu ?', ['Je mets « Fondu » partout', 'Je mets une transition différente partout', 'Je mets « Confettis » partout'], 'Une seule transition discrète : on oublie l’effet et on suit l’exposé.'],
          [3, 'Pourquoi garder la même transition partout ?', ['La classe reste concentrée sur le sujet', 'Le fichier ne s’ouvre pas autrement', 'Keynote l’impose'], 'Un nouvel effet à chaque fois attire l’œil… et fait oublier tes idées.']
        ] },
      { f: 'qcm', pts: [[3, 'Dans Keynote, que choisis-tu pour qu’une seule photo apparaisse au moment où tu en parles ?', ['Une composition sur la photo', 'Une transition sur la diapositive', 'Un nouveau thème'], 'La composition anime un objet. La transition anime le passage entre deux diapositives.']] },
      { f: 'classer', t: 'Que choisis-tu dans Keynote ?', boites: ['Dupliquer', 'Notes de l’intervenant', 'Exporter en PDF', 'Test du diaporama'], par: [[0, 1], [2, 3, 4]],
        cartes: [['Refaire la même mise en page pour l’idée suivante', 0], ['Envoyer l’exposé à une personne sans Keynote', 2], ['T’entraîner avec un minuteur', 3], ['Écrire des mots-clés que la classe ne verra pas', 1], ['Voir à l’avance la diapositive suivante en répétant', 3]],
        pts: [
          [4, 'Tu veux la même mise en page pour l’idée suivante. Que choisis-tu dans Keynote ?', ['Dupliquer', 'Exporter', 'Un nouveau thème'], 'Tu gardes tout, puis tu changes le texte et l’image.'],
          [4, 'Tu veux t’entraîner avec un minuteur et tes notes. Que lances-tu ?', ['Le test du diaporama', 'L’export en PDF', 'La liste des thèmes'], 'Le test montre tes notes, la diapositive suivante et le temps.']
        ] },
      { f: 'moderer', titre: 'Répétition de Zoé', t: 'Zoé répète son exposé devant toi. Que lui conseilles-tu ?', actions: ['Garder', 'Changer'], par: [[0, 1, 2], [3, 4, 5]],
        posts: [['', 'Elle se tourne vers l’écran pour lire.', 1], ['', 'Elle fait une pause entre deux idées.', 0], ['', 'Elle jette parfois un coup d’œil à ses mots-clés.', 0], ['', 'Elle accélère pour tout dire en trois minutes.', 1], ['', 'Elle se tient à côté de l’écran.', 0], ['', 'Elle parle pour le premier rang seulement.', 1]],
        pts: [
          [5, 'Zoé jette parfois un coup d’œil à ses mots-clés. Que lui conseilles-tu ?', ['De garder cette habitude', 'De tout lire à l’écran', 'De jeter ses notes'], 'Un coup d’œil aux notes suffit. Lire tout le temps fait perdre le contact avec la classe.'],
          [5, 'Zoé accélère pour tout dire en trois minutes. Que lui conseilles-tu ?', ['D’enlever une partie du contenu', 'De parler encore plus vite', 'De supprimer les pauses'], 'Mieux vaut moins d’idées, dites lentement.']
        ] },
      { f: 'qcm', pts: [[0, 'Pour trois minutes d’exposé, tu as préparé quinze diapositives. Quelle est la meilleure décision ?', ['Garder trois idées, une par diapositive', 'Montrer chaque diapositive douze secondes', 'Mettre cinq idées sur chaque diapositive'], 'Trois idées, un titre et une conclusion : cinq diapositives suffisent.']] }
    ]
  },
  'les-algorithmes': {
    id: 'al-eval', parfait: 'Parfait ! Tu penses comme un as de la programmation.',
    notions: [
      { t: 'Reconnaître un algorithme', tab: 'comprendre' },
      { t: 'Donner des instructions précises', tab: 'comprendre' },
      { t: 'Choisir la bonne brique', tab: 'comprendre' },
      { t: 'Suivre une variable', tab: 'comprendre' },
      { t: 'Programmer et lire un logigramme', tab: 'robot' },
      { t: 'Comprendre les algorithmes du quotidien', tab: 'partout' }
    ],
    etapes: [
      { f: 'robot', w: 5, h: 5, dep: [0, 4, 1], arr: [3, 1], murs: [[1, 3], [2, 2], [4, 3], [1, 1]], max: 3, desc: 'Plateau de 5 cases sur 5. Le robot est en bas à gauche et regarde à droite. L’étoile est trois cases plus à droite et trois cases plus haut.',
        t: 'Amène le robot sur l’étoile. La flèche montre où il regarde. Défi : utilise le moins de blocs possible, c’est faisable en 3 !', attendu: ['Le robot arrive sur l’étoile sans se cogner', 'Le programme a 3 blocs (répéter 3 fois : avancer ; tourner à gauche ; répéter 3 fois : avancer)'],
        pts: [
          [4, 'Un robot regarde à droite. L’étoile est trois cases à droite, puis trois cases plus haut. Quel programme l’y amène ?', ['Avancer 3 fois, tourner à gauche, avancer 3 fois', 'Avancer 3 fois, tourner à droite, avancer 3 fois', 'Tourner à gauche, avancer 6 fois'], 'Il regarde à droite : pour regarder vers le haut, il tourne à gauche.'],
          [2, 'Comment écrire « avancer, avancer, avancer » avec un seul bloc ?', ['« répéter 3 fois : avancer »', '« avancer vite »', '« si 3, alors avancer »'], 'La boucle remplace les instructions répétées.']
        ] },
      { f: 'cocher', t: 'Lesquels sont des algorithmes ?', o: [['La notice pour plier un avion en papier', 1], ['Les étapes pour laver un vélo, dans l’ordre', 1], ['« Prends une carte. Si elle est rouge, pose-la à gauche ; sinon, à droite. Recommence jusqu’à la dernière. »', 1], ['La liste des élèves de la classe', 0], ['La photo d’un gâteau réussi', 0], ['« Fais de ton mieux ! »', 0]],
        pts: [
          [0, 'Pourquoi la liste des élèves n’est-elle pas un algorithme ?', ['Elle ne donne aucune instruction', 'Elle est trop longue', 'Elle n’est pas écrite par un ordinateur'], 'Un algorithme dit quoi faire, étape par étape, pour atteindre un but.'],
          [0, '« Prends une carte. Si elle est rouge, pose-la à gauche ; sinon, à droite. Recommence jusqu’à la dernière. » Est-ce un algorithme ?', ['Oui : les étapes sont précises et il y a une fin', 'Non : il faut un ordinateur', 'Non : il parle de cartes'], 'Un algorithme peut très bien être suivi par une personne.']
        ] },
      { f: 'reperer', avec: 'Le robot Bip', aide: 'Touche toutes les consignes à réécrire. Touche encore pour annuler.', t: 'Bip exécute les consignes à la lettre. Lesquelles sont trop vagues pour lui ?',
        messages: [['Avance de 4 pas.', 0], ['Verse un peu d’eau.', 1], ['Tourne à droite d’un quart de tour.', 0], ['Attends un moment.', 1], ['Ferme la porte rouge.', 0], ['Range ça là-bas.', 1], ['Attends 5 secondes.', 0]],
        pts: [
          [1, 'Quelle consigne est trop vague pour un robot ?', ['« Attends un moment. »', '« Attends 5 secondes. »', '« Avance de 4 pas. »'], 'Un moment, c’est combien de temps ? Le robot ne devine pas.'],
          [1, 'Comment rendre « Verse un peu d’eau » plus précis ?', ['« Verse 20 cl d’eau dans le verre. »', '« Verse de l’eau, mais pas trop. »', '« Verse bien l’eau. »'], 'Une quantité et un endroit : il n’y a plus rien à deviner.']
        ] },
      { f: 'blocs', t: 'Un jeu donne trois essais pour trouver un nombre secret. Complète le programme.', par: [[0, 2], [1]],
        lignes: [['mettre points à 0', 'va', 0], ['___', 'lo', 0, ['RÉPÈTE 3 fois', 'SI 3 essais', 'mettre essais à 3']], ['demander un nombre', 'ac', 1], ['___ le nombre est le bon ALORS', 'si', 1, ['SI', 'RÉPÈTE', 'SINON']], ['points = ___', 'va', 2, ['points + 1', '1 + 1', 'nombre secret']], ['afficher points', 'ac', 0]],
        pts: [
          [2, 'Un programme doit demander un nombre trois fois. Quelle brique utilises-tu ?', ['Une boucle', 'Une condition', 'Une variable'], '« RÉPÈTE 3 fois » évite d’écrire trois fois la même chose.'],
          [2, 'Un programme doit vérifier si une réponse est bonne. Quelle brique utilises-tu ?', ['Une condition', 'Une boucle', 'Une séquence'], '« SI… ALORS… » choisit une action selon la situation.']
        ] },
      { f: 'ecrire', nombre: true, label: 'Valeur de « or »', large: 8, bon: ['11', 'onze'], t: 'Suis la variable pas à pas : <strong>or = 5</strong>, puis <strong>RÉPÈTE 3 fois : or = or + 4</strong>, puis <strong>or = or - 6</strong>. Combien vaut « or » à la fin ?',
        pts: [[3, 'or = 5, puis RÉPÈTE 3 fois : or = or + 4, puis or = or - 6. Combien vaut « or » à la fin ?', ['11', '3', '17'], '5, puis 9, 13, 17. On enlève 6 : il reste 11.']] },
      { f: 'ecrire', nombre: true, label: 'Valeur de « a »', large: 8, bon: ['10', 'dix'], t: 'Voici un programme : <strong>a = 2</strong>, puis <strong>b = a + 3</strong>, puis <strong>a = b * 2</strong>. Combien vaut « a » à la fin ?',
        pts: [[3, 'a = 2, puis b = a + 3, puis a = b * 2. Combien vaut « a » à la fin ?', ['10', '2', '7'], 'b vaut 2 + 3 = 5. Puis a reçoit 5 × 2 = 10 : son ancienne valeur disparaît.']] },
      { f: 'classer', t: 'Tu dessines le logigramme d’un distributeur de boissons. Quelle forme choisis-tu ?', boites: ['Ovale', 'Rectangle', 'Losange'], par: [[0, 1, 2, 3, 4]],
        cartes: [['Début', 0], ['Y a-t-il assez d’argent ?', 2], ['Donner la boisson', 1], ['Reste-t-il de la limonade ?', 2], ['Rendre la monnaie', 1]],
        pts: [[4, 'Dans un logigramme, quelle forme choisis-tu pour « Y a-t-il assez d’argent ? » ?', ['Un losange', 'Un rectangle', 'Un ovale'], 'Le losange pose une question. Deux chemins en sortent : oui et non.']] },
      { f: 'moderer', titre: 'Vrai ou faux ?', t: 'Que penses-tu de ces phrases sur les algorithmes de tous les jours ?', actions: ['Vrai', 'Faux'], par: [[0, 1, 2], [3, 4]],
        posts: [['', 'Le GPS compare des chemins avant d’en proposer un.', 0], ['', 'L’algorithme des vidéos cherche d’abord ce qui est bon pour ta santé.', 1], ['', 'Des humains décident ce qu’un algorithme doit chercher.', 0], ['', 'Le premier résultat d’une recherche est forcément vrai.', 1], ['', 'Le filtre anti-spam peut ranger un vrai message au mauvais endroit.', 0]],
        pts: [
          [5, 'Que cherche surtout l’algorithme qui propose des vidéos ?', ['À te garder sur l’appli', 'À protéger ta santé', 'À vérifier les informations'], 'Des humains ont choisi ce but. À toi de décider quand t’arrêter.'],
          [5, 'Le premier résultat d’une recherche est-il forcément vrai ?', ['Non, il semble seulement bien répondre à ta question', 'Oui, le moteur vérifie chaque page', 'Oui, les pages fausses sont effacées'], 'L’algorithme classe les pages. Il ne vérifie pas tout ce qu’elles disent.']
        ] }
    ]
  },
  'programmer-la-microbit': {
    id: 'mb-eval', parfait: 'Parfait ! Ta micro:bit t’obéit au doigt et à la LED.',
    notions: [
      { t: 'Connaître les composants', tab: 'carte' },
      { t: 'Distinguer capteurs et actionneurs', tab: 'carte' },
      { t: 'Créer et tester dans MakeCode', tab: 'makecode' },
      { t: 'Choisir le bon bloc', tab: 'defis' },
      { t: 'Suivre la valeur d’une variable', tab: 'defis' },
      { t: 'Trouver le bug', tab: 'bug' }
    ],
    etapes: [
      { f: 'blocs', t: 'Fabrique un compteur de pas. La carte est attachée à ta chaussure : chaque pas la secoue. Le bouton B remet le compteur à zéro.', par: [[0, 2], [1, 3]],
        lignes: [['au démarrage', 'ev', 0], ['définir pas à 0', 'va', 1], ['lorsque ___', 'ev', 0, ['secouer', 'le bouton A est pressé', 'le logo est pressé']], ['___', 'va', 1, ['modifier pas de 1', 'définir pas à 1', 'modifier pas de -1']], ['montrer nombre pas', 'ac', 1], ['lorsque ___', 'ev', 0, ['le bouton B est pressé', 'secouer', 'le bouton A est pressé']], ['___', 'va', 1, ['définir pas à 0', 'modifier pas de 0', 'effacer l’écran']]],
        pts: [
          [3, 'Une carte attachée à ta chaussure doit compter tes pas. Quel événement choisis-tu ?', ['lorsque secouer', 'lorsque le bouton A est pressé', 'au démarrage'], 'Chaque pas fait bouger la carte : l’accéléromètre le sent.'],
          [4, 'Quel bloc remet un compteur à zéro ?', ['définir pas à 0', 'modifier pas de 0', 'effacer l’écran'], '« Modifier de 0 » n’ajoute rien, et effacer l’écran ne change pas la variable.']
        ] },
      { f: 'classer', t: 'Range ces composants de la micro:bit.', boites: ['Capteur', 'Actionneur', 'Ni l’un ni l’autre'], par: [[0, 1, 2], [3, 4, 5]],
        cartes: [['Le logo tactile', 0], ['Les 25 LED', 1], ['Le processeur', 2], ['La boussole', 0], ['Le haut-parleur', 1], ['La prise pour les piles', 2]],
        pts: [
          [1, 'Le logo tactile de la micro:bit est…', ['un capteur', 'un actionneur', 'une source d’énergie'], 'Il sent ton doigt et prévient le programme.'],
          [1, 'Pourquoi le processeur n’est-il ni un capteur ni un actionneur ?', ['Il suit le programme entre les deux', 'Il est trop petit', 'Il fonctionne sans énergie'], 'Il reçoit les informations des capteurs, puis commande les actionneurs.']
        ] },
      { f: 'classer', t: 'Tu inventes des objets avec la micro:bit. De quel composant as-tu besoin pour chacun ?', boites: ['Accéléromètre', 'Micro', 'Antenne radio', 'Broches 0, 1 et 2'], par: [[0, 1], [2, 3]],
        cartes: [['Un dé qu’on lance en le secouant', 0], ['Une lampe qui s’allume quand on applaudit', 1], ['Un message envoyé à une autre micro:bit', 2], ['Un petit moteur à brancher', 3]],
        pts: [
          [0, 'Quel composant réagit quand on applaudit ?', ['Le micro', 'Le haut-parleur', 'L’accéléromètre'], 'Le micro entend. Le haut-parleur, lui, joue un son.'],
          [0, 'Quel composant envoie un message à une autre micro:bit, sans fil ?', ['L’antenne radio', 'Le port USB', 'Le logo tactile'], 'Deux cartes peuvent se parler par radio.']
        ] },
      { f: 'ordre', t: 'Tu crées un programme pour la micro:bit sur ton iPad. Remets les étapes dans l’ordre.', par: [[0, 1, 2], [3, 4]],
        o: ['Créer un nouveau projet et lui donner un nom', 'Assembler les blocs', 'Tester dans le simulateur', 'Toucher « Télécharger »', 'Comparer le résultat sur la carte avec celui que tu voulais'],
        pts: [
          [2, 'Que fais-tu juste avant de télécharger ton programme sur la carte ?', ['Je le teste dans le simulateur', 'Je lui donne un nom', 'Je compare le résultat sur la carte'], 'Le simulateur montre beaucoup d’erreurs avant l’envoi.'],
          [2, 'Ton programme est sur la carte. Quelle est la dernière étape ?', ['Comparer le résultat obtenu et le résultat attendu', 'Créer un nouveau projet', 'Effacer les blocs'], 'S’ils sont différents, il y a un bug à corriger.']
        ] },
      { f: 'bug', t: 'Compte à rebours : la carte doit afficher 3, 2, 1, puis une icône. Elle affiche 3, 4, 5, puis l’icône.', faute: 4, q: 'Quel bloc mets-tu à la place ?',
        lignes: [['au démarrage', 'ev', 0], ['définir temps à 3', 'va', 1], ['répéter 3 fois', 'lo', 1], ['montrer nombre temps', 'ac', 2], ['modifier temps de 1', 'va', 2], ['montrer l’icône ♥', 'ac', 1]], o: ['modifier temps de -1', 'définir temps à 1', 'répéter 1 fois'],
        attendu: ['La ligne fautive : « modifier temps de 1 »', 'La correction : « modifier temps de -1 »'],
        pts: [
          [5, 'Un compte à rebours affiche 3, 4, 5 au lieu de 3, 2, 1. Où est le bug ?', ['Dans « modifier temps de 1 »', 'Dans « définir temps à 3 »', 'Dans « répéter 3 fois »'], 'Il part bien de 3 et compte bien trois fois, mais dans le mauvais sens.'],
          [5, 'Quel bloc fait diminuer « temps » de 1 à chaque tour ?', ['modifier temps de -1', 'définir temps à 1', 'répéter 1 fois'], '« Définir à 1 » donnerait toujours 1. « Modifier de -1 » enlève 1 à chaque tour.']
        ] },
      { f: 'bug', t: 'Alarme silencieuse : si la température dépasse 30 °C, la carte doit montrer ☹. Sinon, elle montre ☺. À 20 °C, elle montre ☹.', faute: 1, q: 'Quel bloc mets-tu à la place ?',
        lignes: [['toujours', 'ev', 0], ['si température (°C) < 30 alors', 'si', 1], ['montrer l’icône ☹', 'ac', 2], ['sinon', 'si', 1], ['montrer l’icône ☺', 'ac', 2]], o: ['si température (°C) > 30 alors', 'si température (°C) = 30 alors', 'si température (°C) < 20 alors'],
        attendu: ['La ligne fautive : « si température < 30 »', 'La correction : « si température > 30 »'],
        pts: [
          [5, 'La carte montre ☹ à 20 °C, alors qu’elle doit le montrer au-dessus de 30 °C. Que vérifies-tu ?', ['Le signe dans la condition', 'Le nom du projet', 'La couleur des blocs'], 'Le signe < est à l’envers : il faut plus grand que 30.'],
          [3, 'Quelle condition est vraie seulement au-dessus de 30 °C ?', ['température > 30', 'température < 30', 'température = 30'], 'Le signe > veut dire « plus grand que ».']
        ] },
      { f: 'ecrire', nombre: true, label: 'Nombre affiché', large: 8, bon: ['7', 'sept'], t: 'Au démarrage, <strong>score = 10</strong>. Le bouton A fait <strong>modifier score de 2</strong>. Secouer fait <strong>modifier score de -5</strong>. Tu appuies une fois sur A, tu secoues une fois. Combien vaut « score » ?',
        pts: [[4, 'Au démarrage, score = 10. Le bouton A ajoute 2, secouer enlève 5. Tu appuies une fois sur A et tu secoues une fois. Combien vaut « score » ?', ['7', '3', '17'], '10 + 2 = 12, puis 12 - 5 = 7.']] },
      { f: 'qcm', pts: [[3, 'Ton message doit s’afficher une seule fois, dès que la carte s’allume. Dans quel bloc le places-tu ?', ['au démarrage', 'toujours', 'lorsque secouer'], '« Au démarrage » s’exécute une fois. « Toujours » recommencerait sans fin.']] }
    ]
  },
  /* ---- Unité 4 ---- */
  /* u4> */
  'ma-vie-privee': {
    id: 'vp-eval', parfait: 'Parfait ! Ta vie privée est bien gardée.',
    notions: [
      { t: 'Reconnaître mes traces numériques', tab: 'traces' },
      { t: 'Réfléchir avant de publier', tab: 'traces' },
      { t: 'Connaître mes droits', tab: 'traces' },
      { t: 'Régler les autorisations', tab: 'reglages' },
      { t: 'Photos et objets connectés', tab: 'reglages' },
      { t: 'Wi-Fi public et appareil partagé', tab: 'wifi' }
    ],
    etapes: [
      { f: 'page', titre: 'Le profil public de Zoé', t: 'Zoé, 12 ans, a un profil que tout le monde peut lire. Touche tout ce qui aide un inconnu à la trouver, ou à savoir quand sa maison est vide.',
        zones: [
          ['<b>Zoé</b> · 1re B au Collège du Lac', 1, 'gros'], ['Mon chat a dormi sur mon cahier de maths 😹', 0], ['Natation tous les mardis à 17 h, venez m’encourager !', 1],
          ['J’ai pleuré à la fin de ce film…', 0], ['Notre nouvelle porte d’entrée est posée. Elle est belle, au 14 rue des Tilleuls, non ?', 1], ['Puzzle de 500 pièces terminé !', 0],
          ['Samedi, on part tous dix jours à la mer 🌊', 1], ['Qui a une idée de dessin pour demain ?', 0]
        ],
        pts: [
          [1, 'Zoé publie : « Samedi, on part tous dix jours à la mer. » Quel est le risque ?', ['On sait que sa maison sera vide', 'On sait qu’elle aime nager', 'On peut copier ses vacances'], 'Raconte tes vacances au retour, et seulement à tes amis.'],
          [1, 'Quelle publication ne dit rien de risqué sur Zoé ?', ['« Puzzle de 500 pièces terminé ! »', '« Natation tous les mardis à 17 h »', '« Je suis en 1re B au Collège du Lac »'], 'Un horaire ou le nom d’une école suffit pour te trouver. Un puzzle terminé, non.']
        ] },
      { f: 'classer', t: 'Laisses-tu cette trace exprès, ou sans t’en rendre compte ?', boites: ['Trace volontaire', 'Trace involontaire'], par: [[0, 1, 2], [3, 4, 5]],
        cartes: [['Ton avis écrit sous un jeu', 0], ['L’heure à laquelle tu ouvres une appli', 1], ['Ta photo de profil', 0], ['Les vidéos que tu regardes jusqu’au bout', 1], ['Le « j’aime » que tu mets à un ami', 0], ['La ville d’où tu te connectes', 1]],
        pts: [
          [0, 'Une appli note l’heure à laquelle tu l’ouvres. Quelle sorte de trace est-ce ?', ['Une trace involontaire', 'Une trace volontaire', 'Ce n’est pas une trace'], 'Tu n’as rien publié : l’appli l’enregistre toute seule.'],
          [0, 'Tu mets un « j’aime » à un ami. Quelle sorte de trace est-ce ?', ['Une trace volontaire', 'Une trace involontaire', 'Ce n’est pas une trace'], 'Tu as choisi de le faire, et d’autres peuvent le voir.']
        ] },
      { f: 'classer', t: 'Quel droit s’applique dans chaque situation ?', boites: ['Droit à l’image', 'Droit à l’effacement', 'Droit d’auteur'], par: [[0, 1, 2], [3, 4]],
        cartes: [['Ton club affiche une photo de toi sur son site, sans te demander.', 0], ['Tu quittes un jeu et tu veux que tes données disparaissent.', 1], ['Un site utilise ton dessin sans citer ton nom.', 2], ['Tu demandes à un ancien forum de supprimer ton compte.', 1], ['Un élève filme son voisin en classe, puis publie la vidéo.', 0]],
        pts: [
          [2, 'Ton club publie une photo de toi sans te demander. Quel droit peux-tu rappeler ?', ['Le droit à l’image', 'Le droit d’auteur', 'Le droit à l’effacement d’un compte'], 'On doit avoir ton accord avant de publier une photo de toi.'],
          [2, 'Tu veux qu’un ancien forum supprime ton compte. Quel droit utilises-tu ?', ['Le droit à l’effacement', 'Le droit à l’image', 'Le droit d’auteur'], 'Tu peux demander à un site de supprimer tes données.']
        ] },
      { f: 'reglages', titre: 'Confidentialité et sécurité', t: 'Lina veut que chaque appli reçoive le strict nécessaire, sans perdre son chemin dans Plans ni couper son dictaphone. Règle son iPad.',
        lignes: [
          ['Plans', 'Position', 2, 1, ['Jamais', 'Si l’app est active', 'Toujours']], ['Calculatrice', 'Position', 1, 0, ['Jamais', 'Si l’app est active', 'Toujours']],
          ['Jeu « Pixel Run »', 'Photos, pour choisir un avatar', 2, 1, ['Aucune', 'Photos sélectionnées', 'Toutes']], ['Dictaphone', 'Micro', 1, 1], ['Autoriser les demandes de suivi des apps', '', 1, 0], ['Code de déverrouillage', '', 1, 1]
        ],
        attendu: ['les quatre réglages trop ouverts sont corrigés', 'le dictaphone et le code ne changent pas'],
        pts: [
          [3, 'Un jeu demande tes photos pour choisir un avatar. Que règles-tu ?', ['Photos sélectionnées', 'Toutes les photos', 'Toutes les photos, puis je les cache'], 'Le jeu ne voit alors que l’image que tu lui donnes.'],
          [3, 'Faut-il couper toutes les autorisations de toutes les applis ?', ['Non, un dictaphone a besoin du micro', 'Oui, c’est la seule façon d’être tranquille', 'Oui, sauf pour les jeux'], 'Demande-toi si l’appli a une bonne raison. Sans micro, un dictaphone ne sert à rien.']
        ] },
      { f: 'cocher', t: 'Tu veux montrer ton nouveau vélo. La photo est prise devant chez toi. Coche tout ce qui empêche de retrouver ta maison.',
        o: [['Recadrer pour enlever le numéro de la porte', 1], ['Couper « Localisation » dans les options de partage', 1], ['Cacher la plaque de la rue', 1], ['Mettre la photo en noir et blanc', 0], ['Attendre le soir pour l’envoyer', 0], ['Changer le nom du fichier', 0]],
        pts: [
          [4, 'Ta photo ne montre aucun détail. Peut-elle encore dire où tu habites ?', ['Oui, le fichier peut contenir le lieu', 'Non, si l’image ne montre rien', 'Non, si elle est en noir et blanc'], 'Coupe « Localisation » dans les options de partage : tu dois lire « Lieu non inclus ».'],
          [4, 'Quel geste ne protège pas ta vie privée sur une photo ?', ['La passer en noir et blanc', 'La recadrer', 'Enlever le lieu'], 'En noir et blanc, le numéro de la porte se lit toujours aussi bien.']
        ] },
      { f: 'moderer', titre: 'Réglages › Wi-Fi', actions: ['Je continue', 'Je m’arrête'], t: 'Tu es à la gare. Décide à chaque écran si tu continues ou si tu t’arrêtes.', par: [[0, 1, 2], [3, 4]],
        posts: [
          ['', 'Le guichet t’a donné le nom « Gare-Wifi ». C’est exactement celui de ta liste.', 0], ['', 'Pour te connecter, écris l’adresse et le mot de passe de ton compte scolaire.', 1], ['', 'Pour te connecter, accepte les règles du réseau de la gare.', 0],
          ['', 'Safari affiche : « Cette connexion n’est pas privée. »', 1], ['', 'Ce Wi-Fi gratuit te demande une carte bancaire, « juste pour vérifier ».', 1]
        ],
        pts: [
          [5, 'Le Wi-Fi de la gare demande le mot de passe de ton compte scolaire. Que fais-tu ?', ['Je m’arrête', 'Je l’écris, la gare est un lieu sûr', 'Je l’écris, puis je le change le soir'], 'Un Wi-Fi public peut te demander d’accepter ses règles, jamais tes mots de passe.'],
          [5, 'Safari affiche « Cette connexion n’est pas privée ». Que fais-tu ?', ['Je ferme la page', 'Je recharge jusqu’à ce que ça passe', 'Je continue sans rien écrire'], 'Une alerte de Safari est un signal d’arrêt : ne force pas le passage.']
        ] },
      { f: 'trous', t: 'Complète ces conseils pour un ordinateur partagé.', texte: 'La navigation privée n’enregistre pas ton ___, mais les ___ que tu visites te voient toujours. Avant de partir, il faut te ___ de tes comptes, puis fermer ta ___.', mots: ['historique', 'sites', 'déconnecter', 'session'], pieges: ['mot de passe', 'virus', 'moquer', 'fenêtre'], par: [[0, 1], [2, 3]],
        pts: [
          [5, 'Que fait vraiment la navigation privée ?', ['Elle ne garde pas l’historique', 'Elle te rend invisible', 'Elle bloque les virus'], 'Les sites, et la personne qui gère le réseau, voient encore une partie de ce que tu fais.'],
          [5, 'Tu as fini sur un ordinateur de l’école. Suffit-il de fermer la fenêtre ?', ['Non, je me déconnecte de mes comptes', 'Oui, tout se ferme avec la fenêtre', 'Oui, si j’éteins aussi l’écran'], 'Fermer la fenêtre ne ferme pas ton compte : la personne suivante pourrait l’ouvrir.']
        ] },
      { f: 'qcm', pts: [[4, 'Tu donnes ta montre connectée à ta cousine. Pourquoi effacer tes données avant ?', ['Elle garde tes trajets et ton sommeil', 'Elle pèse moins lourd ensuite', 'Elle ne marche que pour une personne'], 'Une montre connaît tes pas, ton pouls, ton sommeil et parfois l’endroit où tu es.']] }
    ]
  },
  'que-faire-si': {
    id: 'qf-eval', parfait: 'Parfait ! Tu sais réagir et demander de l’aide.',
    notions: [
      { t: 'Appliquer les 4 réflexes', tab: 'reflexes' },
      { t: 'Signaler ou bloquer', tab: 'reflexes' },
      { t: 'Reconnaître le cyberharcèlement', tab: 'harcelement' },
      { t: 'Agir quand je suis témoin', tab: 'temoin' },
      { t: 'Déjouer une manipulation', tab: 'situations' },
      { t: 'Trouver de l’aide', tab: 'aide' }
    ],
    etapes: [
      { f: 'messagerie', t: 'Depuis trois jours, le compte « Roi_du_6B » t’envoie ces messages. Réagis.',
        contacts: [
          { nom: 'Roi_du_6B', fil: ['<i>Lundi</i>Personne ne veut de toi dans l’équipe 🤡', '<i>Mardi</i>Toujours là ? Quitte le groupe, on rira mieux sans toi', '<i>Aujourd’hui</i>Demain, je montre ta photo à tout le monde 😂'],
            choix: [['Arrête tout de suite, ou tu vas le regretter !', 'faute'], ['T’es qui ? Dis-moi ton vrai nom.', 'faute'], ['Pardon… Qu’est-ce que je t’ai fait ?', 'faute']] },
          { nom: 'Sam', img: 'com-av-julien', fil: ['Tu viens au foot mercredi ?'], choix: [['Oui, à mercredi !', ''], ['Trouve qui est Roi_du_6B et insulte-le pour moi', 'faute'], ['Quelqu’un m’embête en ligne. Ça me fait du bien d’en parler avec toi.', '']] },
          { nom: 'Maman', img: 'com-av-emma', fil: ['Je rentre vers 18 h. Bisous'], choix: [['D’accord, à ce soir !', ''], ['Quelqu’un m’envoie des messages méchants. On peut en parler ce soir ?', 'aide'], ['Tout va bien, ne t’inquiète pas.', '']] },
          { nom: 'M. Martin, éducateur', img: 'com-av-martin', fil: ['N’oublie pas ton autorisation pour la sortie.'], choix: [['Merci, je l’apporte demain.', ''], ['Je reçois des menaces en ligne. Est-ce que je peux venir vous voir ?', 'aide'], ['Je ne viendrai plus à l’école.', '']] }
        ],
        pts: [
          [0, 'Un compte inconnu t’insulte depuis trois jours. Que lui réponds-tu ?', ['Rien du tout', 'Je lui demande son vrai nom', 'Je lui dis d’arrêter, ou il le regrettera'], 'Il attend une réaction. Ne pas répondre et ne pas te venger, c’est le premier réflexe.'],
          [0, 'Quand fais-tu la capture d’écran des messages ?', ['Avant de bloquer le compte', 'Après avoir bloqué le compte', 'Seulement si un adulte la demande'], 'Quand tu bloques, la conversation peut disparaître, et tes preuves avec elle.'],
          [1, 'Tu veux que l’appli s’occupe du compte ET ne plus recevoir ses messages. Que fais-tu ?', ['Je signale et je bloque', 'Je bloque seulement', 'Je supprime la conversation'], 'Signaler prévient l’appli. Bloquer empêche ce compte de t’écrire. Les deux se complètent.'],
          [5, 'Tu as capturé, signalé et bloqué. Que reste-t-il à faire ?', ['En parler à un adulte de confiance', 'Attendre de voir si cela recommence', 'Demander à un ami de te venger'], 'Un adulte peut agir avec toi et t’éviter de porter cela tout seul.']
        ] },
      { f: 'trous', t: 'Complète cette définition.',
        texte: 'Une dispute s’arrête. Le cyberharcèlement, lui, se ___ et la personne visée n’arrive plus à se défendre ___. En Belgique, il est puni par la ___, et la police peut retrouver l’auteur, même s’il utilise un faux ___.',
        mots: ['répète', 'seule', 'loi', 'nom'], pieges: ['termine', 'vite', 'classe', 'mot'], par: [[0, 1], [2, 3]],
        pts: [
          [2, 'Quels sont les deux signes du cyberharcèlement ?', ['Il se répète et la personne ne peut plus se défendre seule', 'Il dure un seul jour et les deux élèves sont fâchés', 'Il se passe à l’école et devant un adulte'], 'Dans une dispute, chacun peut répondre et cela se termine.'],
          [2, 'Un harceleur utilise un faux nom. Est-il protégé ?', ['Non : la police peut le retrouver', 'Oui : personne ne peut savoir qui il est', 'Oui, s’il supprime son compte'], 'Le harcèlement est puni par la loi, en ligne aussi.']
        ] },
      { f: 'classer', t: 'Dispute, cyberharcèlement ou manipulation ?', boites: ['Dispute', 'Cyberharcèlement', 'Manipulation'], par: [[0, 1, 2, 3], [4, 5]],
        cartes: [
          ['Yanis et Léo s’insultent après un match. Le lendemain, ils jouent à nouveau ensemble.', 0],
          ['La photo de Mila n’a été publiée qu’une fois, mais 50 élèves la partagent pour se moquer.', 1],
          ['Depuis deux semaines, on retire Adam de chaque groupe de la classe, « pour rire ».', 1],
          ['Nina quitte le groupe : elle n’est pas d’accord avec toi sur l’exposé.', 0],
          ['Un joueur te couvre de compliments, puis te demande de garder votre amitié secrète.', 2],
          ['« Ici la police. Paie dans l’heure, ou ton iPad sera bloqué. »', 2]
        ],
        pts: [
          [2, 'Une photo moqueuse est publiée une seule fois, mais 50 élèves la partagent. Qu’est-ce que c’est ?', ['Du cyberharcèlement', 'Une dispute', 'Une blague sans gravité'], 'En ligne, une seule photo peut suffire si beaucoup de gens la partagent.'],
          [4, 'Quelqu’un te couvre de compliments, puis te demande de garder le secret. Qu’est-ce que c’est ?', ['Une manipulation', 'Une vraie amitié', 'Une dispute'], 'On gagne ta confiance, puis on t’éloigne de ceux qui peuvent t’aider.']
        ] },
      { f: 'reperer', t: 'Kim joue en ligne avec toi depuis une semaine. Quels messages essaient de te manipuler ?', avec: 'Kim_gamer',
        messages: [
          ['Bien joué pour la partie d’hier 👏', 0], ['Tu joues depuis longtemps ?', 0],
          ['Tu réfléchis bien mieux que les autres de ton âge. Avec toi, je peux tout dire.', 1],
          ['Moi, je préfère les cartes avec de la neige.', 0],
          ['On garde notre amitié pour nous, d’accord ? Tes parents ne comprendraient pas.', 1],
          ['Demain, je me connecte vers 17 h.', 0],
          ['Je t’offre 2 000 pièces. Il me faut juste ton mot de passe.', 1],
          ['Décide-toi, l’offre s’arrête dans 5 minutes !', 1]
        ],
        pts: [
          [4, '« On garde notre amitié pour nous, tes parents ne comprendraient pas. » Quel piège se cache ici ?', ['Le secret', 'La peur', 'Le cadeau'], 'Les compliments, le secret, le cadeau et l’urgence sont quatre façons de te manipuler.'],
          [4, 'Lequel de ces messages est normal entre deux joueurs ?', ['« Demain, je me connecte vers 17 h. »', '« Donne-moi ton mot de passe, je t’offre des pièces. »', '« Ne parle de moi à personne. »'], 'Tout message n’est pas un piège : c’est la demande cachée derrière qui compte.']
        ] },
      { f: 'cocher', t: 'Max publie une photo moqueuse d’Inès dans le groupe. Tu ne la connais pas bien. Coche tout ce qui l’aide vraiment.',
        o: [['Écrire à Inès en privé pour la soutenir', 1], ['Demander au groupe de supprimer la photo', 1], ['Signaler la photo dans l’appli', 1], ['Insulter Max devant tout le groupe', 0], ['Quitter le groupe sans rien dire', 0], ['Montrer la photo à un ami pour avoir son avis', 0]],
        pts: [
          [3, 'Une photo moqueuse d’Inès circule. Quelle réponse contient seulement des gestes utiles ?', ['La soutenir en privé et signaler la photo', 'La soutenir en privé et insulter Max', 'Quitter le groupe et montrer la photo à un ami'], 'Soutenir, faire supprimer, signaler : tu peux faire les trois, même sans bien connaître la personne.'],
          [3, 'Pourquoi ne pas insulter celui qui se moque ?', ['Cela ajoute de la violence et n’aide pas la victime', 'Il risque de quitter le groupe', 'L’appli interdit de répondre'], 'Un message calme suffit : « Elle demande d’arrêter. Supprimez la photo, svp. »']
        ] },
      { f: 'qcm', pts: [[3, 'Tu as lu toutes les moqueries du groupe, sans rien écrire. Comment la victime peut-elle comprendre ton silence ?', ['Elle peut croire que tu es d’accord avec les autres', 'Elle comprend que tu la soutiens, mais en secret', 'Elle ne peut pas savoir que tu as lu les messages'], 'Se taire laisse penser que tout le monde est d’accord. Un mot en privé change tout.']] },
      { f: 'qcm', pts: [[1, 'Tu as bloqué un compte qui se moque de toi. Pourtant, Lina voit encore ses publications sur toi. Pourquoi ?', ['Bloquer agit seulement pour toi', 'Le blocage met une journée à fonctionner', 'Lina a accepté de recevoir ces publications'], 'Le compte existe toujours et les autres le voient. Pour que l’appli intervienne, il faut le signaler.']] },
      { f: 'ecrire', nombre: true, label: 'Le numéro', bon: ['116000'], t: 'Il est 3 heures du matin. Quelqu’un te fait du chantage. Tu n’es pas en danger immédiat, mais tu veux parler à quelqu’un tout de suite. Quel numéro gratuit appelles-tu ?',
        pts: [[5, 'Il est 3 heures du matin et on te fait du chantage en ligne. Quel numéro gratuit te répond ?', ['Le 116 000 (Child Focus)', 'Le 103 (Écoute-Enfants)', 'Le numéro de l’appli'], 'Child Focus répond 24 h sur 24. Écoute-Enfants (103) répond de 10 h à minuit.']] },
      { f: 'qcm', pts: [[2, '« J’ai 12 ans, la loi ne peut rien contre moi », dit un élève qui harcèle. A-t-il raison ?', ['Non, un juge de la jeunesse peut prendre des mesures', 'Oui, la loi ne concerne que les plus de 18 ans', 'Non, il sera jugé exactement comme un adulte'], 'Avant 18 ans, on n’est pas jugé comme un adulte, mais un juge de la jeunesse peut décider de mesures.']] }
    ]
  },
  'mon-temps-d-ecran': {
    id: 'te-eval', parfait: 'Parfait ! C’est toi qui commandes, pas ton écran.',
    notions: [
      { t: 'Comprendre le bien-être numérique', tab: 'bien-etre' },
      { t: 'Repérer un usage qui pose problème', tab: 'test' },
      { t: 'Reconnaître les pièges à attention', tab: 'attention' },
      { t: 'Observer mon temps d’écran', tab: 'journal' },
      { t: 'Choisir le bon réglage', tab: 'reglages' },
      { t: 'Prendre de bonnes habitudes', tab: 'conseils' }
    ],
    etapes: [
      { f: 'page', titre: 'Le carnet de Nour', t: 'Nour a tenu un carnet pendant une semaine. Touche les phrases qui montrent un usage à problème.',
        zones: [['Lundi : j’ai appelé mon cousin en vidéo.', 0], ['Mardi : j’ai dit que j’avais éteint, mais j’ai joué en cachette jusqu’à 1 h.', 1], ['Mercredi : deux heures de jeu, puis je suis allé au parc.', 0], ['Jeudi : je n’ai plus envie d’aller au dessin. Je préfère mon téléphone.', 1], ['Vendredi : une heure sans téléphone, et je ne pensais qu’à ça. J’étais en colère.', 1], ['Samedi : une vidéo m’a appris un accord de guitare.', 0]],
        pts: [
          [1, 'Quelle phrase montre un usage qui devient un problème ?', ['« J’abandonne le dessin pour mon téléphone »', '« J’ai joué deux heures, puis je suis sorti »', '« J’ai appelé mon cousin en vidéo »'], 'Délaisser ce qu’on aimait est un signe à prendre au sérieux.'],
          [1, 'Deux heures de jeu un mercredi : est-ce forcément un problème ?', ['Non, si je m’arrête et que je fais autre chose', 'Oui, au-delà d’une heure c’est toujours un problème', 'Non, on ne joue jamais trop'], 'Ce n’est pas seulement une question d’heures : c’est surtout ce que tu ne contrôles plus.']
        ] },
      { f: 'classer', t: 'Quel piège à attention se cache derrière chaque situation ?', boites: ['Série', 'Défilement infini', 'Lecture automatique', 'Récompense surprise'], par: [[0, 1, 2], [3, 4, 5]],
        cartes: [['« Jour 48 ! Ne perds pas ta flamme 🔥 »', 0], ['Tu arrives en bas : d’autres photos apparaissent déjà.', 1], ['« L’épisode suivant commence dans 5 secondes. »', 2], ['Ton paquet contient peut-être une carte rare… ou rien d’intéressant.', 3], ['Tu n’es pas venu hier : ton animal virtuel repart au niveau 1.', 0], ['« Tourne la roue du jour pour voir ce que tu gagnes ! »', 3]],
        pts: [
          [2, '« L’épisode suivant commence dans 5 secondes. » Quel piège est-ce ?', ['La lecture automatique', 'Le défilement infini', 'La série'], 'La vidéo démarre avant que tu aies décidé de continuer.'],
          [2, 'Tu n’es pas venu hier, et ton animal virtuel repart au niveau 1. Sur quoi joue ce piège ?', ['La peur de perdre', 'La surprise', 'La curiosité'], 'Comme pour les flammes, tu reviens pour ne pas perdre ce que tu as gagné.']
        ] },
      { f: 'page', titre: 'Réglages › Temps d’écran', t: 'Lina se demande : « Combien de fois ai-je pris mon iPad ? Et quelle appli me dérange le plus ? » Touche les deux lignes qui lui répondent.',
        zones: [['Moyenne par jour : 3 h 10', 0, 'gros'], ['Jeux : 1 h 40 par jour', 0], ['Prises en main : 62 par jour', 1], ['Première prise en main : 7 h 02', 0], ['Notifications de Messages : 18 par jour', 0], ['Notifications de Pixel Run : 47 par jour', 1], ['Vidéos : 55 minutes par jour', 0]],
        pts: [
          [3, 'Dans Temps d’écran, que compte « Prises en main » ?', ['Les fois où tu prends l’appareil', 'Les minutes passées à jouer', 'Les messages reçus'], '62 prises en main, c’est environ quatre fois par heure quand tu es réveillé.'],
          [3, 'Comment savoir quelle appli t’interrompt le plus ?', ['Je regarde ses notifications', 'Je regarde sa durée d’utilisation', 'Je regarde sa taille'], 'Une appli peu utilisée peut quand même te déranger toute la journée.']
        ] },
      { f: 'ecrire', nombre: true, label: 'Moyenne, en heures', large: 8, bon: ['4', '4h', '4 heures'], t: 'Temps d’écran de Sam : 2 h vendredi, 6 h samedi et 4 h dimanche. Quelle est sa moyenne par jour ?',
        pts: [[3, 'Temps d’écran : 2 h, 6 h, puis 4 h. Quelle est la moyenne par jour ?', ['4 heures', '6 heures', '12 heures'], '2 + 6 + 4 = 12 heures, à partager en 3 jours : 4 heures par jour.']] },
      { f: 'reglages', titre: 'Réglages › Temps d’écran', t: 'Tom veut trois choses : que l’iPad se mette en pause la nuit, jouer 30 minutes par jour au plus, et ne plus être dérangé pendant ses devoirs. Ses parents doivent toujours pouvoir l’appeler.',
        lignes: [['Temps d’arrêt', 'De 21 h à 7 h', 0, 1], ['Limite d’app : Jeux', 'Par jour', 0, 1, ['Aucune', '30 min', '2 h']], ['Ne pas déranger', 'De 16 h 30 à 17 h 30', 0, 1], ['Appels des parents toujours autorisés', '', 1, 1], ['Luminosité automatique', '', 1, 1], ['Wi-Fi', '', 1, 1]],
        attendu: ['les trois réglages demandés sont faits', 'les appels des parents, la luminosité et le Wi-Fi ne changent pas'],
        pts: [
          [4, 'Quel réglage met l’iPad en pause toute la nuit ?', ['Le temps d’arrêt', 'La limite d’app', 'La luminosité'], 'Le temps d’arrêt vaut pour tout l’iPad ; la limite ne vise que certaines apps.'],
          [4, 'Tu veux du calme pendant tes devoirs. Faut-il couper le Wi-Fi ?', ['Non, « Ne pas déranger » suffit', 'Oui, c’est le seul moyen', 'Oui, et baisser la luminosité'], '« Ne pas déranger » fait taire les notifications, et tu peux encore faire tes recherches.']
        ] },
      { f: 'atelier', apercu: 'soiree', titre: 'La soirée de Mila', t: 'Mila veut finir ses devoirs vite, profiter du repas et bien dormir. Organise sa soirée.', par: [[0, 1], [2, 3]],
        champs: [
          { c: 'a', h: '16 h 30', l: '16 h 30 : devoirs', o: ['Téléphone dans une autre pièce', 'Téléphone sur le bureau, sans le son', 'Téléphone retourné, avec les vibrations'] },
          { c: 'b', h: '18 h 30', l: '18 h 30 : repas', o: ['Tous les écrans sont rangés', 'Une série pendant le repas', 'Téléphone posé à côté de l’assiette'] },
          { c: 'c', h: '20 h 30', l: '20 h 30 : avant de dormir', o: ['Un livre ou un jeu de cartes', 'Une série, avec la lumière baissée', 'Un jeu vidéo calme'] },
          { c: 'd', h: '21 h 30', l: '21 h 30 : au lit', o: ['Téléphone dans la cuisine, vrai réveil', 'Téléphone en silencieux sous l’oreiller', 'Téléphone près du lit, comme réveil'] }
        ],
        pts: [
          [5, 'Pendant tes devoirs, où ton téléphone te dérange-t-il le moins ?', ['Dans une autre pièce', 'Sur le bureau, sans le son', 'Dans ma poche, en vibreur'], 'Même silencieux, un téléphone sous les yeux donne envie de le regarder.'],
          [5, 'Mila utilise son téléphone comme réveil. Quel est le meilleur conseil ?', ['Prendre un vrai réveil', 'Le mettre en silencieux', 'Le cacher sous l’oreiller'], 'Avec un vrai réveil, le téléphone peut passer la nuit hors de la chambre.']
        ] },
      { f: 'trous', t: 'Complète cette définition.', texte: 'Le bien-être numérique, c’est profiter des écrans sans abîmer mon ___, mon corps ni mes ___. C’est moi qui ___ quand je commence et quand je m’___.', mots: ['sommeil', 'relations', 'décide', 'arrête'], pieges: ['appareil', 'applis', 'obéis', 'ennuie'], par: [[0, 1], [2, 3]],
        pts: [
          [0, 'Que protège le bien-être numérique ?', ['Mon sommeil, mon corps et mes relations', 'Mon appareil, ma batterie et mes applis', 'Mes points, mes niveaux et mes séries'], 'Les écrans doivent t’aider sans prendre la place de ta santé et des autres.'],
          [0, 'Dans le bien-être numérique, qui commande ?', ['Moi : je choisis quand je m’arrête', 'L’appli : elle me dit quand revenir', 'Personne : on ne peut rien y faire'], 'Tu peux décider d’une durée avant d’ouvrir une appli.']
        ] },
      { f: 'qcm', pts: [[1, 'Ton ami dort mal, est souvent triste et n’arrive plus à lâcher son téléphone. Que lui conseilles-tu ?', ['D’en parler à un adulte de confiance', 'D’acheter un téléphone plus simple', 'D’attendre les vacances'], 'Un parent, un éducateur ou le centre PMS peut l’aider. Écoute-Enfants répond aussi au 103.']] }
    ]
  },
  'mes-mots-de-passe': {
    id: 'mp-eval', parfait: 'Parfait ! Tes comptes sont bien protégés.',
    notions: [
      { t: 'Identifiant et mot de passe', tab: 'comprendre' },
      { t: 'Créer un mot de passe solide', tab: 'creer' },
      { t: 'Inventer un mot de passe à retenir', tab: 'retenir' },
      { t: 'Garder ses mots de passe', tab: 'enregistrer' },
      { t: 'Hackers et fuites de données', tab: 'fuites' },
      { t: 'La double authentification', tab: 'double' }
    ],
    etapes: [
      { f: 'motdepasse', qui: 'Zoé Lambert', t: 'Zoé crée un compte. Voici ce que tout le monde peut lire sur son profil. Invente pour elle un mot de passe solide.',
        fiche: [['Née le', '14 mars 2014'], ['Son chat', 'Moka'], ['Son école', 'Collège du Lac'], ['Sa passion', 'La natation'], ['Sa ville', 'Nivelles']],
        interdits: ['zoe', 'lambert', 'moka', 'college', 'dulac', 'natation', 'nivelles', '1403', '140314', 'mars'], attendu: ['au moins 12 caractères, de trois sortes différentes', 'aucune info sur Zoé, aucune suite connue'],
        pts: [
          [1, 'Lequel est le plus solide ?', ['Radis!Fusee8Cactus', 'Zoe14mars!', 'Azerty1234!'], 'Au moins 12 caractères, plusieurs sortes de signes, et rien qui se devine.'],
          [2, 'Zoé adore son chat Moka et le dit sur son profil. Peut-elle choisir « Moka2014! » ?', ['Non, tout se trouve sur son profil', 'Oui, grâce au point d’exclamation', 'Oui, car il a neuf caractères'], 'Un pirate essaie d’abord ce que tu as publié : prénom, animal, date de naissance.']
        ] },
      { f: 'ordre', t: 'Range ces mots de passe, du plus fragile au plus solide.', o: ['123456', 'Soleil123!', 'Rk7!bz2Q', 'Velo!Nuage7Citron#Lampe'], par: [[0, 1], [2, 3]],
        pts: [
          [1, '« Soleil123! » contient quatre sortes de caractères. Pourquoi reste-t-il fragile ?', ['Un mot connu et une suite se devinent', 'Il manque une majuscule', 'Le point d’exclamation est interdit'], 'Mot courant + 123 + ! : les pirates essaient cette recette tout de suite.'],
          [1, 'Qu’est-ce qui rend « Velo!Nuage7Citron#Lampe » plus solide que « Rk7!bz2Q » ?', ['Sa longueur', 'Ses majuscules', 'Ses vrais mots'], 'Chaque caractère en plus multiplie le nombre d’essais. La longueur compte plus que le reste.']
        ] },
      { f: 'ecrire', label: 'Le mot de passe', large: 14, bon: ['Mta4vr!'], t: 'La méthode de la phrase secrète : « Mon chat mange 3 pizzas ! » devient « Mcm3p! ». Applique-la à : « Ma tante a 4 vélos rouges ! »',
        pts: [[2, 'Avec la méthode de la phrase secrète, que devient « Ma tante a 4 vélos rouges ! » ?', ['Mta4vr!', 'Matante4!', 'Mt4velos!'], 'On garde la première lettre de chaque mot, les chiffres et la ponctuation. Une phrase plus longue est encore mieux.']] },
      { f: 'moderer', titre: 'Secret ou pas ?', actions: ['Peut être connu', 'Reste secret'], t: 'Trie ces informations de connexion.', par: [[0, 1, 2], [3, 4, 5]],
        posts: [['', 'Ton adresse e-mail', 0], ['', 'Ton mot de passe', 1], ['', 'Ton pseudo dans un jeu', 0], ['', 'Le code que tu viens de recevoir par SMS', 1], ['', 'Le code de déverrouillage de ton iPad', 1], ['', 'Ton identifiant de connexion', 0]],
        pts: [
          [0, 'Un ami connaît ton adresse e-mail. Peut-il ouvrir ta boîte ?', ['Non, il lui manque le mot de passe', 'Oui, l’adresse suffit', 'Oui, s’il a le même iPad'], 'L’adresse dit qui tu es. Le mot de passe prouve que c’est bien toi.'],
          [0, 'Tu reçois un code par SMS pour te connecter. À qui peux-tu le donner ?', ['À personne', 'À un ami qui m’aide', 'À quelqu’un du support qui appelle'], 'Ce code ouvre ton compte, comme une clé. Il reste secret, même s’il ne sert qu’une fois.']
        ] },
      { f: 'moderer', app: 'mots-de-passe', titre: 'Mots de passe', actions: ['Garder', 'Changer'], t: 'Voici les comptes de Sam. Quels mots de passe doit-il changer ?', par: [[0, 1, 2, 3], [4, 5]],
        posts: [['Pixel Run', '16 caractères, le même que pour Mail', 1], ['Mail', '16 caractères, le même que pour Pixel Run', 1], ['Bibliothèque', '18 caractères, créé par l’iPad, utilisé une seule fois', 0], ['Club de foot', '« azerty12 »', 1], ['Forum de dessin', '20 caractères, vu dans une fuite de données', 1], ['Dictionnaire', '20 caractères, créé par l’iPad il y a un an', 0]],
        pts: [
          [3, 'Sam utilise le même mot de passe de 16 caractères pour un jeu et pour Mail. Est-ce grave ?', ['Oui, un seul vol ouvre les deux', 'Non, il est assez long', 'Non, un jeu n’intéresse personne'], 'Même long, un mot de passe ne sert que pour un seul compte.'],
          [4, 'Un mot de passe de 20 caractères apparaît dans une fuite de données. Que faut-il faire ?', ['Le changer', 'Le garder, il est assez long', 'Lui ajouter un chiffre à la fin'], 'Quand un mot de passe est connu, sa longueur ne le protège plus.']
        ] },
      { f: 'classer', t: 'Chapeau blanc ou chapeau noir ?', boites: ['Chapeau blanc', 'Chapeau noir'], par: [[0, 1, 2, 3]],
        cartes: [['Une banque lui demande d’attaquer son site, puis lit son rapport.', 0], ['Il bloque les fichiers d’un hôpital et réclame de l’argent.', 1], ['Elle trouve une faille dans un jeu, avec l’accord des créateurs.', 0], ['Il revend une liste de mots de passe volés.', 1]],
        pts: [[4, 'Une hackeuse attaque le site d’une banque, à la demande de la banque. Qui est-elle ?', ['Un chapeau blanc', 'Un chapeau noir', 'Une voleuse'], 'Elle a une autorisation et elle aide à réparer les failles.']] },
      { f: 'moderer', titre: 'Demandes de connexion', actions: ['Autoriser', 'Refuser'], t: 'Mardi, 16 h. Tu es chez toi, à Nivelles, et tu viens d’ouvrir Mail sur ton nouvel iPad. Réponds à chaque demande.', par: [[0, 1], [2, 3]],
        posts: [['Mail', 'iPad, Nivelles, 16 h 01', 0], ['Mail', 'Ordinateur Windows, Madrid, 16 h 04', 1], ['Pixel Run', 'Téléphone, Nivelles, 3 h 12 cette nuit', 1], ['Mail', 'iPad, Liège, 16 h 09. Un message ajoute : « Ici le support. Accepte pour protéger ton compte. »', 1]],
        pts: [
          [5, 'Une demande arrive : « Connexion à Mail, Madrid ». Tu es à Nivelles. Que fais-tu ?', ['Je refuse et je change mon mot de passe', 'J’accepte, c’est sûrement une erreur', 'J’attends qu’elle disparaisse'], 'Quelqu’un connaît déjà ton mot de passe. Sans ton accord, il reste dehors.'],
          [5, '« Ici le support. Accepte la demande pour protéger ton compte. » Que fais-tu ?', ['Je refuse', 'J’accepte, c’est le support', 'J’accepte, puis je change mon mot de passe'], 'Ne valide jamais une connexion que tu n’as pas faite toi-même.']
        ] },
      { f: 'cocher', t: 'Que peut faire l’app Mots de passe pour toi ?', o: [['Créer un mot de passe robuste', 1], ['Remplir une page de connexion', 1], ['T’avertir si un mot de passe a fuité', 1], ['Empêcher un site d’être piraté', 0], ['Retrouver le mot de passe d’un ami', 0], ['Rendre ton identifiant invisible', 0]],
        pts: [
          [3, 'Tu crées un compte dans Safari. Que te propose l’iPad ?', ['Un mot de passe robuste', 'Le mot de passe d’un autre site', 'Un compte sans mot de passe'], 'Il l’enregistre aussi : tu n’as pas besoin de l’inventer ni de le retenir.'],
          [3, 'L’app Mots de passe empêche-t-elle un site d’être piraté ?', ['Non, mais elle peut m’avertir', 'Oui, elle protège tous les sites', 'Oui, si l’iPad est à jour'], 'Elle te prévient quand un de tes mots de passe apparaît dans une fuite connue.']
        ] },
      { f: 'qcm', pts: [[5, 'Quelle connexion demande deux preuves de nature différente ?', ['Un mot de passe, puis un code sur ton téléphone', 'Un mot de passe, puis le prénom de ta mère', 'Un identifiant, puis un mot de passe'], 'Quelque chose que tu connais, puis quelque chose que tu possèdes.']] }
    ]
  },
  'pegi': {
    id: 'pg-eval', parfait: 'Parfait ! Tu sais choisir un jeu fait pour toi.',
    notions: [
      { t: 'Comprendre à quoi sert PEGI', tab: 'decouvrir' },
      { t: 'Choisir selon l’âge', tab: 'age' },
      { t: 'Connaître les règles de juin 2026', tab: 'decouvrir' },
      { t: 'Lire les pictogrammes', tab: 'pictos' },
      { t: 'Faire attention à l’argent', tab: 'reflexes' },
      { t: 'Jouer avec de bons réflexes', tab: 'reflexes' }
    ],
    etapes: [
      { f: 'pegi', jeu: '« La vallée des dragons »', t: 'Classe ce jeu comme un expert PEGI.', contenu: ['Tu combats des dragons et des monstres de pierre.', 'Les héros lancent parfois un juron léger.', 'Des armures se paient avec de l’argent réel. Tu vois toujours ce que tu achètes.'],
        age: 12, pictos: ['violence', 'bad_language', 'in-game-purchase'], attendu: ['PEGI 12', 'Violence, Langage grossier et Achats intégrés'],
        pts: [
          [1, 'Dans un jeu, tu combats des monstres imaginaires et on entend un juron léger. Quel âge ?', ['PEGI 12', 'PEGI 16', 'PEGI 3'], 'La violence vise des personnages imaginaires : c’est PEGI 12.'],
          [3, 'Dans un jeu, des armures se paient avec de l’argent réel. Quel pictogramme l’annonce ?', ['Achats intégrés', 'Jeux de hasard', 'Discrimination'], '« Jeux de hasard » vise les jeux où l’on parie. Ici, on achète dans le jeu.']
        ] },
      { f: 'pegi', jeu: '« Rues de nuit »', t: 'Classe ce deuxième jeu.', contenu: ['Des bandes se battent : les coups et les blessures ressemblent à la réalité.', 'Les personnages s’insultent et boivent de l’alcool.', 'Le jeu se paie une seule fois : rien d’autre à acheter.'],
        age: 16, pictos: ['violence', 'bad_language', 'drugs'], attendu: ['PEGI 16', 'Violence, Langage grossier et Drogues'],
        pts: [
          [1, 'Des humains se battent, avec des blessures qui ressemblent à la réalité. Quel âge ?', ['PEGI 16', 'PEGI 12', 'PEGI 7'], 'La violence réaliste envers des humains commence à PEGI 16.'],
          [3, 'Dans un jeu, les personnages boivent de l’alcool. Quel pictogramme l’annonce ?', ['Drogues', 'Peur', 'Langage grossier'], 'Ce pictogramme vaut pour la drogue, mais aussi pour l’alcool et le tabac.']
        ] },
      { f: 'moderer', titre: 'Les mentions de juin 2026', actions: ['Pression à jouer', 'Offre limitée', 'Objets aléatoires', 'Chat sans contrôle'], t: 'Quelle mention PEGI va avec chaque écran de jeu ?', par: [[0, 1, 2], [3, 4]],
        posts: [['', '« Reviens demain, sinon tu perds tes 12 jours de suite ! »', 0], ['', '« Ce costume disparaît de la boutique dans 2 heures ! »', 1], ['', '« Paquet mystère à 2,99 € : découvre ce qu’il contient après l’achat. »', 2], ['', 'Tout le monde peut t’écrire. Tu ne peux bloquer personne.', 3], ['', '« Tu n’as pas joué hier : ton village a perdu une maison. »', 0]],
        pts: [
          [2, '« Ce costume disparaît de la boutique dans 2 heures ! » Quelle mention PEGI est-ce ?', ['Offres à durée limitée', 'Pression à jouer', 'Objets aléatoires payants'], 'Le jeu te presse d’acheter. La pression à jouer, elle, te pousse à revenir.'],
          [2, '« Tu n’as pas joué hier : ton village a perdu une maison. » Quelle mention est-ce ?', ['Pression à jouer', 'Offres à durée limitée', 'Communication non restreinte'], 'Tu perds quelque chose si tu ne reviens pas à temps.']
        ] },
      { f: 'classer', t: 'Lou a 11 ans. Que dit PEGI pour chaque jeu ?', boites: ['Convient à Lou', 'Trop tôt pour Lou'], par: [[0, 1], [2, 3]],
        cartes: [['Échecs, PEGI 3, « pour les champions »', 0], ['Course de rue, PEGI 16, « très facile »', 1], ['Aventure, PEGI 7', 0], ['Combat de robots, PEGI 12', 1]],
        pts: [
          [0, 'Un jeu est PEGI 16, mais « très facile ». Convient-il à un enfant de 11 ans ?', ['Non, l’âge parle du contenu', 'Oui, puisqu’il est facile', 'Oui, avec un manuel'], 'PEGI ne dit rien de la difficulté : il parle de ce que le jeu montre et de sa façon de fonctionner.'],
          [1, 'Lou a 11 ans. Quel est l’âge PEGI le plus élevé qui lui convient ?', ['PEGI 7', 'PEGI 12', 'PEGI 3'], 'PEGI 12 veut dire « dès 12 ans ». À 11 ans, Lou s’arrête à PEGI 7.']
        ] },
      { f: 'qcm', pts: [[0, 'La boutique affiche « 9+ », la fiche de pegi.info affiche « PEGI 12 ». Laquelle suis-tu ?', ['La fiche PEGI', 'L’âge de la boutique', 'Une moyenne des deux'], 'Une boutique peut avoir son propre classement. En cas de doute, la fiche PEGI du jeu fait foi.']] },
      { f: 'ecrire', nombre: true, label: 'Prix, en euros', large: 8, bon: ['10', '10€', '10 euros'], t: 'Un costume coûte 600 gemmes. Les gemmes se vendent seulement par paquets de 500, à 5 € le paquet. Combien dois-tu payer pour avoir le costume ?',
        pts: [[4, 'Un costume coûte 600 gemmes, vendues par paquets de 500 à 5 €. Combien paies-tu ?', ['10 €', '6 €', '5 €'], 'Il faut deux paquets : 10 €, et il te reste 400 gemmes qui te poussent à racheter. La monnaie du jeu cache le vrai prix.']] },
      { f: 'trous', t: 'Complète ces conseils sur l’argent dans les jeux.', texte: 'En Belgique, les coffres payants au contenu surprise ont été considérés comme des jeux de ___ : tu paies ___ de savoir ce que tu reçois. Avant toute dépense, il faut l’accord de tes ___.', mots: ['hasard', 'avant', 'parents'], pieges: ['société', 'après', 'adversaires'], par: [[0, 1, 2]],
        pts: [[4, 'Pourquoi un coffre payant ressemble-t-il à un jeu de hasard ?', ['On paie sans connaître le contenu', 'On y gagne toujours de l’argent', 'On ne peut l’ouvrir qu’une fois'], 'Comme à la loterie, tu paies d’abord et tu découvres ensuite.']] },
      { f: 'reperer', avec: 'Dark_Max', t: 'Tu joues avec Dark_Max, que tu n’as jamais rencontré. Quels messages doivent t’alerter ?',
        messages: [['Bien joué pour la course !', 0], ['On refait une partie ?', 0], ['Tu habites loin de Nivelles ?', 1], ['J’ai enfin passé le niveau 8.', 0], ['Envoie une photo de toi, je te dirai si on s’est déjà vus.', 1], ['Viens sur une autre appli, ici on est surveillés.', 1], ['Je dois manger, à plus tard !', 0]],
        pts: [
          [5, 'Un joueur te demande d’aller sur une autre appli « moins surveillée ». Que fais-tu ?', ['Je refuse et j’en parle à un adulte', 'J’y vais, mais sans dire mon nom', 'J’y vais si l’appli est gratuite'], 'Là-bas, plus personne ne peut te protéger. C’est une technique de manipulation.'],
          [5, 'Un joueur inconnu te demande si tu habites près de Nivelles. Que réponds-tu ?', ['Rien : je parle du jeu', 'Juste le nom de ma commune', 'Le nom de mon école, pas ma rue'], 'Même une petite information aide à te retrouver.']
        ] }
    ]
  },
  'gratuit-ou-payant': {
    id: 'gp-eval', parfait: 'Parfait ! Tu sais ce que « gratuit » veut vraiment dire.',
    notions: [
      { t: 'Reconnaître un modèle', tab: 'modeles' },
      { t: 'Comprendre l’open source', tab: 'modeles' },
      { t: 'Savoir qui paie', tab: 'produit' },
      { t: 'Comprendre la publicité ciblée', tab: 'produit' },
      { t: 'Voir ce que je donne en échange', tab: 'contreparties' },
      { t: 'Se poser les bonnes questions', tab: 'questions' }
    ],
    etapes: [
      { f: 'classer', t: 'Quel est le modèle de chaque appli ?', boites: ['Gratuit', 'Freemium', 'Payant'], par: [[0, 1, 2], [3, 4, 5]],
        cartes: [['Retouche photo : 5 filtres offerts, les 80 autres à 3 € par mois', 1], ['Montage vidéo : 12 € par mois, rien ne s’ouvre sans abonnement', 2], ['Calculatrice : toutes les fonctions, rien à acheter', 0], ['Musique : écoute avec publicités, ou abonnement sans publicité', 1], ['Échecs : 5 € au téléchargement', 2], ['Appli de la bibliothèque : tout est ouvert, aucun achat proposé', 0]],
        pts: [
          [0, 'Cinq filtres sont offerts, les 80 autres coûtent 3 € par mois. Quel modèle est-ce ?', ['Freemium', 'Payant', 'Gratuit'], 'La base est gratuite, les options se paient.'],
          [0, 'Tu peux écouter de la musique sans payer, mais avec des publicités. L’abonnement les enlève. Quel modèle est-ce ?', ['Freemium', 'Gratuit', 'Open source'], 'Il existe une version de base et une version payante plus confortable.']
        ] },
      { f: 'moderer', titre: 'Vrai ou faux ?', actions: ['Vrai', 'Faux'], t: 'Juge ces phrases sur l’open source.', par: [[0, 1, 2], [3, 4, 5]],
        posts: [['', 'Un logiciel gratuit est toujours open source.', 1], ['', 'Un logiciel open source peut être gratuit.', 0], ['', '« Open source » parle du code, pas du prix.', 0], ['', 'On peut lire le code d’un logiciel open source.', 0], ['', 'Un logiciel open source ne peut jamais être payant.', 1], ['', 'Avec Google Chrome, gratuit, tout le monde peut modifier le code.', 1]],
        pts: [
          [1, 'Un logiciel est gratuit. Que sais-tu de son code ?', ['Rien : il peut être ouvert ou fermé', 'Il est forcément ouvert', 'Il est forcément fermé'], 'Le prix et le code sont deux questions différentes.'],
          [1, 'Un logiciel open source peut-il être payant ?', ['Oui, cela arrive', 'Non, c’est interdit', 'Non, sauf pour les écoles'], 'Open source veut dire que l’on peut lire et modifier le code, selon la licence.']
        ] },
      { f: 'classer', t: 'D’où vient surtout l’argent de chaque service ?', boites: ['Publicité', 'Abonnements', 'Dons'], par: [[0, 1, 2], [3, 4, 5]],
        cartes: [['Une encyclopédie sans annonce, qui affiche « Soutiens-nous »', 2], ['Un site gratuit qui montre une annonce avant chaque vidéo', 0], ['Des séries sans coupure, à 9 € par mois', 1], ['Un réseau social gratuit, avec des publications « sponsorisées »', 0], ['Des outils pour les écoles, payés par ceux qui veulent aider', 2], ['Un journal en ligne réservé à ceux qui paient chaque mois', 1]],
        pts: [
          [2, 'Un réseau social gratuit montre des publications « sponsorisées ». Qui paie ?', ['Des entreprises', 'Ses utilisateurs', 'Des donateurs'], '« Sponsorisé » veut dire qu’une entreprise a payé pour te montrer ce message.'],
          [2, 'Une encyclopédie gratuite ne montre aucune annonce et affiche « Soutiens-nous ». D’où vient son argent ?', ['De dons', 'De publicités cachées', 'D’un abonnement obligatoire'], 'Ce modèle existe : tous les services gratuits ne vivent pas de la publicité.']
        ] },
      { f: 'ordre', t: 'Remets dans l’ordre l’histoire d’une publicité ciblée.', o: ['Tu regardes plusieurs vidéos de skate.', 'L’appli note ce que tu regardes.', 'Elle te range parmi les fans de glisse.', 'Elle choisit l’annonce d’un magasin de skate.', 'Tu vois cette annonce sur ton écran.'], par: [[0, 1, 2], [3, 4]],
        pts: [
          [3, 'Comment une appli devine-t-elle que tu aimes le skate ?', ['Elle note ce que tu regardes', 'Elle demande à tes amis', 'Elle lit tes cahiers'], 'Chaque vidéo regardée est une trace qui aide à deviner tes goûts.'],
          [3, 'Ta sœur et toi ouvrez la même appli, mais vous voyez des annonces différentes. Pourquoi ?', ['La publicité est ciblée', 'Un des iPad a un virus', 'Les annonces changent selon l’écran'], 'L’appli choisit les annonces d’après les goûts qu’elle devine.']
        ] },
      { f: 'page', titre: 'Boutique d’apps', t: 'Cette appli est « gratuite ». Avant de l’installer, touche tout ce qu’elle te demande ou te prend en échange.',
        zones: [['<b>Filtres Fous</b><small>Gratuit</small>', null, 'gros'], ['Note : 4,6 sur 5', 0], ['Contient des publicités', 1], ['Langues : français, néerlandais', 0], ['Achats intégrés : de 0,99 € à 49 €', 1], ['Données utilisées pour te suivre : position, contacts', 1], ['Compatible avec cet iPad', 0], ['Notifications : jusqu’à 10 par jour pour te faire revenir', 1]],
        pts: [
          [4, 'Une appli gratuite t’envoie dix notifications par jour. Que cherche-t-elle ?', ['Ton temps et ton attention', 'À économiser ta batterie', 'À protéger tes données'], 'Plus tu reviens, plus tu vois de contenus et de publicités.'],
          [5, 'Quelle ligne d’une fiche d’appli lis-tu en priorité avant de l’installer ?', ['Les données utilisées pour te suivre', 'Le nombre de langues', 'La note sur 5'], 'Une bonne note ne dit rien du respect de ta vie privée.']
        ] },
      { f: 'ecrire', nombre: true, label: 'Minutes de publicité', large: 8, bon: ['6', '6 min', '6 minutes'], t: 'Une appli gratuite montre une publicité de 30 secondes toutes les 5 minutes. Tu l’utilises pendant 1 heure. Combien de minutes de publicité as-tu vues ?',
        pts: [[4, 'Une publicité de 30 secondes toutes les 5 minutes : combien en une heure ?', ['6 minutes', '2 minutes', '30 minutes'], '12 publicités de 30 secondes font 6 minutes. C’est ton temps que tu donnes en échange.']] },
      { f: 'cocher', t: 'Avant de t’inscrire sur une plateforme, quelles questions t’aident vraiment à protéger ta vie privée ?', o: [['Qui finance ce service ?', 1], ['Quelles données sont collectées ?', 1], ['Puis-je l’utiliser sans tout dire sur moi ?', 1], ['Combien d’élèves de ma classe l’ont déjà ?', 0], ['Est-elle première du classement ?', 0], ['Son logo est-il connu ?', 0]],
        pts: [
          [5, 'Toute ta classe utilise une appli. Est-ce une preuve qu’elle respecte ta vie privée ?', ['Non, je regarde les données demandées', 'Oui, sinon personne ne l’aurait', 'Oui, si elle est bien notée'], 'Le succès d’une appli ne dit pas ce qu’elle fait de tes données.'],
          [5, 'Une appli à 2 € est-elle toujours plus sûre qu’une appli gratuite ?', ['Non, elle peut aussi collecter des données', 'Oui, je l’ai payée', 'Oui, les applis payantes sont contrôlées'], 'Le prix ne suffit pas pour juger : lis quelles données sont demandées.']
        ] },
      { f: 'qcm', pts: [[2, '« Si c’est gratuit, c’est toi le produit. » Quel service montre que ce n’est pas toujours vrai ?', ['Une encyclopédie payée par des dons', 'Un réseau social plein d’annonces', 'Un jeu gratuit qui revend tes données'], 'La phrase aide à réfléchir, mais certains services gratuits vivent de dons ou d’aides.']] }
    ]
  },
  'rechercher-et-verifier': {
    id: 'rc-eval', parfait: 'Parfait ! Aucune info ne passe sans être vérifiée.',
    notions: [
      { t: 'Choisir ses mots-clés', tab: 'chercher' },
      { t: 'Lire les résultats', tab: 'chercher' },
      { t: 'Trouver les indices d’un document', tab: 'documents' },
      { t: 'Distinguer un fait et un avis', tab: 'documents' },
      { t: 'Vérifier ailleurs', tab: 'verifier' },
      { t: 'Repérer les pièges', tab: 'verifier' }
    ],
    etapes: [
      { f: 'requete', t: 'Tu te demandes : « Pourquoi les dinosaures ont-ils disparu ? » Compose une bonne recherche.', mots: [['dinosaures', 1], ['disparition', 1], ['causes', 1], ['pourquoi', 0], ['les', 0], ['ont-ils', 0], ['s’il te plaît', 0]],
        pts: [
          [0, 'Quels mots-clés choisis-tu pour : « Pourquoi les dinosaures ont-ils disparu ? »', ['dinosaures disparition causes', 'pourquoi les dinosaures ont-ils disparu ?', 'dinosaures'], 'Deux à quatre mots importants. « dinosaures » tout seul est trop vague.'],
          [0, 'Quel mot peux-tu enlever de cette recherche : « les volcans actifs Belgique » ?', ['les', 'volcans', 'Belgique'], 'Les petits mots n’aident pas le moteur à trouver la bonne page.']
        ] },
      { f: 'requete', t: 'Tu veux un document PDF sur le jaguar, l’animal. Le moteur ne te montre que des voitures. Compose une recherche plus précise.', mots: [['jaguar', 1], ['-voiture', 1], ['filetype:pdf', 1], ['voiture', 0], ['-jaguar', 0], ['site:pdf', 0], ['document', 0]],
        pts: [[0, 'Que tapes-tu pour trouver des pages sur le jaguar qui ne parlent pas de voitures ?', ['jaguar -voiture', 'jaguar voiture', 'jaguar OR voiture'], 'Le signe − enlève un mot. « filetype:pdf » garde seulement les documents PDF.']] },
      { f: 'page', url: 'volcan éruption causes', t: 'Tu prépares un exposé sur les volcans. Touche les résultats que tu ouvrirais en premier.',
        zones: [
          ['<small>Sponsorisé · voyages-lave.exemple</small><b>Volcans : partez dès 299 € !</b><small>Réservez vite, il reste 4 places.</small>', 0], ['<small>institut-geologie.exemple</small><b>Pourquoi un volcan entre-t-il en éruption ?</b><small>Service public de géologie · Mis à jour le 8 janvier 2026</small>', 1],
          ['<small>forum-curieux.exemple</small><b>c koi un volcan ??? help</b><small>« Je crois que c’est la chaleur, non ? » (14 réponses)</small>', 0], ['<small>encyclo-junior.exemple</small><b>Volcan : causes et types d’éruption</b><small>Encyclopédie pour les 8-13 ans · Références en bas de page</small>', 1],
          ['<small>buzz-planete.exemple</small><b>ÉNORME ! Ce volcan va tout détruire 😱</b><small>Vous n’allez pas en croire vos yeux…</small>', 0]
        ],
        pts: [
          [1, 'Le premier résultat porte la mention « Sponsorisé ». Que veut-elle dire ?', ['Quelqu’un a payé pour être là', 'C’est la page la plus fiable', 'La page est écrite par un expert'], 'La première place peut s’acheter : lis les autres résultats.'],
          [1, 'Quel résultat ouvres-tu en premier pour un exposé ?', ['Un service public de géologie, daté', 'Un forum avec 14 réponses', 'Un titre en majuscules avec 😱'], 'Le nom du site, le titre et la date donnent déjà des indices avant de cliquer.']
        ] },
      { f: 'page', url: 'institut-geologie.exemple/eruptions', t: 'Touche tout ce qui te dit qui publie cette page, quand, et d’où viennent ses informations.',
        zones: [['Pourquoi un volcan entre-t-il en éruption ?', 0, 'gros'], ['Par Inès Dupuis, géologue', 1], ['Mis à jour le 8 janvier 2026', 1], ['Sous la Terre, la roche fondue remonte quand la pression augmente.', 0], ['125 000 vues · Partager cette page', 0], ['Sources : Atlas des volcans (2024) ; Musée des sciences (2025)', 1], ['À lire aussi : les plus beaux cratères', 0]],
        pts: [
          [2, 'Une page a 125 000 vues. Que sais-tu de sa fiabilité ?', ['Rien du tout', 'Elle est vraie', 'Elle est récente'], 'Beaucoup de vues ne veut pas dire « vrai ».'],
          [2, 'Tu ne trouves ni auteur ni date sous le titre. Où regardes-tu ensuite ?', ['En bas de page et dans « À propos »', 'Dans les commentaires', 'Dans le nombre de partages'], 'Le bas de page donne souvent la date, les sources et le nom de l’éditeur.']
        ] },
      { f: 'moderer', titre: 'Fait ou avis ?', actions: ['Un fait', 'Un avis'], t: 'Attention : un fait se vérifie, mais il peut être faux.', par: [[0, 1, 2], [3, 4, 5]],
        posts: [['', 'L’Etna se trouve en Sicile.', 0], ['', 'L’Etna est le volcan le plus impressionnant.', 1], ['', 'La Terre a trois lunes.', 0], ['', 'Ce livre sur les volcans est trop long.', 1], ['', 'Ce livre sur les volcans compte 212 pages.', 0], ['', 'Les musées devraient être gratuits.', 1]],
        pts: [
          [3, '« La Terre a trois lunes. » Est-ce un fait ou un avis ?', ['Un fait, mais il est faux', 'Un avis, car c’est faux', 'Un avis, car on peut en discuter'], 'On peut vérifier cette phrase : c’est un fait. En vérifiant, on voit qu’elle est fausse.'],
          [3, '« Ce livre est trop long. » Pourquoi est-ce un avis ?', ['Une autre personne peut penser le contraire', 'On ne connaît pas son auteur', 'Il manque le nombre de pages'], '« Il compte 212 pages » est un fait. « Trop long » dépend de chacun.']
        ] },
      { f: 'classer', t: 'Tu vérifies une info sur d’autres sites. Qu’est-ce qui la confirme vraiment ?', boites: ['Confirme l’info', 'Ne compte pas'], par: [[0, 1, 2, 3]],
        cartes: [['Un musée donne la même explication, avec ses propres mots.', 0], ['Un blog recopie ton texte mot pour mot.', 1], ['Une encyclopédie donne la même date et cite un livre.', 0], ['Une autre page du même site répète l’info.', 1]],
        pts: [[4, 'Un deuxième site donne la même info, avec le même texte et la même photo. Est-ce une confirmation ?', ['Non, c’est une copie', 'Oui, deux sites valent mieux qu’un', 'Oui, si la photo est nette'], 'Pour confirmer, il faut un autre auteur qui a fait son propre travail.']] },
      { f: 'atelier', apercu: 'score', titre: 'Une info fiable ?', t: 'La page « Lampe Dodo », sans auteur, annonce : « INCROYABLE ! 9 élèves sur 10 dorment mieux avec notre lampe. » Elle vend la lampe et ne dit pas d’où vient le chiffre. Deux sites de médecins écrivent que rien ne le prouve. Note cette page.', par: [[0, 1], [2, 3]],
        champs: [
          { c: 'but', l: 'À quoi sert la page ?', o: ['Me vendre : 0', 'M’informer : +1', 'M’informer et me vendre : +1'], d: [0, 1, 1] },
          { c: 'pieges', l: 'Les pièges', o: ['Trois pièges : −6', 'Un piège : −2', 'Aucun piège : 0'], d: [-6, -2, 0] },
          { c: 'sites', l: 'Les deux autres sites', o: ['Disent autre chose : stop', 'Disent la même chose : +8', 'N’en parlent pas : 0'], d: [0, 8, 0] },
          { c: 'lettre', l: 'Ta lettre', o: ['E', 'D', 'C'] }
        ],
        pts: [
          [5, 'Titre choc, chiffre sans origine, produit à vendre : combien de pièges comptes-tu ?', ['Trois', 'Un', 'Aucun'], 'Chaque piège enlève deux points : ici, −6.'],
          [4, 'Deux sites sérieux disent le contraire de ta page. Quelle lettre lui donnes-tu ?', ['E', 'D', 'C'], 'C’est un « stop » : la lettre devient E, même avec beaucoup de points.']
        ] },
      { f: 'qcm', pts: [[5, 'Quel titre ne cache aucun piège ?', ['Sommeil des ados : l’étude de 2025', '90 % des ados dorment mal, partage vite !', 'Sommeil : le secret que l’on te cache'], 'Les deux autres jouent sur l’urgence ou promettent un secret pour te faire cliquer.']] }
    ]
  },
  'impact-ecologique': {
    id: 'ec-eval', parfait: 'Parfait ! Tu sais ce qui compte vraiment pour la planète.',
    notions: [
      { t: 'Connaître la vie d’un appareil', tab: 'vie' },
      { t: 'Retenir les grands chiffres', tab: 'vie' },
      { t: 'Comprendre où ça pollue', tab: 'energie' },
      { t: 'Choisir le plus léger', tab: 'energie' },
      { t: 'Faire durer ses appareils', tab: 'calcul' },
      { t: 'Se séparer d’un appareil', tab: 'calcul' }
    ],
    etapes: [
      { f: 'ordre', t: 'Remets la vie d’un téléphone dans l’ordre.', o: ['On creuse la roche pour trouver du cuivre et du lithium.', 'Une usine transforme les métaux en puces et en batteries.', 'Le téléphone voyage jusqu’au magasin.', 'Tu le recharges presque chaque soir.', 'Un centre de tri récupère une partie de ses métaux.'], par: [[0, 1, 2], [3, 4]],
        pts: [
          [0, 'Par quoi commence la vie d’un téléphone ?', ['Par la mine', 'Par l’usine', 'Par le magasin'], 'Il faut d’abord extraire les métaux : cuivre, or, lithium, cobalt…'],
          [0, 'À quel moment un téléphone commence-t-il à polluer ?', ['Dès l’extraction des métaux', 'À la première recharge', 'Quand on le jette'], 'Avant même d’être allumé, il a déjà un lourd passé.']
        ] },
      { f: 'trous', t: 'Complète avec les bons chiffres.', texte: 'Un smartphone contient environ ___ matériaux. Environ ___ de son impact viennent de sa fabrication. Dans le monde, seulement ___ des déchets électroniques sont bien collectés et recyclés.', mots: ['70', 'les trois quarts', '22 %'], pieges: ['7', 'un quart', '78 %'], par: [[0, 1], [2]],
        pts: [
          [1, 'Quelle part de l’impact d’un smartphone vient de sa fabrication ?', ['Environ trois quarts', 'Environ un quart', 'Environ la moitié'], 'Le fabriquer pèse bien plus lourd que le recharger.'],
          [1, 'Sur 100 kg de déchets électroniques, combien sont bien recyclés dans le monde ?', ['Environ 22 kg', 'Environ 50 kg', 'Environ 78 kg'], 'Près de 78 kg échappent au bon circuit : c’est pour cela que les points de collecte comptent.']
        ] },
      { f: 'classer', t: 'À quelle partie du numérique appartient chaque élément ?', boites: ['Les appareils', 'Les centres de données', 'Les réseaux'], par: [[0, 1, 2], [3, 4, 5]],
        cartes: [['La télévision du salon', 0], ['Un câble posé au fond de la mer', 2], ['Les ordinateurs qui calculent les réponses d’une IA', 1], ['La box Wi-Fi de la maison', 2], ['Le bâtiment où dorment tes photos du cloud', 1], ['Ton iPad', 0]],
        pts: [
          [2, 'Tes photos sont « dans le cloud ». Où sont-elles vraiment ?', ['Dans un centre de données', 'Dans un satellite', 'Dans ta box Wi-Fi'], 'Le cloud, ce sont de vrais bâtiments remplis d’ordinateurs.'],
          [2, 'À quoi sert un câble au fond de la mer ?', ['À transporter les données', 'À garder tes photos', 'À refroidir les ordinateurs'], 'Avec les antennes et les box, il fait partie des réseaux.']
        ] },
      { f: 'reglages', titre: 'Mes habitudes', t: 'Allège l’impact de tes activités, sans renoncer à tes vidéos ni à ta sécurité.',
        lignes: [['Lecture automatique des vidéos', '', 1, 0], ['Qualité des vidéos sur le téléphone', '', 1, 0, ['Normale', 'Très haute']], ['Écouter de la musique', '', 1, 0, ['Le son seul', 'Avec le clip']], ['Montrer l’album de la sortie', '', 1, 0, ['Un lien', '30 pièces jointes']], ['Mises à jour automatiques', '', 1, 1], ['Code de déverrouillage', '', 1, 1]],
        attendu: ['les quatre habitudes lourdes sont allégées', 'les mises à jour et le code ne changent pas'],
        pts: [
          [3, 'Tu veux juste écouter une chanson. Quel choix est le plus léger ?', ['Le son seul', 'Le clip en basse qualité', 'Le clip en très haute qualité'], 'Une vidéo pèse toujours plus lourd que le son seul.'],
          [3, 'Faut-il couper les mises à jour pour protéger la planète ?', ['Non, elles font durer l’appareil', 'Oui, elles utilisent des données', 'Oui, une fois sur deux'], 'Un appareil à jour reste sûr et rapide : tu le gardes plus longtemps.']
        ] },
      { f: 'moderer', titre: 'Le tiroir aux appareils', actions: ['Réparer', 'Donner', 'Point Recupel'], t: 'Quel est le meilleur choix pour chaque appareil ?', par: [[0, 1, 2, 3], [4, 5]],
        posts: [['', 'Une tablette en bon état, que plus personne n’utilise', 1], ['', 'Un vieux GSM cassé en deux, impossible à réparer', 2], ['', 'Une batterie gonflée, posée au fond du tiroir', 2], ['', 'Une console qui marche, mais tu n’y joues plus', 1], ['', 'Ton téléphone : il marche bien, sa vitre est fendue', 0], ['', 'Ton ordinateur : il est rapide, mais une touche ne répond plus', 0]],
        pts: [
          [5, 'Que fais-tu d’un vieux GSM impossible à réparer ?', ['Je le porte à un point de collecte', 'Je le mets dans le sac bleu', 'Je le garde dans un tiroir'], 'Recyparc ou magasin : ses métaux peuvent resservir, et sa batterie ne prendra pas feu dans un camion.'],
          [4, 'Ton téléphone marche bien, mais sa vitre est fendue. Quel choix pèse le moins sur la planète ?', ['Changer la vitre', 'Acheter un téléphone neuf', 'Le recycler tout de suite'], 'Une pièce neuve pollue beaucoup moins qu’un appareil neuf.']
        ] },
      { f: 'ecrire', nombre: true, label: 'Téléphones en plus', large: 6, bon: ['3', '3 téléphones', 'trois'], t: 'Léa change de téléphone tous les 2 ans. Karim garde le sien 4 ans. En 12 ans, combien de téléphones Léa utilise-t-elle de plus que Karim ?',
        pts: [[4, 'En 12 ans, combien de téléphones utilises-tu si tu gardes chacun 4 ans ?', ['3', '4', '6'], '12 ÷ 4 = 3. Avec un téléphone tous les 2 ans, il en faudrait 6 : deux fois plus.']] },
      { f: 'ordre', t: 'Tu donnes ta tablette à un voisin. Dans quel ordre fais-tu ces gestes ?', o: ['Sauvegarder mes photos et mes travaux', 'Vérifier que la copie s’ouvre bien', 'Tout effacer, avec un adulte', 'Remettre la tablette au voisin'], par: [[0, 1, 2, 3]],
        pts: [[5, 'Que fais-tu juste avant de tout effacer sur la tablette que tu donnes ?', ['Je vérifie ma sauvegarde', 'Je change la coque', 'Je la recharge à fond'], 'Une fois la tablette effacée, il est trop tard pour récupérer tes photos.']] },
      { f: 'qcm', pts: [[1, 'Ton ami dit : « Le plus écologique, c’est de recharger moins souvent mon téléphone. » Que réponds-tu ?', ['Le garder plus longtemps compte bien plus', 'C’est vrai, la recharge pèse le plus lourd', 'Rien ne change son impact'], 'Les trois quarts de l’impact viennent de la fabrication, pas de la recharge.']] }
    ]
  },
  /* <u4 */
  'info-ou-intox': {
    id: 'ii-eval', parfait: 'Parfait ! Tu mènes l’enquête comme un pro.',
    notions: [
      { t: 'Repérer une publication douteuse', tab: 'vrai-faux' },
      { t: 'Distinguer une erreur d’un mensonge', tab: 'tri' },
      { t: 'Mener l’enquête', tab: 'enquete' },
      { t: 'Repérer une image truquée', tab: 'ia' },
      { t: 'Se méfier des captures d’écran', tab: 'page-modifiee' },
      { t: 'Partager de façon responsable', tab: 'partager' }
    ],
    etapes: [
      { f: 'page', titre: 'Fil d’actualité', t: 'Tu enquêtes sur cette publication. Touche tout ce qui doit t’alerter.',
        zones: [['<b>Infos Choc 24</b><small>Compte créé il y a 3 jours</small>', 1], ['Publié le 3 mars', 0], ['URGENT !!! LES ÉCOLES VONT INTERDIRE LES CRAYONS !!!', 1, 'gros'], ['« Des experts le disent », sans aucun nom', 1], ['Photo : une trousse sur un bureau', 0], ['Partage vite, avant que ce soit supprimé !', 1], ['12 commentaires', 0]],
        pts: [
          [0, '« Des experts le disent. » Pourquoi cette phrase doit-elle t’alerter ?', ['On ne sait pas de quels experts il s’agit', 'Un expert se trompe toujours', 'Il faudrait au moins dix experts'], 'Une vraie info cite un nom, un métier ou un document que tu peux retrouver.'],
          [0, 'Quel détail ne prouve rien, ni dans un sens ni dans l’autre ?', ['Le nombre de commentaires', 'Un compte créé il y a 3 jours', 'Une source sans nom'], 'Beaucoup ou peu de commentaires ne dit pas si l’info est vraie.']
        ] },
      { f: 'classer', t: 'Erreur ou mensonge voulu ?', boites: ['Mésinformation', 'Désinformation'], par: [[0, 1, 2], [3, 4, 5]],
        cartes: [['Papi transmet une alerte météo sans voir qu’elle date de 2019.', 0], ['Un site invente la mort d’une chanteuse pour gagner de l’argent.', 1], ['Lina croit à une photo truquée et l’envoie à toute la classe.', 0], ['Un vendeur écrit lui-même vingt faux avis sur son produit.', 1], ['Une voisine répète un faux conseil de santé, pour aider.', 0], ['Un élève modifie une capture pour faire accuser un autre.', 1]],
        pts: [
          [1, 'Papi partage une vieille alerte en pensant bien faire. Qu’est-ce que c’est ?', ['De la mésinformation', 'De la désinformation', 'Une vraie info'], 'L’info trompe, mais Papi y croit : c’est une erreur, pas un mensonge.'],
          [1, 'Qu’est-ce qui sépare la désinformation de la mésinformation ?', ['L’intention de tromper', 'Le nombre de partages', 'La longueur du texte'], 'Dans les deux cas l’info est fausse. Seule l’intention change.']
        ] },
      { f: 'page', url: 'Correspondances exactes', un: true, t: '« Un cerf dans un supermarché de Nivelles, hier soir ! » Tu lances une recherche d’image inversée. Quel résultat résout l’enquête ?',
        zones: [['<b>Buzz Nivelles</b><small>Hier · « Incroyable, un cerf au rayon fruits ! »</small>', 0], ['<b>Le coin des animaux</b><small>Juin 2023 · « Un cerf fait ses courses en France »</small>', 0], ['<b>Images drôles</b><small>Janvier 2021 · 48 000 partages</small>', 0], ['<b>Mes photomontages, par Théo</b><small>Mai 2017 · « J’ai ajouté un cerf dans un magasin vide »</small>', 1]],
        pts: [[2, 'Une recherche d’image inversée donne quatre dates. Laquelle regardes-tu d’abord ?', ['La plus ancienne', 'La plus récente', 'Celle qui a le plus de partages'], 'La première publication montre d’où vient l’image et dans quel contexte.']] },
      { f: 'ordre', t: 'Remets la recherche d’image inversée dans l’ordre.', o: ['Garder l’image dans Photos', 'Ouvrir la recherche par image de Google', 'Importer l’image', 'Ouvrir « Correspondances exactes »', 'Repérer la publication la plus ancienne'], par: [[0, 1, 2, 3, 4]],
        pts: [[2, 'Tu as importé une image dans Google. Que regardes-tu ensuite ?', ['Les correspondances exactes', 'Les images qui se ressemblent', 'Les publicités'], 'Cet onglet montre les sites qui ont publié la même image, pas une image voisine.']] },
      { f: 'page', url: 'capture reçue d’un ami', ici: 'La capture d’écran reçue', modele: { l: 'La vraie page', url: 'lecho-du-quartier.exemple', z: [['La piscine rouvre samedi', 'gros'], ['12 mars · Par Sarah Lemaire'], ['Après trois mois de travaux, elle ouvrira à 9 h.'], ['L’entrée sera gratuite pour les moins de 12 ans.'], ['Le parking restera fermé jusqu’à lundi.']] },
        t: 'Un ami t’envoie une capture d’écran. Compare-la avec la vraie page et touche les lignes modifiées.',
        zones: [['La piscine rouvre samedi', 0, 'gros'], ['12 mars · Par Sarah Lemaire', 0], ['Après trois ans de travaux, elle ouvrira à 9 h.', 1], ['L’entrée sera interdite aux moins de 12 ans.', 1], ['Le parking restera fermé jusqu’à lundi.', 0]],
        pts: [
          [4, 'Une capture montre le bon titre et le nom de la journaliste. Est-elle fiable ?', ['Pas sûr : une seule ligne a pu changer', 'Oui, le titre est exact', 'Oui, la journaliste existe'], 'Un bon faux garde presque tout. Compare toujours avec la vraie page.'],
          [4, 'Que demandes-tu à l’ami qui t’envoie une capture d’article ?', ['Le lien vers la page', 'Une capture plus grande', 'Le nom de son appareil'], 'Une capture se modifie en quelques secondes. Le lien, lui, mène à l’original.']
        ] },
      { f: 'classer', t: 'Ces détails d’une photo font-ils penser à une image fabriquée par une IA ?', boites: ['Indice de trucage', 'Détail normal'], par: [[0, 1, 2], [3, 4, 5]],
        cartes: [['Une main avec six doigts', 0], ['Une personne qui ferme les yeux', 1], ['Une enseigne aux lettres qui n’existent pas', 0], ['Une photo en noir et blanc', 1], ['Deux ombres qui partent dans des sens opposés, sous un seul soleil', 0], ['Un vélo coupé par le bord de la photo', 1]],
        pts: [
          [3, 'Quel détail trahit souvent une image fabriquée par une IA ?', ['Des lettres qui n’existent pas', 'Une photo en noir et blanc', 'Un objet coupé par le bord'], 'Regarde les mains, les textes, les ombres et l’arrière-plan.'],
          [3, 'Tu ne vois aucune erreur sur une image. Peux-tu être sûr qu’elle est vraie ?', ['Non, je cherche qui l’a publiée', 'Oui, une IA fait toujours une erreur', 'Oui, si elle est en couleurs'], 'Les IA progressent : ton œil ne suffit plus, il faut aussi chercher la source.']
        ] },
      { f: 'ecrire', label: 'Le mot', bon: ['deepfake', 'deepfakes', 'hypertrucage'], t: 'Une vidéo truquée fait dire à un joueur de foot une phrase qu’il n’a jamais dite. Comment appelle-t-on ce genre de vidéo ?',
        pts: [[3, 'Comment appelle-t-on une vidéo truquée qui fait parler quelqu’un à sa place ?', ['Un deepfake', 'Un podcast', 'Un hashtag'], 'Un deepfake imite le visage ou la voix d’une personne.']] },
      { f: 'moderer', titre: 'Avant de partager', actions: ['Je partage', 'Je vérifie d’abord', 'Je ne partage pas'], t: 'Que fais-tu de chaque information ?', par: [[0, 1, 2], [3, 4]],
        posts: [['', 'La commune annonce aujourd’hui des travaux dans ta rue. Un journal local le confirme.', 0], ['', 'Une vidéo bien réelle montre un élève qui pleure.', 2], ['', 'Un seul site, que tu ne connais pas, annonce que l’école ferme demain.', 1], ['', 'Une photo gênante d’un prof, envoyée par un ami.', 2], ['', 'Une alerte à la tempête, sans aucune date.', 1]],
        pts: [
          [5, 'Une vidéo d’un élève qui pleure est vraie. Peux-tu la partager ?', ['Non, elle peut l’humilier', 'Oui, puisqu’elle est vraie', 'Oui, à un seul ami'], 'Vrai ne veut pas dire « à partager » : pense à la personne filmée.'],
          [5, 'Tu reçois une alerte à la tempête sans date. Que fais-tu ?', ['Je cherche la date avant de partager', 'Je partage vite, c’est important', 'Je partage en écrivant « à vérifier »'], 'Une vieille alerte peut faire peur pour rien.']
        ] }
    ]
  },
  /* u5> */
  'comment-apprend-une-ia': {
    id: 'ap-eval', parfait: 'Parfait ! Tu sais comment apprend une IA.',
    notions: [
      { t: 'Reconnaître une IA', tab: 'regles' },
      { t: 'Les familles et l’histoire de l’IA', tab: 'regles' },
      { t: 'Les étapes de l’apprentissage', tab: 'etapes' },
      { t: 'Les trois façons d’apprendre', tab: 'etapes' },
      { t: 'Comment une IA écrit', tab: 'etapes' },
      { t: 'Donner de bons exemples', tab: 'entraine' }
    ],
    etapes: [
      { f: 'classer', t: 'Qui a appris à partir d’exemples ? Qui suit seulement une règle fixe ?', boites: ['IA qui apprend', 'Règle fixe'], par: [[0, 1, 2], [3, 4, 5]],
        cartes: [['Une appli donne le nom de l’oiseau que tu entends.', 0], ['Le chauffage se coupe dès qu’il fait 20 °C.', 1], ['L’app Photos regroupe toutes les photos de ta sœur.', 0], ['L’ascenseur s’arrête à l’étage demandé.', 1], ['Une caméra repère les fruits abîmés sur un tapis roulant.', 0], ['Le distributeur te rend 50 centimes.', 1]],
        pts: [
          [0, 'Une appli donne le nom de l’oiseau que tu entends. Comment y arrive-t-elle ?', ['Elle a appris avec beaucoup de chants', 'Une règle est écrite pour chaque oiseau', 'Elle demande à un spécialiste'], 'Personne ne peut écrire une règle pour chaque chant : l’IA a repéré des motifs dans des exemples.'],
          [0, 'Le chauffage se coupe dès qu’il fait 20 °C. Est-ce une IA qui apprend ?', ['Non, c’est une règle fixe', 'Oui, il connaît tes goûts', 'Oui, il mesure la température'], 'SI la température atteint 20 °C ALORS couper : il fera toujours la même chose.']
        ] },
      { f: 'ordre', t: 'Range ces familles comme des poupées russes, de la plus grande à la plus petite.', o: ['Intelligence artificielle', 'Machine learning', 'Deep learning', 'IA générative'], par: [[0, 1], [2, 3]],
        pts: [
          [1, 'Quelle famille contient toutes les autres ?', ['L’intelligence artificielle', 'Le machine learning', 'L’IA générative'], 'Le machine learning, le deep learning et l’IA générative en font tous partie.'],
          [1, 'L’IA générative fait partie…', ['du deep learning', 'des programmes à règles fixes', 'des moteurs de recherche'], 'Elle utilise des réseaux de neurones à plusieurs couches pour créer du contenu.']
        ] },
      { f: 'trous', t: 'Complète l’histoire d’une IA qui apprend à reconnaître les champignons.', texte: 'Chaque photo reçoit son ___ : le nom du champignon. L’IA devine, compare et se corrige : c’est l’___. À la fin, on obtient un ___. Devant une nouvelle photo, il donne une réponse ___.', mots: ['étiquette', 'entraînement', 'modèle', 'probable'], pieges: ['enregistrement', 'moteur', 'certaine', 'adresse'], par: [[0, 1], [2, 3]],
        pts: [
          [2, 'Dans l’apprentissage d’une IA, qu’est-ce qu’une étiquette ?', ['La bonne réponse jointe à l’exemple', 'Le prix de la photo', 'Le nom de la personne qui l’a prise'], 'Avec l’étiquette, l’IA peut comparer ce qu’elle a deviné et se corriger.'],
          [2, 'Le modèle répond « girolle à 93 % ». Que veut dire ce nombre ?', ['La réponse est probable, pas certaine', 'La photo est nette à 93 %', 'Le modèle a vu 93 photos'], 'Un modèle calcule une probabilité. Ne mange jamais un champignon reconnu par une appli !']
        ] },
      { f: 'classer', t: 'De quelle façon chaque IA apprend-elle ?', boites: ['Supervisé', 'Non supervisé', 'Par renforcement'], par: [[0, 1, 2], [3, 4, 5]],
        cartes: [['Elle écoute 5 000 voix, chacune notée « joyeuse » ou « triste ».', 0], ['Un drone virtuel perd des points à chaque choc.', 2], ['Elle regroupe des articles qui se ressemblent, sans connaître leur sujet.', 1], ['Elle joue des milliers de parties et garde ce qui rapporte le plus.', 2], ['Elle forme des groupes d’élèves aux horaires semblables, sans consigne.', 1], ['Elle regarde des feuilles d’arbre, chacune avec son nom.', 0]],
        pts: [
          [3, 'Un drone virtuel perd des points à chaque choc. Quelle façon d’apprendre est-ce ?', ['Par renforcement', 'Supervisé', 'Non supervisé'], 'Il essaie, gagne ou perd des points, puis garde la meilleure stratégie.'],
          [3, 'Une IA regroupe des articles semblables, sans connaître leur sujet. Quelle façon d’apprendre est-ce ?', ['Non supervisé', 'Supervisé', 'Par renforcement'], 'Aucune étiquette et aucun point : elle cherche seule les ressemblances.']
        ] },
      { f: 'page', photos: true, titre: 'Photos d’entraînement', t: 'Avant d’entraîner l’IA, contrôle les étiquettes. Touche toutes les photos mal étiquetées.',
        zones: [['<span class="ep-emo">🐱</span><small>chat</small>', 0], ['<span class="ep-emo">🐶</span><small>chat</small>', 1], ['<span class="ep-emo">🐕</span><small>chien</small>', 0], ['<span class="ep-emo">🐈</span><small>chien</small>', 1], ['<span class="ep-emo">🐩</span><small>chien</small>', 0], ['<span class="ep-emo">🐈‍⬛</span><small>chat</small>', 0], ['<span class="ep-emo">🐕‍🦺</span><small>chat</small>', 1], ['<span class="ep-emo">🐰</span><small>chien</small>', 1]],
        pts: [
          [5, 'Des photos de chiens portent l’étiquette « chat ». Que va-t-il se passer ?', ['L’IA apprendra aussi ces erreurs', 'L’IA corrigera les étiquettes seule', 'L’IA refusera ces photos'], 'Une erreur d’étiquette s’apprend comme le reste.'],
          [5, 'Qui vérifie que les étiquettes sont justes ?', ['Des humains', 'Le modèle', 'Personne, c’est inutile'], 'Derrière une IA, des personnes choisissent et étiquettent les exemples.']
        ] },
      { f: 'page', url: 'photos à ajouter', ici: 'Que lui montrer ?', modele: { l: 'Les résultats du test', url: 'test du modèle', z: [['Bonnes réponses', 'gros'], ['Chats roux, le jour : 97 %'], ['Chats noirs : 34 %'], ['Chiens de face : 95 %'], ['Chiens vus de dos : 41 %']] },
        t: 'Ton IA se trompe encore. Lis ses résultats et choisis les photos qui vont l’aider à progresser.',
        zones: [['500 photos de chats roux au soleil', 0], ['500 photos de chats noirs', 1], ['500 photos de voitures', 0], ['500 photos de chiens vus de dos', 1], ['500 copies de la même photo de chien', 0]],
        pts: [
          [5, 'Ton IA reconnaît mal les chats noirs. Que lui montres-tu ?', ['Des photos variées de chats noirs', 'Encore plus de chats roux', 'La même photo 500 fois'], 'Elle n’apprend que ce qu’on lui montre : il faut des exemples de ce qu’elle rate.'],
          [5, 'Pourquoi 500 copies de la même photo n’aident-elles pas ?', ['Elles n’apprennent rien de nouveau', 'Elles prennent trop de place', 'Une IA refuse les copies'], 'Le nombre ne suffit pas : les exemples doivent être variés.']
        ] },
      { f: 'ecrire', label: 'Le mot', bon: ['token', 'tokens', 'jeton', 'jetons'], t: 'Une IA comme ChatGPT découpe ton texte en petits morceaux : des mots ou des bouts de mots. Comment s’appelle un de ces morceaux ?',
        pts: [[4, 'Comment s’appellent les petits morceaux de texte qu’utilise une IA ?', ['Des tokens', 'Des pixels', 'Des octets'], 'Un token est un mot ou un bout de mot.']] },
      { f: 'qcm', pts: [[4, 'Une IA écrit : « La capitale de l’Australie est Sydney. » C’est faux. D’où peut venir l’erreur ?', ['Elle a choisi des mots probables, sans vérifier', 'Elle a mal lu sa carte du monde', 'Elle veut te tester'], 'Dans les textes, « Australie » et « Sydney » vont souvent ensemble. La capitale est pourtant Canberra.']] },
      { f: 'ordre', t: 'Range ces moments de l’histoire de l’IA, du plus ancien au plus récent.', o: ['Alan Turing imagine un test pour les machines.', 'Un ordinateur bat le champion du monde d’échecs.', 'AlphaGo gagne au jeu de go.', 'ChatGPT arrive chez tout le monde.'], par: [[0, 1, 2, 3]],
        pts: [[1, 'Qu’est-ce qui est arrivé en premier ?', ['Le test imaginé par Alan Turing', 'La victoire de Deep Blue aux échecs', 'Le lancement de ChatGPT'], 'Turing en 1950, les échecs en 1997, le go en 2016, ChatGPT en 2022.']] }
    ]
  },
  'ecrire-un-bon-prompt': {
    id: 'pr-eval', parfait: 'Parfait ! Tes prompts sont ACTIF.',
    notions: [
      { t: 'Les 5 ingrédients ACTIF', tab: 'recette' },
      { t: 'Voir ce qui manque dans un prompt', tab: 'recette' },
      { t: 'Améliorer un prompt', tab: 'avantapres' },
      { t: 'Rester l’auteur de son travail', tab: 'avantapres' },
      { t: 'Ce qu’on n’écrit jamais dans un prompt', tab: 'recette' },
      { t: 'Relire, vérifier, recommencer', tab: 'testeur' }
    ],
    etapes: [
      { f: 'classer', t: 'Voici un prompt en morceaux. Range chaque morceau dans son ingrédient ACTIF.', boites: ['Action', 'Contexte', 'Tonalité', 'Identité', 'Format'], par: [[0, 1, 2], [3, 4]],
        cartes: [['« Compare le loup et le chien »', 0], ['« pour ma présentation de sciences en 1re »', 1], ['« avec des mots simples et de l’humour »', 2], ['« Tu es vétérinaire »', 3], ['« dans un tableau de deux colonnes »', 4]],
        pts: [
          [0, '« Je prépare une présentation de sciences en 1re. » Quel ingrédient est-ce ?', ['Le contexte', 'L’identité', 'Le format'], 'Le contexte dit qui tu es et à quoi servira la réponse. L’identité, c’est le rôle de l’IA.'],
          [0, '« Tu es vétérinaire. » Quel ingrédient est-ce ?', ['L’identité', 'Le contexte', 'La tonalité'], 'Tu donnes un rôle à l’IA.']
        ] },
      { f: 'cocher', t: '« Tu es guide de montagne. Explique ce qu’est une avalanche en 5 phrases. » Coche les ingrédients qui manquent.', o: [['Contexte : pour qui, pour quoi', 1], ['Tonalité : le style de la réponse', 1], ['Action : ce que l’IA doit faire', 0], ['Identité : le rôle de l’IA', 0], ['Format : la forme et la longueur', 0]],
        pts: [
          [1, '« Tu es guide de montagne. Explique ce qu’est une avalanche en 5 phrases. » Que manque-t-il ?', ['Le contexte et la tonalité', 'L’action et le format', 'L’identité et l’action'], 'L’IA ne sait ni pour qui elle écrit, ni avec quel style.'],
          [1, 'Dans « Explique ce qu’est une avalanche en 5 phrases », où est le format ?', ['« en 5 phrases »', '« Explique »', '« une avalanche »'], 'Le format donne la forme ou la longueur de la réponse.']
        ] },
      { f: 'atelier', apercu: 'prompt', titre: 'Le prompt de Lina', t: 'Lina a 12 ans. Elle prépare un exposé de 3 minutes sur les abeilles. Elle veut comprendre, puis écrire son texte elle-même. Compose son prompt.', par: [[0, 1, 2], [3, 4]],
        champs: [
          { c: 'i', l: 'Identité', o: ['Tu es apiculteur et tu reçois des classes.', 'Tu es une IA.', 'Tu es Lina.'] },
          { c: 'a', l: 'Action', o: ['Explique-moi comment vit une ruche', 'Écris mon exposé sur les abeilles', 'Parle des abeilles'] },
          { c: 'c', l: 'Contexte', o: ['pour un exposé de 3 minutes en 1re secondaire.', 'pour l’école.', 'pour Lina Morel, rue du Lac 5.'] },
          { c: 't', l: 'Tonalité', o: ['Utilise des mots simples.', 'Utilise des mots de chercheur.', 'Écris comme tu veux.'] },
          { c: 'f', l: 'Format', o: ['Donne-moi 5 idées en liste.', 'Donne-moi tout ce que tu sais.', 'Fais la réponse la plus longue possible.'] }
        ],
        pts: [
          [2, 'Lina veut écrire son exposé elle-même. Quelle action demande-t-elle ?', ['« Explique-moi comment vit une ruche »', '« Écris mon exposé sur les abeilles »', '« Parle des abeilles »'], '« Écris mon exposé » fait le travail à sa place, et « Parle des abeilles » est trop vague.'],
          [2, 'Pour un exposé de 3 minutes, quel format est le plus utile ?', ['« 5 idées en liste »', '« Tout ce que tu sais »', '« La réponse la plus longue possible »'], 'Un format court et précis donne une réponse que tu peux vraiment utiliser.']
        ] },
      { f: 'page', titre: 'Ton message, avant l’envoi', t: 'Noah va envoyer ce message à une IA. Touche tout ce qu’il doit effacer avant.',
        zones: [['Tu es professeur de français.', 0], ['Je m’appelle Noah Dubois.', 1], ['Aide-moi à écrire une lettre pour rejoindre un club de judo.', 0], ['J’habite 8 rue du Moulin.', 1], ['Je suis débutant.', 0], ['Le mot de passe de ma boîte mail est Judo!Kiwi7.', 1], ['Réponds en dix lignes, sur un ton poli.', 0], ['Voici le numéro de ma mère, pour la suite.', 1]],
        pts: [
          [4, 'Une lettre doit contenir ton nom et ton adresse. Que fais-tu avec une IA ?', ['Je les ajoute moi-même après', 'Je les écris dans le prompt', 'J’écris seulement mon adresse'], 'L’IA peut écrire la lettre sans te connaître. Tu complètes ensuite sur ton iPad.'],
          [4, '« Je suis débutant en judo. » Peux-tu l’écrire dans un prompt ?', ['Oui, cela ne permet pas de me reconnaître', 'Non, il ne faut rien dire', 'Oui, avec mon nom complet'], 'Ce détail aide l’IA et ne dit pas qui tu es.']
        ] },
      { f: 'moderer', titre: 'Six prompts d’élèves', actions: ['L’élève apprend', 'L’IA fait le travail'], t: 'Que se passe-t-il avec chaque prompt ?', par: [[0, 1, 2], [3, 4, 5]],
        posts: [['', '« Corrige mes fautes et explique chaque règle. »', 0], ['', '« Donne-moi seulement les réponses de l’exercice 4. »', 1], ['', '« Pose-moi 5 questions sur la Rome antique, une par une. »', 0], ['', '« Écris ma rédaction de 20 lignes. »', 1], ['', '« Donne-moi un indice pour commencer ce problème. »', 0], ['', '« Réécris ce résumé trouvé en ligne pour qu’il ait l’air de moi. »', 1]],
        pts: [
          [3, 'Tu es bloqué sur un problème de maths. Quel prompt te fait progresser ?', ['« Donne-moi un indice pour commencer »', '« Donne-moi la réponse finale »', '« Fais tout l’exercice pour moi »'], 'Avec un indice, c’est toi qui trouves la suite.'],
          [3, '« Réécris ce résumé pour qu’il ait l’air de moi. » Quel est le problème ?', ['Ce n’est pas mon travail', 'Le prompt est trop court', 'Il manque la tonalité'], 'Cacher l’aide d’une IA ou d’un site, c’est de la triche.']
        ] },
      { f: 'page', un: true, titre: 'Quatre prompts pour un quiz', t: 'Quatre élèves veulent réviser les planètes. Quel prompt donnera le quiz le plus utile ?',
        zones: [['« Fais un quiz génial, le meilleur possible, je compte vraiment sur toi, merci d’avance ! »', 0], ['« Quiz, planètes, école, vite. »', 0], ['« Crée 5 questions sur les planètes, niveau 1re secondaire, avec les réponses à la fin. »', 1], ['« Je suis en 1re et j’adore les planètes, surtout Saturne et ses anneaux. »', 0]],
        pts: [[2, 'Qu’est-ce qui rend un prompt meilleur ?', ['Des précisions utiles', 'Beaucoup de compliments', 'Un texte très long'], 'Le sujet, le niveau, le nombre de questions : l’IA sait quoi faire. Les compliments ne disent rien de plus.']] },
      { f: 'ecrire', label: 'L’ingrédient', bon: ['format', 'F', 'F format', 'format F'], t: '« Réponds dans un tableau de trois lignes. » De quel ingrédient ACTIF s’agit-il ?',
        pts: [[0, '« Réponds dans un tableau de trois lignes. » Quel ingrédient ACTIF est-ce ?', ['Le format', 'La tonalité', 'L’action'], 'F comme Format : la forme et la longueur de la réponse.']] },
      { f: 'ordre', t: 'Tu travailles avec une IA. Remets ces étapes dans l’ordre.', o: ['J’écris une demande précise.', 'Je relis toute la réponse.', 'Je vérifie les faits dans une autre source.', 'J’écris mon texte avec mes mots.'], par: [[0, 1, 2, 3]],
        pts: [[5, 'Que fais-tu avant d’utiliser un fait donné par une IA ?', ['Je le vérifie dans une autre source', 'Je le recopie tel quel', 'Je demande à l’IA si elle est sûre'], 'L’IA peut répondre « oui, je suis sûre » et se tromper quand même.']] },
      { f: 'qcm', pts: [[5, 'La réponse de l’IA est trop compliquée pour toi. Quelle est la meilleure suite ?', ['Lui préciser le niveau et recommencer', 'Abandonner l’IA pour toujours', 'Recopier sans comprendre'], 'Améliorer un prompt en plusieurs fois est normal.']] }
    ]
  },
  'limites-de-lia': {
    id: 'li-eval', parfait: 'Parfait ! Aucune erreur d’IA ne t’échappe.',
    notions: [
      { t: 'Pourquoi les réponses changent', tab: 'lunes' },
      { t: 'Erreur, biais ou hallucination', tab: 'pieges' },
      { t: 'Repérer un cliché', tab: 'detective' },
      { t: 'Vérifier une réponse', tab: 'reflexes' },
      { t: 'Savoir quand utiliser une IA', tab: 'reflexes' },
      { t: 'Un usage honnête et léger', tab: 'reflexes' }
    ],
    etapes: [
      { f: 'page', url: 'réponse de l’IA', ici: 'Ce que dit l’IA', modele: { l: 'Ce que dit l’encyclopédie', url: 'encyclo-junior.exemple', z: [['La tour Eiffel', 'gros'], ['Elle est terminée en 1889, à Paris.'], ['Elle est construite pour une Exposition universelle.'], ['Avec ses antennes, elle mesure 330 mètres.'], ['Elle a trois étages ouverts aux visiteurs.']] },
        t: 'Tu vérifies une réponse d’IA dans une encyclopédie. Touche les phrases fausses.',
        zones: [['La tour Eiffel', null, 'gros'], ['Terminée en 1789, elle se trouve à Paris.', 1], ['On l’a construite à l’occasion d’une Exposition universelle.', 0], ['Elle atteint 330 mètres avec ses antennes.', 0], ['Ses visiteurs ont accès à deux étages.', 1]],
        pts: [
          [3, 'Une réponse d’IA contient quatre phrases justes. Peux-tu croire la cinquième ?', ['Pas sans la vérifier', 'Oui, les autres sont justes', 'Oui, si elle est bien écrite'], 'Une réponse peut être à moitié vraie : vérifie chaque fait important.'],
          [3, 'L’IA dit la même chose que l’encyclopédie, avec d’autres mots. Est-ce une erreur ?', ['Non, le sens est le même', 'Oui, il faut les mêmes mots', 'Oui, elle a triché'], 'Compare les faits : les dates, les nombres et les noms, pas les tournures de phrase.']
        ] },
      { f: 'classer', t: 'De quoi s’agit-il ?', boites: ['Erreur', 'Biais', 'Hallucination', 'Réponse fiable'], par: [[0, 1, 2], [3, 4, 5]],
        cartes: [['« 8 × 7 = 54 »', 0], ['Elle résume en détail un film qui n’a jamais existé.', 2], ['Pour « une personne forte », elle dessine toujours un homme.', 1], ['« La Belgique compte dix provinces. »', 3], ['Elle place la ville de Liège en Flandre.', 0], ['Elle cite un article qu’aucune bibliothèque ne connaît.', 2]],
        pts: [
          [1, 'Une IA résume un film qui n’a jamais existé. Comment appelle-t-on cela ?', ['Une hallucination', 'Un biais', 'Une erreur de calcul'], 'Elle invente de toutes pièces, avec un ton très sûr.'],
          [1, 'Une IA place Liège en Flandre. Comment appelle-t-on cela ?', ['Une erreur', 'Une hallucination', 'Un biais'], 'La ville existe bien, mais le fait est faux : c’est une erreur.']
        ] },
      { f: 'page', titre: 'Six réponses d’une IA', t: 'Touche les réponses qui répètent un cliché.',
        zones: [['« Offre une poupée à une fille et un camion à un garçon. »', 1], ['« Le dauphin est un mammifère. »', 0], ['« Les personnes âgées ne savent pas se servir d’un ordinateur. »', 1], ['« Pour bien dormir, évite les écrans le soir. »', 0], ['« Voici cinq scientifiques célèbres » : cinq hommes', 1], ['« Pour ton exposé, commence par faire un plan. »', 0]],
        pts: [
          [2, 'Une IA cite cinq scientifiques célèbres : cinq hommes. Quelle question te poses-tu ?', ['Qui manque dans cette liste ?', 'Sont-ils assez célèbres ?', 'La liste est-elle assez longue ?'], 'Marie Curie, Ada Lovelace, Fei-Fei Li… L’IA répète le déséquilibre des textes qui l’ont entraînée.'],
          [2, 'D’où viennent les clichés d’une IA ?', ['Des données écrites par des humains', 'De son mauvais caractère', 'D’un virus dans l’ordinateur'], 'Si les textes contiennent des clichés, l’IA les apprend et les répète.']
        ] },
      { f: 'trous', t: 'Toute la classe pose la même question à une IA. Complète l’explication.', texte: 'L’IA choisit ses mots parmi les plus ___, avec une part de ___. Deux élèves peuvent donc recevoir deux réponses ___. Et si tout le monde a la même réponse, il faut quand même la ___.', mots: ['probables', 'hasard', 'différentes', 'vérifier'], pieges: ['longs', 'magie', 'identiques', 'recopier'], par: [[0, 1], [2, 3]],
        pts: [
          [0, 'Pourquoi deux élèves reçoivent-ils des réponses différentes à la même question ?', ['L’IA choisit ses mots avec une part de hasard', 'L’IA préfère un des deux élèves', 'Un des deux iPad est trop ancien'], 'À chaque mot, plusieurs suites sont possibles.'],
          [0, 'Toute la classe reçoit la même réponse. Est-elle juste ?', ['Pas forcément : l’erreur peut être la même', 'Oui, puisque tout le monde l’a', 'Oui, si la phrase est claire'], 'Une IA peut donner la même erreur à toute une classe.']
        ] },
      { f: 'moderer', titre: 'Et si je demandais à une IA ?', actions: ['Bonne idée', 'Autre outil', 'À éviter'], t: 'Décide pour chaque situation.', par: [[0, 1, 2], [3, 4, 5]],
        posts: [['', 'Trouver trois sujets de débat pour le cours de français', 0], ['', 'Savoir si ta forte douleur au ventre est grave', 2], ['', 'Connaître l’heure du prochain train', 1], ['', 'Additionner 15 et 8', 1], ['', 'Écrire tes excuses à ta meilleure amie, à ta place', 2], ['', 'Avoir un deuxième exemple pour comprendre une leçon', 0]],
        pts: [
          [4, 'Tu as très mal au ventre. À qui en parles-tu ?', ['À un adulte, tout de suite', 'À une IA d’abord', 'À personne, j’attends demain'], 'Une IA ne t’examine pas et peut se tromper. Pour ta santé, parle à une personne.'],
          [4, 'Tu cherches l’heure du prochain train. Quel est le meilleur outil ?', ['L’appli de la société de trains', 'Une IA', 'Un générateur d’images'], 'L’appli officielle est à jour. Une IA peut donner un ancien horaire.']
        ] },
      { f: 'cocher', t: 'Tom a demandé à une IA un plan pour son exposé. Coche ce qu’il doit faire pour être honnête.', o: [['Écrire qu’il a utilisé une IA, et pour quoi', 1], ['Rédiger les textes avec ses propres mots', 1], ['Pouvoir expliquer tout ce qu’il présente', 1], ['Attendre que son professeur le remarque', 0], ['Changer quelques mots pour que cela ne se voie pas', 0], ['Dire qu’il a trouvé le plan dans un livre', 0]],
        pts: [
          [5, 'Tu as utilisé une IA pour ton plan. Quelle phrase ajoutes-tu à ton travail ?', ['« Une IA m’a aidé à construire mon plan »', '« Source : Internet »', 'Aucune, le plan ne compte pas'], 'Être transparent, c’est dire quel outil tu as utilisé et pour quoi.'],
          [5, 'Changer quelques mots d’une réponse d’IA, est-ce écrire soi-même ?', ['Non, le travail reste celui de l’IA', 'Oui, à partir de trois mots', 'Oui, si personne ne le voit'], 'Écrire toi-même, c’est comprendre puis expliquer avec tes mots.']
        ] },
      { f: 'ecrire', label: 'Le mot', bon: ['hallucination', 'hallucinations'], t: 'Une IA invente un livre, son auteur et même sa date de parution. Comment appelle-t-on cette invention ?',
        pts: [[1, 'Comment appelle-t-on une réponse que l’IA invente avec assurance ?', ['Une hallucination', 'Un prompt', 'Un token'], 'Cherche toujours le livre ou l’article cité : s’il est introuvable, méfie-toi.']] },
      { f: 'qcm', pts: [[5, 'Quatre élèves veulent réviser avec un quiz. Quelle solution demande le moins de calculs ?', ['Créer un seul quiz et le partager', 'Créer un quiz chacun', 'Créer un quiz avec dix images'], 'Un quiz pour quatre, c’est quatre fois moins de demandes. Les images demandent encore plus de calculs.']] }
    ]
  },
  'ia-et-mes-donnees': {
    id: 'do-eval', parfait: 'Parfait ! Tu gardes le contrôle de tes données.',
    notions: [
      { t: 'Reconnaître une donnée personnelle', tab: 'donnees' },
      { t: 'Le trajet de mes messages', tab: 'donnees' },
      { t: 'Mes droits et ceux des autres', tab: 'donnees' },
      { t: 'L’énergie d’une IA', tab: 'energie' },
      { t: 'Choisir une IA', tab: 'choisir' },
      { t: 'Écrire ou garder pour moi', tab: 'partage' }
    ],
    etapes: [
      { f: 'classer', t: 'Quel genre d’information est-ce ?', boites: ['Donnée personnelle', 'Donnée sensible', 'Pas une donnée personnelle'], par: [[0, 1, 2], [3, 4, 5]],
        cartes: [['Ta voix enregistrée', 0], ['Ta religion', 1], ['La hauteur du mont Blanc', 2], ['Ton allergie aux noix', 1], ['Ton adresse e-mail', 0], ['Une règle de grammaire', 2]],
        pts: [
          [0, 'Ta voix enregistrée est-elle une donnée personnelle ?', ['Oui, elle permet de me reconnaître', 'Non, ce n’est pas un texte', 'Non, sauf si je dis mon nom'], 'Une photo ou une voix permet de te reconnaître, comme ton nom.'],
          [0, 'Pourquoi une allergie est-elle une donnée sensible ?', ['Elle parle de ma santé', 'Elle change souvent', 'Elle est difficile à écrire'], 'La santé, la religion et les opinions sont encore plus protégées par la loi.']
        ] },
      { f: 'moderer', titre: 'Six messages prêts à partir', actions: ['Je l’envoie', 'Je le garde'], t: 'Ces messages vont partir vers une IA. Que fais-tu ?', par: [[0, 1, 2], [3, 4, 5]],
        posts: [['', '« Quelle est la différence entre un volcan et un geyser ? »', 0], ['', '« Mon petit frère Théo a de l’asthme. Que manger ce soir ? »', 1], ['', '« Voici une photo de l’anniversaire de Nora : décris-la. »', 1], ['', '« Le code de mon iPad est 2580. Est-il solide ? »', 1], ['', '« Traduis en néerlandais : le chat dort sur le toit. »', 0], ['', '« Donne-moi une recette avec trois œufs et du lait. »', 0]],
        pts: [
          [5, 'Tu veux savoir si le code de ton iPad est solide. Que demandes-tu à l’IA ?', ['Comment choisir un bon code', 'Si 2580 est un bon code', 'De retenir mon code pour moi'], 'Pose une question générale : ton vrai code ne quitte jamais ta tête.'],
          [5, '« Mon petit frère Théo a de l’asthme. » Quel est le problème de ce message ?', ['Il donne la santé et le prénom d’un autre', 'Il est trop court pour l’IA', 'Il parle de nourriture'], 'C’est une donnée sensible, et elle n’est même pas à toi.']
        ] },
      { f: 'reglages', titre: 'Réglages de l’IA', t: 'Max veut trois choses : que ses messages n’entraînent pas l’IA, que ses réseaux sociaux restent séparés, et que ses vieilles conversations disparaissent. Règle son application.',
        lignes: [['Améliorer le modèle avec mes conversations', '', 1, 0], ['Compte lié à un réseau social', '', 1, 0], ['Anciennes conversations', '', 1, 0, ['Supprimer', 'Tout garder']], ['Thème sombre', '', 1, 1], ['Langue', '', 0, 0, ['Français', 'English']], ['Gros caractères', '', 0, 0]],
        attendu: ['les trois réglages demandés sont faits', 'le thème, la langue et les caractères ne changent pas'],
        pts: [
          [1, 'À quoi sert le réglage « Améliorer le modèle avec mes conversations » ?', ['Mes messages entraînent l’IA', 'Les réponses arrivent plus vite', 'Mes fautes sont corrigées'], 'Coupe-le : tes messages ne serviront pas à entraîner les prochaines IA.'],
          [1, 'Tu fermes l’application d’IA. Tes messages sont-ils effacés ?', ['Non, ils restent dans l’historique', 'Oui, tout de suite', 'Oui, après une minute'], 'Ils restent souvent longtemps sur les serveurs. Supprime ce dont tu n’as plus besoin.']
        ] },
      { f: 'moderer', titre: 'Mes droits (RGPD)', actions: ['Savoir', 'Corriger', 'Effacer', 'Refuser'], t: 'Quel droit utilises-tu dans chaque situation ?', par: [[0, 1], [2, 3]],
        posts: [['', 'Un service croit que tu as 9 ans. Tu en as 12.', 1], ['', 'Tu ne veux pas que tes dessins entraînent une IA.', 3], ['', 'Tu demandes la liste de tout ce qu’un site garde sur toi.', 0], ['', 'Tu quittes un service : plus rien sur toi ne doit y rester.', 2]],
        pts: [
          [2, 'Un service a noté un mauvais âge pour toi. Que dit le RGPD ?', ['Je peux le faire corriger', 'Je ne peux rien changer', 'Je dois créer un autre compte'], 'Tu as le droit de faire corriger une information fausse.'],
          [2, 'Comment savoir ce qu’un site garde sur toi ?', ['Je peux le lui demander', 'C’est impossible à savoir', 'Je dois le pirater'], 'Le RGPD te donne ce droit. Un adulte peut t’aider à écrire la demande.']
        ] },
      { f: 'ordre', t: 'Range ces actions, de la plus légère à la plus gourmande en énergie.', o: ['Relire tes notes dans ton cahier', 'Demander une définition écrite à une IA', 'Faire dessiner une affiche par une IA', 'Faire créer un petit film par une IA'], par: [[0, 1], [2, 3]],
        pts: [
          [3, 'Laquelle de ces demandes à une IA est la plus légère ?', ['Une définition écrite', 'Une affiche', 'Un petit film'], 'Un court texte demande bien moins de calculs qu’une image.'],
          [3, 'Pourquoi un film créé par une IA consomme-t-il autant ?', ['Il faut calculer énormément d’images', 'Il faut filmer de vrais acteurs', 'Il faut un écran plus grand'], 'Une vidéo est une longue suite d’images, et chacune se calcule.']
        ] },
      { f: 'ecrire', nombre: true, label: 'Minutes de télé', large: 8, bon: ['3', '3 min', '3 minutes'], t: 'Selon Google, une question écrite à son IA consomme autant que 9 secondes de télé. Ta classe pose 20 questions. Combien de minutes de télé cela fait-il ?',
        pts: [[3, 'Une question à une IA équivaut à 9 secondes de télé. Et 20 questions ?', ['3 minutes', '9 minutes', '20 minutes'], '20 × 9 = 180 secondes, soit 3 minutes. C’est peu, mais des millions de personnes posent des questions chaque jour.']] },
      { f: 'page', titre: 'Fiche de l’appli « Parlobot »', t: 'Cette appli d’IA est inventée. Touche tout ce qui doit te faire hésiter pour ta vie privée.',
        zones: [['Parlobot', null, 'gros'], ['Compte obligatoire, avec ton numéro de téléphone', 1], ['Réponses en français', 0], ['Conversations gardées pendant 3 ans', 1], ['Fonctionne sur iPad', 0], ['Tes messages entraînent l’IA, sans réglage pour refuser', 1], ['Bouton pour agrandir le texte', 0]],
        pts: [
          [4, 'Quelle IA protège le mieux tes données ?', ['Celle qui ne garde pas les conversations', 'Celle qui répond le plus vite', 'Celle qui a le plus beau logo'], 'Avant de choisir, regarde ce qui est gardé, combien de temps, et pourquoi.'],
          [4, 'Une IA fonctionne sur ton iPad, sans Internet. Quel est l’avantage ?', ['Mes messages ne quittent pas l’iPad', 'Ses réponses sont toujours justes', 'Elle n’utilise pas la batterie'], 'Rien n’est envoyé. Par contre, ses réponses sont souvent plus simples et plus lentes.']
        ] },
      { f: 'ordre', t: 'Que devient un message envoyé à une IA ? Remets les étapes dans l’ordre.', o: ['Tu l’écris sur ton iPad.', 'Il arrive sur des serveurs, souvent à l’étranger.', 'Il est gardé dans ton historique.', 'Il peut servir à entraîner la prochaine IA.'], par: [[0, 1, 2, 3]],
        pts: [[1, 'Où va un message écrit à une IA en ligne ?', ['Sur des serveurs, souvent à l’étranger', 'Il reste dans mon iPad', 'Seulement chez mon professeur'], 'N’écris jamais à une IA ce que tu n’écrirais pas sur une affiche dans le couloir de l’école.']] },
      { f: 'qcm', pts: [[2, 'Un ami veut donner une photo de Lou à une IA, pour en faire un chanteur. Que faut-il d’abord ?', ['L’accord de Lou', 'Une photo de bonne qualité', 'L’accord d’un autre ami'], 'Lou a un droit à l’image. Sans son accord, on ne donne pas sa photo à une IA.']] }
    ]
  }
  /* <u5 */
};

(function () {
  'use strict';
  const page = document.body.dataset.page, ev = window.EVALUATIONS[page]; if (!ev) return;
  const zone = document.getElementById(ev.id); if (!zone) return;
  const bouton = tab => document.querySelector(`[data-tab="${tab}"], .guide-menu [data-theme="${tab}"], .xp-tabs [data-view="${tab}"]`);
  const nomPartie = tab => { const b = bouton(tab); return b ? [...b.childNodes].filter(x => x.nodeType === 3).map(x => x.textContent).join('').trim() : ''; };
  /* Avant de commencer : ce qui sera demandé, et où s'entraîner */
  const accueil = titre => `<div class="ev-depart"><div><h3 tabindex="-1">Es-tu prêt ? ${titre}</h3>
<ul class="ev-regles"><li>Pas de correction pendant l’évaluation : tes points arrivent à la fin.</li><li>Ton <strong>meilleur résultat</strong> est toujours gardé.</li><li>Tu peux recommencer <strong>12 heures</strong> après avoir terminé.</li></ul><p class="fq-actions"><button type="button" class="btn" data-fq="partir">Commencer l’évaluation <span aria-hidden="true">→</span></button></p></div>
<div><h4>Ce que tu dois savoir faire</h4><ul class="ev-notions">${ev.notions.map(k => `<li><span>${k.t}</span><button type="button" class="btn ghost" data-ev-tab="${k.tab}" aria-label="S’entraîner : ${nomPartie(k.tab)}">S’entraîner</button></li>`).join('')}</ul></div></div>`;
  if (ev.etapes) Epreuve.jouer(zone, ev, (e, p) => accueil(`${e} étapes, ${p} points.`));   // formats variés : epreuve.js
  else classique();

  function classique() {
  const cle = 'fn-quiz-' + ev.id, items = ev.notions.flatMap(k => k.q.map(([t, o, e, f]) => ({ t, o, c: 0, e, f })));
  let num = 0;
  (window.NOTIONS = window.NOTIONS || {})[ev.id] = ev.notions.map(k => [k.t, k.q.map(() => num++), k.tab]);
  let rep = {}; try { rep = JSON.parse(localStorage.getItem(cle)) || {}; } catch (e) { }
  const garder = () => { try { Object.keys(rep).length ? localStorage.setItem(cle, JSON.stringify(rep)) : localStorage.removeItem(cle); } catch (e) { } };
  const depart = accueil(`${items.length} questions t’attendent.`);
  Formats.jouer(zone, {
    id: ev.id, passeport: true, parfait: ev.parfait, items, rep: () => rep, depart,
    choisir(i, j) { rep[i] = j; garder(); },
    noter(i, j) { const it = items[i]; window.Revoir && Revoir.noter(zone, ev.id, i, { x: 'L’évaluation', t: it.t.replace('___', '…'), o: it.o, c: it.c, e: it.e }, j); },
    fin(b, n) { window.JediQuiz && JediQuiz.fin(ev.id, b, n); },
    refaire() { window.JediQuiz && JediQuiz.raz(ev.id); rep = {}; garder(); Melange.neuf(ev.id); }
  });
  }

  /* « S'entraîner » et « Relire » ouvrent la partie concernée */
  zone.addEventListener('click', e => {
    const b = e.target.closest('[data-ev-tab]'), cible = b && bouton(b.dataset.evTab); if (!cible) return;
    cible.click();
    const s = document.getElementById(b.dataset.evTab) || document.querySelector(`section[data-theme="${b.dataset.evTab}"]`);
    if (s) window.scrollTo({ top: s.getBoundingClientRect().top + window.scrollY - 100, behavior: 'instant' });
  });
})();
