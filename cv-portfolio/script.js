// ======================================================
// 1. Mode sombre / clair (mémorisé dans localStorage)
// ======================================================
const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");

/** Applique le thème "light" ou "dark" et met à jour le bouton. */
function applyTheme(theme) {
  root.dataset.theme = theme;
  const isDark = theme === "dark";
  themeToggle.textContent = isDark ? "Mode clair" : "Mode sombre";
  themeToggle.setAttribute("aria-pressed", String(isDark));
}

/** Lit le thème enregistré, sinon suit la préférence du système. */
function getInitialTheme() {
  try {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") return saved;
  } catch (error) {
    // localStorage indisponible : on ignore
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

applyTheme(getInitialTheme());

themeToggle.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(next);
  try { localStorage.setItem("theme", next); } catch (error) { /* ignoré */ }
});

// ======================================================
// 2. Bouton « retour en haut »
// ======================================================
const toTop = document.getElementById("to-top");

window.addEventListener("scroll", () => {
  toTop.hidden = window.scrollY < 300;
});

toTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ======================================================
// 3. Barres de compétences animées à l'apparition
// ======================================================
const skillBars = document.querySelectorAll(".skill__bar");

/** Remplit une barre selon son attribut data-level. */
function fillBar(bar) {
  bar.style.width = `${bar.dataset.level}%`;
}

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        fillBar(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  skillBars.forEach((bar) => observer.observe(bar));
} else {
  skillBars.forEach(fillBar); // navigateur ancien : affichage direct
}

// ======================================================
// 4. Formulaire de contact avec validation côté client
// ======================================================
const form = document.getElementById("contact-form");
const nomInput = document.getElementById("nom");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const successMessage = document.getElementById("form-success");

/** Affiche ou efface le message d'erreur d'un champ. */
function setError(input, message) {
  document.getElementById(`${input.id}-error`).textContent = message;
  input.classList.toggle("invalid", message !== "");
}

function validateName() {
  const ok = nomInput.value.trim().length >= 2;
  setError(nomInput, ok ? "" : "Veuillez saisir votre nom (2 caractères minimum).");
  return ok;
}

function validateEmail() {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const ok = pattern.test(emailInput.value.trim());
  setError(emailInput, ok ? "" : "Veuillez saisir une adresse e-mail valide.");
  return ok;
}

function validateMessage() {
  const ok = messageInput.value.trim().length >= 10;
  setError(messageInput, ok ? "" : "Votre message doit contenir au moins 10 caractères.");
  return ok;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  successMessage.textContent = "";

  // Toutes les validations sont exécutées pour afficher chaque erreur
  const results = [validateName(), validateEmail(), validateMessage()];
  if (!results.every(Boolean)) return;

  successMessage.textContent = `Merci ${nomInput.value.trim()} ! Votre message a bien été pris en compte.`;
  form.reset();
});

nomInput.addEventListener("input", validateName);
emailInput.addEventListener("input", validateEmail);
messageInput.addEventListener("input", validateMessage);
