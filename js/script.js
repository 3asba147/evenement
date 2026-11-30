const boutonTheme = document.getElementById("btn-theme");
const boutonMenu = document.getElementById("btn-menu");
const menuPrincipal = document.getElementById("menu-principal");

function changerTheme() {
    document.body.classList.toggle("sombre");
}

function basculerMenu() {
    const estOuvert = menuPrincipal.classList.toggle("ouvert");
    boutonMenu.setAttribute("aria-expanded", estOuvert);
}


const DOSSIER_IMAGES = "../images/";

const evenements = [
    { titre: "Hackathon ISET Code Night", categorie: "Technologie", date: "Sam. 21 nov. 2026, 09h00", lieu: "Salle B12", prix: 5, places: 12, image: "hackathon.svg" },
    { titre: "Conférence Intelligence Artificielle", categorie: "Technologie", date: "Lun. 16 nov. 2026, 14h00", lieu: "Amphi A", prix: 0, places: 40, image: "ia.svg" },
    { titre: "Atelier Robotique Arduino", categorie: "Technologie", date: "Mar. 24 nov. 2026, 10h00", lieu: "Labo électronique", prix: 8, places: 3, image: "robotique.svg" },
    { titre: "Soirée Théâtre et Musique", categorie: "Culture", date: "Jeu. 19 nov. 2026, 18h00", lieu: "Salle polyvalente", prix: 10, places: 25, image: "theatre.svg" },
    { titre: "Ciné-club : nuit du court-métrage", categorie: "Culture", date: "Ven. 20 nov. 2026, 20h00", lieu: "Amphi B", prix: 3, places: 0, image: "cinema.svg" },
    { titre: "Tournoi de Futsal inter-clubs", categorie: "Sport", date: "Mer. 25 nov. 2026, 15h00", lieu: "Terrain couvert", prix: 4, places: 16, image: "futsal.svg" },
    { titre: "Course du Campus 5 km", categorie: "Sport", date: "Dim. 22 nov. 2026, 08h00", lieu: "Parcours du campus", prix: 0, places: 60, image: "course.svg" },
    { titre: "Forum Stages et Emploi", categorie: "Carrière", date: "Jeu. 26 nov. 2026, 09h00", lieu: "Hall central", prix: 0, places: 80, image: "forum.svg" },
    { titre: "Atelier CV et Entretien", categorie: "Carrière", date: "Mer. 18 nov. 2026, 15h00", lieu: "Salle C3", prix: 2.5, places: 2, image: "cv.svg" }
];

const catalogue = document.getElementById("catalogue");
const champRecherche = document.getElementById("recherche");
const zoneFiltres = document.getElementById("filtres");
const compteur = document.getElementById("compteur");

let texteRecherche = "";
let categorieActive = "Tous";

function creerElement(balise, classe, texte) {
    const element = document.createElement(balise);
    element.classList.add(classe);
    element.textContent = texte;
    return element;
}

function creerCarte(evenement, indice) {
    const carte = document.createElement("article");
    carte.classList.add("carte");

    const badge = creerElement("span", "badge-complet", "Complet");

    const image = document.createElement("img");
    image.setAttribute("src", DOSSIER_IMAGES + evenement.image);
    image.setAttribute("alt", "Illustration de l'événement : " + evenement.titre);
    image.setAttribute("width", "600");
    image.setAttribute("height", "360");

    const textePrix = evenement.prix === 0 ? "Gratuit" : evenement.prix.toFixed(2) + " DT";

    const corps = document.createElement("div");
    
    corps.classList.add("carte-corps");
    corps.appendChild(creerElement("p", "carte-categorie", evenement.categorie));
    corps.appendChild(creerElement("h3", "carte-titre", evenement.titre));
    corps.appendChild(creerElement("p", "carte-infos", evenement.date + " · " + evenement.lieu));
    corps.appendChild(creerElement("p", "carte-prix", textePrix));
    corps.appendChild(creerElement("p", "carte-places", "Places restantes : " + evenement.places));

    const bouton = creerElement("button", "btn", "Réserver");
    bouton.classList.add("btn-reserver");
    bouton.setAttribute("type", "button");
    bouton.setAttribute("data-indice", indice);

    const pied = document.createElement("div");
    pied.classList.add("carte-pied");
    pied.appendChild(bouton);

    carte.appendChild(badge);
    carte.appendChild(image);
    carte.appendChild(corps);
    carte.appendChild(pied);

    if (evenement.places === 0) {
        carte.classList.add("complet");
        bouton.setAttribute("disabled", "");
    }

    return carte;
}

