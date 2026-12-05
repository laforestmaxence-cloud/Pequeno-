# V2.2 — Choix techniques, licences et limites

Le retour utilisateur sur iPhone V2.1.1 (graphisme insatisfaisant, sélection tactile défaillante, zoom insuffisant) prime sur les compteurs techniques. La refonte demeure expérimentale jusqu'à sa validation par l'utilisateur sur Safari. Ne pas créer de pièce supplémentaire.

## Bibliothèques et ressources étudiées le 5 décembre 2026

- Three.js, MIT : https://threejs.org/license/ ; Raycaster https://threejs.org/docs/pages/Raycaster ; OrbitControls https://threejs.org/docs/pages/OrbitControls. Candidat pour un futur moteur de scène modulaire : glTF, animations, matériaux, caméras, picking par maillages. Conserver l'avis de copyright et la licence dans la distribution. Vérifier la compatibilité Safari/WebGL de la version retenue.
- Babylon.js, Apache 2.0 : https://github.com/BabylonJS/Babylon.js/blob/master/license.md ; https://doc.babylonjs.com/ . Alternative moteur complet ; conserver les avis/licences applicables. Comparer les coûts en taille, chargement, mémoire et GPU sur l'appareil réel avant choix définitif.
- Kenney Furniture Kit, CC0 : https://kenney.nl/assets/furniture-kit .
- Quaternius Furniture Pack et Ultimate House Interior Pack, CC0 sur leurs fiches : https://quaternius.com/packs/furniture.html et https://quaternius.com/packs/ultimatehomeinterior.html . Ne pas supposer que tous les packs du site sont CC0 ni que les variantes premium sont gratuites.
- Poly Haven, modèles/textures/HDRI CC0 : https://polyhaven.com/license . Sélectionner des assets adaptés au style, réduire les textures pour mobile, conserver provenance, fichier de licence et empreintes. Conditions des API distinctes de la licence des fichiers.

Aucun de ces fichiers externes n'a été importé : npm/registry échoue sur DNS et l'accès au fichier JS CDN/raw via les outils disponibles n'a pas abouti. Aucun CDN d'exécution ou service payant ajouté. V2.2 conserve donc le moteur WebGL actuel avec une refonte du picking, du cadrage et de l'interaction. Les ressources actuellement affichées restent procédurales originales. Ni la migration Three.js/Babylon, ni des modèles glTF professionnels, ni un rig squelettique complet n'ont été livrés.

## Critères d'acceptation utilisateur

1. Vérifier le texte V2.2, l'affichage du canvas et le fonctionnement réel des gestes sur Safari iPhone. Les tests de doubles ne suffisent pas.
2. Toucher la peluche, le lit, la porte, la fenêtre, la commode, le coffre et les autres objets nommés. La fiche doit présenter le terme espagnol correct ; l'objet doit être mis en évidence et cadré de près. Fermer la fiche puis revenir à la vue générale.
3. Pincer et glisser sur le canvas sans déclencher de fiche accidentelle ; sélectionner un objet après zoom. Vérifier l'absence de traversée ou d'occlusion gênante, la lisibilité et la réactivité. Les collisions de caméra ne sont pas un système complet dans cette version.
4. Effectuer six validations principales et vérifier le verrou du salon, puis changer de profil. Les neuf objets optionnels ne modifient pas les validations ni les XP. Le schéma de sauvegarde 7 et les clés de stockage restent inchangés.
5. Recueillir le retour artistique : qualité de la chambre et des personnages encore insuffisante pour un jeu premium. Ne pas déclarer la refonte achevée avant le test.

## Publication

Dépôt public indépendant `laforestmaxence-cloud/Pequeno-`. Branche de développement dédiée, publication statique sur `gh-pages` uniquement après tests, conserver la référence V2.1.1 `bd8f21aef02a55f5992b414e6719eeb863a752b3`. Ne publier aucune sauvegarde personnelle. Le service worker met à jour son cache sans forcer le remplacement d'une session ouverte : fermer les onglets et la PWA puis rouvrir le site pour adopter la nouvelle version. Ne jamais demander d'effacer les données du site sans export.
