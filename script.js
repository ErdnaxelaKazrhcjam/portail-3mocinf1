// Script unique du portail 3MOCINF1, chargé sur toutes les pages (avec defer).

// La langue de la page choisit les textes affichés par le script.
const anglais = document.documentElement.lang === "en";

// Lire et écrire la mémoire du navigateur sans planter si elle est bloquée.
function lireMemoire(cle) {
  try { return localStorage.getItem(cle); } catch (e) { return null; }
}
function ecrireMemoire(cle, valeur) {
  try { localStorage.setItem(cle, valeur); } catch (e) { /* tant pis */ }
}

// ---------------------------------------------------------------- 1. Mode sombre
const boutonTheme = document.querySelector("#bouton-theme");

function appliquerTheme(sombre) {
  document.body.classList.toggle("sombre", sombre);
  boutonTheme.setAttribute("aria-pressed", String(sombre));
  if (sombre) {
    boutonTheme.textContent = anglais ? "Light mode" : "Mode clair";
  } else {
    boutonTheme.textContent = anglais ? "Dark mode" : "Mode sombre";
  }
}

// Au chargement : le choix déjà fait, sinon le réglage de l'ordinateur.
const themeMemorise = lireMemoire("theme");
if (themeMemorise) {
  appliquerTheme(themeMemorise === "sombre");
} else {
  appliquerTheme(window.matchMedia("(prefers-color-scheme: dark)").matches);
}

boutonTheme.addEventListener("click", function () {
  const sombre = !document.body.classList.contains("sombre");
  appliquerTheme(sombre);
  ecrireMemoire("theme", sombre ? "sombre" : "clair");
});

// ---------------------------------------------------------------- 2. Taille du texte
const curseur = document.querySelector("#curseur-taille");
const valeurTaille = document.querySelector("#valeur-taille");

function appliquerTaille(valeur) {
  document.documentElement.style.fontSize = valeur + "%";
  valeurTaille.textContent = valeur + " %";
  curseur.value = valeur;
}

appliquerTaille(lireMemoire("taille") || 100);

curseur.addEventListener("input", function () {
  appliquerTaille(curseur.value);
  ecrireMemoire("taille", curseur.value);
});

// ---------------------------------------------------------------- 3. Menu sur téléphone
const boutonMenu = document.querySelector(".menu-bouton");
const menu = document.querySelector("#menu");

boutonMenu.addEventListener("click", function () {
  const ouvert = menu.classList.toggle("ouvert");
  boutonMenu.setAttribute("aria-expanded", String(ouvert));
});

