/* Tableau contenant les bonnes reponses */

const reponsesCorrectes = [
    [2],       // Question 1
    [2],       // Question 2
    [1, 2],    // Question 3
    [3],       // Question 4
    [2],       // Question 5
    [1, 2],    // Question 6
    [2],       // Question 7
    [3],       // Question 8
    [1, 2],    // Question 9
    [1]        // Question 10
];


/* Recuperer les elements HTML */
const formulaire = document.getElementById("qcm-form");
const boutonCorriger = document.getElementById("btn-corriger");
const divResultat = document.getElementById("divResultat");
const listDivQuestion = document.getElementsByClassName("question");

/* Declencher la correction au clic sur Corriger */
boutonCorriger.addEventListener("click", corrigerQCM)
function corrigerQCM() {

    let score = 0;

    // Parcourir les 10 questions
    for (i = 1; i <= reponsesCorrectes.length; i++) {
        let inputs = document.getElementsByName("q" + i);

        //Construire la reponse qu est un tableau qui contient les numeros des case coches
        let reponse = [];
        for (j = 0; j < inputs.length; j++)
            if (inputs[j].checked) reponse.push(j + 1)

        let reponseOk = true;

        // comparer les tableau de reponse correcte et le tableau construit

        //si la taille des tableau est diffirente ==> mauvaise reponse
        if (reponse.length != reponsesCorrectes[i - 1].length)
            reponseOk = false
        else
            // comparer les valeurs des deux tableau
            for (h = 0; h < reponse.length; h++)
                if (reponse[h] != reponsesCorrectes[i - 1][h]) reponseOk = false

        // si la reponse et correte donner deux point
        if (reponseOk) {
            score = score + 2
            listDivQuestion[i - 1].classList.remove("echec")
            listDivQuestion[i - 1].classList.add("success")
        }
        else {
            listDivQuestion[i - 1].classList.remove("success")
            listDivQuestion[i - 1].classList.add("echec")

        }



    }
    divResultat.innerHTML = "votre score est " + score + "/20"
}




function corrigerQCM1() {

    let score = 0;

    // Parcourir les 10 questions
    for (i = 1; i <= reponsesCorrectes.length; i++) {
        const propositions = document.querySelectorAll(
            'input[name="q' + i + '"]'
        );

        let nombreBonnesReponses = 0;
        let nombreMauvaisesReponses = 0;

        // Parcourir les propositions
        propositions.forEach((input) => {

            input.disabled = true;

            if (input.checked) {

                if (bonnesReponses.includes(Number(input.value))) {
                    nombreBonnesReponses++;
                }
                else {
                    nombreMauvaisesReponses++;
                }

            }

        });

        // Verifier si la question est entierement correcte
        if (
            nombreBonnesReponses === bonnesReponses.length &&
            nombreMauvaisesReponses === 0
        ) {
            score += 2;
        }

        // Afficher les bonnes et les mauvaises reponses
        propositions.forEach((input) => {

            const label = input.parentElement;

            if (bonnesReponses.includes(Number(input.value))) {
                label.classList.add("correcte");
            }
            else if (input.checked) {
                label.classList.add("fausse");
            }

        });

    };

    //Afficher le score
    divResultat.textContent = `Votre score : ${score} / 20`;

    if (score >= 10) {
        divResultat.className = "success";
    }
    else {
        divResultat.className = "echec";
    }

    //    boutonCorriger.disabled = true;

}

