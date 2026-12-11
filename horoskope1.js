const tabelle= document.querySelector("#tabelle");
const menu = document.querySelector(".container1");
const elements2 = document.getElementsByClassName("content2");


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
    const apiKey = "fcb5dbe34c054712a5eedac5c07ef1d2"; // Ersetze durch deinen API-Schlüssel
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
        return ["UTC-9",-9]; 
    } else if (lng >= -150 && lng < -120) {
        return ["UTC-8",-8];
    } else if (lng >= -120 && lng < -90) {
        return ["UTC-7",-7]; 
    } else if (lng >= -90 && lng < -60) {
        return ["UTC-6",-6]; 
    } else if (lng >= -60 && lng < -30) {
        return ["UTC-5",-5]; 
    } else if (lng >= -30 && lng < 0) {
        return ["UTC",0]; 
    } else if (lng >= 0 && lng < 30) {
        return ["UTC+1",1]; 
    } else if (lng >= 30 && lng < 60) {
        return ["UTC+2",2]; 
    } else if (lng >= 60 && lng < 90) {
        return ["UTC+3",3]; 
    } else if (lng >= 90 && lng < 120) {
        return ["UTC+4",4]; 
    } else if (lng >= 120 && lng < 150) {
        return ["UTC+7",7]; 
    } else if (lng >= 150 && lng < 180) {
        return ["UTC+9",9]; 
    } else {
        return "Unbekannte Zeitzone";
    }
}
document.getElementById('stadtsuchen').addEventListener('click', function() {
    searchCity();
});
document.querySelector('.heingabe').addEventListener('submit', async function(event) {
    event.preventDefault();

    const action = event.submitter.value; 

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
        // Sendet Anfrage an API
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
        displayHoroscope(responseData);
    } catch (error) {
        console.error('Fehler beim Abrufen des Horoskops:', error);
        document.getElementById('horoscopeOutput').innerText = 'Fehler beim Abrufen der Horoskopdaten.';
    }}

