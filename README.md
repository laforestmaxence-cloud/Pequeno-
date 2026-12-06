# 🌱 Pequeño V0.8

Notre petit monde espagnol. Application web privée dans son usage, sans compte distant ni dépendance d'exécution.

## Essayer

L'archive contient l'application complète. Le fichier `Pequeno-V0.8-apercu.html` fourni séparément est autonome et ne requiert pas de serveur ; il faut l'ouvrir dans un vrai navigateur autorisant JavaScript (l'aperçu Fichiers/ChatGPT iOS peut ne pas l'exécuter). La sauvegarde en mode fichier local dépend du navigateur et n'est pas garantie. La PWA n'est pas installable à partir de cet aperçu seul.

Pour le développement local : `python -m http.server 8765` depuis ce dossier, puis ouvrir `http://localhost:8765/` sur le même appareil. Pour iPhone et installation : héberger les fichiers de l'application sur une origine HTTPS autorisée, ouvrir dans Safari, Partager → Sur l'écran d'accueil. Une origine HTTPS avec contrôle d'accès est nécessaire si le site lui-même doit rester privé. Un dépôt GitHub privé ne rend pas automatiquement un site GitHub Pages privé. Ne jamais envoyer les fichiers JSON de progression dans GitHub.

## Fonctionnement

Deux profils locaux distincts, sans mot de passe ni synchronisation inter-appareils. Chaque profil garde ses progrès, et les sauvegardes peuvent être exportées et importées par le menu Profils. L'import remplace les deux profils après confirmation. Les données sont stockées sans chiffrement dans localStorage : les autres personnes ayant accès à ce navigateur peuvent les consulter. Effacer les données du site peut supprimer la progression. Le fichier d'export contient les prénoms et les résultats des deux profils ; garder ce fichier privé.

Aucune télémétrie ni requête externe codée. Synthèse vocale via API Web Speech : voix espagnole locale préférée, si aucune voix espagnole locale n’est confirmée, une confirmation précède une lecture potentiellement distante. Reconnaissance vocale facultative et locale uniquement, si processLocally est pris en charge ; consentement à chaque essai, alternative écrite et aucun audio/transcription sauvegardés. Le son réel reste à vérifier sur iPhone. Les dialogues sont scénarisés, pas une IA conversationnelle libre.

## Nouveautés V0.3 (conservées)

200 entrées (40 par lieu), un test indicatif de compréhension à huit questions par profil, leçons adaptées à trois difficultés, mémory bilingue, 12 phrases modèles, six fiches de grammaire, trois défis à confirmer sur les deux profils et personnalisation des avatars. Le test et les jeux supplémentaires ne valident pas automatiquement de mots ni d'XP. Le score de placement ne certifie pas un niveau CECRL. Les sauvegardes versions 1, 2 et 3 sont migrées vers la version 5 ; les exports V5 ne sont pas compatibles avec les anciennes versions. Éviter les modifications simultanées dans plusieurs onglets.

## Nouveautés V0.4

300 entrées (60 par lieu), 15 nouvelles conversations à deux branches, atelier d’écoute à deux vitesses, huit exercices de grammaire, deux indices gradués et rappels différés par profil. Les 3 anciens dialogues restent disponibles. Les nouveaux exercices ne génèrent pas d’XP.

## Nouveautés V0.5

400 entrées (80 par lieu). Depuis Mon monde, entrer dans la maison pour découvrir les huit objets et animaux, personnaliser les tenues, la maison, le jardin et la place du village. Les choix sont indépendants par profil. Les nouveaux éléments se débloquent selon le nombre de mots consolidés, sans dépense d’XP. La mission du jour est facultative et ne pénalise pas l’absence. Le personnage atteint quatre stades ludiques ; ils ne sont pas des niveaux officiels. Les illustrations SVG sont originales et intégrées au code, sans téléchargement distant.

## Nouveautés V0.6

