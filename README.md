# Visualiseur de transformations matricielles en 2D

Ce projet permet de représenter un polygone dans un repère cartésien et de visualiser l'effet de transformations matricielles.

## Utilisation

1. Ouvrir `index.html` dans un navigateur (ou utiliser Live Server dans Visual Studio Code).
2. Saisir au moins trois points, un par ligne, sous la forme `x y`.
3. Cliquer sur « Créer le polygone ».
4. Choisir une transformation et renseigner ses paramètres si nécessaire.
5. Cliquer sur « Appliquer ». Les transformations peuvent être enchaînées.
6. Cliquer sur « Réinitialiser » pour revenir au polygone original et vider l'historique.

Le polygone original est bleu et le polygone transformé est orange. Le repère adapte son échelle pour conserver les deux polygones visibles.

## Transformations disponibles

| Transformation | Résultat pour un point (x, y) |
| --- | --- |
| Échelle horizontale | (kx, y) |
| Échelle verticale | (x, ky) |
| Translation | (x + a, y + b) |
| Symétrie par rapport à X | (x, -y) |
| Symétrie par rapport à Y | (-x, y) |
| Rotation 90° | (-y, x) |
| Rotation 180° | (-x, -y) |
| Rotation 270° | (y, -x) |
| Homothétie | (kx, ky) |

Les rotations sont réalisées dans le sens antihoraire, autour de l'origine.

## Calcul matriciel

Chaque point (x, y) est représenté comme un vecteur-colonne homogène (x, y, 1). Toutes les transformations sont représentées par des matrices 3 × 3, y compris les transformations qui peuvent normalement être représentées par des matrices 2 × 2.

La fonction `multiplierMatriceVecteur` calcule le nouveau point par multiplication de la matrice de transformation et du vecteur. La fonction `multiplierMatrices` effectue le produit de deux matrices, ligne par colonne.

La matrice composée est initialisée à la matrice identité. Lorsqu'une nouvelle transformation T est appliquée, la matrice composée M devient T × M. Cet ordre est important : pour appliquer T1 puis T2, on calcule T2 × T1.

Les points transformés sont recalculés à partir des points originaux avec la matrice composée. Canvas affiche ensuite les points dans le repère, avec l'axe vertical inversé pour respecter les coordonnées cartésiennes.

## Exemples de démonstration

### 1. Triangle et trois transformations

Points de départ : (1, 1), (3, 1), (2, 3).

- Appliquer une rotation de 90°.
- Appliquer une translation de paramètres a = 3 et b = -2.
- Appliquer une homothétie de rapport 2.

Résultat attendu : (4, -2), (4, 2), (0, 0).

### 2. Quadrilatère et composition de deux transformations

Points de départ : (0, 0), (2, 0), (2, 1), (0, 1).

- Appliquer une échelle horizontale de facteur 2.
- Appliquer une symétrie par rapport à X.

Résultat attendu : (0, 0), (4, 0), (4, -1), (0, -1).

### 3. Translation combinée avec une rotation

Points de départ : (1, 1), (3, 1), (2, 3).

- Appliquer une translation de paramètres a = 3, b = -2.
- Appliquer une rotation de 90°.

Résultat attendu : (1, 4), (1, 6), (-1, 5).

En inversant l'ordre, les résultats deviennent (2, -1), (2, 1), (0, 0). L'ordre des transformations modifie donc le résultat.

## Organisation

- `index.html` : interface.
- `style.css` : mise en forme.
- `matrices.js` : matrices de transformation et calculs mathématiques.
- `script.js` : saisie des points, interactions, historique et affichage.
- `README.md` : documentation.

Le projet utilise uniquement HTML, CSS, JavaScript et Canvas. Aucune bibliothèque externe n'est nécessaire.
