const inkopslista = ["Mjölk", "Bröd", "Smör"];

console.log("Första varan i listan är " + inkopslista[0]);
console.log("Antal varor just nu: " + inkopslista.length);

inkopslista.push("Kaffe");

console.log("Nu är hela listan: " + inkopslista);
console.log("Nytt antal varor: " + inkopslista.length);

inkopslista[1] = "Knäckebröd";
console.log("Nu är hela listan: " + inkopslista);
