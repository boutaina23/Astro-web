
    const tabelle= document.querySelector("#tabelle");
    const menu = document.querySelector(".container1");



   menu.addEventListener("click",()=>{
    if(tabelle.style.display=="none"){
        tabelle.style.display= "block";
    }
    else{
        tabelle.style.display= "none";
    }
    menu.classList.toggle("change");
 });
 if (innerWidth<490){
    document.querySelector("h1").style.fontSize= "1.9em";
}
else{
    document.querySelector("h1").style.fontSize= "2.8em";
}
    // Array mit Kartenpaaren
    const cardArray = [
        { name: '1', img: "ariesmemo.jpg" },
        { name: '1', img: "ariesmemo.jpg" },
        { name: '2', img: "geminimemo.jpg" },
        { name: '2', img: "geminimemo.jpg" },
        { name: '3', img: 'cancermemo.jpg' },
        { name: '3', img: 'cancermemo.jpg' },
        { name: '4', img: 'fischememo.jpg' },
        { name: '4', img: 'fischememo.jpg' },
        { name: '5', img: 'schützememo.jpg' },
        { name: '5', img: 'schützememo.jpg' },
        { name: '6', img: 'stiermemo.jpg' },
        { name: '6', img: 'stiermemo.jpg' },
        { name: '7', img: 'geminiimemo.jpg' },
        { name: '7', img: 'geminiimemo.jpg' },
        { name: '8', img: "aquamemo.jpg" },
        { name: '8', img: "aquamemo.jpg" }
    ];

    cardArray.sort(() => 0.5 - Math.random());

    const grid = document.querySelector('#spielbrett');
    const zahl= document.querySelector('#score');
    const matchSound = document.querySelector('#match-sound');
    const falschSound = document.querySelector('#falsch-sound');
    const fertigSound = document.querySelector('#fertig-sound');
    const neuesspielbutton = document.querySelector('#neuesspielbutton');
    let erstCard = null;
    let zweitCard = null;
    let lockbrett = false;
    let zgefunden = 0;

    // Funktion zum Erstellen des Spielbretts
    function createBrett() {
        grid.innerHTML = ''; // Löschen des Inhalts des Spielbretts

        cardArray.forEach((item, index) => {
            const card = document.createElement('div');
            card.setAttribute('data-id', index); // Speichern der Position im Array
            card.classList.add('card');
            card.addEventListener('click', flipCard); // Klick-Event hinzufügen
            grid.appendChild(card); // Karte zum Spielbrett hinzufügen
        });
    }

    // Funktion zum Umdrehen einer Karte
    function flipCard() {
        if (lockbrett || this.classList.contains('match')) return; // Abbrechen, wenn das Brett gesperrt ist
        if (this == erstCard) return; // Abbrechen, wenn dieselbe Karte angeklickt wird

        const cardId = this.getAttribute('data-id');
        this.classList.add('flip');
        this.style.backgroundImage = `url(${cardArray[cardId].img})`; // Bild anzeigen

        if (!erstCard) { // Wenn es die erste Karte ist
            erstCard = this;
            return;
        }

        zweitCard = this; // Wenn es die zweite Karte ist

        checkobMatch(); // Überprüfen, ob die Karten übereinstimmen
    }

    // Funktion zum Überprüfen eines Kartenpaars
    function checkobMatch() {
        const istMatch = erstCard.style.backgroundImage == zweitCard.style.backgroundImage; // Karten vergleichen

        if (istMatch) {
            stoppCards(); // Wenn sie übereinstimmen, Karten deaktivieren
        } else {
            unflipCards(); // Wenn sie nicht übereinstimmen, Karten zurückdrehen
        }
    }

    // Funktion zum Deaktivieren eines gefundenen Paars
    function stoppCards() {
        erstCard.classList.add('match');
        zweitCard.classList.add('match');
        zgefunden++; // Paarzähler erhöhen
        zahl.innerHTML = `Gefundene Paare: ${zgefunden}`; // Punktzahl anzeigen
        matchSound.play(); // Sound abspielen
        resetBrett(); // Variablen zurücksetzen
        if (zgefunden == 8) {
            setTimeout(() => showPopup(), 500); // Siegermeldung
        }
    }

    // Funktion zum Zurückdrehen der Karten
    function unflipCards() {
        lockbrett = true; // Brett sperren
        falschSound.play();
        setTimeout(() => {
            erstCard.classList.remove('flip');
            zweitCard.classList.remove('flip');
            erstCard.style.backgroundImage = '';
            zweitCard.style.backgroundImage = '';
            resetBrett(); // Variablen zurücksetzen

        }, 1000); // Verzögerung
    }

    // Funktion zum Zurücksetzen der Board-Variablen
    function resetBrett() {
        [erstCard, zweitCard, lockbrett] = [null, null, false]; // Variablen zurücksetzen
    }

    // Funktion zum Neustarten des Spiels
    function neuesspiel() {
        zgefunden = 0; // Paarzähler zurücksetzen
        zahl.innerHTML = `Gefundene Paare: ${zgefunden}`; // Punktzahl zurücksetzen
        createBrett(); // Spielbrett zurücksetzen und neu erstellen
    }

    // Funktion zum Anzeigen des Popup
    function showPopup() {
        const popup = document.querySelector('#popup');
        fertigSound.play();
        popup.classList.add('show');
    }

    // Funktion zum Verstecken des Popup und Neustart des Spiels
    function hidePopup() {
        const popup = document.querySelector('#popup');
        popup.classList.remove('show');
        neuesspiel();
    }

    // Event-Listener für den Neues-Spiel-Button
    neuesspielbutton.addEventListener('click', hidePopup);

    createBrett(); // Spielbrett erstellen