function displayHoroscope(data) {
    const elements = document.getElementsByClassName("content1");
    document.getElementById("hb").innerHTML = `
    Geburtshoroskop für ${document.getElementById('hvname').value} ${document.getElementById('hnname').value}:`

    if(innerWidth<942){
        document.getElementById("ptable").style.position = "relative";
        document.getElementById("pfeilcontainer").style.position = "relative";
        document.getElementById("ptable").style.left = "23%";
        document.getElementById("pfeilcontainer").style.left = "35%";
    }

// content2 sichtbar machen
    for (let i = 0; i < elements2.length; i++) {
        elements2[i].style.display = "block";
    }
//content1 weg machen
    for (let i = 0; i < elements.length; i++) {
    elements[i].style.display = "none"; 
    }
    const horoscopeOutput = document.getElementById('horoscopeOutput');
    const output = data.output[1]; 

   
    const celestialPositions = [
     { name:"sonne", grad: output.Sun.fullDegree, bild:"sunicon.png"},  
     { name:"jupiter",grad: output.Jupiter.fullDegree,bild: "jupitericon.png"},
     { name:"mond",grad: output.Moon.fullDegree,bild: "mond2.webp" }, 
     { name:"mercury",grad: output.Mercury.fullDegree,bild: "merkur2.png" },
     { name:"venus",grad: output.Venus.fullDegree,bild: "venusicon.png"} ,
     { name:"mars",grad: output.Mars.fullDegree,bild: "mars2.png" },
     { name:"saturn",grad: output.Saturn.fullDegree,bild: "saturn2.png"},
     { name:"uranus",grad: output.Uranus.fullDegree,bild: "uranusicon.png"},
     { name:"neptun",grad: output.Neptune.fullDegree,bild: "neptunicon.png"},
     { name:"pluto",grad: output.Pluto.fullDegree,bild: "pluto2.png" },
    ];
    console.log(celestialPositions[0].bild);
    const planetpositionen ={};
    const chart = document.getElementById("birth-chart");
    const liste= [];
    let planetpositionen2 =[];
    let s =0;

   
    for (const planet in celestialPositions) {
        s=0;
        var position = celestialPositions[planet].grad +180;
        var position = position - output.Ascendant.fullDegree;
        let radians = (position * Math.PI) / 180; 

        const x = 110 + 100 * Math.cos(radians); 
        const y = 110 - 100 * Math.sin(radians); 

        let fx=x;
        let fy=y;
        for (let i = 0; i < planet; i++) {
            const uPlanet = celestialPositions[i];
            const gradDifference = Math.abs(celestialPositions[planet].grad - uPlanet.grad);
        
            if (gradDifference < 15) {
                console.log(planet,gradDifference,uPlanet);
                s=1;
              
                liste.push(planet);
               
              let hasOverlap = "true";
    const minDistance = 15; 
    
    // weitermachen bis es keine überlappungen mehr gibt
    while (hasOverlap == "true") {
        hasOverlap = "false"; 
        console.log("in while")
        for (b in liste){
            if(b<planet&&b>0){
            console.log("hallo");
                let gradDifference2 = Math.abs((celestialPositions[planet].grad - celestialPositions[b].grad+360)%360);
                console.log(celestialPositions[planet].name,gradDifference2,celestialPositions[b].name);
                console.log(gradDifference2);
                if (gradDifference2 < 12.5) { 
                    hasOverlap = true; 
                    const shift = (11-gradDifference2)/2; 
                    console.log(shift);
                    celestialPositions[planet].grad = (celestialPositions[planet].grad + shift);
                    var position = celestialPositions[planet].grad+180;
                    var position = position - output.Ascendant.fullDegree;
                    radians = (position * Math.PI) / 180; 
                
                }
                if (gradDifference2>350) { 
                    hasOverlap = true; 
                    const shift = (11-(360-gradDifference2))/2; 
                    console.log(shift);
                    celestialPositions[planet].grad = ((celestialPositions[planet].grad)- shift);
                    var position = celestialPositions[planet].grad+180;
                    var position = position - output.Ascendant.fullDegree;
                    radians = (position * Math.PI) / 180; 
                
                }
            }}}
              
        }
            
          }
        if(s==1){
            fx = 110 + 130 * Math.cos(radians);  
              fy = 110 - 130 * Math.sin(radians);  
              planetpositionen2[celestialPositions[planet].name] = { fx,fy };
        
              // Linie zeichnen, die den alten Punkt mit der neuen Position verbindet
              const line = document.createElement("div");
              line.className = "line";  
              line.style.position = "absolute";
              line.style.width = `${Math.sqrt((fx - x) ** 2 + (fy - y) ** 2)}px`;  // Länge der Linie
              line.style.height = "0.5px";  
              line.style.background = "black"; 
              line.style.left = `${x}px`;  // Startposition der Linie
              line.style.top = `${y}px`;  // Startposition der Linie
              line.style.transformOrigin = "left center";
              line.style.transform = `rotate(${Math.atan2(fy - y, fx - x)}rad)`;  // Winkel der Linie
              chart.appendChild(line);
              
        }

        console.log(liste);
        
        //planeten hinzufügen
        const planetDiv = document.createElement("div");
        planetDiv.className = "planet";
        planetDiv.style.left = `${fx - 10}px`; 
        planetDiv.style.top = `${fy - 10}px`; 
        planetDiv.style.backgroundImage = `url('${celestialPositions[planet].bild}')`;
    
        chart.appendChild(planetDiv);
        planetpositionen[celestialPositions[planet].name] = { x, y };
    }
    console.log(planetpositionen["mars"]);
    const houses= 12;
    for (let i = 0; i < houses; i++) {
        const houseAngle = ((360 / houses) * i) ;
        const radians = (houseAngle * Math.PI) / 180;

        // Haus-Linie
        const houseLine = document.createElement("div");
        houseLine.className = "house-line";
        houseLine.style.transform = `rotate(${houseAngle}deg)`;
        chart.appendChild(houseLine);
    }
    const aspects = [
        { von: 'sonne', zu: 'mond' },
        { von: 'mercury', zu: 'venus' },
        { von: 'mars', zu: 'mond' },
        { von: 'pluto', zu: 'jupiter' },
        { von: 'neptun', zu: 'uranus' },
        { von: 'sonne', zu: 'saturn' },
        { von: 'venus', zu: 'jupiter' },
    ];
    const offset = 2;
    // Linien für Aspekte hinzufügen
    for(const aspect in aspects) {
        const a = aspects[aspect].von;
        const b = aspects[aspect].zu;
        const von = planetpositionen[a];
        const zu = planetpositionen[b];
        console.log(zu);
            const angle = Math.atan2(zu.y- von.y, zu.x-von.x); // Winkel zwischen den Punkten
            
            console.log(planetpositionen);
            console.log(Math.sqrt((zu.x - von.x) ** 2 + (zu.y - von.y) ** 2));
            const distance = Math.sqrt((zu.x - von.x) ** 2 + (zu.y - von.y) ** 2)+2;
            console.log(distance);
            
            const aspectLine = document.createElement("div");
            aspectLine.className = "aspect-line";
            aspectLine.style.width = `${distance}px`;
            aspectLine.style.left = `${von.x}px`;
            aspectLine.style.top = `${von.y}px`;
            aspectLine.style.transform = `rotate(${angle}rad)`;

            chart.appendChild(aspectLine);
        }
        const sternreihenfolge=[ 
            {name: "Widder", sonne:"Du bist energiegeladen, mutig und voller Tatendrang. Du liebst Herausforderungen und stürzt dich gerne in neue Abenteuer. Deine dynamische und selbstbewusste Natur hilft dir, deine Ziele direkt und entschlossen zu verfolgen."
            , ascendent:"Du trittst energisch, direkt und selbstbewusst auf. Deine dynamische Art zieht die Aufmerksamkeit auf dich und du nimmst Herausforderungen gerne an. Dein natürlicher Enthusiasmus und deine Initiative machen dich oft zum Anführer in neuen Projekten."
            , mond:"Du erlebst Emotionen intensiv und impulsiv. Deine Gefühle sind oft stark und unmittelbar, und du handelst schnell auf deine emotionalen Impulse. Deine direkte Art, Emotionen zu zeigen, kann manchmal als ungeduldig wahrgenommen werden, aber sie verleiht dir auch eine beeindruckende emotionale Energie und Entschlossenheit."
            ,merkur:"Du denkst schnell und entscheidest impulsiv. Deine Kommunikation ist direkt und energisch, oft ohne Umschweife. Du liebst es, neue Ideen zu erkunden und gehst enthusiastisch an intellektuelle Herausforderungen heran. Dein mutiger Denkstil kann inspirierend sein, auch wenn er manchmal zu schnellen Urteilen führt."
            ,mars:"Du bist voller Energie und Tatendrang. Deine Herangehensweise ist direkt und impulsiv, und du handelst oft spontan. Deine Entschlossenheit und dein Mut helfen dir, schnell Ergebnisse zu erzielen. Du liebst Herausforderungen und strebst danach, Pionierarbeit zu leisten."
        ,venus:"Du liebst leidenschaftlich und impulsiv. Deine Herangehensweise in Beziehungen ist direkt und spontan, und du genießt es, aufregende und abenteuerliche Verbindungen einzugehen. Du bist mutig in der Liebe und schätzt Ehrlichkeit und Unabhängigkeit bei deinem Partner."
        ,jupiter:"Du bist voller Tatendrang und Enthusiasmus. Herausforderungen nimmst du mit Begeisterung an und liebst es, neue Projekte zu starten. Dein Mut und deine Risikobereitschaft machen dich oft zu einem Pionier. Glück und Erfüllung findest du, wenn du dich aktiv und energisch in neue Abenteuer stürzt."
        ,saturn:"Du wirst vor Herausforderungen gestellt, die dich lehren, Geduld und Durchhaltevermögen zu entwickeln. Du musst lernen, wie man langfristig plant und handelt, anstatt impulsiv zu reagieren. Deine Fähigkeit, Verantwortung zu übernehmen und deine Energie zu kanalisieren, wird sich im Laufe der Zeit verbessern."
        ,uranus:"Du bist ein Pionier und suchst nach neuen und aufregenden Wegen, um dich auszudrücken. Deine Unabhängigkeit und dein Erfindungsreichtum treiben dich an, traditionelle Normen zu durchbrechen und innovative Ideen zu verfolgen. Du liebst es, Veränderungen voranzutreiben und inspirierst andere durch deinen Mut und deine Originalität."
        ,neptun:"Du hast eine spirituelle und idealistische Natur, die oft mit einem starken Wunsch nach Selbstverwirklichung verbunden ist. Deine Träume und Visionen sind oft kühn und innovativ. Du strebst danach, deine spirituellen Überzeugungen durch mutige Handlungen und neue Initiativen auszudrücken."
        ,pluto:"Du hast eine kraftvolle und transformative Natur, die stark von einem Wunsch nach persönlicher Erneuerung und Selbstverwirklichung geprägt ist. Deine intensive Energie treibt dich an, alte Strukturen zu durchbrechen und neue Wege zu finden, um deine Ziele zu erreichen. Du bist mutig und unerschrocken in deiner Suche nach Veränderung."
    ,},
            {name: "Stier", sonne: "Du bist zuverlässig, geduldig und genießt die schönen Dinge des Lebens. Stabilität und Sicherheit sind dir wichtig, und du arbeitest hart, um materielle und emotionale Sicherheit zu erreichen. Du schätzt Komfort und Beständigkeit in deinem Leben."
            , ascendent:"Du wirkst ruhig, zuverlässig und beständig. Deine Ausstrahlung vermittelt Sicherheit und Stabilität, und du ziehst Menschen durch deine Gelassenheit an. Du schätzt Komfort und Beständigkeit und bist oft ein Fels in der Brandung für andere."
           , mond:"Deine Gefühle sind tief verwurzelt und beständig. Du suchst emotionale Sicherheit und Stabilität und hast ein starkes Bedürfnis nach Komfort und Routine. Deine Sinnlichkeit und dein Bedürfnis nach physischer Zuneigung machen dich zu einem warmen und liebevollen Partner."
        ,merkur:"Deine Denkweise ist praktisch und beständig. Du bevorzugst klare, logische Argumente und brauchst Zeit, um Entscheidungen zu treffen. Deine Kommunikation ist ruhig und bedacht, und du bleibst oft bei bewährten Methoden. Dein realistischer Ansatz hilft dir, stabile und nachhaltige Lösungen zu finden."
    ,mars:"Du bist ausdauernd und geduldig. Deine Herangehensweise ist beständig und du arbeitest hart, um deine Ziele zu erreichen. Deine Entschlossenheit ist unerschütterlich, und du bevorzugst es, in deinem eigenen Tempo voranzukommen. Du bist praktisch und schätzt Sicherheit und Stabilität."
,venus:"Du liebst beständig und sinnlich. Deine Herangehensweise in Beziehungen ist geduldig und du schätzt Stabilität und Sicherheit. Du genießt körperliche Zuneigung und legst großen Wert auf Komfort und materielle Annehmlichkeiten. Deine Loyalität macht dich zu einem zuverlässigen Partner."
,jupiter:"Du schätzt Stabilität und Komfort in deinem Leben. Mit deinem Talent für materielle Sicherheit ziehst du oft Reichtum und Ressourcen an. Dein Genuss an den schönen Dingen des Lebens und deine Fähigkeit, langfristige Pläne zu schmieden, bringen dir Zufriedenheit. Du findest Erfüllung in der Pflege von Stabilität und Beständigkeit."
,saturn:"Du wirst lernen, materielle und emotionale Sicherheit durch harte Arbeit und Beständigkeit zu erreichen. Geduld und Ausdauer sind wichtige Lektionen für dich. Du wirst entdecken, wie du durch beharrliche Anstrengung stabile und dauerhafte Grundlagen für dein Leben schaffen kannst."
        ,uranus:"Du strebst nach Veränderungen und Innovationen in Bezug auf materielle und finanzielle Sicherheit. Du hast ein Talent dafür, neue Wege zu finden, um Werte und Ressourcen zu verwalten. Deine Herangehensweise an Besitz und Stabilität ist unkonventionell und du suchst nach Freiheit in diesen Bereichen."
        ,neptun:"Du suchst nach spiritueller Erfüllung durch materielle und sinnliche Erfahrungen. Deine idealistische Natur verbindet sich mit einem starken Bedürfnis nach Sicherheit und Komfort. Du strebst danach, Schönheit und spirituelle Werte in deinem alltäglichen Leben zu integrieren."
        ,pluto:"Du hast eine tiefe und entschlossene Natur, die stark von einem Wunsch nach materieller Sicherheit und Stabilität geprägt ist. Deine transformative Energie treibt dich an, alte Gewohnheiten und Strukturen zu erneuern und neue Wege zu finden, um Werte und Ressourcen zu verwalten. Du strebst danach, Macht und Kontrolle in deinem Leben zu erlangen."
        ,},
            {name: "Zwillinge",sonne: "Du bist neugierig, kommunikativ und vielseitig interessiert. Du liebst es, Neues zu lernen und dich mit verschiedenen Themen zu beschäftigen. Deine Anpassungsfähigkeit und dein schnelles Denken machen dich zu einem hervorragenden Gesprächspartner und Wissensvermittler."
            , ascendent:"Du erscheinst kommunikativ, neugierig und vielseitig. Deine lebhafte und gesellige Art macht dich zu einem hervorragenden Gesprächspartner. Du liebst es, neue Informationen zu sammeln und zu teilen, und bist immer auf der Suche nach intellektuellen Anregungen."
            , mond:"Du erlebst Emotionen auf eine intellektuelle und neugierige Weise. Du verarbeitest deine Gefühle oft durch Gespräche und den Austausch von Gedanken. Deine emotionale Natur ist flexibel und anpassungsfähig, und du genießt es, dich mit verschiedenen Perspektiven auseinanderzusetzen."
        ,merkur:"Du bist vielseitig interessiert und hast einen schnellen Verstand. Du liebst es, Informationen zu sammeln und zu teilen und bist ein begnadeter Kommunikator. Deine Flexibilität und Neugier führen dazu, dass du in vielen Bereichen glänzt. Du fühlst dich in sozialen Situationen wohl und kannst leicht Kontakte knüpfen."
    ,mars:"Du bist vielseitig und anpassungsfähig. Deine Herangehensweise ist flexibel und du liebst es, neue Ideen zu erkunden. Deine Energie richtet sich oft auf intellektuelle und kommunikative Aktivitäten. Du bist geschickt darin, mehrere Projekte gleichzeitig zu jonglieren und behältst dabei immer deine Neugier."
    ,venus:"Du liebst vielseitig und kommunikativ. Deine Herangehensweise in Beziehungen ist neugierig und verspielt, und du suchst nach intellektueller Stimulation. Du genießt den Austausch von Ideen und fühlst dich zu Partnern hingezogen, die deine Liebe zur Vielfalt und zum Gespräch teilen."
    ,jupiter:"Du liebst es, dein Wissen zu erweitern und dich mit verschiedenen Themen zu beschäftigen. Deine kommunikative und neugierige Natur führt dich zu ständigem Lernen und Austausch. Du findest Glück und Erfüllung durch intellektuelle Stimulation und den Austausch mit anderen."
    ,saturn:"Du wirst dazu aufgefordert, deine Kommunikationsfähigkeiten und intellektuellen Fähigkeiten zu strukturieren und zu verfeinern. Du lernst, klar und präzise zu denken und zu kommunizieren. Deine Herausforderung besteht darin, Informationen kritisch zu hinterfragen und dich auf wesentliche Details zu konzentrieren."
    ,uranus:"Du bist geistig flexibel und immer auf der Suche nach neuen Informationen und Ideen. Deine Kommunikation ist originell und du hast ein Talent dafür, innovative Lösungen für komplexe Probleme zu finden. Du bist offen für Veränderungen und passt dich leicht neuen Situationen an."
    ,neptun:"Du hast eine lebhafte und vielseitige Fantasie, die sich oft in kreativen und intellektuellen Aktivitäten ausdrückt. Deine Kommunikationsfähigkeiten sind inspiriert und du hast ein Talent dafür, komplexe spirituelle Konzepte auf verständliche Weise zu vermitteln. Du suchst nach spiritueller Erfüllung durch Wissen und Austausch."
    ,pluto:"Du hast eine scharfsinnige und neugierige Natur, die stark von einem Wunsch nach intellektueller Erneuerung und Kommunikation geprägt ist. Deine transformative Energie treibt dich an, alte Denkweisen und Kommunikationsmethoden zu hinterfragen und neue Wege des Ausdrucks und Lernens zu finden. Du bist geschickt darin, tief in komplexe Themen einzutauchen und verborgene Wahrheiten aufzudecken."
    ,},
            {name: "Krebs", sonne:"Du bist einfühlsam, fürsorglich und familienorientiert. Deine emotionale Tiefe und dein starkes Bedürfnis nach Geborgenheit führen dazu, dass du dich um deine Liebsten kümmerst. Du schätzt häusliche Harmonie und fühlst dich am wohlsten in einer vertrauten Umgebung."
            ,ascendent:"Du wirkst fürsorglich, sensibel und beschützend. Deine warmherzige und emotionale Natur zieht Menschen an, die sich in deiner Nähe sicher und geborgen fühlen. Du hast ein starkes Bedürfnis nach emotionaler Verbindung und schaffst gerne ein harmonisches Umfeld."
            , mond:"Du bist tief emotional und sehr empfindsam. Deine Gefühle sind stark und du hast ein großes Bedürfnis nach Geborgenheit und Nähe. Du bist fürsorglich und schützend gegenüber deinen Liebsten und suchst in deinen Beziehungen emotionale Tiefe und Beständigkeit."
        ,merkur:"Deine Gedanken sind stark von deinen Emotionen beeinflusst. Du kommunizierst einfühlsam und hast ein gutes Gespür für die Bedürfnisse anderer. Deine Intuition leitet dich oft und du fühlst dich zu nostalgischen und häuslichen Themen hingezogen. Deine fürsorgliche Art zeigt sich auch in deiner Kommunikation."
    ,mars:"Du handelst einfühlsam und beschützend. Deine Herangehensweise ist oft von deinen Emotionen geleitet und du setzt deine Energie ein, um deine Liebsten zu schützen und zu unterstützen. Du bist kreativ und intuitiv und bevorzugst es, in einer vertrauten Umgebung zu agieren."
    ,venus:"Du liebst fürsorglich und beschützend. Deine Herangehensweise in Beziehungen ist emotional und du suchst nach Geborgenheit und Nähe. Du bist einfühlsam und zeigst deine Liebe durch Fürsorge und Zuneigung. Familie und häusliche Harmonie sind dir sehr wichtig."
    ,jupiter:"Du hast eine starke emotionale Tiefe und ein großes Bedürfnis nach Fürsorge und Geborgenheit. Familiäre Bindungen und häusliche Harmonie sind dir sehr wichtig. Mit deinem Mitgefühl und deiner Großzügigkeit unterstützt du gerne deine Liebsten. Glück und Erfüllung findest du, wenn du anderen helfen und eine warme, liebevolle Umgebung schaffen kannst."
    ,saturn:"Du wirst lernen, emotionale Sicherheit und Stabilität zu entwickeln. Deine Herausforderung besteht darin, eine Balance zwischen persönlicher Fürsorge und Verantwortung zu finden. Du wirst entdecken, wie du deine emotionalen Bedürfnisse mit deinen familiären Verpflichtungen in Einklang bringst."
    ,uranus:"Du suchst nach unkonventionellen Wegen, um emotionale Sicherheit und familiäre Bindungen zu gestalten. Du hast eine starke intuitive Natur und fühlst dich zu alternativen Lebensstilen hingezogen. Deine Herangehensweise an Heim und Familie ist innovativ und du förderst Freiheit und Individualität innerhalb dieser Strukturen."
    ,neptun:"Du suchst nach emotionaler und spiritueller Erfüllung in deinen familiären Bindungen und in deinem Zuhause. Deine intuitive und fürsorgliche Natur führt dazu, dass du tief mit den Gefühlen anderer verbunden bist. Du strebst danach, eine Atmosphäre der Liebe und des Mitgefühls zu schaffen."
    ,pluto:"Du hast eine tief emotionale und intuitive Natur, die stark von einem Wunsch nach emotionaler Erneuerung und familiärer Transformation geprägt ist. Deine intensive Energie treibt dich an, alte emotionale Muster und familiäre Strukturen zu durchbrechen und neue Wege zu finden, um emotionale Sicherheit und Geborgenheit zu schaffen. Du strebst danach, tiefe und bedeutungsvolle Verbindungen mit deinen Liebsten zu entwickeln."   
    ,},
            {name: "Löwe", sonne:"Du strahlst Selbstbewusstsein, Kreativität und Charisma aus. Du liebst es, im Mittelpunkt der Aufmerksamkeit zu stehen und genießt es, bewundert zu werden. Deine großzügige und leidenschaftliche Natur macht dich zu einem geborenen Anführer und Entertainer."
            , ascendent:"Du trittst selbstbewusst, großzügig und charismatisch auf. Deine Ausstrahlung zieht automatisch die Aufmerksamkeit auf dich und du genießt es, im Mittelpunkt zu stehen. Deine kreative und leidenschaftliche Natur macht dich zu einer inspirierenden Persönlichkeit."
            , mond:"Deine Emotionen sind leidenschaftlich und großzügig. Du zeigst deine Gefühle offen und erwartest Anerkennung und Bewunderung. Deine warme und charismatische Art zieht Menschen an, und du liebst es, im Mittelpunkt der Aufmerksamkeit zu stehen und geliebt zu werden."
        ,merkur:"Du denkst kreativ und selbstbewusst. Deine Kommunikation ist leidenschaftlich und oft dramatisch, was dich zu einem charismatischen Redner macht. Du drückst deine Ideen mit Überzeugung aus und suchst Anerkennung für deine Gedanken. Deine positive Ausstrahlung inspiriert andere."
    ,mars:"Du handelst selbstbewusst und leidenschaftlich. Deine Herangehensweise ist kreativ und dramatisch, und du liebst es, im Rampenlicht zu stehen. Deine Energie richtet sich auf Selbstausdruck und persönliche Projekte. Du bist stolz auf deine Fähigkeiten und strebst danach, Anerkennung zu erlangen."
    ,venus:"Du liebst großzügig und leidenschaftlich. Deine Herangehensweise in Beziehungen ist dramatisch und du genießt es, im Mittelpunkt der Aufmerksamkeit zu stehen. Du bist loyal und erwartest Bewunderung und Anerkennung. Deine warme und charismatische Natur zieht viele Bewunderer an."
    ,jupiter:"Du strahlst Charisma und Kreativität aus und genießt es, im Mittelpunkt der Aufmerksamkeit zu stehen. Deine Großzügigkeit und dein Selbstbewusstsein helfen dir, in kreativen oder künstlerischen Bereichen erfolgreich zu sein. Du findest Glück und Erfüllung durch Selbstausdruck und das Teilen deiner Talente mit der Welt."
    ,saturn:"Du wirst dazu aufgefordert, dein kreatives Potenzial und dein Selbstbewusstsein zu entwickeln. Du lernst, wie du deine Talente auf verantwortungsbewusste Weise ausdrücken kannst. Deine Herausforderung besteht darin, eine Balance zwischen Selbstausdruck und Verantwortung gegenüber anderen zu finden."
    ,uranus:"Du drückst deine Kreativität und Individualität auf einzigartige und oft dramatische Weise aus. Du liebst es, im Rampenlicht zu stehen und suchst nach neuen Wegen, um deine Talente zu zeigen. Deine unkonventionelle Art und dein Wunsch nach Selbstverwirklichung inspirieren andere."
    ,neptun:"Du hast eine kreative und romantische Natur, die oft von großen Visionen und idealistischen Träumen inspiriert wird. Du strebst danach, deine spirituellen Überzeugungen durch kreative Selbstdarstellung und leidenschaftliche Bestrebungen auszudrücken. Deine künstlerischen Fähigkeiten sind stark von deiner Vorstellungskraft geprägt."
    ,pluto:"Du hast eine kraftvolle und kreative Natur, die stark von einem Wunsch nach persönlicher Erneuerung und Selbstausdruck geprägt ist. Deine transformative Energie treibt dich an, alte Selbstbilder und kreative Projekte zu hinterfragen und neue Wege zu finden, um deine Talente und Fähigkeiten zu zeigen. Du bist leidenschaftlich und entschlossen in deiner Suche nach persönlicher Macht und Einfluss."  
    ,},
            {name: "Jungfrau", sonne:"Du bist analytisch, praktisch und detailorientiert. Deine Fähigkeit, Probleme zu lösen und effizient zu arbeiten, macht dich zu einem wertvollen Teammitglied. Du schätzt Ordnung und Genauigkeit und strebst danach, in allem, was du tust, Perfektion zu erreichen."
            , ascendent:"Du wirkst analytisch, praktisch und detailorientiert. Deine methodische und organisierte Art zieht Menschen an, die deine Präzision und Effizienz schätzen. Du achtest auf kleine Details und strebst danach, in allem, was du tust, Perfektion zu erreichen."
            , mond:"Du erlebst Emotionen auf eine analytische und zurückhaltende Weise. Du fühlst dich am wohlsten, wenn dein Leben in geordneten Bahnen verläuft und du dich nützlich fühlen kannst. Deine praktische und hilfsbereite Natur zeigt sich in deiner Fürsorge für andere und deinem Bedürfnis, Probleme zu lösen."
        ,merkur:"Deine Denkweise ist analytisch und detailorientiert. Du bist methodisch und strebst nach Perfektion in deiner Kommunikation. Deine Fähigkeit, präzise zu analysieren und logische Schlüsse zu ziehen, macht dich zu einem exzellenten Problemlöser. Du bevorzugst klare und sachliche Kommunikation."
    ,mars:"Du handelst analytisch und präzise. Deine Herangehensweise ist methodisch und du legst großen Wert auf Effizienz und Detailgenauigkeit. Deine Energie richtet sich auf praktische Aufgaben und du strebst danach, alles, was du tust, zu perfektionieren. Du bist hilfsbereit und arbeitest gerne im Dienst anderer."
    ,venus:"Du liebst analytisch und praktisch. Deine Herangehensweise in Beziehungen ist vorsichtig und du legst großen Wert auf Zuverlässigkeit und Ordnung. Du zeigst deine Liebe durch praktische Hilfe und Aufmerksamkeit für Details. Du suchst nach einem Partner, der deine Werte teilt und auf den du dich verlassen kannst."
    ,jupiter:"Deine analytische und detailorientierte Natur hilft dir, präzise zu arbeiten und Probleme effizient zu lösen. Du findest Glück und Erfüllung, wenn du praktische Lösungen findest und deinen Beitrag zu einem gut funktionierenden System leistest. Deine Fähigkeit, anderen durch deinen Dienst zu helfen, bringt dir große Zufriedenheit."
    ,saturn:"Du wirst lernen, deine praktischen Fähigkeiten und dein analytisches Denken zu verfeinern. Du wirst dazu aufgefordert, Disziplin und Genauigkeit in deinem täglichen Leben zu entwickeln. Deine Herausforderung besteht darin, deine Perfektionismus-Tendenzen in gesunde Bahnen zu lenken."
    ,uranus:"Du strebst nach Veränderungen und Innovationen in deinem täglichen Leben und Arbeitsumfeld. Du hast ein Talent dafür, effiziente und unkonventionelle Methoden zu entwickeln, um Probleme zu lösen. Deine Herangehensweise an Gesundheit und Routine ist originell und du suchst nach Freiheit in diesen Bereichen."
    ,neptun:"Du suchst nach spiritueller Erfüllung durch praktische und dienstorientierte Aktivitäten. Deine analytische Natur verbindet sich mit einem starken Mitgefühl und dem Wunsch, anderen zu helfen. Du strebst danach, spirituelle Prinzipien in deinem täglichen Leben zu verwirklichen."
    ,pluto:"Du hast eine analytische und methodische Natur, die stark von einem Wunsch nach praktischer Erneuerung und Effizienz geprägt ist. Deine transformative Energie treibt dich an, alte Gewohnheiten und Arbeitsmethoden zu hinterfragen und neue Wege zu finden, um deine Aufgaben und Pflichten zu erfüllen. Du strebst danach, tiefe und bedeutungsvolle Veränderungen in deinem täglichen Leben und deiner Gesundheit herbeizuführen."  
    ,},
            {name: "Waage", sonne:"Du bist charmant, diplomatisch und harmoniebedürftig. Du strebst nach Ausgeglichenheit und Schönheit in deinem Leben und setzt dich für Gerechtigkeit und Fairness ein. Deine Fähigkeit, Konflikte zu lösen und Beziehungen zu pflegen, macht dich zu einem geschätzten Freund und Partner."
            , ascendent:"Du erscheinst charmant, diplomatisch und harmoniebedürftig. Deine freundliche und ausgewogene Art zieht Menschen an, die deine Fähigkeit schätzen, Harmonie und Gleichgewicht zu schaffen. Du hast ein natürliches Gespür für Ästhetik und Beziehungen."
            , mond:"Du suchst emotionale Harmonie und Gleichgewicht in deinem Leben. Deine Gefühle sind stark von deinen Beziehungen beeinflusst, und du strebst danach, Konflikte zu vermeiden und Frieden zu bewahren. Du hast ein starkes Bedürfnis nach Partnerschaft und schätzt Ästhetik und Schönheit."
        ,merkur:"Du denkst diplomatisch und suchst nach Harmonie. Deine Kommunikation ist charmant und höflich, und du legst großen Wert auf Fairness und Gleichgewicht. Du bist gut darin, verschiedene Perspektiven zu berücksichtigen und suchst oft nach Kompromissen. Dein Sinn für Ästhetik spiegelt sich auch in deinem Kommunikationsstil wider."
    ,mars:"Du handelst diplomatisch und kooperativ. Deine Herangehensweise ist ausgewogen und du legst großen Wert auf Harmonie und Fairness. Deine Energie richtet sich auf Partnerschaften und du bist geschickt darin, Kompromisse zu finden und Konflikte zu lösen. Du bevorzugst es, im Team zu arbeiten."
    ,venus:"Du liebst charmant und diplomatisch. Deine Herangehensweise in Beziehungen ist harmonisch und du strebst nach Ausgeglichenheit und Schönheit. Du bist ein natürlicher Romantiker und suchst nach einem Partner, der deine Liebe zur Ästhetik und zur Partnerschaft teilt. Du legst großen Wert auf Fairness und Gleichgewicht."
    ,jupiter:"Du strebst nach Harmonie und Gleichgewicht in deinem Leben. Mit deinem starken Gerechtigkeitsempfinden und deinem Talent für Diplomatie bringst du Schönheit und Ausgewogenheit in deine Umgebung. Glück und Erfüllung findest du in harmonischen Beziehungen und in der Schaffung von Schönheit und Gleichgewicht."
    ,saturn:"Du wirst lernen, Verantwortung in Beziehungen und Partnerschaften zu übernehmen. Deine Herausforderung besteht darin, Balance und Gerechtigkeit in deinen Interaktionen mit anderen zu finden. Du wirst entdecken, wie du harmonische und stabile Beziehungen aufbauen kannst."
    ,uranus:"Du suchst nach unkonventionellen und fortschrittlichen Wegen, um Beziehungen und Partnerschaften zu gestalten. Du bist offen für neue Beziehungsmodelle und suchst nach Gleichberechtigung und Freiheit in deinen Verbindungen. Deine Herangehensweise an Schönheit und Ästhetik ist innovativ."
    ,neptun:"Du hast eine idealistische und romantische Natur, die stark von einem Wunsch nach Harmonie und Gleichgewicht in Beziehungen geprägt ist. Deine Visionen von Schönheit und Gerechtigkeit treiben dich an, nach spiritueller Erfüllung in Partnerschaften und künstlerischen Bestrebungen zu suchen."
    ,pluto:"Du hast eine tiefgründige und diplomatische Natur, die stark von einem Wunsch nach Beziehungs- und sozialer Erneuerung geprägt ist. Deine transformative Energie treibt dich an, alte Beziehungsmuster und soziale Strukturen zu hinterfragen und neue Wege zu finden, um Harmonie und Gleichgewicht zu schaffen. Du bist entschlossen, tiefgreifende und bedeutungsvolle Verbindungen mit anderen zu entwickeln."   
    ,},
            {name: "Skorpion", sonne:"Du bist intensiv, leidenschaftlich und geheimnisvoll. Deine tiefe emotionale Natur und dein starkes Bedürfnis nach Transformation und Erneuerung treiben dich an. Du bist entschlossen und fähig, große Veränderungen in deinem Leben herbeizuführen."
            , ascendent:"Du wirkst intensiv, leidenschaftlich und geheimnisvoll. Deine kraftvolle und magnetische Ausstrahlung zieht Menschen an, die von deiner tiefen emotionalen Natur fasziniert sind. Du hast eine starke Präsenz und eine bemerkenswerte Fähigkeit, Transformationen herbeizuführen."
            , mond:"Deine Emotionen sind intensiv und tiefgründig. Du erlebst Gefühle oft in Extremen und suchst nach tiefen und transformierenden emotionalen Erfahrungen. Deine Leidenschaft und dein starkes Bedürfnis nach emotionaler Ehrlichkeit machen dich zu einem intensiven und loyalen Partner."
        ,merkur:"Deine Denkweise ist tiefgründig und intensiv. Du suchst nach verborgenen Wahrheiten und hast eine scharfe Beobachtungsgabe. Deine Kommunikation ist direkt und manchmal konfrontativ, aber immer ehrlich. Du hast ein Talent dafür, komplexe Themen zu durchdringen und transformative Ideen zu entwickeln."
    ,mars:"Du handelst intensiv und entschlossen. Deine Herangehensweise ist tiefgründig und du scheust dich nicht vor Herausforderungen. Deine Energie richtet sich auf transformative und oft geheimnisvolle Projekte. Du bist leidenschaftlich und setzt alles daran, deine Ziele zu erreichen."
    ,venus:"Du liebst intensiv und leidenschaftlich. Deine Herangehensweise in Beziehungen ist tiefgründig und du suchst nach emotionaler Ehrlichkeit und Tiefe. Du bist äußerst loyal und erwartest dasselbe von deinem Partner. Deine starke emotionale Bindung kann transformative Kräfte in einer Beziehung freisetzen."
    ,jupiter:"Deine intensive und leidenschaftliche Natur sucht oft nach tiefen, transformierenden Erfahrungen. Mit deinem Bedürfnis, die Geheimnisse des Lebens zu erforschen, bewirkst du oft große Veränderungen. Glück und Erfüllung findest du durch deine Fähigkeit, Krisen zu überwinden und gestärkt daraus hervorzugehen, sowie durch deine tiefe emotionale Bindung zu anderen."
    ,saturn:"Du wirst dazu aufgefordert, tiefgehende emotionale Transformationen und persönliche Erneuerung zu durchlaufen. Deine Herausforderung besteht darin, deine Ängste und Unsicherheiten zu konfrontieren und zu überwinden. Du wirst lernen, wie du durch Intensität und Hingabe wahre Macht und Kontrolle erlangst."
    ,uranus:"Du strebst nach tiefen und transformativen Veränderungen in deinem Leben. Deine intensive und leidenschaftliche Natur treibt dich dazu, alte Strukturen zu durchbrechen und neue, unkonventionelle Wege zu finden. Deine Herangehensweise an Macht und Kontrolle ist einzigartig und du suchst nach emotionaler und psychologischer Freiheit."
    ,neptun:"Du hast eine tiefe und mystische Natur, die oft von intensiven spirituellen und emotionalen Erfahrungen geprägt ist. Deine Suche nach Wahrheit und Transformation treibt dich an, tief in die Mysterien des Lebens einzutauchen. Du strebst danach, deine spirituellen Überzeugungen durch tiefgreifende persönliche Veränderungen auszudrücken."
    ,pluto:"Du hast eine intensive und mystische Natur, die stark von einem Wunsch nach tiefgreifender Erneuerung und persönlicher Transformation geprägt ist. Deine kraftvolle Energie treibt dich an, alte Muster und Verhaltensweisen zu durchbrechen und neue Wege zu finden, um deine inneren Kräfte und Ressourcen zu nutzen. Du bist entschlossen, tiefe und bedeutungsvolle Veränderungen in deinem Leben herbeizuführen."   
    ,},
            {name: "Schütze", sonne:"Du bist optimistisch, abenteuerlustig und wissbegierig. Du liebst es, neue Horizonte zu erkunden und suchst ständig nach Wissen und Weisheit. Deine Begeisterung und dein Idealismus inspirieren nicht nur dich selbst, sondern auch die Menschen um dich herum."
            , ascendent:"Du trittst optimistisch, abenteuerlustig und enthusiastisch auf. Deine offene und begeisterte Art zieht Menschen an, die deine Leidenschaft für das Leben und deine Suche nach Wissen und Wahrheit teilen. Du liebst es, neue Horizonte zu erkunden und inspirierst andere durch deine positive Einstellung."
            , mond:"Du erlebst Emotionen auf eine offene und enthusiastische Weise. Du suchst nach Freiheit und Abenteuer in deinen emotionalen Erfahrungen und hast ein starkes Bedürfnis nach Wachstum und Wissen. Deine optimistische und fröhliche Natur inspiriert andere und macht dich zu einem angenehmen Begleiter."
        ,merkur:"Du denkst optimistisch und visionär. Deine Kommunikation ist offen und ehrlich, oft mit einem philosophischen oder idealistischen Einschlag. Du liebst es, über große Ideen und Konzepte zu sprechen und suchst ständig nach Wissen und Weisheit. Dein Enthusiasmus kann ansteckend sein."
    ,mars:"Du handelst optimistisch und abenteuerlustig. Deine Herangehensweise ist enthusiastisch und du liebst es, neue Horizonte zu erkunden. Deine Energie richtet sich auf Reisen, Bildung und philosophische Bestrebungen. Du strebst danach, deine Freiheit zu bewahren und neue Erfahrungen zu sammeln."
    ,venus:"Du liebst optimistisch und abenteuerlustig. Deine Herangehensweise in Beziehungen ist offen und du suchst nach Freiheit und neuen Erfahrungen. Du bist ehrlich und direkt in deiner Kommunikation und schätzt einen Partner, der deine Begeisterung für das Leben und das Lernen teilt."
    ,jupiter:"Du bist abenteuerlustig und optimistisch und liebst es, neue Horizonte zu erkunden. Deine Begeisterung für Reisen, Philosophie und spirituelle Erkenntnisse inspiriert nicht nur dich, sondern auch andere. Du findest Glück und Erfüllung, indem du deinen Horizont erweiterst und deine Abenteuerlust auslebst."
    ,saturn:"Du wirst lernen, deine philosophischen und spirituellen Überzeugungen zu strukturieren und zu festigen. Deine Herausforderung besteht darin, Disziplin und Verantwortungsbewusstsein in deine Suche nach Wissen und Wahrheit zu integrieren. Du wirst entdecken, wie du deine Ideale in praktische Handlungen umsetzen kannst."
    ,uranus:"Du bist ein wahrer Abenteurer und suchst nach neuen Horizonten, sowohl geistig als auch physisch. Deine Liebe zur Freiheit und deine unkonventionellen Ansichten treiben dich an, traditionelle Glaubenssysteme und Philosophien zu hinterfragen. Du strebst danach, deine eigenen Wege zu gehen und inspirierst andere durch deine Offenheit und deinen Forschergeist."
    ,neptun:"Du hast eine optimistische und philosophische Natur, die stark von einem Wunsch nach spiritueller Wahrheit und Weisheit geprägt ist. Deine Visionen und Ideale treiben dich an, neue Horizonte zu erkunden und deine spirituellen Überzeugungen durch Reisen und Lernen zu erweitern."
    ,pluto:"Du hast eine kraftvolle und optimistische Natur, die stark von einem Wunsch nach philosophischer Erneuerung und Expansion geprägt ist. Deine transformative Energie treibt dich an, alte Glaubenssysteme und Weltanschauungen zu hinterfragen und neue Wege zu finden, um deine spirituellen und intellektuellen Ziele zu erreichen. Du strebst danach, tiefe und bedeutungsvolle Veränderungen in deinem Denken und deiner Weltanschauung herbeizuführen." 
    ,},
            {name: "Steinbock", sonne:"Du bist diszipliniert, ehrgeizig und zielorientiert. Du strebst nach Erfolg und Anerkennung durch harte Arbeit und Ausdauer. Deine Fähigkeit, langfristige Ziele zu setzen und systematisch darauf hinzuarbeiten, bringt dir großen Erfolg und Zufriedenheit."
            , ascendent:"Du wirkst diszipliniert, ehrgeizig und verantwortungsbewusst. Deine ernsthafte und zielorientierte Art zieht Menschen an, die deine Zuverlässigkeit und deinen Sinn für Struktur schätzen. Du strebst nach Erfolg und Anerkennung durch harte Arbeit und Ausdauer."
            , mond:"Du erlebst Emotionen auf eine kontrollierte und disziplinierte Weise. Du suchst nach Sicherheit und Stabilität und hast ein starkes Bedürfnis, deine Gefühle unter Kontrolle zu halten. Deine Ernsthaftigkeit und Verantwortungsbewusstsein machen dich zu einem verlässlichen und treuen Partner."
        ,merkur:"Deine Denkweise ist strukturiert und zielorientiert. Du kommunizierst klar und pragmatisch und legst großen Wert auf Effizienz und Produktivität. Deine Fähigkeit, langfristige Pläne zu entwickeln und diszipliniert zu arbeiten, hilft dir, deine Ziele zu erreichen. Du bevorzugst sachliche und ernsthafte Gespräche."
    ,mars:"Du handelst diszipliniert und zielorientiert. Deine Herangehensweise ist strukturiert und du arbeitest hart, um deine langfristigen Ziele zu erreichen. Deine Energie richtet sich auf berufliche Ambitionen und du strebst nach Erfolg und Anerkennung. Du bist verantwortungsbewusst und ausdauernd."
    ,venus:"Du liebst verantwortungsbewusst und zielorientiert. Deine Herangehensweise in Beziehungen ist ernsthaft und du suchst nach Stabilität und langfristigen Verpflichtungen. Du zeigst deine Liebe durch praktische Unterstützung und strebst nach einem Partner, der deine Ambitionen und Werte teilt."
    ,jupiter:"Du bist diszipliniert und zielorientiert und strebst nach beruflichem Erfolg und Anerkennung. Mit deiner Fähigkeit, langfristige Ziele zu setzen und systematisch darauf hinzuarbeiten, erreichst du großen Erfolg und Zufriedenheit. Du findest Glück und Erfüllung in der Erreichung deiner beruflichen Ambitionen und der Schaffung stabiler Strukturen."
        ,saturn:"Du wirst dazu aufgefordert, deine beruflichen Ziele und Ambitionen mit Disziplin und Ausdauer zu verfolgen. Deine Herausforderung besteht darin, Verantwortung und Reife in deinem Streben nach Erfolg zu zeigen. Du wirst lernen, wie du durch harte Arbeit und Entschlossenheit langfristige Erfolge erzielen kannst."
        ,uranus:"Du strebst nach Veränderungen und Innovationen in Bezug auf Karriere und öffentliche Anerkennung. Du hast ein Talent dafür, neue Wege zu finden, um berufliche Ziele zu erreichen und traditionelle Strukturen zu reformieren. Deine Herangehensweise an Autorität und Erfolg ist unkonventionell und du suchst nach Freiheit in diesen Bereichen."
        ,neptun:"Du suchst nach spiritueller Erfüllung durch strukturierte und disziplinierte Ansätze. Deine idealistische Natur verbindet sich mit einem starken Bedürfnis nach praktischen und realisierbaren Zielen. Du strebst danach, deine spirituellen Überzeugungen in deinem beruflichen und öffentlichen Leben zu verwirklichen."
        ,pluto:"Du hast eine entschlossene und zielorientierte Natur, die stark von einem Wunsch nach beruflicher Erneuerung und öffentlicher Anerkennung geprägt ist. Deine transformative Energie treibt dich an, alte Strukturen und Traditionen zu hinterfragen und neue Wege zu finden, um deine beruflichen und gesellschaftlichen Ziele zu erreichen. Du bist entschlossen, tiefgreifende und bedeutungsvolle Veränderungen in deinem beruflichen Leben und deiner öffentlichen Rolle herbeizuführen."
        
    ,},
            {name: "Wassermann", sonne:"Du bist innovativ, unabhängig und humanitär. Du hast oft originelle Ideen und strebst nach Fortschritt und Veränderung in der Gesellschaft. Deine Unabhängigkeit und dein Engagement für soziale Gerechtigkeit machen dich zu einem visionären Denker."
            , ascendent:"Du trittst innovativ, unabhängig und unkonventionell auf. Deine originelle und freiheitsliebende Art zieht Menschen an, die deine Visionen und dein Engagement für soziale Gerechtigkeit teilen. Du hast oft einzigartige Ideen und strebst nach Fortschritt und Veränderung."
            , mond:"Du erlebst Emotionen auf eine unkonventionelle und unabhängige Weise. Du suchst nach Freiheit und Individualität in deinen emotionalen Erfahrungen und hast ein starkes Bedürfnis nach intellektueller Stimulation. Deine innovative und visionäre Natur zieht Menschen an, die deine einzigartige Perspektive schätzen."
        ,merkur:"Du denkst innovativ und unkonventionell. Deine Kommunikation ist oft originell und zukunftsorientiert. Du hast ein Talent für kreative Problemlösungen und ziehst es vor, außerhalb der traditionellen Denkweisen zu arbeiten. Deine Ideen sind oft progressiv und inspirieren andere zu neuen Denkweisen."
    ,mars:"Du handelst innovativ und unabhängig. Deine Herangehensweise ist unkonventionell und du suchst nach neuen und fortschrittlichen Wegen, um deine Ziele zu erreichen. Deine Energie richtet sich auf soziale und humanitäre Projekte. Du strebst danach, Veränderungen zu bewirken und Freiheit zu schätzen."
    ,venus:"Du liebst unkonventionell und unabhängig. Deine Herangehensweise in Beziehungen ist freiheitsliebend und du suchst nach intellektueller Stimulation und Kameradschaft. Du schätzt Originalität und Unabhängigkeit in deinem Partner und bist offen für unkonventionelle Beziehungsformen."
    ,jupiter:"Deine innovative und freiheitsliebende Natur bringt dir Originalität und soziales Engagement. Du strebst nach Fortschritt und Veränderung in der Gesellschaft und hast oft visionäre Ideen. Glück und Erfüllung findest du durch deine Fähigkeit, die Welt auf neue und aufregende Weise zu beeinflussen und Freiheit und Individualität zu schätzen."
    ,saturn:"Du wirst lernen, wie du deine einzigartigen Ideen und Visionen auf praktische Weise umsetzen kannst. Deine Herausforderung besteht darin, Verantwortung in sozialen und gemeinschaftlichen Angelegenheiten zu übernehmen. Du wirst entdecken, wie du durch Innovation und Zusammenarbeit positive Veränderungen bewirken kannst."
    ,uranus:"Du bist ein Visionär und strebst danach, soziale und technologische Fortschritte zu fördern. Deine Ideen sind oft revolutionär und du suchst nach Freiheit und Gleichberechtigung für alle. Du hast ein Talent dafür, Gemeinschaften zu inspirieren und neue, fortschrittliche Wege zu finden, um gesellschaftliche Probleme zu lösen."
    ,neptun:"Du hast eine visionäre und unkonventionelle Natur, die stark von einem Wunsch nach sozialer Gerechtigkeit und humanitären Idealen geprägt ist. Deine Ideen sind oft revolutionär und du strebst danach, spirituelle Prinzipien durch soziale Reformen und technologische Fortschritte zu verwirklichen."
    ,pluto:"Du hast eine visionäre und unkonventionelle Natur, die stark von einem Wunsch nach sozialer Erneuerung und technologischem Fortschritt geprägt ist. Deine transformative Energie treibt dich an, alte soziale Strukturen und Konventionen zu hinterfragen und neue Wege zu finden, um Freiheit und Gleichheit zu fördern. Du strebst danach, tiefgreifende und bedeutungsvolle Veränderungen in deinem sozialen Umfeld und in der Gesellschaft herbeizuführen." 
    ,},
            {name: "Fische", sonne:"Du bist einfühlsam, kreativ und spirituell. Du hast eine tiefe Verbindung zur spirituellen Welt und ein starkes Bedürfnis, anderen zu helfen. Deine kreative und intuitive Natur ermöglicht es dir, Weisheit und Inspiration zu finden und zu teilen."
            , ascendent:"Du wirkst einfühlsam, kreativ und intuitiv. Deine sanfte und mitfühlende Art zieht Menschen an, die deine Fähigkeit zur Empathie und deine spirituelle Natur schätzen. Du hast eine starke Verbindung zur emotionalen und spirituellen Welt und inspirierst andere durch deine Kreativität und Sensibilität."
            , mond:"Du erlebst Emotionen auf eine intuitive und mitfühlende Weise. Deine Gefühle sind tief und du hast eine starke Verbindung zur emotionalen und spirituellen Welt. Deine einfühlsame und kreative Natur macht dich zu einem liebevollen und verständnisvollen Partner, der oft die Bedürfnisse anderer vor die eigenen stellt."
        ,merkur:"Deine Denkweise ist intuitiv und einfühlsam. Du kommunizierst auf eine sanfte und oft poetische Weise. Deine Intuition leitet dich und du hast ein tiefes Verständnis für emotionale und spirituelle Themen. Deine kreative und einfühlsame Art macht dich zu einem guten Zuhörer und Berater."
    ,mars:"Du handelst intuitiv und mitfühlend. Deine Herangehensweise ist oft von deinen inneren Gefühlen geleitet und du setzt deine Energie ein, um anderen zu helfen und kreative Projekte zu verwirklichen. Deine Sensibilität und dein Einfühlungsvermögen machen dich zu einem sanften und verständnisvollen Akteur."
    ,venus:"Du liebst einfühlsam und romantisch. Deine Herangehensweise in Beziehungen ist mitfühlend und du suchst nach emotionaler und spiritueller Verbindung. Du bist sehr einfühlsam und neigst dazu, die Bedürfnisse deines Partners vor deine eigenen zu stellen. Du sehnst dich nach einer tiefen, seelenvollen Liebe."
    ,jupiter:"Dein Mitgefühl und deine spirituelle Natur bringen dir eine tiefe Verbindung zur spirituellen Welt. Mit deiner kreativen und intuitiven Art findest du Weisheit und Inspiration. Glück und Erfüllung findest du durch deine Fähigkeit, anderen durch Mitgefühl und spirituelle Einsicht zu dienen, sowie durch kreative Ausdrucksformen."
    ,saturn:"Du wirst dazu aufgefordert, deine spirituellen und intuitiven Fähigkeiten zu strukturieren und zu disziplinieren. Deine Herausforderung besteht darin, eine Balance zwischen Mitgefühl und Selbstdisziplin zu finden. Du wirst lernen, wie du deine Träume und Visionen in die Realität umsetzen kannst."
    ,uranus:"Du strebst nach spiritueller Freiheit und hast ein starkes Bedürfnis, traditionelle Glaubenssysteme zu hinterfragen. Deine intuitive und kreative Natur treibt dich dazu, neue Wege der Selbstverwirklichung und des Mitgefühls zu erkunden. Du hast ein Talent dafür, visionäre Ideen in die Realität umzusetzen."
    ,neptun:"Du hast eine tief spirituelle und intuitive Natur, die stark von einem Wunsch nach Einheit und Mitgefühl geprägt ist. Deine Träume und Visionen sind oft mystisch und du strebst danach, deine spirituellen Überzeugungen durch kreative und heilende Aktivitäten auszudrücken."
    ,pluto:"Du hast eine tief spirituelle und mitfühlende Natur, die stark von einem Wunsch nach spiritueller Erneuerung und universellem Mitgefühl geprägt ist. Deine transformative Energie treibt dich an, alte Glaubenssysteme und spirituelle Praktiken zu hinterfragen und neue Wege zu finden, um deine spirituellen Ziele zu erreichen. Du bist entschlossen, tiefe und bedeutungsvolle Veränderungen in deinem spirituellen Leben und deinem Mitgefühl für andere herbeizuführen."   
    ,},
        ]



        document.getElementById("ergebnisse").innerHTML =`
        <h2>Ergebnisse </h2>
        <div class="planetergebnisse">
        <p><p class= "Nennung">Dein Sonnenzeichen ist: <span class="sz">${sternreihenfolge[output.Sun.current_sign-1].name}</span></p>
        <br>${sternreihenfolge[output.Sun.current_sign-1].sonne}</p>
        <br>
        <p><p class= "Nennung">Dein Aszendent ist in: <span class="sz">${sternreihenfolge[output.Ascendant.current_sign-1].name}</span></p>
        <br>${sternreihenfolge[output.Ascendant.current_sign-1].ascendent}</p>
        <br>
        <p><p class= "Nennung">Dein Mond ist in: <span class="sz">${sternreihenfolge[output.Moon.current_sign-1].name}</span></p>
        <br>${sternreihenfolge[output.Moon.current_sign-1].mond}</p>
        <br>
        <p><p class= "Nennung">Dein Merkur ist in: <span class="sz">${sternreihenfolge[output.Mercury.current_sign-1].name}</span></p>
        <br>${sternreihenfolge[output.Mercury.current_sign-1].merkur}</p>
        <br>
        <p><p class= "Nennung">Dein Mars ist in: <span class="sz">${sternreihenfolge[output.Mars.current_sign-1].name}</span></p>
        <br>${sternreihenfolge[output.Mars.current_sign-1].mars}</p>
        <br>
        <p><p class= "Nennung">Dein Venus ist in: <span class="sz">${sternreihenfolge[output.Venus.current_sign-1].name}</span></p>
        <br>${sternreihenfolge[output.Venus.current_sign-1].venus}</p>
        <br>
        <p><p class= "Nennung">Dein Jupiter ist in: <span class="sz">${sternreihenfolge[output.Jupiter.current_sign-1].name}</span></p>
        <br>${sternreihenfolge[output.Jupiter.current_sign-1].jupiter}</p>
        <br>
        <p><p class= "Nennung">Dein Saturn ist in: <span class="sz">${sternreihenfolge[output.Saturn.current_sign-1].name}</span></p>
        <br>${sternreihenfolge[output.Saturn.current_sign-1].saturn}</p>
        <br>
        <p><p class= "Nennung">Dein Uranus ist in: <span class="sz">${sternreihenfolge[output.Uranus.current_sign-1].name}</span></p>
        <br>${sternreihenfolge[output.Uranus.current_sign-1].uranus}</p>
        <br>
        <p><p class= "Nennung">Dein Neptun ist in: <span class="sz">${sternreihenfolge[output.Neptune.current_sign-1].name}</span></p>
        <br>${sternreihenfolge[output.Neptune.current_sign-1].neptun}</p>
        <br>
        <p><p class= "Nennung">Dein Pluto ist in: <span class="sz">${sternreihenfolge[output.Pluto.current_sign-1].name}</span></p>
        <br>(Dies gilt für eine ganze Generation)
        <br>${sternreihenfolge[output.Pluto.current_sign-1].pluto}</p>
        </div>

        `
        var adrehung = output.Ascendant.current_sign -1
        var dgrad = adrehung * 30 +15
        document.querySelector("#kimg").style.transform = `rotate(${dgrad}deg)`
}})


