function raknaUtReaPris(ordinariePris) {
  let rabatt = ordinariePris * 0.20;
  let nyttPris = ordinariePris - rabatt;
  return nyttPris;
}
let skor = raknaUtReaPris(800);
let jacka = raknaUtReaPris(1500);

console.log("Skorna kostar nu " + skor + " kr.");
console.log("Jackan kostar nu " + jacka + " kr.");
