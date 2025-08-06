/******************************************************************************
Funksjoner og metoder oppgave

Les oppgaveteksten NØYE. Vis noen eksempler i koden din som tester
funksjonene og metodene dine. Bruk en variasjon av pilfunksjoner (arrow functions)
og funksjoner laget med nøkkelordet `function`.

Legg til kommentarer i koden din som kort forklarer hva den gjør.

******************************************************************************/

/******************************************************************************
1.

Lag følgende funksjon:

Funksjonen skal ta inn et tall som parameter og returnere
"Oddetall" hvis tallet er et oddetall og "Partall" hvis tallet er et partall.
(PS: Funksjonen skal bruke return, du skal ikke bruke console log inni
funksjonen)

******************************************************************************/

// Skriv koden for oppgave 1 her

// function sjekkTall(tall) {
//     if (tall % 2 === 0) { // det sjekker om tallet deles med 2
//         return "Partall";
//     } else { //hvis det ikke er partall, så er det oddetall
//         return "Oddetall"; 
//     }
// }

const sjekkTall = tall => (tall % 2 === 0 ? "partall" : "oddertall"); // her bruker jeg en arrow function og en ternary operator for og sjekke om det er patll eller oddetall.

console.log(sjekkTall(4)); //partall
console.log(sjekkTall(9)); //oddetall
console.log(sjekkTall(68)); //partall
console.log(sjekkTall(103)); //oddetall


/******************************************************************************
2.

Lag følgende funksjon:

Funksjonen skal ta inn en string som parameter og returnere stringen
i STORE BOKSTAVER med et utropstegn på slutten.

Eksempel: "Dette er kult" skal returnere "DETTE ER KULT!"

******************************************************************************/

// Skriv koden for oppgave 2 her

// parameteren banner er bare en placeholder for en string. for moros skyld for og teste ut funksjonen.
function storBokstaver(banner) { 
    return banner.toUpperCase() + " !";
} console.log(storBokstaver("banner er ganske kulle")); // toUpperCase() konverterer til store bokstaver og + " !" legger til upropstegn på slutten med ett mellomrom etter ordet.

// const storBokstaver = tekst => `${tekst.toUpperCase()}!`;

console.log(storBokstaver("dette er en kul tekst")); // "DETTE ER EN KUL TEKST !"
console.log(storBokstaver("dette er ett utropstegn")); // "DETTE ER ETT UTROPSTEGN !"

/******************************************************************************
3.

Lag følgende funksjon:

Funksjonen skal ta inn 2 parametere:

 - Et navn (string)
 - En time på døgnet (nummer)

Funksjonen skal returnere:
"Ugyldig tid" hvis timeverdien er mindre enn 0.
"God natt (mottatt navn)" hvis timeverdien er mellom 0 og 5.
"God morgen (mottatt navn)" hvis timeverdien er mellom 6 og 11.
"God dag (mottatt navn)" hvis timeverdien er mellom 12 og 17.
"God kveld (mottatt navn)" hvis timeverdien er mellom 18 og 23.
"Ugyldig tid" hvis timeverdien er større enn 23.

Hvis ingen timeverdi mottas, skal funksjonen returnere en feilmelding.

******************************************************************************/

// Skriv koden for oppgave 3 her

// function navnOgTid(navn, time) {
//     if (typeof time !== 'number') { // Sjekker om "time" er et tall
//         return "Feil: Ingen timeverdi mottatt";
//     } if (time < 0 || time > 23) { // Sjekker om "time" er utenfor gyldig område
//         return "Ugyldig Tid";
//     } if (time >= 0 && time <= 5) {
//         return `God Natt ${navn}`; // Tid mellom 0 og 5
//     } if (time >= 6 && time <= 11) {
//         return `God Morgen ${navn}`; // Tid mellom 6 og 11
//     } if (time >= 12 && time <= 17) {
//         return `God Dag ${navn}`; // Tid mellom 12 og 17
//     } if (time >= 18 && time <= 23) {
//         return `God Kveld ${navn}`; // Tid mellom 18 og 23
//     }
// }

