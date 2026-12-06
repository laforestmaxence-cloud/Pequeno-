# Pequeño — feuille de route

Projet privé de deux personnes, distinct de Today/RaveMap. Budget cible : 0 €.

## V0.1–V0.2 — implémentées localement
- [x] Village espagnol original, mobile, 5 lieux accessibles.
- [x] Deux profils locaux, choix du prénom, progression et export/import JSON.
- [x] Catalogue initial de 100 mots/expressions (20 par lieu), français, emojis, voix es-ES via API du navigateur.
- [x] Trois jeux : reconnaissance, traduction inverse, saisie ; sessions de cinq questions.
- [x] XP et consolidation sur deux modes distincts ; Bebé vers Pequeñín à 100 mots consolidés (pas de certification).
- [x] Rappels simples 1, 2, 4, 8, 16, 30 jours ; erreur = rappel immédiat.
- [x] Trois conversations guidées (café, marché, rue), 8 échanges au total.
- [x] Manifest, icônes et service worker implémentés ; aperçu HTML autonome.
- [x] 11 tests Node réussis ; 7 scénarios Chromium en rendu sans réseau réussis.
- [ ] Dépôt GitHub privé à créer : connecteur sans action de création ; GET retourne 404.
- [ ] Test HTTP, persistance réelle navigateur, export/import navigateur et service worker : navigation locale interdite par la politique Chromium du conteneur (ERR_BLOCKED_BY_ADMINISTRATOR). Ne pas contourner.
- [ ] Installation et synthèse vocale sur iPhone physique à vérifier ; pas de déploiement effectué.

## V0.3 — implémentée localement (5 décembre 2026)
- [x] 100 nouvelles entrées relues manuellement (200 au total, 40 par lieu) ; identifiants 1–100 inchangés. Contrôles de structure et d'unicité ; pas de validation externe par un linguiste.
- [x] Migration du schéma de sauvegarde 1 → 2 ; validation distincte des anciens et nouveaux identifiants ; aucun écrasement automatique d'une sauvegarde invalide.
- [x] Test de placement de huit questions de compréhension, facultatif et indépendant ; trois difficultés indicatives, sans score CECRL ni XP.
- [x] Leçon adaptative : priorité aux rappels dus, puis aux modalités manquantes ; reconnaissance, traduction inverse ou écriture selon le niveau. Pour débutants, priorité aux 100 premiers mots non vus.
- [x] Mémory bilingue de quatre ou six paires, 12 phrases modèles à reconstruire (trois par session), six fiches de grammaire avec écoute et exemples traduits.
- [x] Trois défis en couple (café, marché, promenade) avec confirmation séparée des deux profils sur un même navigateur.
- [x] Avatar : quatre fonds colorés et quatre choix d'accessoire ; personnalisation persistée par profil, âge conservé selon consolidation.
- [x] Cache PWA versionné V0.3, aperçu HTML autonome, archive complète.
- [x] 22 tests Node (11 antérieurs + 11 nouveaux), 15 scénarios Chromium en mémoire (7 antérieurs + 8 nouveaux) = 37 contrôles ciblés réussis. L'ancien test de rejet de l'identifiant 101 est explicitement appliqué au schéma 1 ; le schéma 2 accepte jusqu'à 200.
- [ ] Rappel différé plus robuste et écoute évaluée, grammaire interactive, protection contre écrasements multi-onglets : reportés. Les jeux de mémory et de phrases sont des entraînements non crédités comme mots consolidés.
- [ ] HTTP réel : nouvelle tentative bloquée par ERR_BLOCKED_BY_ADMINISTRATOR. Pas de test réel du service worker, de l'installation iPhone, du son ou de la persistance localStorage dans Chromium. Tests du moteur avec stockage simulé réussis.
- [ ] Dépôt distant : GET GitHub 404, aucune action de création proposée par le connecteur, aucune CLI gh disponible. Ne pas contourner. Dépôt Git local uniquement.

