# Costa Clara — V3.5, premier lot visuel

## Direction artistique
Identité propre à Pequeño : lumière méditerranéenne, bleu profond #173a51, vert lagon #146d66, corail #b44736, soleil #f6cb75, fond #f2f6f7. Typographie système locale, pas de téléchargement de polices. Le personnage SVG historique est conservé dans ce premier lot et mis en scène dans un accueil avec formes solaires originales en CSS. Pas de copie de l'identité de Duolingo. Les écrans gardent leurs boutons, sélecteurs, données et règles pédagogiques.

## Lot V3.5
Thème CSS isolé par classe racine `pequeno35`, activée uniquement dans render() moderne. Cartes claires, hiérarchie des titres, étapes lisibles, progression, choix et états de réponse contrastés, cibles tactiles, focus clavier, entrées 16px, prise en compte du mouvement réduit et des marges de sécurité. Navigation à six entrées conservée. La refonte du personnage, des décors, des icônes et les animations originales constituent le lot suivant. Les anciens écrans restent sans le thème.

## Recette sur iPhone 11 réel — à effectuer par l'utilisateur
1. Avant mise à jour, exporter les deux profils via Profil et conserver le fichier uniquement sur son appareil. Ne pas effacer les données du site. Fermer puis rouvrir l'application pour permettre la mise à jour cohérente du service worker.
2. Sur Safari et, si installé, depuis l'icône d'accueil : vérifier la version affichée, l'absence de débordement en portrait/paysage et la visibilité du dernier bouton au-dessus de la navigation.
3. Vérifier les deux profils séparément : parcours actuel, 30 expressions, leçons acquises, une réponse correcte, une erreur écrite, une révision et un dialogue. Vérifier le retour au bon profil et la conservation des données après fermeture.
4. Saisir une réponse au clavier espagnol avec accent et ñ ; vérifier que le clavier ne masque pas les commandes et que l'affichage ne zoome pas involontairement. Vérifier VoiceOver et agrandissement du texte, focus et réduction des animations.
5. Écouter une phrase et une conjugaison, refuser une voix distante si souhaité, tester la transcription de secours ; aucune utilisation du micro. Vérifier hors ligne après chargement complet. Ne jamais transmettre de sauvegarde privée au dépôt.
6. Signaler les défauts visuels et de manipulation avant validation définitive. Les essais Chromium sont une simulation et ne valident pas Safari iOS, les safe areas physiques, l'installation, la voix ni le service worker réel.

## Conditions
V3.4.7 : CI verte, 167 tests Node et suites Chromium historiques réussis ; 23 tests pédagogiques locaux réexécutés. La validation linguistique native et les essais physiques ne sont pas déclarés terminés. V3.5 reste sur dev/v32 jusqu'à CI intégrée et accord sur l'apparence. Aucun coût, Qwen ou Today/RaveMap. Aucun nouveau contenu, moteur, modèle de progression ou champ de sauvegarde.

## Lot V3.5.1 — parcours illustré
Huit portraits vectoriels originaux du bébé au senior, avec proportions, vêtements, couleurs et accessoires adaptés aux étapes. Huit variations d'un décor de village méditerranéen (ballon, cerf-volant, vélo, maison, sac, marché, olivier, banc). Aucun média externe. La ligne de parcours et le compteur utilisent P30.next et les boutons historiques ; les étapes verrouillées restent verrouillées, pas de nouveau déblocage, aucune donnée sauvegardée. Animation d'arrivée de 420 ms désactivée lorsque la réduction de mouvement est demandée. Portraits et décors vectoriels stylisés, non 3D. Ne pas confondre le test de composants avec un essai Safari ou sur téléphone physique.

## Lot V3.5.2 — exercices et commerces
Présentation uniquement : six pictogrammes SVG originaux avec libellés historiques conservés, illustration d'exercice neutre (elle ne révèle aucune réponse), cartes de correction et réussite avec animation courte de 260 ms et texte existant, respect de la réduction de mouvement. Décors vectoriels spécifiques au café, marché, boulangerie et gare du parcours Mon monde : auvent, fenêtre, comptoir et objets différenciés. Les groupes SVG interactifs data-spot d'origine, leurs coordonnées, leurs noms et leur ordre sont conservés dans le DOM ; aucun changement de score ni de déblocage. Les autres ateliers et décors n'ont pas encore été redessinés ; pas de rendu 3D ni de nouvelles ressources externes. Le thème s'applique seulement aux écrans modernes. Captures Chromium de composants à 390 px, non Safari/iPhone réel. Prochain lot : scènes plus immersives et personnages commerçants, ergonomie de toutes les modalités, validation physique.

## V3.5.3
Bulles Juntos et indication de la personne qui répond, choix lisibles, corrections et progression, aucun changement de l'identité des deux profils. Captures Chromium de composants seulement ; validation iPhone encore requise.
