let numeroSecret; 
let intentsMaxims;
let intentsFets = 0; 

const inputIntents = document.querySelector('header input');
const botons = document.querySelectorAll('.btn'); 
const inputJoc = document.querySelector('.guess');
const missatge = document.querySelector('.zona-missatge');
const textIntents = document.querySelector('.zona-joc p');
const cos = document.querySelector('body');

function guardarIntents() {
    intentsMaxims = Number(inputIntents.value);

    if (intentsMaxims > 0) {
        intentsFets = 0; 
        numeroSecret = Math.floor(Math.random() * 100) + 1;
        
        textIntents.textContent = "Intents restants: " + intentsMaxims;
        missatge.textContent = "Comencem la partida!!";
        cos.style.backgroundColor = "#222"; 
    }
}

function jugar() {
    let numeroUsuari = Number(inputJoc.value);

    if (numeroUsuari >= 1 && numeroUsuari <= 100) {
        intentsFets++; 
        let intentsRestants = intentsMaxims - intentsFets;
        textIntents.textContent = "Intents restants: " + intentsRestants;

        if (numeroUsuari === numeroSecret) {
            missatge.textContent = "Correcte, Has endevinat el número";
            cos.style.backgroundColor = "green";
        } else {
            if (intentsRestants === 0) {
                missatge.textContent = "Has perdut! El número era el " + numeroSecret;
                cos.style.backgroundColor = "red";
            } else if (numeroUsuari < numeroSecret) {
                missatge.textContent = "El número secret és més GRAN";
            } else {
                missatge.textContent = "El número secret és més PETIT";
            }
        }
    }
}

botons[0].onclick = guardarIntents; 
botons[2].onclick = jugar;            
botons[1].onclick = function() { location.reload(); };