function afficherCatalogue() {
    evenements.forEach(function (evenement, indice) {
        catalogue.appendChild(creerCarte(evenement, indice));
    });
}

function appliquerFiltres() {
    const cartes = catalogue.querySelectorAll(".carte");
    let nombreVisibles = 0;

    cartes.forEach(function (carte, indice) {
        const evenement = evenements[indice];
        const correspondTexte = evenement.titre.toLowerCase().includes(texteRecherche);
        const correspondCategorie = categorieActive === "Tous" || evenement.categorie === categorieActive;
        const estVisible = correspondTexte && correspondCategorie;

        carte.classList.toggle("cachee", !estVisible);
        if (estVisible) {
            nombreVisibles++;
        }
    });

    if (nombreVisibles === 0) {
        compteur.textContent = "Aucun événement trouvé";
    } else {
        compteur.textContent = "Événements affichés : " + nombreVisibles;
    }
}

function choisirCategorie(event) {
    const bouton = event.target.closest(".btn-filtre");
    if (bouton === null) {
        return;
    }

    categorieActive = bouton.getAttribute("data-categorie");

    const boutons = zoneFiltres.querySelectorAll(".btn-filtre");
    for (const autreBouton of boutons) {
        autreBouton.classList.toggle("actif", autreBouton === bouton);
    }

    appliquerFiltres();
}


const MAX_BILLETS = 4;

const reservations = [];

const listeReservations = document.getElementById("liste-reservations");
const messageReservation = document.getElementById("message-reservation");
const zoneTotalPrix = document.getElementById("total-prix");
const zoneTotalBillets = document.getElementById("total-billets");
const boutonImprimer = document.getElementById("btn-imprimer");

function afficherMessage(zone, texte, type) {
    zone.textContent = texte;
    zone.classList.remove("cachee", "succes", "erreur");
    zone.classList.add(type);
}

function cacherMessage(zone) {
    zone.textContent = "";
    zone.classList.add("cachee");
}

function chercherParTitre(tab, titre) {
    for (let i = 0; i < tab.length; i++) {
        if (tab[i].titre === titre) {
            return i;
        }
    }
    return -1;
}

function mettreAJourCarte(indice) {
    const evenement = evenements[indice];
    const carte = catalogue.children[indice];
    const bouton = carte.querySelector(".btn-reserver");

    carte.querySelector(".carte-places").textContent = "Places restantes : " + evenement.places;

    if (evenement.places === 0) {
        carte.classList.add("complet");
        bouton.setAttribute("disabled", "");
    } else {
        carte.classList.remove("complet");
        bouton.removeAttribute("disabled");
    }
}

function reserver(indice) {
    const evenement = evenements[indice];
    const position = chercherParTitre(reservations, evenement.titre);

    if (evenement.places === 0) {
        afficherMessage(messageReservation, "Désolé, « " + evenement.titre + " » est complet.", "erreur");
        return;
    }

    if (position !== -1 && reservations[position].quantite >= MAX_BILLETS) {
        afficherMessage(messageReservation, "Maximum " + MAX_BILLETS + " billets pour « " + evenement.titre + " ».", "erreur");
        return;
    }

    evenement.places--;

    if (position === -1) {
        reservations.push({ titre: evenement.titre, prix: evenement.prix, quantite: 1 });
    } else {
        reservations[position].quantite++;
    }

    mettreAJourCarte(indice);
    afficherReservations();
    afficherMessage(messageReservation, "Billet réservé pour « " + evenement.titre + " ».", "succes");
}

function calculerTotal(tab) {
    let total = 0;
    for (const reservation of tab) {
        total += reservation.prix * reservation.quantite;
    }
    return total;
}

function compterBillets(tab) {
    let nombre = 0;
    for (const reservation of tab) {
        nombre += reservation.quantite;
    }
    return nombre;
}

function afficherReservations() {
    listeReservations.textContent = "";

    if (reservations.length === 0) {
        const ligneVide = document.createElement("li");
        ligneVide.textContent = "Aucune réservation pour le moment";
        listeReservations.appendChild(ligneVide);
    }

    reservations.forEach(function (reservation, indice) {
        const sousTotal = reservation.prix * reservation.quantite;

        const ligne = document.createElement("li");
        const texte = document.createElement("span");
        texte.textContent = `${reservation.titre} × ${reservation.quantite} — ${sousTotal.toFixed(2)} DT`;

        const boutonAnnuler = creerElement("button", "btn-annuler", "Annuler");
        boutonAnnuler.setAttribute("type", "button");
        boutonAnnuler.setAttribute("data-indice", indice);

        ligne.appendChild(texte);
        ligne.appendChild(boutonAnnuler);
        listeReservations.appendChild(ligne);
    });

    zoneTotalPrix.textContent = calculerTotal(reservations).toFixed(2);
    zoneTotalBillets.textContent = compterBillets(reservations);
}