## V0.4 — implémentée localement (5 décembre 2026)
- [x] 100 nouvelles entrées relues manuellement, sans expertise linguistique externe : 300 entrées uniques, 60 par lieu, identifiants historiques préservés.
- [x] 15 nouvelles situations, chacune avec deux branches et deux échanges ; trois anciens dialogues conservés. Réponses contextuelles, traduction et correction ; pas d’IA libre.
- [x] Atelier d’écoute : choix français, voix es-ES à vitesse 0,65 ou 1, indices gradués, priorité aux rappels dus puis mots non travaillés. Alternative visuelle via indices.
- [x] Huit exercices de grammaire à choix avec correction et explication ; six fiches antérieures conservées.
- [x] Mémoire d’exercices indépendante des XP : rappel à 1, 3, 7, 14, 30 jours ; réussite anticipée ne rallonge pas l’intervalle ; erreur ou indice = 10 minutes. Migration de sauvegardes 1 et 2 vers 3 sans perte des champs historiques connus.
- [x] Reconnaissance vocale locale uniquement si le navigateur expose processLocally ; consentement à chaque essai, arrêt au changement de profil/page et masquage, comparaison écrite disponible. Ni audio ni transcription persistés. Synthèse : confirmation avant une voix potentiellement distante. Référence : https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition/processLocally
- [x] Nouvelle carte d’accès aux ateliers, styles mobiles, cache versionné, aperçu autonome.
- [x] 33 tests Node + 24 scénarios Chromium en mémoire = 57 contrôles ciblés (37 antérieurs, 20 nouveaux). Le scénario des branches couvre 30 parcours complets ; voix et microphone simulés, sans validation acoustique. Tests historiques adaptés au nouveau schéma et au sélecteur de navigation.
- [ ] Installation iPhone, vrai son/microphone, service worker et stockage navigateur réel : non validés. Nouvelle tentative HTTP bloquée par ERR_BLOCKED_BY_ADMINISTRATOR. Dépôt distant non créé ; aucun déploiement. Sauvegardes locales non chiffrées ; éviter l’usage simultané de plusieurs onglets.

