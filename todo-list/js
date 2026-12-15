// ---------- Constantes et état ----------
const STORAGE_KEY = "todo-tasks";

let tasks = loadTasks();       // tableau d'objets { id, text, done }
let currentFilter = "all";     // "all", "active" ou "done"
let editingId = null;          // id de la tâche en cours de modification

// ---------- Éléments du DOM ----------
const addForm = document.getElementById("add-form");
const taskInput = document.getElementById("task-input");
const formError = document.getElementById("form-error");
const taskList = document.getElementById("task-list");
const counter = document.getElementById("counter");
const emptyMessage = document.getElementById("empty-message");
const filterButtons = document.querySelectorAll(".filter");

// ---------- Sauvegarde (localStorage) ----------

/** Lit les tâches enregistrées ; retourne [] si rien ou en cas d'erreur. */
function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    return [];
  }
}

/** Enregistre les tâches dans le navigateur. */
function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    // stockage indisponible : l'application continue sans sauvegarde
  }
}

// ---------- Actions sur les tâches ----------

function addTask(text) {
  tasks.push({ id: Date.now(), text, done: false });
  saveTasks();
  render();
}

function toggleTask(id) {
  const task = tasks.find((t) => t.id === id);
  if (task) task.done = !task.done;
  saveTasks();
  render();
}

function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  saveTasks();
  render();
}

function updateTask(id, newText) {
  const text = newText.trim();
  const task = tasks.find((t) => t.id === id);
  if (task && text !== "") task.text = text; // une modification vide est ignorée
  editingId = null;
  saveTasks();
  render();
}

// ---------- Affichage ----------

/** Crée un bouton d'action pour une ligne de tâche. */
function createButton(label, className, onClick) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `task__button ${className}`;
  button.textContent = label;
  button.addEventListener("click", onClick);
  return button;
}

/** Construit l'élément <li> d'une tâche. */
function createTaskElement(task) {
  const item = document.createElement("li");
  item.className = task.done ? "task task--done" : "task";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "task__check";
  checkbox.checked = task.done;
  checkbox.setAttribute("aria-label", `Terminer la tâche : ${task.text}`);
  checkbox.addEventListener("change", () => toggleTask(task.id));
  item.append(checkbox);

  if (task.id === editingId) {
    // Mode modification : champ de texte, Entrée valide, Échap annule
    const input = document.createElement("input");
    input.type = "text";
    input.className = "task__edit-input";
    input.value = task.text;
    input.setAttribute("aria-label", "Modifier la tâche");
    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter") updateTask(task.id, input.value);
      if (event.key === "Escape") { editingId = null; render(); }
    });
    item.append(input, createButton("Valider", "", () => updateTask(task.id, input.value)));
    setTimeout(() => input.focus(), 0);
  } else {
    const text = document.createElement("span");
    text.className = "task__text";
    text.textContent = task.text; // textContent évite d'interpréter du HTML saisi
    item.append(text);
    item.append(createButton("Modifier", "", () => { editingId = task.id; render(); }));
  }

  item.append(createButton("Supprimer", "task__button--delete", () => deleteTask(task.id)));
  return item;
}

/** Retourne les tâches correspondant au filtre actif. */
function getVisibleTasks() {
  if (currentFilter === "active") return tasks.filter((t) => !t.done);
  if (currentFilter === "done") return tasks.filter((t) => t.done);
  return tasks;
}

/** Met à jour toute l'interface. */
function render() {
  const visible = getVisibleTasks();
  taskList.replaceChildren(...visible.map(createTaskElement));
  emptyMessage.hidden = visible.length > 0;

  const remaining = tasks.filter((t) => !t.done).length;
  counter.textContent = `${remaining} tâche${remaining > 1 ? "s" : ""} restante${remaining > 1 ? "s" : ""}`;

  filterButtons.forEach((button) => {
    const isActive = button.dataset.filter === currentFilter;
    button.classList.toggle("filter--active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

// ---------- Événements ----------

// Le bouton « Ajouter » et la touche Entrée déclenchent tous deux l'envoi du formulaire
addForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = taskInput.value.trim();
  if (text === "") {
    formError.textContent = "Veuillez saisir une tâche avant de l'ajouter.";
    return;
  }
  formError.textContent = "";
  addTask(text);
  taskInput.value = "";
  taskInput.focus();
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    render();
  });
});

render();
