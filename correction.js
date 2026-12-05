const reponsesCorrectes = [
    [1],       // Question 1
];

/* Recuperer les elements HTML */

const formulaire = document.getElementById("qcm-form");
const boutonCorriger = document.getElementById("btn-corriger");
/* Declencher la correction au clic sur Valider */

boutonCorriger.addEventListener("click", corrigerQCM)

function corrigerQCM() {
    alert("Correction");
}

