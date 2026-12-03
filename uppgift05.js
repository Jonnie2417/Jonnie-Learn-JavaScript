const filmer = ["Inception", "The Matrix", "Interstellar", "Dune"];

console.log("Mina favoritfilmer:");

for (let i = 0; i < filmer.length; i++) {
  console.log((i + 1) + ". " + filmer[i]);

  if (filmer[i] === "The Matrix") {
    console.log("Det här är min absoluta favorit: " + filmer[i]);
  }
}
