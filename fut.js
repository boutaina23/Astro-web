const tabelle= document.querySelector("#tabelle");
const menu = document.querySelector(".container1");
const elements2 = document.getElementsByClassName("content2");
const elements = document.getElementsByClassName("content1");

// Überprüfen Sie, ob Elemente vorhanden sind
   // if (elements2.length > 0) {
    // Ändern Sie den Stil für jedes Element in der Sammlung
   // for (let i = 0; i < elements.length; i++) {
   //     elements[i].style.display = "none";
   // }}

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



function getCoordinates(city) {
    const apiKey = "e4ac6ac2143c412c9dbcebe0dc833e3a"; // Ersetze durch deinen API-Schlüssel
    const url = `https://api.opencagedata.com/geocode/v1/json?q=${encodeURIComponent(city)}&key=${apiKey}`;

    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error('Verbindungsfehler');
            }
            return response.json();
        })
        .then(data => {
            if (data.results.length > 0) {
                const Koordinaten = data.results[0].geometry;
                const latitude= Koordinaten.lat;
                const longitude= Koordinaten.lng;
                const timezone= Zeitzone(Koordinaten.lng)
                document.getElementById("timezone").textContent = timezone[0] ;
                document.getElementById('latitude').textContent = Koordinaten.lat;
                document.getElementById('longitude').textContent = Koordinaten.lng;
            } else {
                alert("Die Stadt wurde nicht gefunden");
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('Ein Fehler ist aufgetreten. Bitte versuche es erneut.');
        });
}function searchCity() {
    const city = document.getElementById("stadteingabe").value;
    if (city) {
        getCoordinates(city);
    } else {
        alert('Bitte gib einen Stadtnamen ein.');
    }
}
function Zeitzone(lng) {
    if (lng >= -180 && lng < -150) {
        return ["UTC-9",-9]; // Alaska Standard Time
    } else if (lng >= -150 && lng < -120) {
        return ["UTC-8",-8]; // Pacific Standard Time
    } else if (lng >= -120 && lng < -90) {
        return ["UTC-7",-7]; // Mountain Standard Time
    } else if (lng >= -90 && lng < -60) {
        return ["UTC-6",-6]; // Central Standard Time
    } else if (lng >= -60 && lng < -30) {
        return ["UTC-5",-5]; // Eastern Standard Time
    } else if (lng >= -30 && lng < 0) {
        return ["UTC",0]; // Greenwich Mean Time
    } else if (lng >= 0 && lng < 30) {
        return ["UTC+1",1]; // Central European Time
    } else if (lng >= 30 && lng < 60) {
        return ["UTC+2",2]; // Eastern European Time
    } else if (lng >= 60 && lng < 90) {
        return ["UTC+3",3]; // Further East
    } else if (lng >= 90 && lng < 120) {
        return ["UTC+4",4]; // Gulf Standard Time
    } else if (lng >= 120 && lng < 150) {
        return ["UTC+7",7]; // Indochina Time
    } else if (lng >= 150 && lng < 180) {
        return ["UTC+9",9]; // Japan Standard Time
    } else {
        return "Unbekannte Zeitzone";
    }
}
document.getElementById('stadtsuchen').addEventListener('click', function() {
    searchCity();
});
document.querySelector('.heingabe').addEventListener('submit', async function(event) {
    event.preventDefault();

    const action = event.submitter.value; // Das Attribut "submitter" gibt den geklickten Button an

    if (action === 'generateHoroscope') {

    const apiUrl = 'https://json.freeastrologyapi.com/planets';
    const apiiKey = 'bzmpJhEjqd9FxxctLGULC4BqfB3TytkO4e7D21WK';

    const firstName = document.getElementById('hvname').value;
    const lastName = document.getElementById('hnname').value;
    const birthdate = new Date(document.getElementById('gtag').value);
    const year = birthdate.getFullYear();
    const month = birthdate.getMonth() + 1; // Monate sind nullbasiert
    const date = birthdate.getDate();
    const birthtime = document.getElementById('gzeit').value;
    const hours = birthtime ? parseInt(birthtime.split(':')[0]) : 0;
    const minutes = birthtime ? parseInt(birthtime.split(':')[1]) : 0;
    latitude2 = parseFloat(latitude.textContent);
    longitude2 = parseFloat(longitude.textContent);
    timezone2 = Zeitzone(longitude2);
    console.log(timezone2);
    console.log(latitude2);


    const requestBody = {
        "year": year,
        "month": month ,
        "date":date,
        "hours" :hours,
        "minutes":minutes,
        "seconds": 0,
        "latitude": latitude2,
        "longitude": longitude2,
        "timezone": timezone2[1],
        "settings": {
            "observation_point": "topocentric",
            "ayanamsha": "sayana"
        }
    };

    try {
        // Sende die Anfrage an die API
        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-api-key': apiiKey
            },
            body: JSON.stringify(requestBody),
        });

        if (!response.ok) {
            throw new Error(`API-Fehler: ${response.status} - ${response.statusText}`);
        }

        const responseData = await response.json();

        // Verarbeite und zeige die astrologischen Daten
        displayfragen(responseData);
    } catch (error) {
        console.error('Fehler beim Abrufen des Horoskops:', error);
    }}
