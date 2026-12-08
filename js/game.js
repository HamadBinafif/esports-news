// ===== ONE GAME PAGE (game.html?game=valorant) =====

start();

async function start() {
  const games = await loadGames();
  const gameId = new URLSearchParams(window.location.search).get("game");
  const game = findGame(games, gameId);

  // Game photo and colour for the whole page (background + banner)
  document.body.style.setProperty("--game-image", photoUrl(game.image));
  document.body.style.setProperty("--game-color", game.color);
  document.title = SITE_NAME + " - " + game.name;

  // News and matches for this game only
  const news = (await loadAllNews()).filter(article => article.game === game.id);
  const matches = (await loadMatches()).filter(match => match.game === game.id);

  // Banner text
  document.getElementById("game-name").textContent = game.name;
  document.getElementById("game-info").textContent = news.length + " news · " + matches.length + " upcoming matches";

  // News cards
  const grid = document.getElementById("news-grid");
  grid.innerHTML = news.length > 0
    ? news.map(article => createCard(article, games, false)).join("")
    : `<p class="message">No news for this game yet.</p>`;

  // Match cards
  const list = document.getElementById("match-list");
  list.innerHTML = matches.length > 0
    ? matches.map(match => createMatch(match, games)).join("")
    : `<p class="message">No upcoming matches.</p>`;
}
