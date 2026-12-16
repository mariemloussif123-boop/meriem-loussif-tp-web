// ---------- Menu hamburger ----------
const navToggle = document.getElementById("nav-toggle");
const menu = document.getElementById("menu");

/** Ouvre ou ferme le menu sur mobile. */
function toggleMenu(forceClose = false) {
  const willOpen = forceClose ? false : !menu.classList.contains("nav--open");
  menu.classList.toggle("nav--open", willOpen);
  navToggle.setAttribute("aria-expanded", String(willOpen));
  navToggle.setAttribute("aria-label", willOpen ? "Fermer le menu" : "Ouvrir le menu");
}

navToggle.addEventListener("click", () => toggleMenu());

// Fermer le menu après un clic sur un lien
menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => toggleMenu(true));
});

// ---------- Formulaire de réservation ----------
const form = document.getElementById("reservation-form");
const nomInput = document.getElementById("nom");
const dateInput = document.getElementById("date");
const personnesInput = document.getElementById("personnes");
const successMessage = document.getElementById("form-success");

/** Retourne la date du jour au format AAAA-MM-JJ (heure locale). */
function getToday() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

// On empêche de choisir une date passée
dateInput.min = getToday();

/** Affiche ou efface le message d'erreur d'un champ. */
function setError(input, message) {
  document.getElementById(`${input.id}-error`).textContent = message;
  input.classList.toggle("invalid", message !== "");
}

/** Valide le nom : au moins 2 caractères. */
function validateName() {
  const ok = nomInput.value.trim().length >= 2;
  setError(nomInput, ok ? "" : "Veuillez saisir votre nom (2 caractères minimum).");
  return ok;
}

/** Valide la date : renseignée et pas dans le passé. */
function validateDate() {
  let message = "";
  if (dateInput.value === "") message = "Veuillez choisir une date.";
  else if (dateInput.value < getToday()) message = "La date ne peut pas être dans le passé.";
  setError(dateInput, message);
  return message === "";
}

/** Valide le nombre de personnes : entier entre 1 et 20. */
function validateGuests() {
  const value = Number(personnesInput.value);
  const ok = personnesInput.value !== "" && Number.isInteger(value) && value >= 1 && value <= 20;
  setError(personnesInput, ok ? "" : "Indiquez un nombre de personnes entre 1 et 20.");
  return ok;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  successMessage.textContent = "";

  // Chaque validation est exécutée pour afficher toutes les erreurs d'un coup
  const results = [validateName(), validateDate(), validateGuests()];
  if (!results.every(Boolean)) return;

  const dateFr = new Date(dateInput.value).toLocaleDateString("fr-FR");
  successMessage.textContent =
    `Merci ${nomInput.value.trim()} ! Table pour ${personnesInput.value} personne(s) demandée pour le ${dateFr}.`;
  form.reset();
});

// Retour visuel immédiat quand on corrige un champ
nomInput.addEventListener("input", validateName);
dateInput.addEventListener("change", validateDate);
personnesInput.addEventListener("input", validateGuests);

// ---------- Filtres de la carte ----------
const filterButtons = document.querySelectorAll(".filter");
const dishes = document.querySelectorAll(".dish");

/** Affiche seulement les plats de la catégorie choisie ("tous" = tout afficher). */
function filterDishes(category) {
  dishes.forEach((dish) => {
    dish.hidden = category !== "tous" && dish.dataset.category !== category;
  });
  filterButtons.forEach((button) => {
    const isActive = button.dataset.filter === category;
    button.classList.toggle("filter--active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => filterDishes(button.dataset.filter));
});
