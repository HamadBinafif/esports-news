// ===== HOME PAGE =====

let games = [];
let allNews = [];
let allMatches = [];
let currentGame = "all";

start();

// When the page opens
async function start() {
  games = await loadGames();
  allNews = await loadAllNews();
  allMatches = await loadMatches();

  showTabs();
  showNews();
  showMatches();

  // When the user types in the search box
  document.getElementById("search").addEventListener("input", showNews);
}


// ===== Game buttons =====

function showTabs() {
  const tabs = document.getElementById("game-tabs");

  let html = `<button class="tab active" data-game="all">All games</button>`;
  for (const game of games) {
    html += `<button class="tab" data-game="${game.id}" style="--game-color:${game.color}">${game.name}</button>`;
  }
  tabs.innerHTML = html;

  // When a game button is clicked
  for (const button of tabs.querySelectorAll(".tab")) {
    button.addEventListener("click", () => {
      currentGame = button.dataset.game;
      for (const b of tabs.querySelectorAll(".tab")) b.classList.remove("active");
      button.classList.add("active");
      showNews();
      showMatches();
    });
  }
}


// ===== News =====

function showNews() {
  const searchText = document.getElementById("search").value.toLowerCase();

  // Keep only the chosen game + search text
  const filtered = allNews.filter(article => {
    const gameMatches = currentGame === "all" || article.game === currentGame;
    const searchMatches = article.title.toLowerCase().includes(searchText);
    return gameMatches && searchMatches;
  });

  // Title above the news
  const title = currentGame === "all" ? "Latest news" : findGame(games, currentGame).name + " news";
  document.getElementById("section-title").textContent = title;

  const featured = document.getElementById("featured");
  const grid = document.getElementById("news-grid");

  // No news found
  if (filtered.length === 0) {
    featured.innerHTML = "";
    grid.innerHTML = `<p class="message">No news found.</p>`;
    return;
  }

  // First news = big card, the rest = small cards
  featured.innerHTML = createCard(filtered[0], games, true);
  grid.innerHTML = filtered.slice(1).map(article => createCard(article, games, false)).join("");
}


// ===== Upcoming matches =====

function showMatches() {
  const list = document.getElementById("match-list");

  // Keep only the chosen game, max 8 matches
  const filtered = allMatches
    .filter(match => currentGame === "all" || match.game === currentGame)
    .slice(0, 8);

  if (filtered.length === 0) {
    list.innerHTML = `<p class="message">No upcoming matches.</p>`;
    return;
  }

  list.innerHTML = filtered.map(match => createMatch(match, games)).join("");
}
