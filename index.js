// 1) Quali sono i tipi primitivi principali in TypeScript?
// -string
// -number
// -boolean
// -null
// -undefined
// 2) Crea tre variabili tipizzate: una stringa con il tuo nome, un numero con la tua età, e un booleano che indica se stai studiando TypeScript.
var myName = "Giorgia";
var myAge = 30;
var studingTypeScript = true;
// 3) Tipizza il parametro della seguente funzione:
// const greet = (name) => {  return "Ciao " + name }
var greet = function (name) {
    return "ciao" + name;
};
console.log("3", greet("Stefano!"));
// 4) Specifica il tipo di ritorno della seguente funzione:
// const sum = (a: number, b: number) => {  return a + b }
var sum = function (a, b) {
    return a + b;
};
console.log("4", sum(12, 78));
// 5) Crea una funzione che accetti un prezzo e restituisca il prezzo con IVA (22%). Usa i tipi appropriati.
var price = function (prezzo) {
    var iva = 0.22;
    return prezzo + prezzo * iva;
};
console.log("5", price(100));
// 6) Crea una funzione che concateni due stringhe e restituisca la lunghezza totale.
var Conc = function (s1, s2) {
    var concat = s1 + s2;
    return concat.length;
};
console.log("6", Conc("Ciao", "Stefano!"));
// 7) Cos'è un Type Union e come si scrive?
//Possibilita' di unire piu tipi di dato. Per farlo si usa il simbolo |
var counter = "Prova";
counter = 10;
// 8) Crea una variabile che possa contenere un numero, null o undefined.
var mix;
mix = 80;
mix = null;
mix = undefined;
var day = "Lunedì";
console.log(day);
// 10) Tipizza il seguente array di numeri nei due modi possibili:
// const numbers = [1, 2, 3]
var numbers = [10, 62, 13];
var numbers2 = [1, 2, 3];
// 11) Crea una tupla per definire un array di 5 elementi, i primi 3 devono essere stringhe e gli ultimi due numeri.
var myTuple = ["Casa", "Cane", "Scarpa", 166, 29];
var thisPerson = {
    firstName: "Pippo",
    lastName: "Baudo",
    age: 178,
};
console.log(thisPerson);
var newUser = {
    email: "pippo@baudo.it",
};
console.log(newUser);
var students = [
    { firstName: "Pippo", grade: 18 },
    { firstName: "Piera", grade: 22 },
];
console.log(students);
// 17) Crea un oggetto che implementi l'interfaccia Auto.
var myCar = {
    brand: "Ford",
    model: "Mustang",
    hadAccidents: false,
    owners: 1,
    engine: "V8",
    doors: 3,
};
// 18) Cosa sono i Generics in TypeScript?
// /* I GENERICS  sono dei "PLACEHOLDER" che si aspettano un TIPO di DATO, (string, number, ecc.) e passati come ARGOMENTO per un'interfaccia.
// 19) È possibile avere più tipi generici in un'interfaccia?
//Si
// 20) Crea un'interfaccia generica per una risposta API.
