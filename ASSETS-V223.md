# V2.2.3 — Personnage importé (intégration partielle)

Source : Kenney Mini Characters 1.0, https://kenney.nl/assets/mini-characters ; licence CC0 1.0, https://creativecommons.org/publicdomain/zero/1.0/. Le fichier original LICENSE.txt du pack (blob `a2d070723f49ba797739829bd4ad3289468a1238`) indique explicitement que l’usage personnel, éducatif et commercial est autorisé. Acquisition via le miroir GitHub `Mcamento8/omnimod-3d-library`, `models/kenney/mini-characters/`.

- `character-female-c.obj` : blob `3ad0c8e52a3124272938a5ad32c588cd845c8541`, 732 triangles à l’origine. Seul `head-mesh` est intégré, 194 sommets quantifiés sur 8 bits par axe et 312 triangles.
- `Textures/colormap.png` : blob `166a545e0e6fda582acc5b6475643acba1288bd7`. PNG indexé décodé lors de la conversion ; échantillonnage du centroïde UV des faces, regroupement en trois familles de couleurs puis recoloration originale. La texture PNG n’est pas embarquée, les UV originaux ne sont pas conservés. Le résultat est une adaptation colorée, pas un rendu texturé complet.
- `character-female-c.mtl` : blob `8b82a3d74ecc153b64ab8753e8c0cf6fc86c3c0a`.

Le modèle de tête est orienté vers la caméra initiale, ajusté au corps existant, avec mouvement de tête commun à ses trois maillages. Le corps, les bras et les jambes restent procéduraux ; aucun rig/squelette importé. Le modèle masculin du pack a été étudié mais pas intégré. Les quatre accessoires V2.2.2 restent inchangés. Aucun accès réseau au runtime. Aucun nouvel environnement.
