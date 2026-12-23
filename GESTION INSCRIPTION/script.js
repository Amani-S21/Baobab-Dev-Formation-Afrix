const formulaire = document.querySelector("#formulaire");

const nomInput = document.querySelector("#nom");
const ageInput = document.querySelector("#age");
const emailInput = document.querySelector("#email");

const message = document.querySelector("#message");

class ErreurInscription extends Error {

    constructor(message) {

        super(message);

        this.name = "ErreurInscription";

    }

}

function validerInscription(nom, age, email) {

    if (nom.trim() === "") {
        throw new ErreurInscription("Le nom est obligatoire.");
    }

    if (!Number.isInteger(age) || age < 15) {
        throw new ErreurInscription("L'âge doit être un nombre entier supérieur ou égal à 15.");
    }

    if (!email.includes("@") || !email.includes(".")) {
        throw new ErreurInscription("Adresse email invalide.");
    }

    return "Inscription réussie !";

}

formulaire.addEventListener("submit", (event) => {

    event.preventDefault();

    try {

        const nom = nomInput.value;
        const age = Number(ageInput.value);
        const email = emailInput.value.trim();

        const resultat = validerInscription(nom, age, email);

        message.textContent = resultat;
        message.style.color = "green";

        formulaire.reset();

    } catch (erreur) {

        message.textContent = erreur.message;
        message.style.color = "red";

        console.error(erreur);

    } finally {

        console.log("Vérification terminée.");

    }

});