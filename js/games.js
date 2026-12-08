// ===== GAMES PAGE =====

start();

async function start() {
  const games = await loadGames();
  const allNews = await loadAllNews();
  const allMatches = await loadMatches();

  // One big button for each game
  document.getElementById("game-grid").innerHTML = games.map(game => {
    const newsCount = allNews.filter(article => article.game === game.id).length;
    const matchCount = allMatches.filter(match => match.game === game.id).length;

    return `
      <a class="game-button" href="game.html?game=${game.id}"
         style="--game-color:${game.color}; --game-image:${photoUrl(game.image)}">

        <!-- Game name -->
        <h2>${game.name}</h2>

        <!-- Number of news and matches -->
        <p>${newsCount} news · ${matchCount} upcoming matches</p>

      </a>`;
  }).join("");
}
