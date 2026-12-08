const games = [
  ["Каркассон", "Стратегия", "2–5 игроков", "Собирайте средневековый пейзаж из тайлов и занимайте города, дороги и монастыри.", "castle", "♜"],
  ["Диксит", "Ассоциации", "3–6 игроков", "Подберите подсказку к иллюстрации так, чтобы вашу карту угадали лишь некоторые соперники.", "dream", "☾"],
  ["Азул", "Абстрактная игра", "2–4 игрока", "Выбирайте цветные плитки и собирайте узор на стене португальского дворца.", "tile", "❖"]
];
const byId = id => document.getElementById(id);
let favorites = new Set();
try {
  const stored = JSON.parse(localStorage.getItem("svoi-hod-favorites"));
  if (Array.isArray(stored)) favorites = new Set(stored.filter(name => games.some(game => game[0] === name)));
} catch { /* Избранное доступно в памяти при блокировке хранилища. */ }
let savedOnly = false;
function refresh() {
  const query = byId("search").value.trim().toLocaleLowerCase("ru");
  let visible = 0;
  for (const card of byId("games").children) {
    const { name, genre } = card.dataset;
    const saved = favorites.has(name);
    card.hidden = !name.toLocaleLowerCase("ru").includes(query) ||
      (byId("genre").selectedIndex > 0 && byId("genre").value !== genre) || (savedOnly && !saved);
    if (!card.hidden) visible++;
    const button = card.querySelector("button");
    button.textContent = saved ? "♥" : "♡";
    button.setAttribute("aria-pressed", saved);
  }
  byId("saved").setAttribute("aria-pressed", savedOnly);
  byId("count").textContent = favorites.size;
  byId("status").textContent = visible ? "Найдено игр: " + visible : "Игр с такими условиями пока нет.";
}
for (const [name, genre, players, description, art, symbol] of games) {
  const card = document.createElement("article");
  Object.assign(card.dataset, { name, genre });
  card.innerHTML = `<div class="cover ${art}" aria-hidden="true"><span>${symbol}</span></div>
    <div class="info"><small>${genre} · ${players}</small><h3>${name}</h3><p>${description}</p></div>
    <button class="heart" aria-label="В избранном: ${name}"></button>`;
  card.querySelector("button").onclick = () => {
    if (favorites.has(name)) favorites.delete(name);
    else favorites.add(name);
    try { localStorage.setItem("svoi-hod-favorites", JSON.stringify([...favorites])); } catch {}
    refresh();
    if (card.hidden) byId("saved").focus();
  };
  byId("games").append(card);
}
byId("saved").onclick = () => { savedOnly = !savedOnly; refresh(); };
byId("search").oninput = refresh;
byId("genre").onchange = refresh;
refresh();
