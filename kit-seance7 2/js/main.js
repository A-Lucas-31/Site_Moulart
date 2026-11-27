const programme = evenements.map((d) => new Evenement(d.statut, d.image, d.nom, d.identite, d.pouvoirs, d.univers, d.description));

const liste = document.querySelector("#programme");

liste.innerHTML = programme.map((ev) => ev.carte()).join("");

function afficher(){
const Marvel = document.querySelector("#Marvel");

Marvel.addEventListener("click", () => {
  afficher(programme.filter((ev) => ev.carte === "Marvel"));
})};


