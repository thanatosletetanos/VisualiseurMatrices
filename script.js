const canvas = document.getElementById("repere");
const ctx = canvas.getContext("2d");
const choix = document.getElementById("transformation");
const erreur = document.getElementById("erreur");

let pointsOriginaux = [];
let pointsTransformes = [];
let matriceComposee = identite();
let historique = [];

function lirePoints() {
    const texte = document.getElementById("points").value.trim();
    const lignes = texte.split(/\r?\n/);
    let points = [];

    for (let ligne of lignes) {
        ligne = ligne.trim();

        if (ligne === "") {
            continue;
        }

        const valeurs = ligne.split(/\s+/);

        if (valeurs.length !== 2) {
            throw new Error("Chaque ligne doit contenir exactement deux coordonnées.");
        }

        const x = Number(valeurs[0]);
        const y = Number(valeurs[1]);

        if (!Number.isFinite(x) || !Number.isFinite(y)) {
            throw new Error("Les coordonnées doivent être des nombres valides.");
        }
        // Représentation du point en coordonnées homogènes (x, y, 1).
        points.push([x, y, 1]);
    }

    if (points.length < 3) {
        throw new Error("Il faut au minimum trois points.");
    }

    return points;
}

function creerPolygone() {
    erreur.textContent = "";

    try {
        pointsOriginaux = lirePoints();
        reinitialiser();
    } catch (e) {
        erreur.textContent = e.message;
    }
}

function lireNombre(id) {
    const valeur = document.getElementById(id).value;
    const nombre = Number(valeur);

    if (valeur === "" || !Number.isFinite(nombre)) {
        throw new Error("Veuillez saisir un paramètre numérique valide.");
    }

    return nombre;
}

function afficherParametres() {
    const type = choix.value;
    document.getElementById("parametreK").hidden =
        type !== "echelleX" && type !== "echelleY" && type !== "homothetie";
    document.getElementById("parametresTranslation").hidden =
        type !== "translation";
}

function obtenirTransformation() {
    switch (choix.value) {
        case "echelleX": {
            const k = lireNombre("k");
            return [echelleHorizontale(k), "Échelle horizontale : k = " + k];
        }
        case "echelleY": {
            const k = lireNombre("k");
            return [echelleVerticale(k), "Échelle verticale : k = " + k];
        }
        case "translation": {
            const a = lireNombre("a");
            const b = lireNombre("b");
            return [translation(a, b), "Translation : (" + a + ", " + b + ")"];
        }
        case "symetrieX":
            return [symetrieX(), "Symétrie par rapport à X"];
        case "symetrieY":
            return [symetrieY(), "Symétrie par rapport à Y"];
        case "rotation90":
            return [rotation90(), "Rotation de 90°"];
        case "rotation180":
            return [rotation180(), "Rotation de 180°"];
        case "rotation270":
            return [rotation270(), "Rotation de 270°"];
        case "homothetie": {
            const k = lireNombre("k");
            return [homothetie(k), "Homothétie : k = " + k];
        }
    }
}

function appliquerTransformation() {
    erreur.textContent = "";
        // La nouvelle matrice est multipliée à gauche pour respecter
        // l'ordre d'application des transformations.
    try {
        const transformation = obtenirTransformation();
        const nouvelleMatrice = multiplierMatrices(transformation[0], matriceComposee);
        let nouveauxPoints = [];
        // Application de la matrice composée à chaque point original.
        for (let point of pointsOriginaux) {
            const resultat = multiplierMatriceVecteur(nouvelleMatrice, point);

            if (!resultat.every(Number.isFinite)) {
                throw new Error("Les valeurs obtenues sont trop grandes.");
            }

            nouveauxPoints.push(resultat);
        }

        matriceComposee = nouvelleMatrice;
        pointsTransformes = nouveauxPoints;
        historique.push(transformation[1]);
        actualiser();
    } catch (e) {
        erreur.textContent = e.message;
    }
}

function reinitialiser() {
    matriceComposee = identite();
    pointsTransformes = pointsOriginaux.map(point => point.slice());
    historique = [];
    erreur.textContent = "";
    actualiser();
}

