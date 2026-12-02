const perso = evenements.map((d) => new Evenement(d.statut, d.image, d.nom, d.identite, d.pouvoirs, d.univers, d.description));

const liste = document.querySelector("#perso");

liste.innerHTML = perso.map((ev) => ev.carte()).join("");


const Marvel = document.querySelector("#Marvel");

Marvel.addEventListener("click", () => {
  afficher(perso.filter((ev) => ev.univers === "Marvel"));
});


