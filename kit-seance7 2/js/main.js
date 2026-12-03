const perso = evenements.map((d) => new Evenement(d.statut, d.image, d.nom, d.identite, d.pouvoirs, d.univers, d.description));

perso.sort(() => Math.random() - 0.5);

const liste = document.querySelector("#perso");

liste.innerHTML = perso.map((ev) => ev.carte()).join("");



function afficher(liste) {
const Marvel = document.querySelector("#perso");
Marvel.innerHTML = liste.map((ev) => ev.carte()).join("");}

Marvel.addEventListener("click", () => {
  afficher(perso.filter((ev) => ev.univers === "Marvel"));
});

function afficher(liste) {
const DC = document.querySelector("#perso");
DC.innerHTML = liste.map((ev) => ev.carte()).join("");}

DC.addEventListener("click", () => {
  afficher(perso.filter((ev) => ev.univers === "DC Comics"));
});

function afficher(liste) {
const Héros = document.querySelector("#perso");
Héros.innerHTML = liste.map((ev) => ev.carte()).join("");}

Héros.addEventListener("click", () => {
  afficher(perso.filter((ev) => ev.statut === "Super héro"));
});

function afficher(liste) {
const Villains = document.querySelector("#perso");
Villains.innerHTML = liste.map((ev) => ev.carte()).join("");}

Villains.addEventListener("click", () => {
  afficher(perso.filter((ev) => ev.statut === "Villain"));
});

function afficher(liste) {
const tout = document.querySelector("#perso");
tout.innerHTML = liste.map((ev) => ev.carte()).join("");}

tout.addEventListener("click", () => {
  afficher(perso);
});

  const search = document.querySelector("#search");
  const compteur = document.querySelector("#compteur");

function rechercherPersonnage(listePerso) {
  liste.innerHTML = listePerso.map((ev) => ev.carte()).join("");

if (listePerso.length === 0) {
    compteur.textContent = "Aucun personnage ne correspond";
  } else {
    compteur.textContent = listePerso.length + " personnage(s)";
  }
}

search.addEventListener("input", () => {

  const mot = search.value.toLowerCase();
  afficher(perso.filter((ev) => ev.nom.toLowerCase().includes(mot)));
});

/*
function afficher(compteur) {
  const num = document.querySelector("#compteur");
  num.innerHTML = compteur.map((ev) => ev.carte()).join("");
  if (liste.length === 0) {
    num.textContent = "Aucun événement ne correspond";
  } else {
    num.textContent = liste.length + " événements";
  }
}
  */