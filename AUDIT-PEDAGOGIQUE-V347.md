# Audit linguistique V3.4.7

Périmètre : lecture des 480 expressions du parcours principal et des 160 contextes bilingues. Relecture de cohérence et corrections ciblées, sans expertise externe certifiée. Les 10 modifications de formulation sont documentées dans le diff v30.js ; les identifiants des expressions, leurs sens et les champs sauvegardés sont conservés. Exemples : Más = Plus (davantage) ; Voy contigo = Je t’accompagne ; Porque sí = Parce que c’est comme ça ; les demandes au café utilisent des formulations françaises naturelles ; ¿Cómo podemos ponernos en contacto? est une formulation idiomatique de contact. Les doublons normalisés sont contrôlés par les tests existants. La validation exhaustive par un locuteur natif et la vérification physique de la voix demeurent nécessaires.

Conjugaisons : les 270 cartes passé simple/futur/imparfait disposent désormais de phrases complètes en français (passé composé français usuel pour le pretérito indefinido), en complément des 90 traductions du présent déjà disponibles. Accord au pluriel pour aller/venir et adjectifs, élision, possessifs, verbes réfléchis ; sujets masculins ou groupes mixtes comme dans les exemples espagnols. L'exercice conserve les indices d'origine, la traduction complète apparaît à la découverte et après réponse.

Conversations : six commerces, cinq tours au lieu de trois, deux nouveaux échanges par commerce. Les 18 anciens IDs restent valides ; les 12 nouveaux utilisent d:0–5:3–4. Situations guidées, pas de conversation libre générative.

Écrit : dix variantes explicites supplémentaires. Respect des accents, du ñ et des virgules initiales qui distinguent une négation d'une réponse autonome. Diagnostics pour accents, ñ, ordre, mot absent ou supplémentaire. Une variante correcte non répertoriée peut encore être refusée : les diagnostics comparent au modèle et ne certifient pas la grammaire générale.

Consolidation : compteur des expressions accessibles acquises dans un sens ou les deux, sans modifier la progression ni le seuil historique.

Transition V3.5 : reprendre AUDIT-PEDAGOGIQUE-V346.md ; avant la refonte, valider la CI V3.4.7, essayer le parcours débutant sur iPhone, vérifier le clavier, les corrections écrites, les cartes dues et la voix. Priorité graphique suivante : identité visuelle cohérente, navigation mobile à une main, boutons et états interactifs accessibles. Pas de modification de CSS dans V3.4.7.
