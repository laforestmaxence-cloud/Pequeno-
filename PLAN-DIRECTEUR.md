# Pequeño — programme directeur d'apprentissage et Juntos

## Règles non négociables
Priorité aux interactions longues et utiles, à la méthode de rappel espacé, au vocabulaire fréquent et à une progression réellement mesurée. Inspiration Globish adaptée à l'espagnol (pas une certification CECRL ni une reproduction de programme commercial). Espagnol d'usage en Espagne, variantes régionales identifiées. Deux profils locaux indépendants, pas d'achat, pas de Qwen, pas de modification Today/RaveMap. Aucun nouveau score individuel dans les dialogues communs sans décision explicite. CI et preuve avant publication, rollback, SHA attendu. Lots cohérents et substantiels ; pas de compteur gonflé avec des conjugaisons, des synonymes ou des traductions dupliquées.

## Objectifs à terme — non réalisés
| Jalon | Mots prioritaires (lemmes uniques vérifiés) | Leçons cumulées (objectif) | Compétences visées |
|---|---:|---:|---|
| 1 — survie | 500 | 30 | Saluer, demander, nombres, lieux, besoins |
| 2 — quotidien | 1500 | 70 | Famille, repas, achats, trajets, hébergement, santé simple |
| 3 — autonomie | 3000 | 130 | Raconter, expliquer, démarches, travail, opinions |
| 4 — approfondissement | 5000+ | 200+ | Nuances, argumentation, écoute variée, expressions familières |

Mesurer séparément lemmes, expressions, formes conjuguées, situations, leçons terminées et conversations. Les 480 expressions du parcours principal actuel et les 700 entrées historiques ne doivent pas être additionnées sans déduplication et analyse lexicale. Chaque leçon nouvelle vise 20 à 30 expressions utiles, phrases naturelles, production orale/écrite, compréhension, grammaire et révisions. Aucun niveau garanti par un nombre de mots. Planifier 200 leçons réparties en 10 blocs de 20 : bases, famille et maison, temps et déplacements, commerces, voyages/camping-car, santé et démarches, travail, relations et émotions, récit et opinions, approfondissement. Les 16 leçons actuelles restent stables. Avant d'étendre le déblocage, inventorier les identifiants historiques et tester les migrations.

## Juntos — priorité immédiate
Dialogues sur un appareil partagé : tours alternés, un joueur lit la question, l'autre répond, puis échange. 15 à 30 tours par scénario, 4 à 6 choix, plusieurs réponses acceptées si appropriées, erreurs explicatives et nouvelle tentative sans pénaliser les acquis. À terme : embranchements répétés avec conséquences, distracteurs plausibles, faux amis, niveau et aide adaptés à chaque profil, récapitulatif et reprise facultative. Plus de 100 scénarios progressivement, pas de génération artificielle répétitive. Premiers sujets : café, camping, restaurant, marché, pharmacie (langue uniquement), transport, loisirs, logement, administration. Favoriser les scénarios réels et simulés sans obligation d'achat.

## Étapes vérifiables
- V3.5.3 candidat : deux scénarios de 18 tours, choix initial à deux branches, relance spécifique au tour 2, puis parcours guidé convergent ; quatre réponses par tour, cinq au premier dont deux acceptées. 36 tours nominaux, 38 questions distinctes (avec deux relances alternatives), 4 parcours possibles. 9 réponses par personne. Aide textuelle facultative, voix système, récapitulatif par joueur, inversion de l'ordre. Session volontairement volatile, aucun XP, score permanent ni nouvelle sauvegarde. Certains distracteurs sont volontairement simples ; pas de validation exhaustive de la langue ni de dialogues libres.
- Lot suivant : embranchements aux différents moments, contextes explicites, faux amis réellement crédibles, adaptation par joueur, plus de scénarios de 20 à 30 tours ; tests d'arbre et de cohérence des choix.
- En parallèle : inventaire dédupliqué du vocabulaire et plan des leçons ; premiers lots de nouvelles leçons complètes, progression préservée et tests de migration.
- Costa Clara : bulles, contraste, indicateur du joueur, progression et correction animée, mouvement réduit. Continuer les personnages et scènes originales sans dépenses. Test iPhone réel requis.

## Validation
Contrôles Node de toutes les routes, rejet des actions périmées, unicité des options, alternance, réinitialisation, aucune modification des profils ; Chromium intégré mobile, clavier et navigation ; révision linguistique humaine et tests Safari physiques distincts. Aucune dépense.

