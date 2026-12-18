const search = document.querySelector("#search");
const genre = document.querySelector("#genre");
const savedButton = document.querySelector("#saved");
const cards = document.querySelectorAll("#games article");
const storageKey = "svoi-hod-favorites";
const favorites = new Set();
let savedOnly = false;

function gameName(card) {
  return card.querySelector("h3").textContent;
}

try {
  const stored = JSON.parse(localStorage.getItem(storageKey));
  if (Array.isArray(stored)) {
    for (const card of cards) {
      const name = gameName(card);
      if (stored.includes(name)) favorites.add(name);
    }
  }
} catch {}

function updateCatalog() {
  const query = search.value.trim().toLowerCase();
  let visible = 0;

  for (const card of cards) {
    const name = gameName(card);
    const saved = favorites.has(name);
    const matchesGenre = !genre.value || card.dataset.genre === genre.value;
    card.hidden = !name.toLowerCase().includes(query) || !matchesGenre || (savedOnly && !saved);
    if (!card.hidden) visible++;

    const heart = card.querySelector(".heart");
    heart.textContent = saved ? "♥" : "♡";
    heart.setAttribute("aria-pressed", saved);
  }

  savedButton.setAttribute("aria-pressed", savedOnly);
  document.querySelector("#count").textContent = favorites.size;
  let message = "Найдено игр: " + visible;
  if (visible === 0) {
    message = savedOnly && favorites.size === 0
      ? "Избранное пока пусто."
      : "Игры не найдены.";
  }
  document.querySelector("#status").textContent = message;
}

for (const card of cards) {
  card.querySelector(".heart").addEventListener("click", () => {
    const name = gameName(card);
    if (favorites.has(name)) favorites.delete(name);
    else favorites.add(name);

    try {
      localStorage.setItem(storageKey, JSON.stringify([...favorites]));
    } catch {}
    updateCatalog();
    if (card.hidden) savedButton.focus();
  });
}

savedButton.addEventListener("click", () => {
  savedOnly = !savedOnly;
  updateCatalog();
});
search.addEventListener("input", updateCatalog);
genre.addEventListener("change", updateCatalog);
updateCatalog();
