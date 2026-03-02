const img = document.getElementById("randomImage");
const karte = document.getElementById("Karte");
const distancebadge = document.getElementById("distancebadge");
const confirmButton = document.getElementById("confirmButton");

const locations = [
  { src: "images/Fachhochschule.jpeg",   x: 306.6, y: 123.0 },
  { src: "images/Hauptgebäude.jpeg",     x: 415.6, y: 266.0 },
  { src: "images/Mathcoder.jpg",         x: 194.6, y: 204.0 },
  { src: "images/Hydrant.png",           x: 231.0, y: 403.0 },
  { src: "images/Baum_p.png",            x: 227.0, y: 197.0 },
  { src: "images/Boden_p.png",           x: 213.0, y: 197.0 },
  { src: "images/ecke_p.png",            x: 212.0, y: 219.0 },
  { src: "images/kies_p.png",            x: 199.0, y: 220.0 },
  { src: "images/lüfter_p.png",          x: 221.0, y: 196.0 },
  { src: "images/Mikrowellen_p.png",     x: 207.0, y: 211.0 },
  { src: "images/treppe_p.png",          x: 199.0, y: 200.0 },
  { src: "images/treppe_p2.png",         x: 199.0, y: 200.0 },
  { src: "images/zigarette_p.png",       x: 195.0, y: 217.0 },
  { src: "images/biopath_e.png",         x: 156.0, y: 256.0 },
  { src: "images/gemälde_e.png",         x: 157.0, y: 257.0 },
  { src: "images/namen_e.png",           x: 157.0, y: 257.0 },
  { src: "images/schlange_e.png",        x: 153.2, y: 263.4 },
  { src: "images/schrank_e.png",         x: 150.2, y: 269.4 },
  { src: "images/teichgitter_a.png",     x: 137.2, y: 205.4 },
  { src: "images/toilette_e.png",        x: 149.2, y: 261.4 },
  { src: "images/zimmer_e1.png",         x: 158.2, y: 234.4 },
  { src: "images/m_bus.jpg",             x: 279.8, y: 75.4 },
  { src: "images/m_hof.jpg",             x: 310.8, y: 65.4 },
  { src: "images/m_keller.jpg",          x: 311.8, y: 68.4 },
  { src: "images/m_laterne.jpg",         x: 300.8, y: 91.4 },
  { src: "images/m_lift.jpg",            x: 318.8, y: 84.4 },
  { src: "images/m_technik.jpg",         x: 270.8, y: 53.4 },
  { src: "images/m_türe.jpg",            x: 299.8, y: 90.4 },
  { src: "images/m_zigaretten.jpg",      x: 299.8, y: 90.4 },

];

let solutionx = 0;
let solutiony = 0;
let currentIndex = 0;

function showRandomImage() {
    const img = document.getElementById('randomImage');
    
    currentIndex = Math.floor(Math.random() * locations.length);
    const location = locations[currentIndex];

    img.src = location.src;
    solutionx = location.x;
    solutiony = location.y;

    console.log(
      `Lösung für ${location.src}: (${solutionx.toFixed(1)}, ${solutiony.toFixed(1)})`
    );
}




showRandomImage();

//Startscreen
const startButton = document.getElementById("Startbutton");
const startScreen = document.getElementById("Startscreen");
startButton.addEventListener("click", function() {
    startScreen.style.display = "none";
    startButton.style.display = "none";
});
// Endscreen
function showEndscreen() {
    const endScreen = document.getElementById("Endscreen");
    const endpunktzahl = document.getElementById("Endpunktzahl");
    const restartButton = document.getElementById("Restartbutton");
    endScreen.style.display = "block";
    endpunktzahl.style.display = "block";
    restartButton.style.display = "block";

}



// Variablen für den Punkt und den Score
let punkt = null;
let score = 0;
let buttonphase = 0;
let solutionpunkt = null;
let rounds = 0;
let totalpoints = 0;

