/* LISTE DES OUTILS du « Tableau magique » — le seul endroit à modifier pour ajouter ou retirer un outil.
   À partir de cette liste sont fabriqués automatiquement :
   - les tuiles du portail (appli installée et « Découvrir en ligne ») ;
   - les aperçus et leurs bulles d'explication sur la page d'accueil ;
   - la liste des fichiers gardés pour le fonctionnement hors ligne (sw.js).

   POUR AJOUTER UN OUTIL :
   1. créer son dossier (ex. frise/) avec son index.html (copier les lignes « Portail » du <head> d'un autre outil) ;
   2. mettre sa capture d'écran dans images/ (format 16/9, ex. 800 × 450) ;
   3. ajouter un bloc ci-dessous, dans l'ordre d'affichage voulu ;
   4. ajouter son adresse dans sitemap.xml.
   (« donnees » : début du nom des données que l'outil enregistre dans le navigateur ; sert seulement à
   afficher le résumé d'une sauvegarde. Une donnée non listée est quand même sauvegardée.)
   (« domaine » : les outils d'un même domaine, écrits à la suite, forment une rangée du portail
   quand l'écran est assez large : français, puis maths, puis classe.)

   METTRE À JOUR UN OUTIL : modifier son index.html, puis changer son numéro « version » ci-dessous.
   Seul cet outil est retéléchargé par les applis installées ; son numéro s'affiche dans sa signature.
   Le numéro de version.js ne concerne que le portail lui-même (page d'accueil, icônes, police, portail.js).

   OUTIL EN COURS DE TEST : ajouter « etat: 'beta', » dans son entrée. Une pastille « Bêta / en test » apparaît sur sa carte de l'accueil
   et une étiquette « Version bêta / en test » reste visible dans l'outil. Retirer la ligne quand l'outil est terminé.

   M. Guitton — fichier mis au point avec l'aide de Claude AI. */
