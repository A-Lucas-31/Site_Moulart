const perso = evenements.map((d) => new Evenement(d.statut, d.image, d.nom, d.identite, d.pouvoirs, d.univers, d.description));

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
  afficher(perso.filter((ev) => ev.univers === "DC"));
});

function afficher(liste) {
const Héros = document.querySelector("#perso");
Héros.innerHTML = liste.map((ev) => ev.carte()).join("");}

Héros.addEventListener("click", () => {
  afficher(perso.filter((ev) => ev.statut === "Héros"));
});

function afficher(liste) {
const Villains = document.querySelector("#perso");
Villains.innerHTML = liste.map((ev) => ev.carte()).join("");}

Villains.addEventListener("click", () => {
  afficher(perso.filter((ev) => ev.statut === "Villains"));
});