// Klick auf die Karte
karte.addEventListener("click", function(event) {
    const rect = karte.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    if (!punkt) {
            punkt = document.createElement("div");
            punkt.style.position = "absolute";
            punkt.style.width = "10px";
            punkt.style.height = "10px";
            punkt.style.backgroundColor = "red";
            punkt.style.borderRadius = "50%";
            punkt.style.pointerEvents = "none";

            document.body.appendChild(punkt);
    }

    punkt.style.left = (rect.left + x - 5) + "px";
    punkt.style.top = (rect.top + y - 5) + "px";

console.log(`{ x: ${x.toFixed(1)}, y: ${y.toFixed(1)} },`);


    // Berechnung der Entfernung zur Lösung
    const dx = x - solutionx;
    const dy = y - solutiony;
    const distance = Math.sqrt(dx * dx + dy * dy)

    let maxpointsdistance = 9
    let nopointsdistance = 210

    if (distance < maxpointsdistance) {
        score = 1000
    }
    else if (distance > nopointsdistance) {
        score = 0
    }
    else { const ratio = (distance - maxpointsdistance) / (nopointsdistance - maxpointsdistance)
        score = Math.round(1000 * (1 - ratio));
    }
});

        if (rounds === 5) {
    showEndscreen();
}

// Bestätigungsbutton

document.addEventListener("keydown", function(event) {
    if (event.code === "Space") {
        event.preventDefault();

        const startVisible = getComputedStyle(startScreen).display !== "none";
        const endVisible = getComputedStyle(document.getElementById("Endscreen")).display !== "none";

        if (startVisible || endVisible) {
            return;
        }

        confirmButton.click();
    }
});



confirmButton.addEventListener("click", function() {


    //Erste Phase: Punkt bestätigen und Punkte anzeigen
    if (buttonphase === 0) {

        buttonphase = 1;


        distancebadge.innerText = "Points: " + score;
        confirmButton.innerText = "Next";


        if (!solutionpunkt) {
            solutionpunkt = document.createElement("div");
            solutionpunkt.style.position = "absolute";
            solutionpunkt.style.width = "10px";
            solutionpunkt.style.height = "10px";
            solutionpunkt.style.backgroundColor = "green";
            solutionpunkt.style.borderRadius = "50%";
            solutionpunkt.style.pointerEvents = "none";

            document.body.appendChild(solutionpunkt);
        }
        solutionpunkt.style.left = (karte.getBoundingClientRect().left + solutionx - 5) + "px";
        solutionpunkt.style.top = (karte.getBoundingClientRect().top + solutiony - 5) + "px";
    }

    //Zweite Phase: Nächste Runde starten
    else {
        buttonphase = 0;

        //Roundcounter erhöhen und Punkte hinzufügen
        rounds = rounds + 1;
        totalpoints = totalpoints + score;
        
        if (rounds === 5) {
            const endpunktzahl = document.getElementById("Endpunktzahl");
            endpunktzahl.innerText = "Your Total Points: " + totalpoints;
            showEndscreen();
        }
        const roundcounter = document.getElementById("roundcounter");
        roundcounter.innerText = (rounds + 1) + "/5";

        confirmButton.innerText = "Confirm";
        
        // Entferne die Punkte von der Karte
        if (punkt) {
            document.body.removeChild(punkt);
            punkt = null;
        }
        if (solutionpunkt) {
            document.body.removeChild(solutionpunkt);
            solutionpunkt = null;
        }

        showRandomImage();

        // Score zurücksetzen und Anzeige aktualisieren
        const totalpointsElement = document.getElementById("totalpoints");
        
        
        score = 0;
        distancebadge.innerText = "Points: " + score;
        totalpointsElement.innerText = "Total Points: " + totalpoints;
        

    }



});

//Restart Button
const restartButton = document.getElementById("Restartbutton");

restartButton.addEventListener("click", function() {
    location.reload();
});