500 entrées, 100 par lieu ; 30 conversations à embranchements et trois classiques. Depuis Mon monde, choisir Jouer ensemble : trois dialogues en duo, deux jeux de vocabulaire en relais et trois missions réelles ou simulées. Les deux profils valident chacun leur rôle ; la progression commune ne modifie pas les XP individuels. La maison commune est distincte des maisons individuelles : proposer une couleur, un jardin ou une décoration, puis changer de profil pour accepter, refuser ou retirer. Ces validations ne sont pas une authentification et ne synchronisent pas deux appareils. Les exports de schéma 5 incluent la progression commune et la proposition en attente. Les sauvegardes 1 à 4 sont migrées sans perte des champs historiques connus.

## Tests

`node --test tests/*.test.cjs` : 53 tests passés.
`python tests/preview.py`, `python tests/v03-preview.py` `python tests/v04-preview.py` `python tests/v05-preview.py` et `python tests/v06-preview.py` : 40 scénarios Chromium passés sur DOM rendu en mémoire (320, 390 et 740 px pour les nouveaux contrôles), sans réseau. Python Playwright et Chromium requis pour les tests uniquement.
`python tests/browser.py` : test HTTP complet à relancer avec un serveur sur le port 8765 dans un environnement autorisé ; le lancement local V0.3 a de nouveau été bloqué par Chromium. Voir ROADMAP.md.

Générer l’aperçu autonome : `python tests/build_preview.py chemin.html`. Aucun hébergement ni dépôt GitHub distant créé à ce stade. Aucune dépense engagée.

## V0.7 — La aventura
600 mots et expressions, 48 conversations au total (45 à embranchements), cinq histoires fictives, trois enquêtes, trois lectures, six exercices de conjugaison. Depuis le village, « Partir à l’aventure ». Le journal est local, non chiffré, accessible en changeant de profil et inclus dans l'export commun. Le mode immersion est individuel. Les sauvegardes des versions précédentes migrent au schéma 6. Aperçu autonome : `Pequeno-V0.7-apercu.html` (JavaScript nécessaire). Tests : `node --test tests/*.test.cjs` et `python tests/v07-preview.py` en plus des scénarios historiques.

## V0.8 — Siempre contigo
700 entrées, 63 conversations dont 60 à deux branches. Schéma 7, conservation des acquis des deux profils. Le menu Profils propose une copie précédente restaurable et un export AES-256-GCM facultatif (mot de passe de 12 caractères minimum, non récupérable). Le journal peut être verrouillé séparément ; le déverrouillage le remet explicitement en clair. Les autres données restent en clair, et les anciens exports en clair restent accessibles. La sauvegarde persistante exige localStorage et Web Locks ; en cas de conflit, recharger après avoir exporté les changements éventuels. Ne pas utiliser une ancienne version simultanément. L'aperçu autonome ne garantit pas la persistance ni le chiffrement si son contexte n'est pas sécurisé. Voir `HEBERGEMENT-PRIVE.md` pour le futur hébergement ; aucune publication effectuée. 133 contrôles ciblés réussis (77 Node, 56 Chromium en mémoire) ; le test HTTP réel a été bloqué par l'environnement, WebKit indisponible. Les tests de stockage et de verrou dans Chromium sont simulés. Le fonctionnement hors connexion réel et l’installation iPhone restent à valider.

## V2.1 — Les premiers pas
Le jeu s'ouvre dans la chambre, étape bébé. Les parents introduisent la quête. Reconnaître puis retrouver chacun des trois mots ouvre le salon. Les XP précédents n'ouvrent pas la porte. Rotation par glissement, zoom par pincement ou boutons, flèches pour se déplacer relativement à la caméra. En cas d'échec WebGL, les boutons des objets restent utilisables. Les anciennes activités restent conservées en code et sauvegarde, mais non accessibles normalement dans cette refonte.

Le ZIP Cloudflare contient uniquement les ressources d'exécution à sa racine ; ne publiez ni dépôt Git, ni tests, ni sauvegardes. Avant mise à jour, exportez vos données et fermez les anciens onglets ; aucune garantie de migration entre origines différentes. Les 150 contrôles ciblés ont été réexécutés (88 Node, 62 Chromium en mémoire). Une validation séparée a compilé les shaders et dessiné la scène avec OpenGL ES natif, mais le contexte WebGL Chromium reste indisponible. Voir ROADMAP.md pour les limites et preuves. Installation, gestes, rendu et performances réels sur iPhone à vérifier. Aucun déploiement effectué.

