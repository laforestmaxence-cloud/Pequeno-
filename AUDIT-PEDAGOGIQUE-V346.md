# Audit pédagogique V3.4.6 — périmètre et préparation visuelle

## Contrôle du catalogue
480 expressions principales, 16 leçons de 30, 160 contextes bilingues. Vérification automatisée du catalogue distant : aucun champ vide ou mal formé, aucun doublon espagnol normalisé (NFC, casse, espaces, ponctuation), aucune traduction française normalisée dupliquée dans une leçon. Les IDs sont conservés. Ce contrôle structurel ne constitue pas une validation linguistique exhaustive par un locuteur natif. Les groupes d'ambiguïté sont des exclusions conservatrices de distracteurs, et non une affirmation que les expressions sont synonymes dans tous les contextes.

## Améliorations
- Salutations, prix, reformulations, connecteurs et demandes proches : douze groupes d'exclusion conservatrice ; intersection des variantes connues dans les deux sens.
- Variantes supplémentaires explicites, accents et négation préservés.
- Révision : erreur récente (streak zéro) => QCM ; carte ancienne consolidée dans les deux sens, streak >= 3, ID < 192 => écoute ou écrit. Les autres modalités et l'alternance restent intactes. Aucune nouvelle donnée personnelle.
- Dialogue : récapitulatif bilingue du chemin choisi et écoute des réponses ; pas de dialogue génératif.
- Imparfait : 90 cartes sur 15 verbes, dont ser, ir et ver ; indices français, pas de traduction intégrale de toutes les phrases. Correction d'accord pluriel de ser dans les deux temps précédents.
- À vérifier manuellement : nuances contextuelles, registre, traduction française naturelle, distracteurs sémantiques non répertoriés, comportement réel de la synthèse vocale.

## Refonte graphique : préparation uniquement
Après validation pédagogique et essais physiques iPhone, inventorier les écrans existants : accueil/parcours, découverte, QCM, écrit, écoute, tuiles, dialogues, conjugaison, dictionnaire, profil et révision. Préparer un système de composants cohérents (contraste, typographie, boutons accessibles, barre de progression, cartes, états d'erreur et de réussite), une navigation mobile à une main et des illustrations originales. Ne pas modifier le CSS ni les illustrations avant validation. Maintenir les contrôles historiques et vérifier les interactions à 375–390 px, zoom, clavier et VoiceOver. Aucun achat ni ressource payante.