## Inventaire de référence V3.5.3
Calcul réel via le connecteur GitHub sur les sept catalogues historiques et v30.js : 700 entrées historiques distinctes, 480 expressions principales distinctes, 41 entrées communes, union de 1 139 entrées espagnoles normalisées. 659 candidats à une forme d'un seul mot après retrait d'un article initial. NFC, minuscules, espaces et ponctuation périphérique normalisés ; accents conservés. Une forme fléchie n'est pas nécessairement un lemme. Les dialogues, cartes de conjugaison et dictionnaire ne sont pas ajoutés à ce total. Aucun décompte de lemmes validés n'est annoncé. Script reproductible `node tools/lexical-inventory.cjs` ; test synthétique local réussi. Vérification du script sur le dépôt complet dans la prochaine CI. Prochain travail : classement grammatical, rapprochement singulier/pluriel, formes conjuguées, priorité fréquentielle vérifiée et couverture par leçon.

- V3.5.4 candidat : restaurant, troisième scénario de 18 tours avec contexte et deux décisions indépendantes. Les objectifs de 200 leçons et 5 000 lemmes restent des cibles ; aucun nouveau total lexical annoncé. Prochaine priorité : adaptation de la difficulté par joueur et premier lot de nouvelles leçons suivant l'inventaire lexical.

## Priorité V4.0 — simplicité avant multiplication des menus
Parcours unique, quatre onglets, ateliers secondaires, coach 2D et test de positionnement individuel. Le test permet de franchir les leçons faciles sans les présenter comme maîtrisées ; chaque leçon reste rejouable. Poursuivre ensuite des lots substantiels de nouvelles leçons, d'associations/conjugaisons au sein des leçons et de conversations Juntos. Maintenir les objectifs de 200 leçons et 5000 lemmes utiles, non encore atteints.

- V4.1 candidat : 18 leçons principales et 540 expressions, ajout de 60 expressions pratiques et de 2 leçons complètes. Association et conjugaison proposées dans le même parcours, quatrième dialogue de 20 tours avec 3 décisions. Objectifs 200 leçons / 5 000 lemmes maintenus ; inventaire lexical recalculable, pas de nombre de lemmes affirmé.

V4.2 candidat : 20 leçons, 600 expressions principales. Objectif 200 leçons et 5000 lemmes inchangé.

V4.2 publiée après CI complète : 20 leçons, 600 expressions. Priorité suivante : dialogues longs, nouveaux portraits et enrichissement lexical.

V4.3 candidat : 24 leçons, 720 expressions principales, sans revendication de lemmes. Objectifs à long terme inchangés.


## V4.3 — conversations et avatars (candidat)
- Deux scénarios Juntos, marché et musée, 20 tours chacun, 4 choix ordinaires et 5 aux décisions, 2 bifurcations indépendantes par scénario modifiant réellement la relance. Total : 6 scénarios, 114 tours nominaux, 8 nouvelles routes et 16 combinaisons route/joueur. Prix, horaires et musée fictifs. Aucun XP individuel ni stockage nouveau.
- Avatars SVG 2D : attente, réussite, nouvel essai ; réactions visibles sur le joueur actif et le coach, animation légère désactivée avec mouvement réduit. Quatre onglets et 24 leçons/720 expressions conservés. Le stockage des profils n'est pas modifié.
- 17 tests Node locaux réussis sur le contrat de transitions reconstruit et les expressions ; trois maquettes Chromium (320×568, 390×844, 844×390) réussies. Tests Node ajoutés au moteur réel et parcours Chromium intégrés aux régressions existantes. Correction du compteur de l'historique du train : 20 tours, pas 24 leçons. Empreintes locales Git : juntos43.js e97e4164321bc95d5a0ac51957a7598101245c60, avatar43.js ad4d320467294cef50ed9bf95ec952f4089077dd, avatar.css 3ca53bfa4a0949db50ebd6738177d10c63fe843c. CI complète et contrôle physique iPhone 11 restent distincts. Aucune publication publique avant validation.
- Suite : inventaire lexical lemmatisé et vérifié, paliers 500/1500/3000/5000 lemmes réellement distincts ; 200+ leçons, 100 dialogues, alternance traduction/écoute/écrit/association/conjugaison/reconstruction, éviter répétition inverse immédiate. Pas de 3D, dépenses, Qwen, Codex ou Today/RaveMap.

- CI 47678681312 : 202 tests Node réussis sur 203 ; échec du compteur de ressources hors ligne (34 au lieu de 31). Correction du test pour exiger 34 ressources distinctes, lecture hors ligne des 3 nouveaux fichiers et refus de chacun si MIME invalide ; 9 tests locaux SW réussis, empreintes identiques aux blobs. Nouvelle CI intégrale obligatoire.