## V0.5 — implémentée localement (5 décembre 2026)
- [x] 100 nouvelles entrées relues manuellement, sans validation externe par un linguiste ; 400 entrées distinctes, 80 par lieu, identifiants 1–300 inchangés.
- [x] Quatre étapes ludiques (Bebé, Pequeñín à 100 mots, Niño à 200, Adolescente à 350). La progression n’est pas une certification CECRL ; les XP seuls ne débloquent rien.
- [x] Illustrations SVG originales : avatar, maison andalouse, deux chiens, jardin et décorations. Quatre tenues, trois couleurs de maison, trois jardins, trois décorations du village. Quatre catégories de fonds et accessoires V0.3 conservées ; les nouvelles options se débloquent de 10 à 60 mots consolidés.
- [x] Huit interactions éducatives avec objets et animaux ; corrections, écoute facultative, collection de découvertes sans XP ni double récompense. Mission facultative de trois objets distincts par jour civil local, aucun maintien de série ni perte des acquis. Pas de simulation de faim ou de maladie.
- [x] Schéma de sauvegarde 4, migration des schémas 1–3, validation des choix connus et des seuils, maintien des profils, des dialogues et des rappels ; écoute étendue jusqu’à 400. Les maisons et chiens sont des représentations individuelles, non synchronisées.
- [x] 44 tests Node et 32 scénarios Chromium en mémoire (57 historiques + 19 nouveaux = 76 contrôles ciblés). Tests de tous les seuils, catalogue, migrations, huit interactions, absence de 30 jours, séparation des profils, 320/390/740 px et absence de requêtes réseau pendant le parcours. Tests historiques de frontières fixés à leur schéma d’origine. Traces : tests/node-v05-results.txt et tests/*preview-v05-results.txt.
- [x] Cache PWA versionné V0.5 ; générateur d’aperçu autonome `python tests/build_preview.py chemin.html`.
- [ ] Installation PWA HTTPS, stockage navigateur réel, microphone et son sur iPhone, service worker réel : non validés. Tests en mémoire seulement ; l’environnement avait bloqué la navigation HTTP lors de V0.4. Dépôt distant non créé ; aucun déploiement. Sauvegardes locales non chiffrées, pas de protection multi-onglets.

## V0.6 — implémentée localement (5 décembre 2026)
- [x] 100 nouvelles entrées relues manuellement, sans validation externe par un linguiste : 500 entrées distinctes, 100 par lieu, IDs 1–400 préservés.
- [x] 15 nouveaux dialogues à deux branches (IDs 16–30) ; 30 dialogues à embranchements et trois classiques disponibles, mémoire différée étendue jusqu’à 30 dialogues et 500 écoutes.
- [x] Espace Juntos : huit missions, dont trois dialogues guidés en duo, deux jeux de vocabulaire en relais, trois missions réelles ou simulées. Rôles guidés ou plus autonomes selon la difficulté individuelle ; traductions sur demande au niveau le plus avancé. Missions déclaratives hors jeux, aucun contrôle de présence ou de prononciation. Une mission commune compte une seule fois après confirmation des deux profils, sans XP ni pénalité. Aucun achat requis.
- [x] Maison commune SVG originale, neuf choix dans trois catégories (maison, jardin, place). Une proposition exacte doit être acceptée par l’autre profil ; refus, retrait ou nouvelle proposition annule l’accord en attente. L’ancienne maison individuelle reste intacte. Consentement local au niveau des profils, sans identité authentifiée ; pas de synchronisation.
- [x] Schéma de sauvegarde 5 : migration 1–4, conservation des deux profils, état partagé strictement validé, sauvegarde/export existants. Cache PWA versionné V0.6 et aperçu autonome.
- [x] Vérification de la base ef1c276333dfb3f096a222e89078c0fa35880787 : 44 Node + 32 scénarios Chromium réussis avant changements. V0.6 : 53 Node + 40 scénarios Chromium = 93 contrôles ciblés (76 historiques + 17 nouveaux). Les tests historiques ont été adaptés uniquement au nouveau schéma, aux compteurs et aux sélecteurs ; 30 parcours supplémentaires de conversation testés dans un scénario. Traces tests/node-v06-results.txt et tests/*preview*v06*results.txt. Tests Chromium en mémoire, sans réseau, sans validation du son ni du localStorage réel.
- [ ] Dépôt distant, hébergement privé, PWA hors ligne réelle, iPhone physique, stockage réel et protection multi-onglets restent à traiter. Sauvegardes non chiffrées ; aucune dépense, aucun Qwen, aucune modification Today.

## V0.7–V1.0
- Histoires, situations réelles, immersion progressive et grammaire simple.
- Extension progressive du contenu jusqu'aux niveaux avancés (aucune promesse de bilinguisme).
- Validation Safari/WebKit et iPhone, hors ligne et sauvegardes ; accès web privé, sans service payant ni donnée distante sans accord.

## V0.7 — La aventura (5 décembre 2026)
- [x] 600 entrées distinctes, 120 par zone, identifiants 1–500 préservés ; 100 ajouts relus sans validation linguistique externe.
- [x] 15 nouveaux dialogues à deux branches, soit 45 à embranchements et trois classiques. Cinq histoires fictives en Espagne, trois enquêtes, trois lectures et six exercices contextualisés de conjugaison (présent et passé).
- [x] Immersion automatique selon la difficulté individuelle, choix manuel français/espagnol, traduction à la demande dans les aventures et dialogues guidés. Journal local par profil avec ajout, suppression, date et échappement du texte ; pas de correction libre automatique. Maximum 100 entrées de 2000 caractères par profil ; export commun non chiffré.
- [x] Schéma 6, migration 1–5, conservation des maisons, missions, rappels et profils ; découvertes sans XP, SVG original et carte d'accès au village.
- [x] 61 tests Node et 47 scénarios Chromium en mémoire, soit 108 contrôles ciblés (93 historiques réexécutés, 15 nouveaux). 30 nouvelles branches de dialogue, 10 branches d'histoires, 12 activités. Tests historiques adaptés aux nouveaux compteurs et à la migration ; limites de l'ancien schéma toujours testées.
- [ ] PWA, stockage réel, audio et microphone sur iPhone non validés ; pas de synchronisation ni d'authentification, dépôt distant non créé. Les journaux ne sont pas secrets vis-à-vis de l'autre profil. Aucun déploiement, aucune dépense.

## V0.8 — prochaine étape
- Installation PWA, sauvegarde durable, export/import, protection contre écrasements multi-onglets, tests HTTP et hors connexion si environnement autorisé ; préparer la validation sur iPhone. Poursuivre l'enrichissement pédagogique sans dépendance payante.

## V0.8 — Siempre contigo (5 décembre 2026)
- [x] 700 entrées distinctes, 140 par zone, identifiants 1–600 préservés ; 100 ajouts relus sans validation linguistique externe. 15 dialogues supplémentaires à deux branches, soit 60 à embranchements et trois classiques.
- [x] Schéma 7 : migration des anciens profils, journaux, maisons et activités ; verrou Web Locks et comparaison de révision avant écriture ; copie précédente récupérable après confirmation, refus des écritures périmées, export/import validé. En l’absence de Web Locks ou de stockage disponible, aucune promesse de persistance ; export possible.
- [x] Export AES-256-GCM facultatif, dérivation PBKDF2-SHA256 600 000 itérations, sel et nonce aléatoires ; rejet du mot de passe incorrect et de l’altération. Journal individuel verrouillable, chiffré, lecture/édition après remise en clair volontaire ; copie précédente purgée du journal en clair lors de son verrouillage réussi. Les autres données restent en clair ; les anciens exports ne peuvent être effacés rétroactivement.
- [x] Cache PWA versionné, installation atomique testée par doubles de cache/Fetch ; rejet des mauvaises réponses MIME et du HTML d'authentification ; maintien de la cohérence de version, cache limité aux ressources statiques. Améliorations tactiles, focus clavier, réduction des animations et adaptation 320/390/740 px.
- [x] 77 tests Node (61 historiques + 16 nouveaux) et 56 scénarios Chromium en mémoire (47 historiques + 9 nouveaux), soit 133 contrôles ciblés. Les 30 branches supplémentaires ont été parcourues dans le DOM. Traces `tests/node-v08-results.txt`, `tests/preview-v08-results.txt` et `tests/*-v08-regression-results.txt`. Stockage/verrou/événements inter-onglets simulés ; cryptographie réellement exécutée par Node. Aucun test de lecteur d'écran physique.
- [ ] HTTP réel : refus `ERR_BLOCKED_BY_ADMINISTRATOR`, trace `tests/http-v08-results.txt`. WebKit non installé : lancement impossible, aucun contournement. PWA réelle, cache hors ligne réel, stockage navigateur réel, audio et microphone sur iPhone à vérifier. Pas de synchronisation entre appareils, pas de compte authentifié.
- [x] Procédure d'hébergement privé gratuite préparée dans `HEBERGEMENT-PRIVE.md` ; aucune publication, aucun compte créé, aucune dépense, aucune modification Today.

## V0.9 — prochaine étape
- Étendre à 800 entrées et enrichir les situations avancées, conjugaisons et compréhension ; travailler l’autonomie à l’oral et la croissance ludique sans assimiler les compteurs au CECRL. Préserver la protection des sauvegardes et poursuivre la validation iPhone et de l'hébergement privé.

## Refonte V2.0 — prototype (V0.9 suspendue)
- V2.0 : chambre et salon procéduraux WebGL, éclairage directionnel, caméra orbitale, bébé animé, déplacement borné, sélection par proximité projetée, alternative boutons. Six validations distinctes ouvrent le salon, indépendamment des XP historiques. Progression par profil dans la sauvegarde existante, validation des imports. Rendu WebGL non confirmé : contexte refusé dans Chromium du conteneur. Pas de collision physique ni d'animation de marche articulée. Les anciennes activités restent dans le code et les sauvegardes, mais leur accès normal est suspendu en mode jeu jusqu'à intégration progressive.
- V2.1 : validation WebGL sur iPhone, optimisation, vraie sélection par rayon et collisions, parents, animations et premières quêtes.
- V2.2 : pièces restantes, jardin, transitions et progression petite enfance.
- V2.3 : école, quartier, chiens, enfance.
- V2.4 : village, adolescence, commerces.
- V2.5 : carte interactive et monde ouvert.
- V2.6 : vie adulte et couple.
- V2.7 : vieillissement et transmission.
- V2.8 : performances et accessibilité.
- V3.0 : validation complète.
- Tests : 80 Node (77 historiques + 3), 56 Chromium historiques en mode de régression, 2 nouveaux scénarios Chromium en mode jeu avec fallback. Total 138 contrôles. Le test WebGL réel est bloqué, ne pas compter comme réussi. Pas de déploiement.

## V2.1 — Les premiers pas (5 décembre 2026)
- [x] Refonte de la chambre existante sans ajout de pièce : 221 instances géométriques (pas 221 objets interactifs), quatre maillages réutilisés, meubles biseautés, parquet et matériaux procéduraux, rideaux, décoration de fenêtre, peluches, plante, mobile, éclairage directionnel et remplissage, ombres de contact translucides approximatives. Réduction des calculs par objet et cadence plafonnée à environ 30 images/s ; aucune mesure de FPS sur iPhone.
- [x] Bébé plus détaillé, respiration et mouvement simplifié des membres ; deux parents modélisés, animation élémentaire d'un bras par parent, dialogue d'introduction. Pas de squelette articulé, de locomotion réaliste ni de simulation autonome des personnages.
- [x] Sélection par rayon de caméra en coordonnées 3D : intersections boîte/ellipsoïde, choix de l'intersection visible la plus proche ; boîtes arrondies approximées par leurs limites. Collisions au sol par rectangles élargis et petits sous-pas, glissement contre les meubles et limites de pièce. Pas de moteur de physique dynamique. Rotation tactile, pincement à deux doigts, déplacement relatif à la caméra, cadrage portrait, clavier et alternative boutons. Gestes et picking réels sur écran iPhone restent à vérifier.
- [x] Quête principale guidée, phrases contextualisées, progression 6 compétences et porte vers le salon seulement après maîtrise. Révision encore possible après déblocage. Les bonnes réponses actualisent les éléments pédagogiques sans reconstruire le canvas ; perte du contexte WebGL signalée avec repli accessible. Schéma 7 et données historiques inchangés. Aucun XP n'ouvre une nouvelle pièce. Accès direct aux anciennes activités toujours suspendu en mode jeu.
- [x] 88 tests Node (80 historiques + 8) et 62 scénarios Chromium en mémoire (58 historiques + 4). Total **150 contrôles ciblés**, 138 réexécutés. Traces `tests/node-v21-results.txt` et `tests/*-v21-results.txt`. La suite cache historique vérifie 28 ressources au lieu de 27, pour inclure `scene-math-v21.js`. Les suites de régression autonomes ont été ajustées pour intégrer ce fichier. Ces contrôles ne prouvent pas le rendu WebGL ou la persistance réelle.
- [x] Validation graphique complémentaire hors navigateur : `node tests/capture-scene-v21.cjs` capture les appels de dessin du même moteur ; `python tests/render-scene-v21.py sortie.png 820 560` les exécute avec EGL/OpenGL ES Mesa llvmpipe. Shaders réellement compilés et liés, géométrie dessinée et pixels relus à 820×560 et 390×410, sans erreur GL ; images examinées. Cette méthode utilise un double uniquement pour capturer les commandes JS, puis une véritable rasterisation native. Ce n'est pas un test de WebGL dans Chromium, ni un benchmark iPhone. Les contrôles natifs sont complémentaires, non ajoutés aux 150.
- [ ] Chromium refuse toujours le contexte WebGL en mode sans fenêtre et avec affichage Xvfb (BindToCurrentSequence failed) ; aucun changement de politique. Le rendu navigateur, les collisions et gestes en situation graphique réelle, les performances, le stockage durable et la PWA restent à valider sur iPhone. Les graphismes sont encore un prototype stylisé, pas un jeu commercial fini.
- [ ] V2.1.1 : vérifier sur iPhone réel, améliorer l'échelle, les expressions, les animations, les interactions parents/objets, l'optimisation et la lisibilité. Ne pas ajouter de nouvelles pièces tant que la chambre n'est pas convaincante et jouable. V2.2 maison reportée jusqu'à ce jalon. Aucune dépense, aucun Qwen, aucun déploiement, aucune modification Today.

## V2.1.1 — Immersion graphique (prototype)
- Chambre enrichie : 262 instances contre 221, porte à panneaux, encadrements, tringle, lit détaillé, coffre et expressions faciales. Éclairage directionnel plus chaud, contraste et ombres de contact renforcés (pas de véritable shadow map). Cadrage plus bas et légèrement reculé, HUD compact, commandes tactiles existantes et focus clavier.
- Bébé : interpolation exponentielle de déplacement, rotations procédurales autour des épaules et hanches, mains et chaussures solidaires, clignement ; parents avec visages enrichis et rotation de bras autour d'un pivot. Pas de rig squelettique complet, de peau déformable ni d'animation professionnelle. Rayons inversés dans le repère des ellipsoïdes tournés ; collisions au sol inchangées. Cadence et densité de pixels plafonnées comme V2.1, aucune mesure iPhone.
- Quête guidée par les parents : lit, fenêtre, porte puis conclusion et accès au salon. Étape dérivée des validations existantes, sans nouveau champ ni perte d'acquis ; exploration libre des objets de la chambre, aucun nouveau lieu. Le verrou du salon demeure à six validations. Schéma 7 inchangé, cache versionné v211-1.
- 91 tests Node (88+3), 65 scénarios Chromium (62+3), total 156 contrôles ciblés. Traces `tests/node-v211-results.txt`, `tests/*preview-v211-results.txt`, `tests/game-v211-preview-results.txt`. Chromium reste en mode repli sans contexte WebGL. Rendu natif EGL/GLES réel, compilation et dessin vérifiés en 820×560 et 390×410 ainsi qu'une pose de marche ; trace `tests/native-v211-results.txt`. Les captures natives ne constituent pas une validation iPhone ni une mesure de fluidité. Graphismes encore simples, qualité premium non atteinte.
- Suite V2.1.2 : améliorer composition, silhouettes, matériaux et animation, puis vérifier sur iPhone avant extension des pièces. Aucun déploiement, aucune dépense, aucun Qwen, aucune modification Today.

## V2.2 — Reconstruction, lot 1 : sélection et cadrage (expérimental)
- Le retour iPhone V2.1.1 invalide l'acceptation artistique et la fiabilité tactile précédemment supposée. La création de pièces V2.2 est suspendue ; consulter `RENDU-3D-V22.md` pour les sources et les critères de validation. Three.js (MIT), Babylon.js (Apache-2.0), Kenney, les packs Quaternius identifiés et Poly Haven (CC0) étudiés ; téléchargement non disponible, aucun moteur tiers ou modèle externe intégré. La migration vers un moteur mature reste à faire.
- [x] Picking des triangles exacts des maillages WebGL, transformation inverse des rotations et échelles, filtrage des intersections occultées ou coupées par les plans de la caméra. Coordonnées CSS du canvas hors bordures, rejet des déplacements tactiles et pincements comme sélection, y compris si un glissement revient à son origine. Test de 13 groupes visibles à 820×560 et 390×410 via les handlers réels et un double du contexte. 3 groupes principaux (lit, porte, fenêtre), 9 groupes facultatifs et parents. Les éléments d'un groupe de décor peuvent être répartis en plusieurs endroits. Ce n'est pas une validation physique Safari.
- [x] Cadrage plus proche, zoom continu à facteur exponentiel/pincement, cible centrée sur l'objet (sélection locale pour les groupes dispersés), surbrillance, retour à la vue générale. Fiche du mot espagnol, traduction, écoute, exercice principal volontaire, fermeture sans détruire la scène. Les découvertes facultatives ne modifient ni XP ni déblocages. Pas de nouvelle pièce ; six validations principales toujours requises ; schéma 7 inchangé, cache `pequeno-v22-1`.
- [x] Palette botanique, soubassement, tableau, détails du tapis et peluche, 323 instances de géométrie contre 262. Rendu natif en 820×560, 390×410 et gros plan de la peluche effectivement inspecté. L'image reste stylisée et rudimentaire ; ce lot ne remplace ni le moteur complet ni les personnages procéduraux par des modèles professionnels.
- [x] 97 tests Node (91 historiques + 6), 68 scénarios Chromium (65 historiques + 3 nouveaux avec double WebGL pour vérifier les événements tactiles jusqu'à la fiche et la validation pédagogique), total 165 contrôles ciblés. `tests/node-v22-results.txt`, `tests/chromium-v22-results.txt`, `tests/game-v22-preview-results.txt`, `tests/native-v22-results.txt`. La compilation et le rendu GLES natifs ne sont pas comptés dans les 165. Chromium réel refuse toujours le contexte WebGL. Aucun benchmark iPhone ni test réel PWA/stockage.
- [ ] Safari iPhone : vérifier zoom, sélection sur les objets visibles dans la vraie scène, cadrage, occultation, fluidité et affichage de la fiche. Les collisions de caméra complètes, rig de personnage, éclairage avancé, textures détaillées et import de modèles CC0 sont encore à développer. Prochain lot : correction issue du test utilisateur, intégration locale d'un moteur mature et assets licenciés une fois les fichiers disponibles. Pas de nouvelle pièce avant validation visuelle.
- Publication prévue sur la branche gh-pages du dépôt indépendant, avec référence de retour V2.1.1. Aucune dépense, aucun Qwen, aucune modification Today.

## V2.2.1 — Caméra tactile et inspection sans obstruction
- La V2.2 a été transférée à l'identique sur `dev/v22` (312fb4d6f79f8c132e615362e1635bca7bfd09cc) et publiée sur `gh-pages` (c1e442169ca123e602ba31f756516d92db0dbff5). Retour arrière `rollback/v211` conservé. Le fonctionnement HTTP public reste à confirmer.
- Ajout de l'élévation verticale par glissement, d'une bascule vue basse/vue haute, et du déplacement du cadrage par mouvement du centre du pincement. La cible reste dans les limites du sol de la pièce ; ce ne sont pas des collisions complètes de caméra. La fiche de découverte ne recouvre plus le canvas et le canvas conserve ses dimensions à l'ouverture. Les quizz gardent leur panneau existant.
- Schéma de sauvegarde 7 et catalogue inchangés. Aucun nouveau lieu. Cache `pequeno-v221-1`, version visible. Le moteur reste WebGL artisanal, les graphismes restent ceux d'un prototype. Priorité suivante : intégration d'assets graphiques licenciés et validation Safari physique ; pas de nouvelle pièce avant validation visuelle.
- 99 tests Node (97+2), 3 nouveaux scénarios Chromium avec double WebGL (caméra, cadrage deux doigts, fiche non obstruante). Rendu natif EGL/GLES à 390×410 du gros plan de la peluche, inspecté. Aucune mesure de performance sur iPhone.
- Régression finale : 68 scénarios historiques Chromium réexécutés, 3 nouveaux réussis ; 99 Node + 71 Chromium = 170 contrôles ciblés.

## V2.2.2 — Premier import d'assets graphiques licenciés
- 4 modèles Kenney Furniture Kit 2.0 CC0 réellement intégrés : commode, lampe, livres et plante. 420 triangles utiles, sans dépendance d'exécution ou CDN. Provenance `ASSETS-V222.md`. La peluche Kenney inadéquate est écartée, l'ancienne est conservée.
- Lampe interactive facultative, sans nouvelle compétence obligatoire ; 14 groupes testés en cadrage mobile et large. Éclairage et grain de bois ajustés, détails vestimentaires et cheveux ajoutés aux personnages sans changer les pivots. Pas de nouvelle pièce. Schéma de sauvegarde 7 et clés inchangés.
- 101 tests Node et 72 scénarios Chromium réussis (170 historiques + 3 nouveaux). Les tests tactiles utilisent un double WebGL ; trois captures natives EGL/GLES ont été rendues et inspectées. Aucun benchmark iPhone ni preuve de WebGL Safari réel.
- Cache `pequeno-v222-1`. Publication expérimentale avec retour arrière vers V2.2.1 ; vérifier le numéro de version, les quatre objets et les gestes sur iPhone. Qualité visuelle encore insuffisante pour un jeu premium ; priorité suivante : vrais modèles de personnages articulés et moteur mature, éclairage, textures et UX, sans étendre les lieux.

## V2.2.3 — Premier maillage de personnage (partiel)
- Intégration de la tête de Mamá à partir du pack Kenney Mini Characters 1.0 CC0, 194 sommets et 312 triangles, couleurs dérivées de sa palette puis recolorées ; provenance `ASSETS-V223.md`. Correction de l'orientation après inspection du rendu ; hochement de tête autour d'un pivot commun, épaules raccordées aux bras existants. Éclairage et trame du tapis ajustés. Pas de modèle complet riggé, ni de texture UV au runtime, ni de nouveau lieu. Les quatre modèles de mobilier V2.2.2 et les 14 groupes restent en place.
- 103 tests Node réussis (101 historiques + 2), 73 scénarios Chromium réussis (72 historiques + 1 sélection directe des deux parents). Total 176 contrôles. Chromium avec double WebGL pour les interactions graphiques ; Safari iPhone non validé. Trois rendus GLES natifs inspectés (820x560 scène et parents, 390x410 mobile), 323 objets. Toujours prototype low-poly, qualité premium non atteinte. Cache `pequeno-v223-1`, sauvegardes inchangées.
- Prochaine priorité : personnage complet et pipeline de modèles avec UV et articulation crédible, puis validation sur iPhone ; ne pas ouvrir de nouvelle pièce.


## V3.0 — Mi vida en España : refonte 2D (2026-12-06)
- Direction validée : abandon du moteur 3D dans l'application active ; archive distante `archive/v223-3d`, retour arrière `rollback/v223`. Les scripts historiques restent disponibles pour les régressions mais ne sont plus chargés ni pré-cachés par V3.
- 16 leçons, 80 expressions sélectionnées, huit âges fictifs ordonnés. Découverte avec français et voix es-ES, puis deux directions de QCM par expression. Famille, besoins, actions et communication avant mobilier. Révisions espacées ; une erreur en révision rend l'item immédiatement dû sans reverrouiller les acquis. Aucun niveau CECRL certifié.
- Deux profils et données historiques conservés au schéma 7 ; ajout optionnel validé `profile.v30`. Les 700 mots, les conversations et les données de vie/journal restent intacts. Le nouveau parcours débute au stade bébé indépendamment des anciens scores. Réemploi de Durable (verrou, sauvegarde précédente, export JSON/AES-GCM, import). Juntos historique accessible. Aucun transfert de données personnelles.
- Interface responsive 2D : parcours, révisions, phrases à répéter, maison/village, Juntos et profil. Repères SVG clavier/tactile. Première chambre illustrée avec parents ; huit pièces, quatre commerces et Málaga débloqués progressivement. Dialogues guidés simples dans cinq lieux. Les autres commerces et villes sont seulement annoncés. Décors génériques réutilisés ; carte géographique, produits détaillés, reclassement complet des 700 mots et exercices supplémentaires à poursuivre. Pas de microphone.
- Validation locale : 109 Node (103 historiques + 6 nouveaux), 73 scénarios Chromium historiques et 7 V3.0, soit 189 contrôles réussis. Les anciennes validations 3D gardent leurs doubles/fallback. Les nouveaux tests sont tactiles Chromium en mémoire, sans 3D. Navigation HTTP locale refusée par politique du navigateur (ERR_BLOCKED_BY_ADMINISTRATOR) : persistance HTTP, service worker réel, audio et Safari physique non vérifiés ; tests de stockage et SW par doubles conservés. Captures inspectées. Aucun Qwen, coût nul, aucune modification Today.