### V2.1.1 — Première quête et mouvements articulés
La chambre conserve les trois objets pédagogiques et les six validations nécessaires au salon. Les parents guident le joueur du lit à la fenêtre puis à la porte. Les rotations procédurales des membres et le mouvement interpolé sont testés par capture de commandes et rendu EGL/GLES indépendant. Le contexte WebGL de Chromium reste indisponible ; vérifier sur Safari iPhone avant de conclure à la compatibilité. Aucun changement de schéma de sauvegarde.

## V2.2 — Test de reconstruction sur GitHub Pages

Le jeu démarre dans la chambre et affiche `V2.2` dans son en-tête. Toucher directement un objet visible le cadre de près et ouvre sa fiche en espagnol. Pincer pour zoomer, glisser pour orienter la caméra, fermer la fiche ou revenir à la vue générale (⌂). Les neuf objets optionnels donnent des découvertes libres, les trois objets principaux débloquent le salon uniquement après six validations. Aucune migration de données supplémentaire. Les anciennes activités restent conservées dans le code, accessibles en mode historique de test, pas en accès libre dans le jeu de progression.

Adresse prévue : https://laforestmaxence-cloud.github.io/Pequeno-/ ; le dépôt public `laforestmaxence-cloud/Pequeno-` est indépendant de Today. Les sauvegardes ne sont jamais publiées. Pour appliquer la mise à jour, fermer les onglets et la PWA puis rouvrir ; ne pas effacer les données sans export. Les sauvegardes restent liées à cette origine et ne sont pas synchronisées.

165 contrôles ciblés : 97 Node, 68 Chromium. Rendu natif inspecté séparément ; le WebGL réel de Chromium reste bloqué. Voir `ROADMAP.md` et `RENDU-3D-V22.md` pour les limites de validation, les sources et les licences. V2.2 est une version expérimentale à tester sur Safari iPhone, pas une chambre graphiquement finalisée.

### V2.2.1
Glisser pour orienter la caméra horizontalement et verticalement ; pincer pour zoomer et déplacer deux doigts ensemble pour recadrer ; bouton œil pour changer la hauteur, maison pour revenir à la vue générale. La fiche de découverte se place sous le canvas pour ne pas masquer l'objet. La 3D Safari physique reste à valider. Les données de sauvegarde ne changent pas.

### V2.2.2

Premiers modèles importés Kenney CC0 (commode, lampe, livres, plante), intégrés à la scène avec picking direct et palette adaptée. Voir `ASSETS-V222.md`. 101 tests Node + 72 scénarios Chromium = 173 contrôles. Le rendu natif indépendant ne remplace pas un test WebGL Safari. Aucune nouvelle pièce, aucune modification du format de sauvegarde.

V2.2.3 : tête de Mamá adaptée du pack Kenney Mini Characters (CC0), animation procédurale et textures procédurales ajustées. Voir `ASSETS-V223.md`. Les 176 contrôles ciblés comprennent 103 Node et 73 Chromium. Safari réel reste à vérifier.


## V3.0 — Mi vida en España
La version active abandonne la 3D au profit d'un parcours 2D d'espagnol pratique : 16 leçons, 80 expressions essentielles, 8 étapes de vie, maison et village à repères tactiles, conversations guidées et Juntos. Profils et données historiques conservés au schéma 7. Le nouveau parcours commence au stade bébé ; les anciennes compétences ne débloquent pas automatiquement les étapes. Tester sur https://laforestmaxence-cloud.github.io/Pequeno-/ ; fermer les onglets précédents pour permettre l'activation du nouveau cache. La voix dépend du navigateur ; éventuel service distant uniquement après accord. Site public, données locales non synchronisées. Certaines pièces partagent un décor générique ; le catalogue complet de commerces, les voyages et le reclassement du corpus restent à poursuivre.