const navnOgTid = (navn, time) =>{
    if (typeof time !== 'number') { // Sjekker om "time" er et tall
        return "Feil: Ingen timeverdi mottatt";
    } if (time < 0 || time > 23) { // Sjekker om "time" er utenfor gyldig område
        return "Ugyldig Tid";
    } if (time <= 5) {
        return `God Natt ${navn}`; // Tid mellom 0 og 5
    } if (time <= 11) {
        return `God Morgen ${navn}`; // Tid mellom 6 og 11
    } if (time <= 17) {
        return `God Dag ${navn}`; // Tid mellom 12 og 17
    } if (time <= 23) {
        return `God Kveld ${navn}`; // Tid mellom 18 og 23
    }
}

console.log(navnOgTid("Ole", 3)); //"god natt Ole"
console.log(navnOgTid("Katrine", 9)); //"god morgen Katrine"
console.log(navnOgTid("Patrik", 13)); //"god dag Patrik"
console.log(navnOgTid("Amalie", 21)); //"god kveld Amalie"
console.log(navnOgTid("Tom", 24)); //"Ugyldig tid"
console.log(navnOgTid("Lise")); //"feil: ingen timeverdi mottatt"


/******************************************************************************
4.

Lag følgende funksjon:

Funksjonen skal ta inn en array som parameter og returnere arrayen
med første og siste indeks fjernet.

Eksempel 1: ["Rød", "Grønn", "Blå", "Gul"] skal returnere ["Grønn", "Blå"].

Eksempel 2: ["En", "To", "Tre", "Fire", "Fem", "Seks"] skal returnere
["To", "Tre", "Fire", "Fem"].

******************************************************************************/

// Skriv koden for oppgave 4 her

const fjernFørsteSiste = (array) => {
    if (array.length <= 2) { //sjekker om arrayen har 2 eller mindre elementer.
        return []; //returnerer en tom array hvis det er tilfellet.
    }
    return array.slice(1, -1); //slice(1, -1) fjerner første og siste element
}   

console.log(fjernFørsteSiste(["Rød", "Grønn", "Blå", "Gul"])); // ["grønn", "blå"]
console.log(fjernFørsteSiste(["En", "To", "Tre", "Fire  ", "Fem", "Seks"])); //["to", "tre", "fire", "fem"]
console.log(fjernFørsteSiste(["1", "2"])); //returnerer en tom array [] før det er mindre enn 2 elementer.


/******************************************************************************
5.

Lag følgende funksjon:

Funksjonen skal ta inn en string som parameter.

Bruk stringmetoder på stringen for å gjøre følgende:
 - Erstatt ordet "vanskelig" med "gøy".
 - Fjern mellomrom fra starten og slutten av stringen.

Returner deretter den oppdaterte stringen.

Eksempel 1: "  Javascript er vanskelig   " skal returnere "Javascript er gøy".
Eksempel 2: " Det er vanskelig å bruke metoder " skal returnere "Det er gøy å bruke metoder".
Eksempel 3: "   vanskelig        " skal returnere "gøy".

******************************************************************************/
// Skriv koden for oppgave 5 her
    
const oppdatertString = (tekst) => {
        const oppdatert = tekst.trim().replace("vanskelig" , "gøy");
        if (oppdatert.length === 0) return "";
        return oppdatert.charAt(0).toUpperCase() + oppdatert.slice(1);
    }
    //trim() fjerner mellomrom fra starten og slutten, replace() erstatter ordet og charAt(0).toUpperCase() gjør første bokstav stor, og slice(1) tar resten av stringen.

console.log(oppdatertString("javascript er vanskelig")); //"Javascript er gøy"
console.log(oppdatertString("det er vanskelig å bruke metoder")); //"Det er gøy å bruke metoder"
console.log(oppdatertString("vanskelig")); //"Gøy"

// testing



/******************************************************************************
6.

Fullfør følgende steg for å manipulere "items"-arrayet. Hvert steg skal
fullføres ved å bruke passende array-metoder.

*******************************************************************************/

