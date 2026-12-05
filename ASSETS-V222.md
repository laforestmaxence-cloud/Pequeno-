# V2.2.2 — Inventaire des modèles 3D et licences

Les quatre modèles ci-dessous sont de Kenney (Furniture Kit 2.0), distribués sous CC0 1.0, compatible avec un usage commercial. Site original : https://kenney.nl/assets/furniture-kit ; licence : https://creativecommons.org/publicdomain/zero/1.0/ . Le fichier `LICENSE.txt` d'origine a été consulté via le miroir (blob `bfaa27be60406f4573dd7547e76b25a9c4f07e00`) : il identifie Kenney, Furniture Kit (2.0), CC0 et autorise explicitement les projets personnels, éducatifs et commerciaux.

Les OBJ ont été lus via le connecteur GitHub depuis le miroir `Mcamento8/omnimod-3d-library`, dossier `models/kenney/furniture-kit/`. Les empreintes de blob de la source sont conservées ci-dessous. Le moteur embarque une adaptation de leur géométrie : positions quantifiées 16 bits, indices de triangles, séparation par groupes de matériaux, élimination des doublons de faces et des triangles dégénérés, reconstruction de normales plates, rotation de 180° autour de Y, proportions adaptées à la scène et couleurs originales du projet. Les textures et matériaux OBJ d'origine ne sont pas redistribués. Aucun accès réseau à ces ressources pendant le jeu.

| Modèle source | SHA du blob OBJ | Triangles dessinés | Usage |
|---|---|---:|---|
| `cabinetBedDrawer.obj` | `783061069b00be55af212a6e487a011e7f2a2ef5` | 180 | la cómoda |
| `lampRoundTable.obj` | `ed073ce2d17a37b8e3bf7ef16fd7eb2af81628fc` | 76 | la lámpara |
| `books.obj` | `f18d7504caa12f5fd62a0eeca6e6ee8e4b9fc994` | 62 | los libros |
| `plantSmall1.obj` | `69dd864ddc981af81ee83e2c723c81d9c07caf52` | 102 | la planta |

Le modèle `bear.obj` (blob `1b0d3dbd855907ada57f1abbe1273b3b8db83c9a`) a été testé mais rejeté après inspection : tête montée sur support, inadaptée à une peluche. L'ancien jouet procédural est conservé. Aucun modèle de personnage avec rig ni bibliothèque 3D externe n'a été importé. Le style reste low-poly et les personnages procéduraux.

Autres candidats à étudier, sans import dans ce lot : Quaternius Ultimate House Interior Pack (https://quaternius.com/packs/ultimatehomeinterior.html, CC0) ; Poly Haven (https://polyhaven.com/license, CC0). Vérifier la licence de chaque ressource avant usage.
