function ergebnisberechnen() {
    const antworten = document.querySelectorAll('input[type="radio"]:checked');
    const ergDiv = document.getElementById('ergebnis');

    if (antworten.length < 6) {
        ergDiv.textContent = 'Bitte beantworte alle Fragen.';
        return;
    }

    let results = {};

    antworten.forEach(antwort => {
        let value = antwort.value;
        if (results[value]) {
            results[value]++;
        } else {
            results[value] = 1;
        }
    });

    let max = 0;
    let ergebnis = '';

    for (let a in results) {
        if (results[a] > max) {
            max = results[a];
            ergebnis = a;
        }
    }

    let beschreibung = getbeschreibung(ergebnis);
    ergDiv.innerHTML = `Dein passendes Sternzeichen ist: <strong>${ergebnis}</strong><br>${beschreibung}
    <br> Dies heißt jedoch nicht,dass dein Sonnenzeichen ${ergebnis} ist, es könnte auch sein, dass du nur mehrere
    Planeten in diesem Zeichem hast.`;

function getbeschreibung(zeichen) {
    const beschreibung = {
        "Widder": "Der Widder ist mutig, entschlossen und voller Energie. Er liebt Herausforderungen und geht direkt auf seine Ziele zu.",
        "Stier": "Der Stier ist zuverlässig, geduldig und liebt die schönen Dinge des Lebens. Sicherheit und Stabilität sind ihm sehr wichtig.",
        "Zwillinge": "Der Zwilling ist kommunikativ, neugierig und vielseitig. Er liebt Abwechslung und hat immer spannende Ideen.",
        "Krebs": "Der Krebs ist emotional, fürsorglich und familienorientiert. Er schätzt ein harmonisches Zuhause und tiefe Verbindungen.",
        "Löwe": "Der Löwe ist leidenschaftlich, kreativ und selbstbewusst. Er liebt es, im Mittelpunkt zu stehen und andere zu inspirieren.",
        "Jungfrau": "Die Jungfrau ist analytisch, praktisch und detailorientiert. Sie liebt Ordnung und Effizienz in allem, was sie tut.",
        "Waage": "Die Waage ist diplomatisch, charmant und strebt nach Harmonie. Sie schätzt Schönheit und Gerechtigkeit.",
        "Skorpion": "Der Skorpion ist intensiv, geheimnisvoll und leidenschaftlich. Er liebt es, tief in Dinge einzutauchen und die Wahrheit zu entdecken.",
        "Schütze": "Der Schütze ist abenteuerlustig, optimistisch und unabhängig. Er liebt Reisen und neue Erfahrungen.",
        "Steinbock": "Der Steinbock ist diszipliniert, ehrgeizig und praktisch. Er schätzt harte Arbeit und Ausdauer.",
        "Wassermann": "Der Wassermann ist innovativ, unabhängig und humanitär. Er liebt es, neue Ideen zu erforschen und die Welt zu verbessern.",
        "Fische": "Die Fische sind einfühlsam, kreativ und spirituell. Sie haben eine starke Intuition und lieben es, anderen zu helfen."
    };
    return beschreibung[zeichen];
}}
const tabelle= document.querySelector("#tabelle");
const menu = document.querySelector(".container1");
const bar1 = document.getElementsByClassName("bar1");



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