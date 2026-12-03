const temperatur = 2;
const regnarDet = false;

if (temperatur < 0) {
console.log("Det är minusgrader! Ta på dig vinterjacka och mössa.");
} else if (temperatur < 15) {
console.log("Ganska svalt ute. En tjocktröja eller vårjacka blir lagom.");
} else {
console.log("Varmt och skönt! Det räcker med en t-shirt.");
}

if (regnarDet) {
  console.log("Glöm inte paraplyet.");
} else {
  console.log("Du kan lämna paraplyet hemma.");
}
