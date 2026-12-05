/* Tableau contenant les bonnes reponses */

const reponsesCorrectes = [
    [1],       // Question 1
    [2],       // Question 2
    [0, 1],    // Question 3
    [2],       // Question 4
    [1],       // Question 5
    [0, 1],    // Question 6
    [1],       // Question 7
    [2],       // Question 8
    [0, 1],    // Question 9
    [0]        // Question 10
];


/* Recuperer les elements HTML */
const formulaire = document.getElementById("qcm-form");
const boutonCorriger = document.getElementById("btn-corriger");

/* Declencher la correction au clic sur Corriger */
boutonCorriger.addEventListener("click", corrigerQCM)

function corrigerQCM() {
    alert("Correction");
}