// ---------------------------------------------------------------- 4. Liste des projets (accueil)
// Pour ajouter un projet : copier un bloc { … } et remplir les champs.
const projets = [
  {
    titre: { fr: "Bittensor sans jargon", en: "Bittensor, jargon-free" },
    auteur: "Alexandre Majchrzak",
    sujet: {
      fr: "Bittensor et son jeton TAO expliqués à qui ne connaît rien à la blockchain",
      en: "Bittensor and its TAO token explained to people who know nothing about blockchain",
    },
    lien: "https://alexandremajchrzak365.github.io/bittensor/",
    image: "img/projet-bittensor.svg",
  },
    {
    titre: { fr: "Go pour joueurs d'échecs", en: "Go for chess players" },
    auteur: "Alexandre Majchrzak",
    sujet: {
      fr: "Le jeu de go expliqué en 10 minutes à des joueurs d'échecs qui n'y ont jamais joué",
      en: "The game of go explained in 10 minutes to chess players who have never played it",
    },
    lien: "https://alexandremajchrzak365.github.io/go-echecs/",
    image: "img/projet-go.svg",
  },
  { titre: { fr: "Football féminin dans le canton de Vaud", en: "Women's football in the canton of Vaud" }, auteur: "Laurine", sujet: { fr: "Trouver le club de football féminin qui correspond à ses critères", en: "Find the women's football club that matches your criteria" }, lien: "https://laurineee05.github.io/projet-web/", image: "img/projet-laurine.webp" },
  { titre: { fr: "Elden Ring pour débutants", en: "Elden Ring for beginners" }, auteur: "Vukasin", sujet: { fr: "L'équipement, les zones et les améliorations d'Elden Ring pour bien débuter", en: "Elden Ring's equipment, zones and upgrades for a good start" }, lien: "https://Vuka-oc.github.io/projet-web/", image: "img/projet-vukasin.webp" },
  { titre: { fr: "Sausage", en: "Sausage" }, auteur: "Maxime", sujet: { fr: "Un jeu de serpent avec cinq modes de jeu", en: "A snake game with five game modes" }, lien: "https://maxime271.github.io/projet-web/", image: "img/projet-maxime.webp" },
  { titre: { fr: "Découvrir le Stratégo", en: "Discover Stratego" }, auteur: "Zoé", sujet: { fr: "Les règles et les pièces du Stratégo expliquées aux débutants", en: "The rules and pieces of Stratego explained to beginners" }, lien: "https://zoe-jimenez.github.io/projet-web/", image: "img/projet-zoe.webp" },
  { titre: { fr: "Guild Wars 2 et ses personnages", en: "Guild Wars 2 and its characters" }, auteur: "Camille", sujet: { fr: "Les races, l'histoire et les événements de Guild Wars 2 pour qui veut débuter", en: "The races, story and events of Guild Wars 2 for newcomers" }, lien: "https://camiikr.github.io/projet-web/", image: "img/projet-camille.webp" },
  { titre: { fr: "La véritable boutique", en: "The real shop" }, auteur: "Oscar", sujet: { fr: "Une fausse boutique en ligne qui compte les dark patterns qu'elle vous fait subir", en: "A fake online shop that counts the dark patterns it uses on you" }, lien: "https://Osc4r08.github.io/projet-web/", image: "img/projet-oscar.webp" },
  { titre: { fr: "Les 5 N", en: "The 5 Ns" }, auteur: "Leonardo", sujet: { fr: "Cinq étapes pour ne pas réagir sur l'impulsion et choisir sa juste mesure", en: "Five steps to avoid acting on impulse and find the right response" }, lien: "https://dekunolo.github.io/Ragebait/", image: "img/projet-leonardo.webp" },
  { titre: { fr: "Smash Bros et la compétition en Suisse", en: "Smash Bros and competitive play in Switzerland" }, auteur: "Mervyn", sujet: { fr: "La scène compétitive suisse de Super Smash Bros. Ultimate : classement, personnages et tournois", en: "The Swiss Super Smash Bros. Ultimate scene: ranking, characters and tournaments" }, lien: "https://MervynFrancioli.github.io/projet-web/", image: "img/projet-mervyn.webp" },
  { titre: { fr: "Roblox pour débutants", en: "Roblox for beginners" }, auteur: "Hasna", sujet: { fr: "Créer son avatar, trouver des jeux et comprendre l'univers Roblox pas à pas", en: "Create your avatar, find games and understand Roblox step by step" }, lien: "https://HasnaOC.github.io/projet-web/", image: "img/projet-hasna.webp" },
  { titre: { fr: "Afrique du Sud", en: "South Africa" }, auteur: "Elouan", sujet: { fr: "Un voyage en Afrique du Sud : paysages, animaux, histoire de Johannesburg et conseils pratiques", en: "A trip to South Africa: landscapes, wildlife, the history of Johannesburg and practical tips" }, lien: "https://Elou4n.github.io/projet-web/", image: "img/projet-elouan.webp" },
  { titre: { fr: "TrouveTaDanse", en: "FindYourDance" }, auteur: "Nives", sujet: { fr: "Trouver le style de danse qui vous correspond, pour les débutants et les curieux", en: "Find the dance style that suits you, for beginners and the curious" }, lien: "https://Nives09.github.io/projet-web/", image: "img/projet-nives.webp" },
  { titre: { fr: "Horse Valley", en: "Horse Valley" }, auteur: "Lydwen", sujet: { fr: "Les races, la carte et les lieux du jeu Roblox Horse Valley", en: "The breeds, map and places of the Roblox game Horse Valley" }, lien: "https://Lydwen08.github.io/projet-web/", image: "img/projet-lydwen.webp" },
  { titre: { fr: "Les smokes de CS2", en: "CS2 smokes" }, auteur: "Arthur", sujet: { fr: "Les grenades fumigènes de Counter-Strike 2 expliquées aux débutants", en: "Counter-Strike 2 smoke grenades explained to beginners" }, lien: "https://arthur147258.github.io/projet-web/", image: "img/projet-arthur.webp" },
  // { titre: { fr: "", en: "" }, auteur: "", sujet: { fr: "", en: "" }, lien: "https://pseudo.github.io/projet-web/", image: "img/projet-vide.svg" },
];

const listeProjets = document.querySelector("#projets");
const filtre = document.querySelector("#filtre");
const nombreProjets = document.querySelector("#nombre-projets");

function texte(valeur) {
  // un champ peut être un simple texte ou un objet { fr, en }
  if (typeof valeur === "string") return valeur;
  return anglais ? valeur.en : valeur.fr;
}

