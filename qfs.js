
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

    let beschreibung = getFreundschaftsbeschreibung(ergebnis);
    ergDiv.innerHTML = `Dein passendes Sternzeichen für Freundschaften ist: <strong>${ergebnis}</strong><br>${beschreibung}`;
}

function getFreundschaftsbeschreibung(zeichen) {
    const beschreibung = {
        "Widder": "Widder sind abenteuerlustig und energiegeladen, perfekt für Freunde, die gerne neue Dinge ausprobieren und Spaß haben.",
        "Stier": "Stiere sind treu und zuverlässig, die perfekten Freunde, auf die man sich immer verlassen kann, egal was passiert.",
        "Zwillinge": "Zwillinge sind kommunikativ und vielseitig, ideal für Freunde, mit denen man stundenlang über alles Mögliche reden kann.",
        "Krebs": "Krebse sind fürsorglich und empathisch, die perfekten Freunde, wenn man jemanden zum Zuhören und Unterstützen braucht.",
        "Löwe": "Löwen sind großzügig und loyal, die perfekten Freunde, um gemeinsam Herausforderungen zu meistern und Erfolge zu feiern.",
        "Jungfrau": "Jungfrauen sind zuverlässig und praktisch, die perfekten Freunde, um gemeinsam Probleme zu lösen und Pläne zu schmieden.",
        "Waage": "Waagen sind charmant und harmoniebedürftig, ideal für Freunde, die für Ausgeglichenheit und Fairness in Beziehungen sorgen.",
        "Skorpion": "Skorpione sind tiefgründig und leidenschaftlich, perfekt für Freunde, mit denen man intensive emotionale Bindungen eingehen kann.",
        "Schütze": "Schützen sind abenteuerlustig und optimistisch, die perfekten Freunde, um gemeinsam die Welt zu erkunden und neue Erfahrungen zu machen.",
        "Steinbock": "Steinböcke sind zielstrebig und verlässlich, ideal für Freunde, auf die man sich verlassen kann, um gemeinsame Ziele zu erreichen.",
        "Wassermann": "Wassermänner sind unkonventionell und einfallsreich, die perfekten Freunde, um gemeinsam neue Ideen zu entwickeln und die Welt zu verändern.",
        "Fische": "Fische sind einfühlsam und kreativ, ideal für Freunde, die einem in schwierigen Zeiten beistehen und spirituelle Unterstützung bieten."
    };
    return beschreibung[zeichen];
}

const tabelle = document.querySelector("#tabelle");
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
