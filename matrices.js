// Matrice identité : elle ne modifie pas les coordonnées du point.
function identite() {
    return [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
}

// Modification de la coordonnée x par un facteur k.
function echelleHorizontale(k) {
    return [[k, 0, 0], [0, 1, 0], [0, 0, 1]];
}

// Modification de la coordonnée y par un facteur k.
function echelleVerticale(k) {
    return [[1, 0, 0], [0, k, 0], [0, 0, 1]];
}

// Translation en utilisant les coordonnées homogènes.
function translation(a, b) {
    return [[1, 0, a], [0, 1, b], [0, 0, 1]];
}

// Inversion de la coordonnée y.
function symetrieX() {
    return [[1, 0, 0], [0, -1, 0], [0, 0, 1]];
}

// Inversion de la coordonnée x.
function symetrieY() {
    return [[-1, 0, 0], [0, 1, 0], [0, 0, 1]];
}

// Rotations autour de l'origine dans le sens antihoraire.
function rotation90() {
    return [[0, -1, 0], [1, 0, 0], [0, 0, 1]];
}

function rotation180() {
    return [[-1, 0, 0], [0, -1, 0], [0, 0, 1]];
}

function rotation270() {
    return [[0, 1, 0], [-1, 0, 0], [0, 0, 1]];
}

// Multiplication des deux coordonnées par un facteur k.
function homothetie(k) {
    return [[k, 0, 0], [0, k, 0], [0, 0, 1]];
}

// Multiplication de deux matrices 3 x 3 pour composer les transformations.
function multiplierMatrices(A, B) {
    let resultat = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];

    // Calcul ligne par colonne.
    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            for (let k = 0; k < 3; k++) {
                resultat[i][j] += A[i][k] * B[k][j];
            }
        }
    }

    return resultat;
}

// Multiplication d'une matrice par un vecteur-colonne.
function multiplierMatriceVecteur(M, P) {
    let resultat = [0, 0, 0];

    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            resultat[i] += M[i][j] * P[j];
        }
    }

    return resultat;
}