function afficherProjets() {
  const recherche = filtre.value.trim().toLowerCase();
  listeProjets.textContent = "";
  let trouves = 0;

  for (const projet of projets) {
    const contenu = (texte(projet.titre) + " " + projet.auteur + " " + texte(projet.sujet)).toLowerCase();
    if (!contenu.includes(recherche)) continue;
    trouves++;

    const carte = document.createElement("li");
    carte.className = "carte";

    const image = document.createElement("img");
    image.src = projet.image;
    image.alt = "";
    carte.append(image);

    const corps = document.createElement("div");
    corps.className = "carte-corps";

    const titre = document.createElement("h3");
    if (projet.lien) {
      const lien = document.createElement("a");
      lien.href = projet.lien;
      lien.textContent = texte(projet.titre);
      titre.append(lien);
    } else {
      titre.textContent = texte(projet.titre);
    }
    corps.append(titre);

    const auteur = document.createElement("p");
    auteur.className = "auteur";
    auteur.textContent = projet.auteur;
    corps.append(auteur);

    const sujet = document.createElement("p");
    if (projet.lien) {
      sujet.textContent = texte(projet.sujet);
    } else {
      const etiquette = document.createElement("span");
      etiquette.className = "etiquette";
      etiquette.textContent = texte(projet.sujet);
      sujet.append(etiquette);
    }
    corps.append(sujet);

    carte.append(corps);
    listeProjets.append(carte);
  }

  if (trouves === 0) {
    nombreProjets.textContent = anglais ? "No project matches this search." : "Aucun projet ne correspond à cette recherche.";
  } else if (anglais) {
    nombreProjets.textContent = trouves + (trouves === 1 ? " project" : " projects");
  } else {
    nombreProjets.textContent = trouves + " projet" + (trouves === 1 ? "" : "s");
  }
}

if (listeProjets) {
  afficherProjets();
  filtre.addEventListener("input", afficherProjets);
}

// ---------------------------------------------------------------- 5. Compte à rebours (accueil)
const compte = document.querySelector("#compte");
const expo = new Date(2026, 11, 17, 13, 30); // mois comptés à partir de 0 : 11 = décembre

function mettreAJourCompte() {
  const reste = expo - new Date();
  if (reste <= 0) {
    compte.textContent = anglais ? "The fair is on! Come and visit." : "C'est le jour de l'expo, venez visiter !";
    return;
  }
  const jours = Math.floor(reste / 86400000);
  const heures = Math.floor((reste % 86400000) / 3600000);
  const minutes = Math.floor((reste % 3600000) / 60000);
  if (anglais) {
    compte.textContent = `In ${jours} days, ${heures} h and ${minutes} min`;
  } else {
    compte.textContent = `Dans ${jours} jours, ${heures} h et ${minutes} min`;
  }
}

if (compte) {
  mettreAJourCompte();
  setInterval(mettreAJourCompte, 30000);
}

// ---------------------------------------------------------------- 6. Semaine en cours (projet)
const etapes = document.querySelectorAll(".etapes li");
const maintenant = new Date();
const aujourdhui = maintenant.getFullYear() + "-" + String(maintenant.getMonth() + 1).padStart(2, "0") + "-" + String(maintenant.getDate()).padStart(2, "0"); // par exemple "2026-11-19"

for (const etape of etapes) {
  if (aujourdhui >= etape.dataset.debut && aujourdhui <= etape.dataset.fin) {
    etape.classList.add("actuelle");
    etape.setAttribute("aria-current", "step");
    etape.querySelector("h3").dataset.maintenant = anglais ? "← now" : "← en ce moment";
  }
}

// ---------------------------------------------------------------- 7. Bandeau d'alerte (accueil)
// Le dark pattern volontaire du site : voir la page Crédits.
const bandeau = document.querySelector("#bandeau");

function fermerBandeau() {
  bandeau.hidden = true;
  try { sessionStorage.setItem("bandeau-vu", "oui"); } catch (e) { /* tant pis */ }
}

if (bandeau) {
  let dejaVu = false;
  try { dejaVu = sessionStorage.getItem("bandeau-vu") === "oui"; } catch (e) { /* tant pis */ }

  if (!dejaVu) {
    setTimeout(function () { bandeau.hidden = false; }, 4000);
  }

  bandeau.querySelector(".bandeau-oui").addEventListener("click", function () {
    bandeau.querySelector("p").textContent = anglais
      ? "Thanks! (In fact, this portal sends no alerts. See the Credits page.)"
      : "Merci ! (En fait, ce portail n'envoie aucune alerte. Voir la page Crédits.)";
    bandeau.querySelector(".bandeau-boutons").hidden = true;
    setTimeout(fermerBandeau, 3500);
  });
  bandeau.querySelector(".bandeau-non").addEventListener("click", fermerBandeau);

  // La touche Échap ferme aussi le bandeau.
  document.addEventListener("keydown", function (evenement) {
    if (evenement.key === "Escape" && !bandeau.hidden) fermerBandeau();
  });
}