function formater(nombre) {
    return Number(nombre.toPrecision(8)).toString();
}

function dessinerPolygone(points, couleur, echelle) {
    if (points.length === 0) {
        return;
    }

    const centreX = canvas.width / 2;
    const centreY = canvas.height / 2;

    ctx.beginPath();

    for (let i = 0; i < points.length; i++) {
        const x = centreX + points[i][0] * echelle;
        const y = centreY - points[i][1] * echelle; // Inversion de l'axe Y pour respecter le repère cartésien.

        if (i === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    }

    ctx.closePath();
    ctx.strokeStyle = couleur;
    ctx.lineWidth = 2.5;
    ctx.stroke();

    for (let point of points) {
        const x = centreX + point[0] * echelle;
        const y = centreY - point[1] * echelle;

        ctx.beginPath();
        ctx.arc(x, y, 3.5, 0, 2 * Math.PI);
        ctx.fillStyle = couleur;
        ctx.fill();
    }
}

function dessinerRepere() {
    const centreX = canvas.width / 2;
    const centreY = canvas.height / 2;
    let maxX = 5;
    let maxY = 5;

    for (let point of pointsOriginaux.concat(pointsTransformes)) {
        maxX = Math.max(maxX, Math.abs(point[0]));
        maxY = Math.max(maxY, Math.abs(point[1]));
    }
    // Adaptation de l'échelle pour garder les deux polygones visibles.
    const echelle = Math.min((centreX - 35) / maxX, (centreY - 35) / maxY);
    const pas = Math.max(1, Math.ceil(45 / echelle));
    const espacement = pas * echelle;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.font = "12px Arial";
    ctx.lineWidth = 1;

    for (let i = -Math.floor(centreX / espacement);
         i <= Math.floor(centreX / espacement); i++) {
        const x = centreX + i * espacement;

        ctx.strokeStyle = "#e0e5eb";
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();

        if (i !== 0) {
            ctx.fillStyle = "#46566a";
            ctx.fillText(formater(i * pas), x + 3, centreY + 15);
        }
    }

    for (let i = -Math.floor(centreY / espacement);
         i <= Math.floor(centreY / espacement); i++) {
        const y = centreY - i * espacement;

        ctx.strokeStyle = "#e0e5eb";
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();

        if (i !== 0) {
            ctx.fillStyle = "#46566a";
            ctx.fillText(formater(i * pas), centreX + 5, y - 4);
        }
    }

    ctx.strokeStyle = "#233044";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, centreY);
    ctx.lineTo(canvas.width, centreY);
    ctx.moveTo(centreX, 0);
    ctx.lineTo(centreX, canvas.height);
    ctx.stroke();

    ctx.fillStyle = "#233044";
    ctx.fillText("0", centreX + 5, centreY + 15);
    ctx.fillText("x", canvas.width - 14, centreY - 7);
    ctx.fillText("y", centreX + 7, 14);

    dessinerPolygone(pointsTransformes, "#c65a14", echelle);
    dessinerPolygone(pointsOriginaux, "#2563eb", echelle);
}

function actualiser() {
    dessinerRepere();

    const coordonnees = pointsTransformes.map(
        point => "(" + formater(point[0]) + ", " + formater(point[1]) + ")"
    );
    document.getElementById("coordonneesResultat").textContent = coordonnees.join("   ");

    document.getElementById("matrice").textContent = matriceComposee
        .map(ligne => "[ " + ligne.map(formater).join("   ") + " ]")
        .join("\n");

    const liste = document.getElementById("historique");
    liste.textContent = "";

    for (let transformation of historique) {
        const element = document.createElement("li");
        element.textContent = transformation;
        liste.appendChild(element);
    }

    document.getElementById("historiqueVide").hidden = historique.length !== 0;
}

document.getElementById("creer").addEventListener("click", creerPolygone);
document.getElementById("appliquer").addEventListener("click", appliquerTransformation);
document.getElementById("reinitialiser").addEventListener("click", reinitialiser);
choix.addEventListener("change", afficherParametres);

afficherParametres();
creerPolygone();
