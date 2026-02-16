// 1) Quali sono i tipi primitivi principali in TypeScript?

// -string
// -number
// -boolean
// -null
// -undefined

// 2) Crea tre variabili tipizzate: una stringa con il tuo nome, un numero con la tua età, e un booleano che indica se stai studiando TypeScript.

let myName: string = "Giorgia"
const myAge: number = 30
const studingTypeScript: boolean = true

// 3) Tipizza il parametro della seguente funzione:

// const greet = (name) => {  return "Ciao " + name }

const greet = (name: string) => {
  return "ciao" + name
}
console.log("3", greet("Stefano!"))

// 4) Specifica il tipo di ritorno della seguente funzione:

// const sum = (a: number, b: number) => {  return a + b }

const sum = (a: number, b: number): number => {
  return a + b
}
console.log("4", sum(12, 78))

// 5) Crea una funzione che accetti un prezzo e restituisca il prezzo con IVA (22%). Usa i tipi appropriati.

const price = (prezzo: number): number => {
  const iva = 0.22
  return prezzo + prezzo * iva
}

console.log("5", price(100))

// 6) Crea una funzione che concateni due stringhe e restituisca la lunghezza totale.

const Conc = (s1: string, s2: string) => {
  const concat = s1 + s2
  return concat.length
}

console.log("6", Conc("Ciao", "Stefano!"))

// 7) Cos'è un Type Union e come si scrive?
//Possibilita' di unire piu tipi di dato. Per farlo si usa il simbolo |
let counter: number | string = "Prova"
counter = 10

// 8) Crea una variabile che possa contenere un numero, null o undefined.

let mix: number | null | undefined
mix = 80
mix = null
mix = undefined

// 9) Crea un tipo per rappresentare i giorni della settimana usando union di stringhe letterali.

type weekDays = "Lunedì" | "Martedì" | "Mercoledì" | "Giovedì" | "Sabato" | "Domenica"
const day: weekDays = "Lunedì"
console.log(day)

// 10) Tipizza il seguente array di numeri nei due modi possibili:

// const numbers = [1, 2, 3]

const numbers: number[] = [10, 62, 13]
const numbers2: Array<number> = [1, 2, 3]

// 11) Crea una tupla per definire un array di 5 elementi, i primi 3 devono essere stringhe e gli ultimi due numeri.

const myTuple: [string, string, string, number, number] = ["Casa", "Cane", "Scarpa", 166, 29]

// 12) Qual è la differenza tra type e interface?

// L interfaccia si puo estendere partendo da un altra base
// Type e' piu' flessibile ma non fa merging

// 13) Definisci un'interfaccia in TypeScript per un oggetto dotato di proprietà "firstname", "lastname", e "age".

interface Person {
  firstName: string
  lastName: string
  age: number
}

const thisPerson: Person = {
  firstName: "Pippo",
  lastName: "Baudo",
  age: 178,
}
console.log(thisPerson)

// 14) Crea un'interfaccia per un utente con email obbligatoria e telefono opzionale.

interface User {
  email: string
  telephone?: number
}

const newUser: User = {
  email: "pippo@baudo.it",
}
console.log(newUser)

// 15) Crea un array tipizzato di oggetti "Studente" con nome e voto.

type Student = {
  firstName: string
  grade: number
}

const students: Student[] = [
  { firstName: "Pippo", grade: 18 },
  { firstName: "Piera", grade: 22 },
]
console.log(students)

// 16) Crea un'interfaccia base "Veicolo" e estendila per creare "Auto".

interface Vehicle {
  brand: string
  model: string
  hadAccidents: boolean
  owners: number
}

interface Car extends Vehicle {
  engine: string
  doors: number
}

// 17) Crea un oggetto che implementi l'interfaccia Auto.

const myCar: Car = {
  brand: "Ford",
  model: "Mustang",
  hadAccidents: false,
  owners: 1,
  engine: "V8",
  doors: 3,
}

// 18) Cosa sono i Generics in TypeScript?

// /* I GENERICS  sono dei "PLACEHOLDER" che si aspettano un TIPO di DATO, (string, number, ecc.) e passati come ARGOMENTO per un'interfaccia.

// 19) È possibile avere più tipi generici in un'interfaccia?

//Si

// 20) Crea un'interfaccia generica per una risposta API.