// const items = ["Bok", "Penn", "Notatbok", "Viskelær", "Blyant", "Markør"];

/*******************************************************************************
Steg 1: Fjern det første elementet ("Bok") fra arrayen ved hjelp av riktig metode.

Steg 2: Finn og erstatt "Viskelær" med "Linjal" i arrayen.

Steg 3: Bruk splice-metoden til å fjerne både "Penn" og "Notatbok", og legg til "Markeringspenn" i deres plass.

Steg 4: Kombiner alle elementene i arrayen til en enkelt string ved å bruke " | " som separator.

Ekstra utfordring: Lag et nytt array som kun inkluderer elementer som inneholder bokstaven "e".

******************************************************************************/


// Skriv koden for oppgave 6 her
const items = ["Bok", "Penn", "Notatbok", "Viskelær", "Blyant", "Markør"];

const item = items.slice(1);
console.log(item);

const erstattViskelær =  array => {
        return array.map(item => item === "Viskelær" ? "Linjal" : item);
    } 
    console.log(erstattViskelær(item));

const Orginal = ["bok", "penn", "notatbok", "viskelær", "blyant", "markør"];
const kopi = [...Orginal]; // lager en kopi av orginal arrayen
kopi.splice(1, 2, "Markeringspenn"); //fjerner "penn" og "notatbok" og legger til "Markeringspenn" 

console.log(Orginal); //console logger orginal arrayen for refereanse.
console.log(kopi); //console logger den kopien og legger til "Markeringspenn" i penn og notatbok sin plass.

const kombiner = items.join(" | "); //kombinerer alle elementene i oppgave arrayen til en enkelt string med " | " som separator og | før å skille enkelt i mellom.
console.log(kombiner); //console logger den kombinerte stringen.

const filtrert = items.filter(item => item.includes("e")); //lager et nytt array som kun inkluderer elementer som inneholder bokstaven "e".

console.log(filtrert); //console logger det nye arrayet som kun inkluderer elementer som

const filtrertKopi = kopi.filter(item => item.includes("e"));
console.log(filtrertKopi);
//dette tester ut elementene i kopi arrayet som inneholder bokstaven "e".

/******************************************************************************
7.

EKSTRA UTFORDRING #1:

Dette er ikke obligatorisk, kun for de som vil ha en ekstra utfordring.

Lag følgende funksjon:

Funksjonen skal ta inn 2 parametere, en array og en string.

Sjekk om arrayen inneholder stringen. Hvis den gjør det, fjern elementet
fra arrayet og returner den oppdaterte arrayen.

Hvis arrayet ikke inneholder stringen, legg stringen til på slutten
av arrayet og returner det oppdaterte arrayet.

Eksempel 1: (["Rød", "Grønn"], "Blå") --> ["Rød", "Grønn", "Blå"]
Eksempel 2: (["Rød", "Grønn", "Blå"], "Grønn") --> ["Rød", "Blå"]
Eksempel 3: (["En", "To", "Tre"], "Fire") --> ["En", "To", "Tre", "Fire"]
Eksempel 4: (["En", "To", "Tre"], "To") --> ["En", "Tre"]

******************************************************************************/

// Skriv koden for oppgave 7 her

/******************************************************************************
8.

EKSTRA UTFORDRING #2:

Dette er ikke obligatorisk, kun for de som vil ha en ekstra utfordring.

Lag følgende funksjon:

Funksjonen skal ta inn ett parameter.

Hvis parameteret er en string:
Returner stringen med "😎" lagt til i starten og slutten.

Hvis parameteret er et tall:
Doble verdien, konverter den til en string, og returner den med "😎" lagt til i
starten og slutten.

Hvis parameteret er en boolean:
Returner "😎Ja😎" hvis parameteret er true, eller "😎Slapp av😎" hvis parameteret er false.

Hvis parameteret er en annen datatype:
Returner "😎Kun primitive verdier😎".

******************************************************************************/

// Skriv koden for oppgave 8 her