function annulerReservation(indice) {
    const reservation = reservations[indice];
    const indiceEvenement = chercherParTitre(evenements, reservation.titre);

    evenements[indiceEvenement].places += reservation.quantite;
    reservations.splice(indice, 1);

    mettreAJourCarte(indiceEvenement);
    afficherReservations();
}

function viderReservations() {
    if (reservations.length === 0) {
        return;
    }
    while (reservations.length > 0) {
        annulerReservation(0);
    }
    afficherMessage(messageReservation, "Liste vidée : toutes les places ont été rendues.", "succes");
}

function gererClicCatalogue(event) {
    const bouton = event.target.closest(".btn-reserver");
    if (bouton === null) {
        return;
    }
    reserver(Number(bouton.getAttribute("data-indice")));
}

function gererClicReservations(event) {
    const bouton = event.target.closest(".btn-annuler");
    if (bouton === null) {
        return;
    }
    const indice = Number(bouton.getAttribute("data-indice"));
    const titre = reservations[indice].titre;

    annulerReservation(indice);
    afficherMessage(messageReservation, "Réservation annulée pour « " + titre + " ».", "succes");
}


const NOMBRE_QUESTIONS = 4;

const formulaireQuiz = document.getElementById("form-quiz");
const resultatQuiz = document.getElementById("resultat-quiz");
const lienCatalogue = document.getElementById("lien-catalogue");
const boutonResultat = document.getElementById("btn-resultat");
const boutonRecommencer = document.getElementById("btn-recommencer");

function calculerScores() {
    const scores = { Technologie: 0, Culture: 0, Sport: 0, Carrière: 0 };
    const radios = formulaireQuiz.querySelectorAll('input[type="radio"]');

    for (const radio of radios) {
        if (radio.checked) {
            scores[radio.value]++;
        }
    }
    return scores;
}

function trouverGagnante(scores) {
    let gagnante = "";
    let meilleurScore = -1;

    for (const categorie in scores) {
        if (scores[categorie] > meilleurScore) {
            meilleurScore = scores[categorie];
            gagnante = categorie;
        }
    }
    return gagnante;
}

function messagePourCategorie(categorie) {
    let message;

    switch (categorie) {
        case "Technologie":
            message = "Ton profil : Technologie. Fonce au Hackathon ISET Code Night ou à l'atelier Robotique Arduino !";
            break;
        case "Culture":
            message = "Ton profil : Culture. La Soirée Théâtre et Musique et le Ciné-club sont faits pour toi !";
            break;
        case "Sport":
            message = "Ton profil : Sport. Inscris-toi au Tournoi de Futsal ou à la Course du Campus !";
            break;
        case "Carrière":
            message = "Ton profil : Carrière. Ne rate pas le Forum Stages et Emploi ni l'atelier CV et Entretien !";
            break;
        default:
            message = "Découvre tous les événements dans le catalogue.";
    }
    return message;
}

function afficherResultatQuiz() {
    const scores = calculerScores();
    const nombreReponses = scores.Technologie + scores.Culture + scores.Sport + scores.Carrière;

    if (nombreReponses < NOMBRE_QUESTIONS) {
        afficherMessage(resultatQuiz, "Répondez à toutes les questions", "erreur");
        lienCatalogue.classList.add("cachee");
        return;
    }

    const gagnante = trouverGagnante(scores);
    afficherMessage(resultatQuiz, messagePourCategorie(gagnante), "succes");
    lienCatalogue.classList.remove("cachee");
}

function recommencerQuiz() {
    formulaireQuiz.reset();
    cacherMessage(resultatQuiz);
    lienCatalogue.classList.add("cachee");
}


const formulaireProposer = document.getElementById("form-proposer");
const messageFormulaire = document.getElementById("message-formulaire");

const CHAMPS = ["nom", "email", "telephone", "participants", "type", "format", "description", "conditions"];

const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
const REGEX_TELEPHONE = /^[0-9]{8}$/;