self.OUTILS = [
  {
    dossier: 'nature-des-mots',
    domaine: 'francais',
    version: '2.08',
    nom: 'La gym des mots',
    niveau: 'cycles 2 et 3',
    texte: 'Application inspirée de la grammaire gym du blog Charivari à l’école. Les élèves identifient la nature de chaque mot de la phrase '
         + 'projetée au tableau. Ils la miment par un geste. La bonne réponse s’affiche ensuite. '
         + 'Déroulement manuel ou automatique. Phrases fournies ou les vôtres.',
    donnees: ['gymDesMots'],
    couleur: '#E07B00', ombre: '#FFD69A',
    fichiers: ['lexique.js']                    // fichiers en plus de index.html, à garder pour le hors ligne
  },

  {
    dossier: 'machine-conjugaison',
    domaine: 'francais',
    version: '2.06',
    nom: 'Machine à conjuguer',
    niveau: 'cycles 2 et 3',
    texte: 'La machine tire au sort un sujet, un verbe et un temps. Les élèves conjuguent sur l’ardoise puis on affiche '
         + 'la réponse. Options : choix des sujets, des verbes, des temps de conjugaison. Impression de fiches personnalisées.',
    donnees: ['machine-conjugaison'],
    couleur: '#D9443C', ombre: '#F9B9B4'
  },

  {
    dossier: 'copie-guidee',
    domaine: 'francais',
    version: '1.54',
    nom: 'La copie guidée',
    niveau: 'cycles 2 et 3',
    texte: 'Application inspirée de l’outil Copilote de Mathilde Lollier, pour faciliter la copie d’un texte. '
         + 'Le texte est projeté au tableau et découpé en groupes de sens qui s’affichent un par un, au rythme choisi. '
         + 'Majuscules, ponctuation et repères « à la ligne » / « saute une ligne » sont mis en valeur. '
         + 'La mise en page du texte collé est respectée. Lecture à voix haute possible. '
         + 'Polices Arial, Belle Allure ou OpenDyslexic.',
    donnees: ['copieGuidee.'],
    couleur: '#2F9E44', ombre: '#B9E8C3'
  },

  {
    dossier: 'syllabes-en-couleur',
    domaine: 'francais',
    version: '2.06',
    nom: 'Syllabes en couleur',
    niveau: 'adapter un texte · dys',
    texte: 'Pour préparer des textes adaptés à la lecture des élèves avec des troubles d’apprentissage / dys. '
         + 'On colle un texte : les syllabes s’alternent en bleu et rouge, les lettres muettes sont grisées, '
         + 'la mise en page est entièrement conservée. Police Arial ou OpenDyslexic. '
         + 'Copie dans Word, impression ou affichage en plein écran.',
    donnees: ['syllabes-en-couleur'],
    couleur: '#0B7FB8', ombre: '#B5E0F5'
  },

  {
    dossier: 'accords-parfaits',
    domaine: 'francais',
    version: '2.37',
    nom: 'Accords parfaits',
    niveau: 'les accords · du CP au CM2',
    texte: 'Pour travailler les accords en français : groupe nominal, sujet et verbe, participe passé. '
         + 'Une phrase projetée au tableau, dix défis à faire sur l’ardoise, '
         + 'des flèches et des couleurs pour voir d’où vient l’accord. Phrases fournies ou les vôtres. Fiches Word avec corrigé.',
    donnees: ['accords-parfaits'],
    couleur: '#1E6FD9', ombre: '#C7DBF8'
  },

  {
    dossier: 'homophones-grammaticaux',
    annonce: true,                              // mis en avant une fois chez ceux qui ont choisi leurs outils
    domaine: 'francais',
    version: '1.08',
    nom: 'Homophix',
    niveau: 'les homophones · du CE2 au CM2',
    texte: 'Pour travailler les homophones grammaticaux : a/à, et/est, son/sont, ces/ses, c’est/s’est, leur/leurs… '
         + 'Cinq jeux à faire sur l’ardoise : le test de remplacement, la nature du mot, le bon mot, la chasse à l’erreur et des phrases à compléter. '
         + 'Phrases fournies ou les vôtres. Fiches Word avec corrigé.',
    donnees: ['homophix-'],
    couleur: '#0E8A8A', ombre: '#BFE6E3'
  },

  {
    dossier: 'mot-a-deviner',
    domaine: 'francais',
    version: '1.16',
    nom: 'Lettre à lettre',
    niveau: 'mot à deviner · en équipes',
    texte: 'Un mot à deviner, dans l’esprit de Motus ou de Wordle, à projeter au tableau. Une lettre bien placée devient bleue, une lettre mal placée orange. '
            + 'Seul ou de 1 à 4 équipes qui jouent à tour de rôle sur la même grille. Thème au choix, première lettre donnée ou non, une lettre ou la définition en indice. '
            + '1 000 mots du CP au CM2, avec de petits sons.',
       donnees: ['lal-'],
    couleur: '#7B4FC9', ombre: '#DCD0F4',
    fichiers: ['mots-valides.js']               // liste des mots acceptés, à garder pour le hors ligne
  },

  {
    dossier: 'le-mot-le-plus-long',
    domaine: 'francais',
    version: '1.00',
    nom: 'Grandimot',
    niveau: 'le mot le plus long · du CP au CM2',
    texte: 'Le mot le plus long à projeter au tableau : des lettres tirées au sort et un mot long toujours possible. '
            + 'Classique ou escalier de mots, indices en trois temps, équipes et chrono. Du CP au CM2.',
    donnees: ['grandimot.'],
    couleur: '#5B34B0', ombre: '#D8CFF2',
    fichiers: ['donnees.js']                    // listes de mots et dictionnaire, à garder pour le hors ligne
  },

  {
    dossier: 'calcul-mental',
    domaine: 'maths',
    version: '2.04',                             // numéro de CET outil : à changer quand on le modifie
    nom: 'Calculs en tête',
    niveau: 'calcul mental · du CP au CM2',
    texte: 'Compétences du programme. Projection de calculs au tableau. Les élèves répondent sur leur ardoise. '
         + 'Correction au tableau. Chrono. Différentes options. Impression de fiches personnalisées.',
    donnees: ['rcm-'],   // début du nom de ses données dans le navigateur (résumé de la sauvegarde)
    couleur: '#3D6FD9', ombre: '#B7D3FB'
  },

  {
    dossier: 'duo-trio',
    domaine: 'maths',
    version: '2.13',
    nom: 'Duo Trio',
    niveau: 'calcul mental · du CE2 au CM2',
    texte: 'Un jeu de calcul mental à projeter au tableau, sur une grille de nombres. En Duo, on cherche deux nombres voisins '
         + 'dont la somme, la différence ou le produit donne la cible. En Trio, on calcule avec deux nombres voisins puis avec '
         + 'un troisième, aligné avec eux (par défaut : on multiplie, puis on ajoute ou on retranche). Les élèves proposent des cases, le calcul se vérifie tout seul, '
         + 'et on peut dévoiler une ou toutes les solutions. Réglages simples (taille de la grille, opérations, cibles) '
         + 'et fiches Word à imprimer avec corrigé.',
    donnees: ['trio-duo-reglages'],
    couleur: '#7262D0', ombre: '#D9D3F5'
  },

  {
    dossier: 'le-compte-est-bon',
    domaine: 'maths',
    version: '1.22',
    nom: 'Ciblo',
    niveau: 'le compte est bon · du CP à la 6e',
    texte: 'Le compte est bon à projeter : atteindre la cible en combinant des nombres avec les opérations permises. '
         + '40 niveaux, du CP à la 6e, chaque tirage a au moins deux solutions. On calcule au tableau en touchant les nombres, '
         + 'les solutions se montrent calcul par calcul. 1 à 3 défis de niveaux différents au tableau pour différencier, minuteur, et fiches Word avec correction qui peuvent mêler plusieurs niveaux.',
    donnees: ['ciblo.reglages'],
    couleur: '#1F6F80', ombre: '#D3EEF2'
  },

  {
    dossier: 'glisse-nombre',
    domaine: 'maths',
    version: '2.11',
    nom: 'Le glisse-nombre',
    niveau: 'calcul mental · du CE1 au CM2',
    texte: 'Un glisse-nombre interactif à projeter au tableau : la virgule reste fixe, ce sont les chiffres qui glissent pour multiplier '
         + 'ou diviser par 10, 100 ou 1 000. Niveaux CE1 à CM2, entiers et décimaux, séries de calculs chronométrées '
         + 'avec correction avec le glisse-nombre au tableau, et un bouton Correction qui fait glisser la bande toute seule jusqu\'à la réponse. À imprimer : glisse-nombre à fabriquer, tableaux de numération et fiches Word avec corrigé.',
    donnees: ['glisse-nombre-v1', 'gn-chrono'],
    couleur: '#0F7A5F', ombre: '#BDE9D9'
  },

  {
    dossier: 'baton-de-calcul',
    domaine: 'maths',
    version: '1.05',
    nom: 'Bâton MultipliX',
    niveau: 'tables de multiplication · du CE1 au CM2',
    texte: 'Un bâton de calcul gradué à projeter pour apprendre les tables de multiplication. Pas à pas : la table se construit '
         + 'résultat par résultat, en s’appuyant sur ×10, la moitié et les doubles. Mémoriser : les résultats disparaissent un à un. '
         + 'Réviser : cases cachées au hasard. Résultats dans les cases ou façon droite graduée, toutes les tables, même décimales.',
    donnees: ['baton-des-tables-reglages'],
    couleur: '#1D70A2', ombre: '#CFE2EC'
  },

  {
    dossier: 'geometrie',
    domaine: 'maths',
    version: '3.03',
    nom: 'La fabrique à figures',
    niveau: 'cycle 3',
    texte: 'Un outil de géométrie plus simple et plus facile à utiliser au tableau interactif que GeoGebra. '
         + 'Points, segments, droites, cercles et arcs de cercle, perpendiculaires, parallèles, milieu et symétrique. '
         + 'Les instruments s’animent : l’équerre, la règle et le compas tracent sous les yeux des élèves. '
         + 'Longueurs, codages, noms des points, sur quadrillage ou feuille blanche.',
    donnees: ['fabrique-a-figures'],
    couleur: '#D6336C', ombre: '#F8C3D5'
  },

  {
    dossier: 'droites-graduees',
    domaine: 'maths',
    version: '2.07',
    nom: 'La route des nombres',
    niveau: 'droites graduées · du CP au CM2',
    texte: 'Des droites graduées à projeter, sur le modèle des évaluations nationales. Trouver le nombre montré par la flèche, '
         + 'placer un nombre, ou explorer en zoomant de 10 en 10. Entiers, décimaux et fractions, trois niveaux de difficulté. '
         + 'Fiches Word à imprimer, avec corrigé.',
    donnees: ['route-des-nombres'],
    couleur: '#F2662E', ombre: '#FFD0BC'
  },

  {
    dossier: 'fractions',
    domaine: 'maths',
    version: '2.05',
    nom: 'À parts égales',
    niveau: 'fractions et décimaux · du CE1 au CM2',
    texte: 'Les fractions et les décimaux à projeter : barres, disques et droites graduées qu’on partage et qu’on colorie, '
         + 'fractions à comparer, mur des fractions, fractions décimales avec le matériel de numération, décimaux sur la droite graduée, avec zoom. '
         + 'Des défis d’après les programmes, à manipuler au doigt, avec pas à pas, propositions de réponses et correction en images, et des fiches Word à imprimer.',
    donnees: ['fractions-'],
    couleur: '#23887C', ombre: '#B5E3DC'
  },

  {
    dossier: 'jeu-de-programmation',
    domaine: 'maths',
    version: '2.10',
    nom: 'Code en chemin',
    niveau: 'programmation · cycle 3',
    texte: 'Un jeu de programmation à projeter au tableau : on guide un robot avec des blocs (avancer, pivoter, répéter, sauter) '
         + 'jusqu\u2019au drapeau, en ramassant les gemmes. 8 mondes et 48 niveaux à la difficulté progressive. '
         + 'Mode Jeu libre, ou Défi avec étoiles et niveaux à jouer dans l\u2019ordre, lecture de programmes, recherche de l\u2019erreur, création de ses propres niveaux, '
         + 'profils d\u2019élèves et fiches Word à imprimer.',
    donnees: ['pas-a-pas-v1'],
    couleur: '#2F5FB0', ombre: '#C9D8F5'
  },

  {
    dossier: 'lire-l-heure',
    domaine: 'maths',
    version: '2.06',
    nom: 'Les aiguilles du temps\u00a0· Tic\u2011Tac\u00a0Time',   // coupure seulement après « · »
    niveau: 'lire l’heure · français et anglais',
    texte: 'Une horloge à aiguilles à faire tourner au tableau pour apprendre à lire l’heure en français et en anglais, '
         + 'du CP au CM2. Un clic sur le drapeau, et tout passe en anglais : o’clock, half past, quarter to… '
         + 'Rituel sur ardoise avec 1, 4 ou 6 horloges, placer les aiguilles avec correction, heures dites à l’oral. '
         + 'Fiches à imprimer avec corrigé.',
    donnees: ['aiguilles-du-temps'],
    couleur: '#2B4C8C', ombre: '#C3D2F0'
  },

  {
    dossier: 'cartes-a-la-carte',
    domaine: 'classe',
    version: '2.04',
    nom: 'Cartes à la carte',
    niveau: 'du CP à la 6e',
    texte: 'Cartes de France, d’Europe et du monde à projeter, classées selon les thèmes du programme de géographie. '
         + 'On choisit ce qu’on affiche (régions, pays, fleuves, population, climats…), on zoome et on situe l’école. '
         + 'Cartes muettes. Préparation de séances. Conception d’évaluations. Impression ou copie pour Word.',
    donnees: ['cartes-a-la-carte'],
    couleur: '#6A4BD1', ombre: '#CFC4F7'
  },

  {
    dossier: 'tirage-au-sort',
    domaine: 'classe',
    version: '2.05',
    nom: 'À qui le tour ?',
    niveau: 'tous niveaux',
    texte: 'Une roue colorée tire au sort un élève de la liste de la classe, avec l’historique des tirages.',
    donnees: ['dernier_liste_utilisee', 'son_actif', 'son_style', 'son_fin'],
    couleur: '#16A497', ombre: '#A6E6DF'
  },

  {
    dossier: 'minuteur-visuel',
    domaine: 'classe',
    version: '2.03',
    nom: 'Le temps en couleur',
    niveau: 'minuteur visuel · tous niveaux',
    texte: 'Un minuteur visuel à projeter : le temps qui reste se voit sur un disque qui se vide, une barre ou un sablier. '
         + 'Écran calme, préavis avant la fin, heure de fin, temps majoré (PAP, PPS), étapes pour les ateliers, '
         + 'pictos de consigne et sons doux. Pensé pour les élèves qui ont besoin de repères dans le temps.',
    donnees: ['repere-temps'],
    couleur: '#A33EA1', ombre: '#EBC3EA'
  },

  {
    dossier: 'fonds-quadrillages-et-tableaux',
    domaine: 'classe',
    version: '1.06',
    nom: 'Toile de fond',
    niveau: 'fonds · quadrillages · tableaux numération et conversion',
    texte: 'Des fonds et des tableaux vides à projeter, pour écrire dessus au feutre directement au tableau. '
         + 'Fonds uni, Seyès, 5 × 5 ou pointé, en blanc ou en couleur pastel, avec des carreaux à la taille réelle du cahier agrandie. '
         + 'Tableaux de numération, de nombres décimaux et de conversion (longueurs, masses, contenances). '
         + 'Fiche Word à imprimer : le tableau en 2 exemplaires sur une page A4.',
    donnees: ['toile-de-fond'],
    couleur: '#4A6FA5', ombre: '#C5D3EA'
  },

  {
    dossier: 'jeu-de-revision',
    domaine: 'classe',
    version: '2.07',
    nom: 'À la poursuite des diamants',
    niveau: 'jeu de révision · tous niveaux',
    texte: 'Jeu de révision en équipes. Trois ou quatre équipages de pirates tournent autour de l’île : une bonne réponse '
         + 'fait avancer d’une case, une mauvaise fait reculer. En dépassant un rival, on s’empare de ses diamants. '
         + 'Le premier équipage à tous les réunir gagne. L’enseignant prépare les questions, sur le thème de son choix : '
         + 'il les pose à l’oral ou les fait afficher au tableau avec leur réponse, et c’est lui qui valide.',
    donnees: ['poursuite-des-diamants'],
    couleur: '#B8860B', ombre: '#F2D98C'
  }
];
