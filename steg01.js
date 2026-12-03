const foddAr = 1990;
const nuvarandeAr = 2026;
const pensionsAlder = 65;
const mittNamn = "Jonnie";

let minAlder = nuvarandeAr - foddAr;    
let arKvarTillPension = pensionsAlder - minAlder;

console.log("Jag heter " + mittNamn + ".");
console.log("Jag fyller " + minAlder + " år i år." );
console.log("Jag har " + arKvarTillPension + " år kvar till pension.");