## V4.3 publiée — 6 décembre 2026
- CI 47678904159, job 146175079656 : 206/206 tests Node, zéro échec, et suite Chromium historique et tactile complète réussie, incluant les deux nouveaux dialogues. Commit code validé aea0d700d3c4d466253c2dca213e148906bd090a, arbre fdec51fdfec6615725f438a6dc84b35bfa82fd87. Publication gh-pages 48ef587952e5a469fc993b43e21e0f1e167910d5 avec SHA attendu af00de39c8421e9986cd30ace485b7afd682f366, sans force ; arbre public identique à l'arbre validé. Vérification du site sur iPhone physique et révision linguistique native restent à faire.
- Préparation V4.4 (locale, non intégrée) : liste revue de 583 formes, toutes retrouvées dans les 700 entrées historiques par lecture GitHub ; 582 formes canoniques selon alias explicites, sans certification fréquentielle ou acquis inventés. Lot de 150 entrées lexicales proposées, 10 recoupements avec les seules entrées historiques et 15 verbes P32, 140 candidats à confronter aux autres catalogues. Trois tests locaux d'inventaire réussis. Fichiers dans l'archive pequeno-v44-preparation-lexicale.zip ; poursuivre l'intégration et l'enrichissement dans le parcours unique. Aucun changement de code dans ce commit de documentation.


## V4.4 candidat — contenu et lexique
- 4 leçons de 30 expressions : téléphone/Internet, transports urbains, hébergement, météo/promenade ; IDs 720–839, 28 leçons et 840 expressions. Les 720 IDs précédents et les deux profils restent inchangés. Quatre nouveaux cloze et les associations intégrées aux leçons, modalités existantes conservées. Rotation de la première question si elle reprend immédiatement le dernier ID dans le sens inverse et s'il existe une autre question ; mémoire volatile par objet profil, sans changement de sauvegarde.
- 2 conversations de 20 tours (hôtel et téléphonie), deux décisions par scénario, 8 nouvelles routes, 16 combinaisons route/joueur. Total 8 dialogues, 154 tours nominaux ; données fictives. Ajout du dictionnaire : les 150 propositions V4.4 sont comparées aux entrées autonomes des sept catalogues historiques, du parcours, des ateliers P31 et des verbes/contextes P32, avec alias explicites et accents conservés. Une expression composée n'est pas assimilée à un lemme ; aucun total de lemmes certifié. Inventaire de référence 582 formes canoniques conservé comme provisoire.
- Conteneur : 14 tests locaux (données, routes, espacement, inventaire), réussis. Empreintes Git locales identiques aux blobs distants v44.js 597b3a1b58991f12f52b1d67bfad2a994727ca12, juntos44.js 20fd0d01ef52af2b9b0bc6527fda07cd3e23a34e, lexicon44.js d64825c220cc91efb5bd779d973a1da769e86db6. Test intégré Node et Chromium ajouté à la CI, nouveaux assets hors ligne (37). Publication conditionnée à la CI intégrale. Aucune dépense, Qwen, Codex, 3D ou Today/RaveMap. Export de sauvegarde recommandé avant retour vers une version antérieure.


## V4.4 publiée — 6 décembre 2026
- CI 47681437428, job 146183172203 : 228/228 tests Node, zéro échec ; régressions Chromium complètes, dont nouvelle leçon de 30 questions, associations, conjugaison, dictionnaire et 40 tours de dialogues, avec deux profils indépendants aux tailles 375×812 et 320×568. Maquettes locales Chromium testées aussi à 414×896 (dimensions logiques iPhone 11) et 844×390 ; Safari/iPhone physique non vérifié. 14 tests Node locaux réussis.
- Dictionnaire : 1646 entrées bilingues distinctes avant ajout (840 expressions du parcours incluses), 662 formes autonomes canoniques selon les alias explicites. 138 entrées retenues sur 150 ; 12 recoupements exclus : ser, estar, ver, venir, poner, vivir, quitar, quedarse, llevarse, más, después, seguro. 1784 entrées bilingues distinctes après ajout et 800 formes autonomes canoniques selon ce périmètre (pas 800 lemmes certifiés, ni acquis). Recherche bilingue testée pour toutes les entrées ajoutées. Aucun score créé par le dictionnaire.
- Code validé 209356c13e73a158b108119f184bbd4343bfab56, arbre 11c42cd1b40367a3aa7f836571bf29ee04a03d92. Publication gh-pages 7a1f04b695d1e7aace17105659e61eb61f040217 avec SHA attendu 48ef587952e5a469fc993b43e21e0f1e167910d5, sans force. Arbre public vérifié identique à l'arbre CI. Propagation Pages et test physique Safari à vérifier. 28 leçons, 840 expressions, 8 dialogues Juntos, 154 tours nominaux ; les conversations historiques courtes ne sont pas incluses dans ce total.
- Préparation V4.5 locale non intégrée : 216 candidats autonomes (219 propositions moins 3 doublons/locutions), exclus de la liste de référence revue et des 150 propositions V4.4, à comparer au dictionnaire complet. Archive pequeno-v45-preparation-lexicale.zip avec script d'audit séparant entrées autonomes et mots présents dans les phrases ; deux contrôles locaux réussis. Priorité suivante : enrichir le parcours par lots substantiels, progresser vers 1500/3000/5000 lemmes sans confondre formes fléchies, expressions et lemmes, qualité linguistique et confort iPhone. Aucune dépense, Qwen, Codex, 3D ou Today/RaveMap.