//let elements = document.querySelector(".content1");
function displayfragen(data){
  if (elements2.length > 0) {
    for (let i = 0; i < elements2.length; i++) {
        elements2[i].style.display = "block";
    }}
if (elements.length > 0) {
  for (let i = 0; i < elements.length; i++) {
    elements[i].style.display = "none"; }
  }
  document.getElementById("hb").innerHTML = `
  Individualisierte Antworten für ${document.getElementById('hvname').value} ${document.getElementById('hnname').value}:`
    const horoscopeOutput = document.getElementById('horoscopeOutput');
    const output = data.output[1]; 
    console.log(output.Ascendant.normDegree);
    console.log(output.Ascendant.fullDegree);
    const celestialPositions = [
     { name:"sonne", grad: output.Sun.fullDegree, zeichen: output.Sun.current_sign, },  
     { name:"jupiter",grad: output.Jupiter.fullDegree,zeichen: output.Jupiter.current_sign,},
     { name:"mond",grad: output.Moon.fullDegree,zeichen: output.Moon.current_sign,}, 
     { name:"mercury",grad: output.Mercury.fullDegree,zeichen: output.Mercury.current_sign,},
     { name:"venus",grad: output.Venus.fullDegree,zeichen: output.Venus.current_sign,} ,
     { name:"mars",grad: output.Mars.fullDegree,zeichen: output.Mars.current_sign, },
     { name:"saturn",grad: output.Saturn.fullDegree,zeichen: output.Saturn.current_sign,},
     { name:"uranus",grad: output.Uranus.fullDegree,zeichen: output.Uranus.current_sign,},
     { name:"neptun",grad: output.Neptune.fullDegree,zeichen: output.Neptune.current_sign,},
     { name:"pluto",grad: output.Pluto.fullDegree,zeichen: output.Pluto.current_sign, },
     { name:"Aszendent",grad: output.Ascendant.fullDegree,zeichen: output.Ascendant.current_sign, haus: 1 },
    ];
    function hausberechnen(planet){
       haus = (((planet - celestialPositions[10].grad+360)%360)/30)+1;
       return Math.floor(haus);
    }


    sternzeichen= [
        {name:"Widder", planet:5,},
        {name:"Stier",planet:4,},
        {name:"Zwillinge",planet:3,},
        {name:"Krebs",planet:2,},
        {name:"Löwe",planet:0,},
        {name:"Jungfrau",planet:3},
        {name:"Waage",planet:4,},
        {name:"skorpion",planet:5,},
        {name:"Schütze",planet:1,},
        {name:"Steinbock",planet:6,},
        {name:"Wassermann",planet:6,},
        {name:"Fische",planet:1,},
    ]
    var Fragen = document.querySelectorAll('.Fragen');

  Fragen.forEach(function(Frage) {
    Frage.addEventListener('click', function() {
      var antwort = this.nextElementSibling;
      if (antwort.style.display === 'block') {
        antwort.style.display = 'none';
      } else {
        antwort.style.display = 'block';
      }
    });});
    const a1 = document.getElementById("a1");
    const a2 = document.getElementById("a2");
    const a3 = document.getElementById("a3");
    console.log(celestialPositions[10].zeichen);
    console.log((celestialPositions[10].zeichen+8)%12);
    console.log(sternzeichen[(celestialPositions[10].zeichen+10)%12].planet);
    tenthh = sternzeichen[(celestialPositions[10].zeichen+8)%12].planet;
    console.log(celestialPositions[tenthh].grad);
    tenthhr = hausberechnen(celestialPositions[tenthh].grad);
    console.log(tenthh,tenthhr);
    if (tenthhr== 1){
         a3.innerHTML=`Herausforderungen könnten durch Selbstüberschätzung oder Schwierigkeiten bei der Zusammenarbeit entstehen.`
         a2.innerHTML=`Du erreichst beruflichen Erfolg durch Eigeninitiative, Führungsqualitäten und Selbstständigkeit.`
         a1.innerHTML =`Dein perfekter Beruf ist einer, der Eigenständigkeit und Initiative erfordert, weil du dazu neigst, die Führung zu übernehmen und direkt auf deine Ziele hinzuarbeiten.
         Empfohlene Karrierewege sind: <br>
         <strong>Unternehmer:</strong> Du bist gut darin, neue Geschäftsideen zu entwickeln und sie umzusetzen. <br>
         <strong>Führungskraft:</strong> Als CEO oder Manager kannst du deine natürlichen Führungsqualitäten nutzen.<br>
         <strong>Politiker:</strong> Du hast die Fähigkeit, Menschen zu inspirieren und Veränderungen zu bewirken.<br>
         <strong>Trainer oder Coach:</strong> Deine Fähigkeit, andere zu motivieren und anzuleiten, kann hier gut eingesetzt werden.<br>
         <strong>Schauspieler:</strong> Dein starkes Selbstbewusstsein und deine Präsenz machen dich für die Bühne geeignet.<br>
         <strong>Anwalt:</strong> Deine Fähigkeit, überzeugend und entschlossen zu handeln, ist in diesem Beruf von Vorteil.`
    }
    else if (tenthhr== 2){
        a3.innerHTML=`Finanzielle Unsicherheiten oder Probleme im Umgang mit Ressourcen könnten Herausforderungen darstellen.`
        a2.innerHTML=`Dein Erfolg kommt durch finanzielle Disziplin, praktische Fähigkeiten und den Umgang mit materiellen Ressourcen.`
        a1.innerHTML =`Dein perfekter Beruf ist einer, der mit Finanzen und materieller Sicherheit zu tun hat, weil du ein gutes Gespür für Werte und Geld hast.
        Empfohlene Karrierewege sind:<br>
        <strong>Banker:</strong> Du kannst gut mit finanziellen Ressourcen umgehen und profitabel investieren.<br>
        <strong>Finanzberater:</strong> Deine Fähigkeit, anderen bei der Verwaltung ihres Vermögens zu helfen, ist hier gefragt.<br>
        <strong>Immobilienmakler: </strong>Du hast ein Auge für gute Investitionen und Immobilienmärkte.<br>
        <strong>Juwelier:</strong> Dein Verständnis für materielle Werte macht dich in diesem Beruf erfolgreich.<br>
        <strong>Buchhalter:</strong> Deine Detailgenauigkeit und Zuverlässigkeit sind in der Buchführung wertvoll.<br>
        <strong>Versicherung:</strong> Deine Fähigkeit, Risiken einzuschätzen und abzusichern, passt gut in diesen Bereich.<br>
        <strong>E-Commerce:</strong> Du kannst erfolgreich Online-Geschäfte betreiben und Produkte verkaufen.`
    }
    else if (tenthhr== 3){
        a3.innerHTML=`Kommunikationsprobleme oder Schwierigkeiten bei der Informationsverarbeitung könnten auftreten.`
        a2.innerHTML=`Kommunikation, Netzwerke und Weiterbildung sind deine Schlüssel zum Erfolg.`
        a1.innerHTML =`Dein perfekter Beruf ist einer, der schnelle und effiziente Kommunikation erfordert, weil du talentiert darin bist, Informationen zu vermitteln und Netzwerke zu knüpfen.
        Empfohlene Karrierewege sind:<br>
        <strong>Journalist:</strong> Du kannst gut recherchieren und Geschichten auf interessante Weise präsentieren.<br>
        <strong>Schriftsteller:</strong> Deine Fähigkeit, Ideen klar und kreativ zu formulieren, eignet sich hervorragend für diesen Beruf.<br>
        <strong>Lehrer: </strong>Du kannst komplexe Themen verständlich erklären und hast Freude am Unterrichten.<br>
        <strong>Marktforscher:</strong> Deine analytischen Fähigkeiten und dein Verständnis für Trends machen dich in diesem Bereich erfolgreich.<br>
        <strong>Vertrieb: </strong> Du kannst Produkte und Dienstleistungen effektiv präsentieren und verkaufen.<br>
        <strong>PR-Spezialist:</strong>  Deine Kommunikationsfähigkeiten sind ideal, um das Image eines Unternehmens oder einer Person zu pflegen.`
    }
    else if (tenthhr== 4){
        a3.innerHTML=`Familiäre Verpflichtungen oder häusliche Instabilität könnten berufliche Herausforderungen mit sich bringen.`
        a2.innerHTML=`Ein stabiles und unterstützendes häusliches Umfeld und familiäre Unterstützung fördern deinen beruflichen Erfolg.`
        a1.innerHTML =`
        <strong>Dein perfekter Beruf ist einer, der eine Verbindung zu den Wurzeln und dem Zuhause hat, weil du ein starkes Bedürfnis nach Sicherheit und Stabilität verspürst.
        <strong>Empfohlene Karrierewege sind:<br>
        <strong>Immobilienmakler:</strong>  Du hast ein Talent dafür, Menschen zu helfen, das perfekte Zuhause zu finden.<br>
        <strong>Innenarchitekt:</strong>  Deine Kreativität und dein Gespür für Ästhetik machen dich in diesem Beruf erfolgreich.<br>
        <strong>Familientherapeut:</strong>  Du verstehst die Dynamiken innerhalb von Familien und kannst wertvolle Unterstützung bieten.<br>
        <strong>Historiker:</strong>  Dein Interesse an der Vergangenheit und an familiären Wurzeln kann hier gut genutzt werden.<br>
        <strong>Hausverwalter:</strong>  Deine organisatorischen Fähigkeiten helfen dir, Immobilien effizient zu verwalten.<br>
        <strong>Pflegeberufe:</strong>  Deine Fürsorglichkeit und dein Wunsch, ein sicheres Umfeld zu schaffen, sind in der Pflege gefragt.<br>
        <strong>Gastronomie:</strong>  Du kannst einen einladenden Ort schaffen, an dem sich Menschen wohlfühlen.`
    }
    else if (tenthhr== 5){
        a3.innerHTML=`Risikoreiche Unternehmungen oder kreative Blockaden könnten Herausforderungen sein.`
        a2.innerHTML=`Kreative Projekte, Selbstausdruck und risikobereite Unternehmungen führen zum Erfolg.`
        a1.innerHTML =`Dein perfekter Beruf ist einer, der Kreativität und Selbstausdruck erfordert, weil du ein starkes Bedürfnis hast, dich kreativ auszudrücken und andere zu unterhalten.
        Empfohlene Karrierewege sind:<br>
        <strong>Künstler:</strong>  Deine Kreativität und dein Bedürfnis nach Selbstausdruck machen dich in diesem Bereich erfolgreich.<br>
        <strong>Schauspieler:</strong>  Du hast eine starke Präsenz und genießt es, im Rampenlicht zu stehen.<br>
        <strong>Lehrer:</strong>  Besonders in kreativen Fächern wie Kunst oder Musik kannst du deine Talente einbringen.<br>
        <strong>Entertainer:</strong>  Deine Fähigkeit, Menschen zu unterhalten und zu begeistern, passt gut zu diesem Beruf.<br>
        <strong>Eventmanager:</strong>  Du kannst kreative und unvergessliche Veranstaltungen planen und organisieren.<br>
        <strong>Designer: </strong> Ob Mode, Grafik oder Interior Design, du hast ein Auge für Ästhetik und Stil.<br>
        <strong>Werbung:</strong>  Deine Kreativität und dein Einfallsreichtum sind in der Werbebranche gefragt.`
    }
    else if (tenthhr== 6){
        a3.innerHTML=`Gesundheitsprobleme oder Überlastung durch Details könnten Herausforderungen darstellen.`
        a2.innerHTML=`Detailgenaue Arbeit, Dienst am Nächsten und Gesundheitsbewusstsein sind deine Stärken.`
        a1.innerHTML =`Dein perfekter Beruf ist einer, der Detailgenauigkeit und Dienst am Nächsten erfordert, weil du ein starkes Bedürfnis hast, anderen zu helfen und für ihre Gesundheit zu sorgen.
        Empfohlene Karrierewege sind:<br>
        <strong>Arzt:</strong>  Deine Fähigkeit, präzise zu arbeiten und dich um das Wohl anderer zu kümmern, ist hier essentiell.<br>
        <strong>Gesundheitsberater:</strong>  Du kannst anderen helfen, einen gesunden Lebensstil zu führen.<br>
        <strong>Ernährungsberater:</strong>  Dein Wissen über Ernährung und Gesundheit macht dich in diesem Beruf erfolgreich.<br>
        <strong>Physiotherapeut:</strong>  Du kannst Menschen dabei unterstützen, sich körperlich zu erholen und zu stärken.<br>
        <strong>Veterinär: </strong> Deine Fürsorge erstreckt sich auch auf Tiere, die deine Hilfe benötigen.<br>
        <strong>Büroangestellter:</strong>  Deine Fähigkeit, effizient und genau zu arbeiten, ist in administrativen Rollen gefragt.<br>
        <strong>Techniker: </strong> Deine Präzision und dein technisches Verständnis machen dich in technischen Berufen erfolgreich.`
    }
    else if (tenthhr== 7){
        a3.innerHTML=`Schwierigkeiten in Partnerschaften oder rechtliche Auseinandersetzungen könnten auftreten.`
        a2.innerHTML=`Partnerschaften, Kooperationen und Diplomatie helfen dir, beruflich erfolgreich zu sein`
        a1.innerHTML =`Dein perfekter Beruf ist einer, der Zusammenarbeit und Partnerschaften erfordert, weil du gut darin bist, mit anderen zusammenzuarbeiten und harmonische Beziehungen aufzubauen.
        Empfohlene Karrierewege sind:<br>
        <strong>Anwalt:</strong>  Deine Fähigkeit, fair und gerecht zu handeln, ist in diesem Beruf wichtig.<br>
        <strong>Berater:</strong>  Du kannst anderen helfen, ihre Beziehungen und Kooperationen zu verbessern.<br>
        <strong>Diplomat:</strong>  Deine Fähigkeit, Konflikte zu lösen und internationale Beziehungen zu pflegen, macht dich in diesem Beruf erfolgreich.<br>
        <strong>Heiratsvermittler:</strong>  Du hast ein Talent dafür, Menschen zusammenzubringen und Beziehungen zu fördern.<br>
        <strong>Mediator:</strong>  Deine Fähigkeit, zwischen verschiedenen Parteien zu vermitteln, ist in diesem Bereich gefragt.<br>
        <strong>PR-Spezialist:</strong>  Du kannst das Image von Personen oder Unternehmen durch gezielte Kommunikation verbessern.<br>
        <strong>Vertrieb:</strong>  Deine Fähigkeit, vertrauensvolle Beziehungen aufzubauen, ist im Verkauf von Vorteil.`
    }
    else if (tenthhr== 8){
        a3.innerHTML=`Herausforderungen könnten durch finanzielle Abhängigkeiten, Machtkämpfe oder transformative Krisen entstehen.`
        a2.innerHTML=`Dein Erfolg kommt durch transformative Prozesse, das Management gemeinsamer Ressourcen und tiefgehende Analysen.`
        a1.innerHTML =`Dein perfekter Beruf ist einer, der Transformation und tiefe Analyse erfordert, weil du ein tiefes Verständnis für komplexe und verborgene Themen hast.
        Empfohlene Karrierewege sind:<br>
        <strong>Psychologe: </strong> Deine Fähigkeit, tief in die Psyche einzutauchen und anderen zu helfen, sich zu transformieren, ist in diesem Beruf wertvoll.<br>
        <strong>Finanzberater:</strong>  Besonders in Bereichen wie Investmentbanking oder Risikomanagement kannst du deine analytischen Fähigkeiten einsetzen.<br>
        <strong>Forensiker:</strong>  Deine Fähigkeit, Details zu analysieren und verborgene Informationen zu entdecken, macht dich in diesem Beruf erfolgreich.<br>
        <strong>Therapeut:</strong>  Du kannst anderen helfen, durch transformative Prozesse zu gehen und Heilung zu finden.<br>
        <strong>Forscher:</strong>  Deine Neugier und dein Wunsch, das Unbekannte zu ergründen, passen gut in die Forschung.<br>
        <strong>Investmentbanker:</strong>  Deine Fähigkeit, komplexe finanzielle Strukturen zu verstehen und zu analysieren, ist in diesem Bereich gefragt.<br>
        <strong>Geheimdienst:</strong>  Deine Fähigkeit, Geheimnisse zu entdecken und zu bewahren, macht dich für Sicherheits- und Geheimdienstpositionen geeignet.`
    }
    else if (tenthhr== 9){
        a3.innerHTML=`Schwierigkeiten könnten in Form von kulturellen Missverständnissen, rechtlichen Problemen oder Hindernissen in der Weiterbildung auftreten`
        a2.innerHTML=`Bildung, Reisen und kultureller Austausch sind deine Schlüssel zum Erfolg.`
        a1.innerHTML =`Dein perfekter Beruf ist einer, der Bildung und Reisen erfordert, weil du ein starkes Bedürfnis nach Wissen und Abenteuer hast.
        Empfohlene Karrierewege sind:<br>
        <strong>Professor:</strong>  Deine Fähigkeit, Wissen zu vermitteln und zu forschen, macht dich in der akademischen Welt erfolgreich.<br>
        <strong>Reiseführer: </strong> Deine Liebe zum Reisen und zu neuen Kulturen passt gut zu diesem Beruf.<br>
        <strong>Schriftsteller:</strong>  Besonders in Bereichen wie Reiseberichte oder philosophische Texte kannst du deine Talente einbringen.<br>
        <strong>Philosoph:</strong>  Dein tiefes Bedürfnis nach Sinnsuche und Weisheit macht dich in diesem Bereich erfolgreich.<br>
        <strong>Priester oder spiritueller Lehrer:</strong>  Du kannst anderen helfen, spirituelle Einsichten zu gewinnen und ihren Weg zu finden.<br>
        <strong>Import/Export-Spezialist:</strong>  Deine Fähigkeit, internationale Beziehungen zu knüpfen und zu pflegen, ist in diesem Beruf gefragt.<br>
        <strong>Diplomat: </strong> Deine Fähigkeit, kulturelle Unterschiede zu überbrücken und internationale Beziehungen zu pflegen, macht dich in diesem Bereich erfolgreich.`
    }
    else if (tenthhr== 10){
        a3.innerHTML=`Beruflicher Druck, hohe Erwartungen und die Balance zwischen öffentlichem und privatem Leben könnten Herausforderungen darstellen.`
        a2.innerHTML=`Öffentliche Anerkennung, Ehrgeiz und berufliches Engagement führen dich zum Erfolg.`
        a1.innerHTML =`Dein perfekter Beruf ist einer, der öffentliche Anerkennung und Verantwortung erfordert, weil du ehrgeizig bist und gerne in der Öffentlichkeit stehst.
        Empfohlene Karrierewege sind:<br>
        <strong>CEO:</strong>  Deine Fähigkeit, große Organisationen zu führen und zu leiten, ist in dieser Rolle wertvoll.<br>
        <strong>Politiker: </strong> Dein Wunsch, Einfluss zu nehmen und Veränderungen zu bewirken, passt gut zu einer politischen Karriere.<br>
        <strong>Manager:</strong>  Deine organisatorischen Fähigkeiten und dein Führungsstil machen dich in leitenden Positionen erfolgreich.<br>
        <strong>Richter:</strong>  Deine Fähigkeit, faire und gerechte Entscheidungen zu treffen, ist in diesem Beruf wichtig.<br>
        <strong>Geschäftsführer: </strong> Deine Fähigkeit, Unternehmen zu führen und zu entwickeln, macht dich in dieser Rolle erfolgreich.<br>
        <strong>Offizier: </strong> Deine Disziplin und dein strategisches Denken passen gut zu militärischen oder polizeilichen Führungspositionen.<br>
        <strong>Öffentlichkeitsarbeit:</strong>  Deine Fähigkeit, ein positives öffentliches Image zu pflegen, ist in der PR-Branche gefragt.`
    }
    else if (tenthhr== 11){
        a3.innerHTML=`Probleme könnten durch unzuverlässige Netzwerke, Gruppeninteressen oder unrealistische Ideale entstehen.`
        a2.innerHTML=`Innovation, soziale Netzwerke und kollektive Projekte sind deine Stärken.`
        a1.innerHTML =`Dein perfekter Beruf ist einer, der Innovation und soziale Netzwerke erfordert, weil du gut darin bist, in Gemeinschaften zu arbeiten und neue Ideen zu entwickeln.
        Empfohlene Karrierewege sind:<br>
        <strong>IT-Spezialist:</strong>  Deine Fähigkeit, technische Innovationen zu entwickeln und umzusetzen, ist in der Technologiebranche gefragt.<br>
        <strong>Sozialarbeiter:</strong>  Deine Fähigkeit, Gemeinschaften zu unterstützen und zu stärken, macht dich in diesem Bereich erfolgreich.<br>
        <strong>Wissenschaftler:</strong>  Besonders in innovativen und zukunftsorientierten Bereichen kannst du deine Talente einbringen.<br>
        <strong>Eventmanager:</strong>  Deine Fähigkeit, große Veranstaltungen zu planen und zu organisieren, passt gut zu diesem Beruf.<br>
        <strong>Politiker:</strong>  Besonders in Bereichen, die soziale Veränderungen betreffen, kannst du deine Fähigkeiten einsetzen.<br>
        <strong>Aktivist:</strong>  Dein Wunsch, gesellschaftliche Veränderungen zu bewirken und für soziale Gerechtigkeit zu kämpfen, passt gut zu diesem Beruf.<br>
        <strong>NGO-Arbeiter: </strong> Deine Fähigkeit, für gemeinnützige Organisationen zu arbeiten und gesellschaftlichen Wandel zu fördern, macht dich in diesem Bereich erfolgreich.`
    }
    else if (tenthhr== 12){
        a3.innerHTML=`Herausforderungen könnten durch Isolation, unbewusste Ängste oder eine Neigung zur Selbstaufopferung auftreten.`
        a2.innerHTML=`Rückzug, spirituelle Arbeit und Mitgefühl helfen dir, beruflich erfolgreich zu sein.`
        a1.innerHTML =`Dein perfekter Beruf ist einer, der Mitgefühl und Rückzug erfordert, weil du gut darin bist, dich mit dem Unbewussten und dem Verborgenen zu verbinden.
        Empfohlene Karrierewege sind:<br>
        <strong>Psychologe:</strong>  Deine Fähigkeit, tief in die Psyche einzutauchen und anderen zu helfen, ist in diesem Beruf wertvoll.<br>
        <strong>Künstler: </strong> Besonders in Bereichen, die introspektive und emotionale Ausdrucksformen erfordern, kannst du deine Talente einbringen.<br>
        <strong>Krankenpfleger:</strong>  Deine Fürsorge und dein Wunsch, anderen zu helfen, machen dich in diesem Beruf erfolgreich.<br>
        <strong>Therapeut:</strong>  Deine Fähigkeit, emotionale und spirituelle Heilung zu fördern, ist in diesem Bereich gefragt.<br>
        <strong>Schriftsteller:</strong>  Besonders in Genres wie Poesie, Fantasy oder spirituelle Literatur kannst du deine Kreativität ausleben.<br>
        <strong>Mönch oder spiritueller Lehrer:</strong>  Dein Bedürfnis nach innerem Frieden und spiritueller Erfüllung passt gut zu diesem Beruf.<br>
        <strong>Forschung: </strong> Besonders in Bereichen, die das Verborgene und Mysteriöse betreffen, kannst du deine Talente einbringen.`
    }
    const a4 = document.getElementById("a4");
    const a5 = document.getElementById("a5");
    const a6 = document.getElementById("a6");
    seventhh = sternzeichen[(celestialPositions[10].zeichen+5)%12].planet;
    seventhhr = hausberechnen(celestialPositions[seventhh].grad);
    if (seventhhr== 1){
        a4.innerHTML =`Du könntest deinen Partner in Situationen treffen, in denen du dich stark selbst präsentierst, wie bei sportlichen Aktivitäten, persönlichen Projekten oder Selbstverbesserungskursen. Die Beziehung könnte stark von deinem eigenen Selbstbild und deinem Bedürfnis nach Autonomie geprägt sein.`
        a5.innerHTML =`Dein Partner könnte eine dominante Präsenz haben, mit einem markanten Gesicht und einer starken Ausstrahlung. Möglicherweise hat er eine athletische oder kraftvolle Statur, mit einem energiegeladenen und dynamischen Auftreten.`
        a6.innerHTML =`Die Beziehung könnte von einem starken Gefühl der Autonomie und Selbstbestimmung geprägt sein, wobei beide Partner ihre eigenen Wege gehen, aber dennoch eine enge Bindung haben.`
  }
  if (seventhhr== 2){
    a4.innerHTML =`Dein Partner könnte dir in einem finanziellen oder materiellen Kontext begegnen, z.B. bei der Arbeit, in einer Bank oder einem Geschäft. Die Partnerschaft könnte sich stark um Fragen des gemeinsamen Besitzes, der finanziellen Sicherheit und der Wertschätzung materieller Dinge drehen.`
    a5.innerHTML =`Dein Partner könnte eine harmonische und ästhetische Erscheinung haben, mit einem charmanten Lächeln und einer sanften Ausstrahlung. Möglicherweise hat er eine angenehme Stimme und eine elegante Art, sich zu kleiden.`
    a6.innerHTML =`Finanzielle Angelegenheiten könnten eine wichtige Rolle in der Beziehung spielen, und es könnte eine gegenseitige Unterstützung bei der Sicherung von Ressourcen geben.`
}  
if (seventhhr== 3){
    a4.innerHTML =`Wahrscheinlich triffst du deinen Partner in deiner Nachbarschaft, durch Freunde, bei kurzen Reisen oder über soziale Medien. Die Beziehung könnte von Kommunikation, Austausch von Ideen und gemeinsamen Interessen geprägt sein.`
    a5.innerHTML =`Dein Partner könnte eine expressive und bewegliche Erscheinung haben, mit lebhaften Augen und einer kommunikativen Ausstrahlung. Möglicherweise hat er eine schlanke Gestalt und eine jugendliche Präsenz, die ihn dynamisch und interessant macht.`
    a6.innerHTML =`Kommunikation und Austausch von Ideen könnten den Kern der Beziehung bilden, und es könnte eine partnerschaftliche Dynamik geben, die von einer intellektuellen Verbindung geprägt ist.`
}if (seventhhr== 4){
    a4.innerHTML =`Dein Partner könnte aus deiner Heimat oder durch familiäre Verbindungen kommen, vielleicht auch bei häuslichen Ereignissen oder Renovierungen. Die Beziehung könnte stark von familiären Bindungen, Sicherheit und der gemeinsamen Schaffung eines familiären Umfelds geprägt sein.`
    a5.innerHTML =`Dein Partner könnte eine warme und vertrauensvolle Ausstrahlung haben, mit einem freundlichen Lächeln und einem fürsorglichen Blick. Möglicherweise hat er eine gemütliche Statur und eine familiäre Aura, die Geborgenheit und Sicherheit vermittelt.`
    a6.innerHTML =`Die Beziehung könnte von einem starken familiären Zusammenhalt geprägt sein, und es könnte eine enge Bindung zu den familiären Wurzeln und Traditionen geben.`
}if (seventhhr== 5){
    a4.innerHTML =`Begegnungen könnten in Freizeitaktivitäten, Hobbys, Partys oder kreativen Projekten stattfinden. Die Partnerschaft könnte durch Spielfreude, Romantik, kreative Selbstentfaltung und das Teilen von Hobbys gekennzeichnet sein.`
    a5.innerHTML =`Dein Partner könnte eine charismatische und lebhafte Erscheinung haben, mit einem strahlenden Lächeln und einem spielerischen Blick. Möglicherweise hat er eine auffällige Präsenz und eine verspielte Art, die ihn anziehend und unterhaltsam macht.`
    a6.innerHTML =`Spaß, Kreativität und spontane Abenteuer könnten die Dynamik in der Beziehung bestimmen, und es könnte eine spielerische und lebhafte Atmosphäre herrschen.`
}if (seventhhr== 6){
    a4.innerHTML =`Du könntest deinen Partner bei der Arbeit, durch berufliche Aktivitäten oder in einem gesundheitlichen Kontext treffen. Die Beziehung könnte durch gemeinsame berufliche Interessen, gegenseitige Unterstützung bei der Arbeit oder ein gemeinsames Interesse an Gesundheit und Wohlbefinden geprägt sein.`
    a5.innerHTML =`Dein Partner könnte eine praktische und bodenständige Ausstrahlung haben, mit einem ernsthaften Blick und einem fokussierten Auftreten. Möglicherweise hat er eine solide Statur und eine bescheidene Erscheinung, die ihn zuverlässig und verlässlich macht.`
    a6.innerHTML =`Die Beziehung könnte von einem Gefühl der Verantwortung und Fürsorge geprägt sein, und es könnte eine partnerschaftliche Dynamik geben, die sich auf praktische Unterstützung und gemeinsame Aufgaben konzentriert.`
}if (seventhhr== 7){
    a4.innerHTML =`Möglicherweise triffst du deinen Partner in einer Beziehungssituation oder durch eine Heiratsvermittlung. Die Partnerschaft könnte stark durch Partnerschaftsbedürfnisse, Gleichberechtigung, Kompromissbereitschaft und die Fähigkeit zur Zusammenarbeit geprägt sein.`
    a5.innerHTML =` Dein Partner könnte eine ausgewogene und charmante Erscheinung haben, mit einem harmonischen Gesicht und einem freundlichen Ausdruck. Möglicherweise hat er eine anmutige Präsenz und eine sympathische Art, die ihn beliebt und zugänglich macht.`
    a6.innerHTML =`Ausgleich, Kompromissbereitschaft und Harmonie könnten die Grundlage der Beziehung bilden, und es könnte eine starke gegenseitige Anziehung und Bindung geben.`
}if (seventhhr== 8){
    a4.innerHTML =`Begegnungen könnten in intensiven, transformierenden Situationen stattfinden, z.B. bei psychologischen Beratungen oder durch gemeinsame finanzielle Interessen. Die Partnerschaft könnte durch Tiefgang, Intensität, emotionale Bindung und die Fähigkeit zur gegenseitigen Transformation geprägt sein.`
    a5.innerHTML =`Dein Partner könnte eine mysteriöse und faszinierende Ausstrahlung haben, mit tiefen Augen und einem intensiven Blick. Möglicherweise hat er eine geheimnisvolle Präsenz und eine magnetische Anziehungskraft, die ihn geheimnisvoll und verführerisch macht.`
    a6.innerHTML =`Die Beziehung könnte von Intensität, Leidenschaft und gegenseitiger Transformation geprägt sein, und es könnte eine tiefe emotionale Verbindung geben, die zu Wachstum und Entwicklung führt.`
}if (seventhhr== 9){
    a4.innerHTML =`Wahrscheinlich triffst du deinen Partner im Ausland, bei einer Reise, durch Studium oder in einem kulturellen Umfeld. Die Partnerschaft könnte durch gemeinsame philosophische Überzeugungen, Reiselust, kulturelle Interessen und einen Sinn für Abenteuer geprägt sein.`
    a5.innerHTML =`Dein Partner könnte eine abenteuerlustige und inspirierende Ausstrahlung haben, mit einem offenen Lächeln und einem weiten Blick. Möglicherweise hat er eine athletische Statur und eine unkonventionelle Erscheinung, die ihn interessant und aufregend macht.`
    a6.innerHTML =`Die Beziehung könnte von einem Gefühl der Abenteuerlust und des Wachstums geprägt sein, und es könnte eine gemeinsame Suche nach Wissen, Weisheit und spiritueller Entwicklung geben.`
}if (seventhhr== 10){
    a4.innerHTML =` Dein Partner könnte in einem beruflichen Kontext oder durch öffentliche Auftritte und Karrierewege erscheinen. Die Partnerschaft könnte durch gemeinsame berufliche Ziele, den Wunsch nach öffentlicher Anerkennung und das Streben nach Erfolg und Status geprägt sein.`
    a5.innerHTML =`Dein Partner könnte eine ehrgeizige und professionelle Ausstrahlung haben, mit einem selbstbewussten Auftreten und einem ernsthaften Blick. Möglicherweise hat er eine autoritäre Präsenz und eine prestigeträchtige Erscheinung, die ihn respektiert und bewundert macht.`
    a6.innerHTML =` Die Beziehung könnte von einem gemeinsamen Streben nach Erfolg, Anerkennung und beruflicher Verwirklichung geprägt sein, und es könnte eine partnerschaftliche Dynamik geben, die auf öffentlicher Anerkennung und Prestige basiert.`
}
if (seventhhr== 11){
    a4.innerHTML =`Möglicherweise triffst du deinen Partner durch Freunde, soziale Netzwerke oder in Gruppen und Vereinen. Die Partnerschaft könnte durch gemeinsame soziale Interessen, Gruppenaktivitäten, Freundschaften und das Teilen von Idealen und Visionen geprägt sein.`
    a5.innerHTML =` Dein Partner könnte eine originelle und unkonventionelle Ausstrahlung haben, mit einem eigenwilligen Stil und einem exzentrischen Charme. Möglicherweise hat er eine freigeistige Präsenz und eine kreative Erscheinung, die ihn einzigartig und faszinierend macht.`
    a6.innerHTML =` Gemeinsame Ziele, soziale Netzwerke und Freundschaften könnten die Dynamik in der Beziehung bestimmen, und es könnte eine partnerschaftliche Atmosphäre geben, die von gemeinsamen Idealen und Visionen geprägt ist.`
}   if (seventhhr== 12){
    a4.innerHTML =`Begegnungen könnten in spirituellen oder zurückgezogenen Umgebungen stattfinden, z.B. in Retreats, Krankenhäusern oder durch gemeinnützige Arbeit. Die Partnerschaft könnte durch spirituelle Verbundenheit, Mitgefühl, Rückzug und das Bedürfnis nach Seelenverwandtschaft geprägt sein.`
    a5.innerHTML =`Dein Partner könnte eine spirituelle und träumerische Ausstrahlung haben, mit einem sanften Blick und einer einfühlsamen Präsenz. Möglicherweise hat er eine zurückhaltende Statur und eine sensible Erscheinung, die ihn empfindsam und intuitiv macht.`
    a6.innerHTML =`Die Beziehung könnte von einer tiefen spirituellen Verbundenheit und einem Gefühl der Seelenverwandtschaft geprägt sein, und es könnte eine gemeinsame Suche nach spiritueller Erfüllung und innerer Heilung geben.`
}

    const a7 = document.getElementById("a7");
    const a8 = document.getElementById("a8");
    console.log((celestialPositions[10].zeichen)%12);
    console.log(sternzeichen[(celestialPositions[10].zeichen)%12].planet);
    secondh = sternzeichen[(celestialPositions[10].zeichen)%12].planet;
    secondhr = hausberechnen(celestialPositions[secondh].grad);
    console.log(secondh,secondhr);
    if (secondhr== 1){
        a7.innerHTML = `Ein stark ausgeprägter Sinn für Luxus und Genuss könnte in persönlichen Verbesserungen und Investitionen in hochwertige Kleidung, Accessoires und Wellnessbehandlungen liegen. Es besteht möglicherweise ein Interesse daran, durch persönliche Entwicklung und Stilbewusstsein den eigenen Wert zu betonen.`
        a8.innerHTML = `In Bezug auf die Finanzen könnte der Schwerpunkt darauf liegen, den eigenen Wohlstand durch persönliche Fähigkeiten und Ambitionen zu steigern. Erfolg könnte durch eine geschickte Nutzung individueller Talente und beruflicher Initiativen erreicht werden, wobei finanzielle Stabilität und Wohlstand durch eine ausgewogene Verwaltung der eigenen Interessen und finanziellen Ressourcen erreicht werden könnten.`
    }
    if (secondhr== 2){
        a7.innerHTML = `Ein ausgeprägter Sinn für Luxus und Genuss könnte sich in der Wertschätzung hochwertiger materieller Güter zeigen. Investitionen in Luxusartikel und ein anspruchsvoller Lebensstil könnten dazu dienen, den eigenen materiellen Werten Ausdruck zu verleihen.`
        a8.innerHTML = `In finanzieller Hinsicht könnte die Priorität auf Sicherheit und Stabilität liegen. Finanzieller Erfolg könnte durch konservative Investitionen und langfristige Sparpläne erreicht werden, wobei der Fokus darauf liegen könnte, materielle Ressourcen zu sichern und den Wohlstand durch eine sorgfältige Verwaltung der finanziellen Mittel aufzubauen.`
    }
    if (secondhr== 3){
        a7.innerHTML = `Ein ausgeprägter Sinn für Luxus und Genuss könnte sich in der Wertschätzung von intellektuellen Aktivitäten und neuen Erfahrungen zeigen. Investitionen in Bildung, Reisen und technologische Geräte könnten dazu dienen, den eigenen intellektuellen Horizont zu erweitern und neue Möglichkeiten zu erkunden.`
        a8.innerHTML = `In finanzieller Hinsicht könnte der Fokus darauf liegen, Wohlstand durch Kommunikation, Handel und intellektuelle Aktivitäten zu erreichen. Finanzieller Erfolg könnte durch die Fähigkeit, Informationen zu verarbeiten und zu teilen, sowie durch die Flexibilität, sich an Veränderungen anzupassen und neue Möglichkeiten zu nutzen, erzielt werden.`
    }
    if (secondhr== 4){
        a7.innerHTML = `Ein ausgeprägter Sinn für Luxus und Genuss könnte sich in der Wertschätzung von häuslichem Komfort und familiären Aktivitäten zeigen. Investitionen in Immobilien, Wohnungsverbesserungen und familiäre Unternehmungen könnten dazu dienen, den eigenen Lebensstil zu verschönern und die familiäre Bindung zu stärken.`
        a8.innerHTML = `In finanzieller Hinsicht könnte der Fokus darauf liegen, langfristige Sicherheit und Stabilität für das Zuhause und die Familie zu schaffen. Finanzieller Erfolg könnte durch konservative Investitionen in Immobilien und langfristige Sparpläne erreicht werden, wobei der Schwerpunkt auf der Sicherung des familiären Wohlbefindens und der häuslichen Stabilität liegt.`
    }
    if (secondhr== 5){
        a7.innerHTML = `Ein ausgeprägter Sinn für Luxus und Genuss könnte sich in der Wertschätzung von kreativen Ausdrucksformen und unterhaltsamen Aktivitäten zeigen. Investitionen in Kunst, Unterhaltung und Freizeitaktivitäten könnten dazu dienen, den eigenen Lebensstil zu bereichern und das Leben in vollen Zügen zu genießen.`
        a8.innerHTML = `In finanzieller Hinsicht könnte der Fokus darauf liegen, Wohlstand durch kreative Projekte und unternehmerische Unternehmungen zu erreichen. Finanzieller Erfolg könnte durch die Nutzung kreativer Talente und die Verfolgung von persönlichen Leidenschaften erreicht werden, wobei der Schwerpunkt auf der Schaffung von Freude und Erfüllung liegt.`
    }
    if (secondhr== 6){
        a7.innerHTML = `Ein ausgeprägter Sinn für Luxus und Genuss könnte sich in der Wertschätzung von Gesundheit, Wellness und praktischer Effizienz zeigen. Investitionen in Gesundheitspflege, Arbeitsumfeld und alltägliche Annehmlichkeiten könnten dazu dienen, den eigenen Lebensstil zu verbessern und das Wohlbefinden zu fördern.`
        a8.innerHTML = `In finanzieller Hinsicht könnte der Fokus darauf liegen, Wohlstand durch effiziente Arbeitsmethoden und eine gesunde Lebensweise zu erreichen. Finanzieller Erfolg könnte durch die Ausübung praktischer Fähigkeiten und die Pflege einer gesunden Arbeitsumgebung erreicht werden, wobei der Schwerpunkt auf der Förderung von Wohlbefinden und Effizienz liegt.        `
    }
    if (secondhr== 7){
        a7.innerHTML = `Ein ausgeprägter Sinn für Luxus und Genuss könnte sich in der Wertschätzung von Partnerschaften und sozialen Aktivitäten zeigen. Investitionen in gemeinsame Erlebnisse, ästhetische Schönheit und harmonische Beziehungen könnten dazu dienen, den eigenen Lebensstil zu bereichern und das soziale Umfeld zu genießen.`
        a8.innerHTML = `In finanzieller Hinsicht könnte der Fokus darauf liegen, Wohlstand durch Kooperationen und Partnerschaften zu erreichen. Finanzieller Erfolg könnte durch gemeinsame Unternehmungen, geschäftliche Partnerschaften oder Eheverträge erreicht werden, wobei der Schwerpunkt auf der Schaffung von Win-Win-Situationen und harmonischen Beziehungen liegt.`
    }
    if (secondhr== 8){
        a7.innerHTML = `Ein ausgeprägter Sinn für Luxus und Genuss könnte sich in der Wertschätzung von Tiefe, Intensität und Transformation zeigen. Investitionen in spirituelle Praktiken, psychologische Forschung und persönliches Wachstum könnten dazu dienen, den eigenen Lebensstil zu vertiefen und eine tiefere Bedeutung zu finden.`
        a8.innerHTML = `In finanzieller Hinsicht könnte der Fokus darauf liegen, Wohlstand durch Transformation und Ressourcenmanagement zu erreichen. Finanzieller Erfolg könnte durch kluge Investitionen, Erbschaften oder Versicherungen erreicht werden, wobei der Schwerpunkt auf der Nutzung verborgener Ressourcen und der Bewältigung finanzieller Herausforderungen liegt.`
    }
    if (secondhr== 9){
        a7.innerHTML = `Ein ausgeprägter Sinn für Luxus und Genuss könnte sich in der Wertschätzung von Weite, Freiheit und Abenteuerlust zeigen. Investitionen in Reisen, Bildung und spirituelle Erfahrungen könnten dazu dienen, den eigenen Horizont zu erweitern und das Leben in vollen Zügen zu genießen.`
        a8.innerHTML = `In finanzieller Hinsicht könnte der Fokus darauf liegen, Wohlstand durch Wachstum und Expansion zu erreichen. Finanzieller Erfolg könnte durch Investitionen in ausländische Märkte, höhere Bildung oder philosophische Studien erreicht werden, wobei der Schwerpunkt auf der Suche nach neuen Möglichkeiten und der Erweiterung des geistigen Horizonts liegt.`
    }
    if (secondhr== 10){
        a7.innerHTML = `Ein ausgeprägter Sinn für Luxus und Genuss könnte sich in der Wertschätzung von Prestige, Status und beruflichem Erfolg zeigen. Investitionen in Karriereentwicklung, öffentliches Ansehen und hochwertige Arbeitsmittel könnten dazu dienen, den eigenen Status zu verbessern und berufliche Anerkennung zu erlangen.`
        a8.innerHTML = `In finanzieller Hinsicht könnte der Fokus darauf liegen, Wohlstand durch berufliche Leistung und gesellschaftlichen Einfluss zu erreichen. Finanzieller Erfolg könnte durch eine erfolgreiche Karriere, Führungspositionen oder unternehmerische Unternehmungen erreicht werden, wobei der Schwerpunkt auf der Sicherung von beruflichem Erfolg und gesellschaftlicher Anerkennung liegt.`
    }
    if (secondhr== 11){
        a7.innerHTML = `Ein ausgeprägter Sinn für Luxus und Genuss könnte sich in der Wertschätzung von Gemeinschaft, Innovation und sozialem Wandel zeigen. Investitionen in soziale Projekte, technologische Innovationen und zukunftsweisende Ideen könnten dazu dienen, den eigenen Lebensstil zu verbessern und einen positiven Einfluss auf die Gesellschaft zu haben.`
        a8.innerHTML = `In finanzieller Hinsicht könnte der Fokus darauf liegen, Wohlstand durch Gemeinschaft und Zusammenarbeit zu erreichen. Finanzieller Erfolg könnte durch Investitionen in soziale Unternehmen, Netzwerkbildung oder technologische Innovationen erreicht werden, wobei der Schwerpunkt auf der Schaffung von Wohlstand für die Gemeinschaft und die Förderung von sozialem Wandel liegt.`
    }
    if (secondhr== 12){
        a7.innerHTML = `Ein ausgeprägter Sinn für Luxus und Genuss könnte sich in der Wertschätzung von Spiritualität, Rückzug und innerer Erfüllung zeigen. Investitionen in Meditation, Selbstreflexion und altruistische Tätigkeiten könnten dazu dienen, den eigenen Lebensstil zu vertiefen und eine tiefere innere Zufriedenheit zu finden.`
        a8.innerHTML = `In finanzieller Hinsicht könnte der Fokus darauf liegen, Wohlstand durch Loslassen und spirituelle Transformation zu erreichen. Finanzieller Erfolg könnte durch Spenden, freiwillige Arbeit oder spirituelle Praktiken erreicht werden, wobei der Schwerpunkt auf der inneren Erfüllung und der Verwirklichung höherer Lebensziele liegt.`
    }

}})

