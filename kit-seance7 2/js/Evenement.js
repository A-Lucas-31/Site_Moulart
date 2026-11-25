class Evenement {
  constructor(statut, image, nom, identite, pouvoirs, univers, description) {
    this.statut = statut;
    this.image = image;
    this.nom = nom;
    this.identite = identite;
    this.pouvoirs = pouvoirs;
    this.univers = univers;
    this.description = description;
  }

carte() {
  return `
      <li class="carte">
        <h3>${this.statut}</h3>
        <img src="images/${this.image}" alt="${this.nom}">
        <h4>${this.nom}</h4>
        <p>Identité : ${this.identite}</p>
        <p>Pouvoirs : ${this.pouvoirs}</p>
        <p>Univers : ${this.univers}</p>
        <p>Description : ${this.description}</p>
      </li>`;
}
}