function validerNom(nom) {
    if (nom.length < 3) {
        return "Le nom doit contenir au moins 3 caractères.";
    }
    return "";
}

function validerEmail(email) {
    if (email === "") {
        return "L'e-mail est obligatoire.";
    }
    if (!REGEX_EMAIL.test(email)) {
        return "L'e-mail n'est pas valide (exemple : nom@exemple.tn).";
    }
    return "";
}

function validerTelephone(telephone) {
    if (!REGEX_TELEPHONE.test(telephone)) {
        return "Le téléphone doit contenir exactement 8 chiffres.";
    }
    return "";
}

function validerParticipants(valeur) {
    const nombre = Number(valeur);

    if (valeur === "" || !Number.isInteger(nombre) || nombre < 10 || nombre > 300) {
        return "Indiquez un nombre entier entre 10 et 300.";
    }
    return "";
}

function validerType(type) {
    if (type === "") {
        return "Choisissez un type d'événement.";
    }
    return "";
}

function validerFormat(formatEstCoche) {
    if (!formatEstCoche) {
        return "Choisissez un format.";
    }
    return "";
}

function validerDescription(description) {
    if (description.length < 20) {
        return "La description doit contenir au moins 20 caractères.";
    }
    return "";
}

function validerConditions(estCochee) {
    if (!estCochee) {
        return "Vous devez accepter les conditions.";
    }
    return "";
}

function lireValeur(idChamp) {
    return document.getElementById(idChamp).value.trim();
}

function verifierChamp(idChamp) {
    switch (idChamp) {
        case "nom":
            return validerNom(lireValeur("nom"));
        case "email":
            return validerEmail(lireValeur("email"));
        case "telephone":
            return validerTelephone(lireValeur("telephone"));
        case "participants":
            return validerParticipants(lireValeur("participants"));
        case "type":
            return validerType(lireValeur("type"));
        case "format":
            return validerFormat(formulaireProposer.querySelector('input[name="format"]:checked') !== null);
        case "description":
            return validerDescription(lireValeur("description"));
        case "conditions":
            return validerConditions(document.getElementById("conditions").checked);
        default:
            return "";
    }
}

function afficherErreur(idChamp, message) {
    const champ = document.getElementById(idChamp);
    const zoneErreur = document.getElementById("erreur-" + idChamp);

    zoneErreur.textContent = message;
    champ.classList.toggle("invalide", message !== "");
}

function gererEnvoiFormulaire(event) {
    event.preventDefault();

    let formulaireValide = true;

    for (const idChamp of CHAMPS) {
        const message = verifierChamp(idChamp);
        afficherErreur(idChamp, message);
        if (message !== "") {
            formulaireValide = false;
        }
    }

    if (!formulaireValide) {
        cacherMessage(messageFormulaire);
        return;
    }

    const nom = lireValeur("nom");
    formulaireProposer.reset();

    afficherMessage(messageFormulaire, `Merci ${nom}, votre demande est enregistrée.`, "succes");
}

function effacerErreurs() {
    for (const idChamp of CHAMPS) {
        afficherErreur(idChamp, "");
    }
    cacherMessage(messageFormulaire);
}

function validerEnDirect(event) {
    const idChamp = event.target.name === "format" ? "format" : event.target.id;

    if (CHAMPS.includes(idChamp)) {
        afficherErreur(idChamp, verifierChamp(idChamp));
    }
}


boutonTheme.addEventListener("click", changerTheme);
boutonMenu.addEventListener("click", basculerMenu);

if (catalogue !== null) {
    afficherCatalogue();
    appliquerFiltres();
    afficherReservations();

    champRecherche.addEventListener("input", function () {
        texteRecherche = champRecherche.value.trim().toLowerCase();
        appliquerFiltres();
    });
    zoneFiltres.addEventListener("click", choisirCategorie);

    catalogue.addEventListener("click", gererClicCatalogue);
    listeReservations.addEventListener("click", gererClicReservations);

    boutonImprimer.addEventListener("click", function () {
        window.print();
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            viderReservations();
        }
    });
}

if (formulaireQuiz !== null) {
    boutonResultat.addEventListener("click", afficherResultatQuiz);
    boutonRecommencer.addEventListener("click", recommencerQuiz);
}

if (formulaireProposer !== null) {
    formulaireProposer.addEventListener("submit", gererEnvoiFormulaire);
    formulaireProposer.addEventListener("reset", effacerErreurs);
    formulaireProposer.addEventListener("input", validerEnDirect);
}