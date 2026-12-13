// ---------- Constantes ----------
const POINTS_TO_WIN = 5;

// Chaque coup, son emoji, et le coup qu'il bat
const MOVES = {
  pierre:  { emoji: "✊", beats: "ciseaux" },
  feuille: { emoji: "✋", beats: "pierre" },
  ciseaux: { emoji: "✌️", beats: "feuille" }
};

// ---------- État du jeu ----------
let scorePlayer = 0;
let scoreComputer = 0;
let gameOver = false;

// ---------- Éléments du DOM ----------
const choiceButtons = document.querySelectorAll(".choice");
const scorePlayerEl = document.getElementById("score-player");
const scoreComputerEl = document.getElementById("score-computer");
const handPlayerEl = document.getElementById("hand-player");
const handComputerEl = document.getElementById("hand-computer");
const resultEl = document.getElementById("result");
const historyList = document.getElementById("history-list");
const resetButton = document.getElementById("reset");

// ---------- Fonctions ----------

/** Retourne un coup au hasard pour l'ordinateur. */
function getComputerChoice() {
  const keys = Object.keys(MOVES);
  return keys[Math.floor(Math.random() * keys.length)];
}

/** Compare les deux coups : "win", "lose" ou "draw" (du point de vue du joueur). */
function getOutcome(player, computer) {
  if (player === computer) return "draw";
  return MOVES[player].beats === computer ? "win" : "lose";
}

/** Relance l'animation de secousse sur une main. */
function shake(element) {
  element.classList.remove("hand--shake");
  void element.offsetWidth; // force le recalcul pour rejouer l'animation
  element.classList.add("hand--shake");
}

/** Ajoute une ligne à l'historique (la plus récente en haut). */
function addToHistory(player, computer, outcome) {
  const empty = historyList.querySelector(".history__empty");
  if (empty) empty.remove();

  const labels = { win: "gagné", lose: "perdu", draw: "égalité" };
  const item = document.createElement("li");
  item.textContent = `${player} contre ${computer} : ${labels[outcome]}`;
  historyList.prepend(item);
}

/** Met à jour l'affichage des scores. */
function updateScores() {
  scorePlayerEl.textContent = scorePlayer;
  scoreComputerEl.textContent = scoreComputer;
}

/** Affiche le message de résultat avec la bonne couleur. */
function showResult(message, outcome) {
  resultEl.textContent = message;
  resultEl.className = `result result--${outcome}`;
}

/** Désactive ou réactive les boutons de choix. */
function setChoicesDisabled(disabled) {
  choiceButtons.forEach((button) => { button.disabled = disabled; });
}

/** Joue une manche. */
function playRound(playerChoice) {
  if (gameOver) return;

  const computerChoice = getComputerChoice();
  const outcome = getOutcome(playerChoice, computerChoice);

  handPlayerEl.textContent = MOVES[playerChoice].emoji;
  handComputerEl.textContent = MOVES[computerChoice].emoji;
  shake(handPlayerEl);
  shake(handComputerEl);

  if (outcome === "win") scorePlayer++;
  if (outcome === "lose") scoreComputer++;
  updateScores();
  addToHistory(playerChoice, computerChoice, outcome);

  const messages = { win: "Manche gagnée !", lose: "Manche perdue.", draw: "Égalité." };
  showResult(messages[outcome], outcome);

  // Fin de partie : premier à POINTS_TO_WIN
  if (scorePlayer === POINTS_TO_WIN || scoreComputer === POINTS_TO_WIN) {
    gameOver = true;
    setChoicesDisabled(true);
    const playerWon = scorePlayer === POINTS_TO_WIN;
    showResult(
      playerWon ? "Vous remportez la partie !" : "L'ordinateur remporte la partie.",
      playerWon ? "win" : "lose"
    );
  }
}

/** Remet le jeu à zéro. */
function resetGame() {
  scorePlayer = 0;
  scoreComputer = 0;
  gameOver = false;
  updateScores();
  setChoicesDisabled(false);
  handPlayerEl.textContent = "❔";
  handComputerEl.textContent = "❔";
  showResult("Faites votre choix.", "");
  historyList.innerHTML = '<li class="history__empty">Aucune manche jouée.</li>';
}

// ---------- Événements ----------
choiceButtons.forEach((button) => {
  button.addEventListener("click", () => playRound(button.dataset.choice));
});
resetButton.addEventListener("click", resetGame);