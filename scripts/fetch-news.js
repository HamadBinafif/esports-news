// ===== GET NEWS FROM GNEWS AND SAVE IT IN data/news.json =====
// Run:  $env:GNEWS_API_KEY="your_key"; node scripts/fetch-news.js

const fs = require("fs");
const path = require("path");

// Settings
const API_KEY = process.env.GNEWS_API_KEY;
const ARTICLES_PER_GAME = 10;
const WAIT_BETWEEN_GAMES = 1500; // milliseconds (free plan: 1 request per second)

const gamesFile = path.join(__dirname, "..", "data", "games.json");
const newsFile = path.join(__dirname, "..", "data", "news.json");

function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function main() {
  if (!API_KEY) {
    console.log("Missing GNEWS_API_KEY.");
    process.exit(1);
  }

  const games = JSON.parse(fs.readFileSync(gamesFile, "utf8"));
  let allArticles = [];

  // Get news for each game
  for (const game of games) {
    await wait(WAIT_BETWEEN_GAMES);

    const url = "https://gnews.io/api/v4/search"
      + "?q=" + encodeURIComponent(game.query)
      + "&lang=en&max=" + ARTICLES_PER_GAME
      + "&apikey=" + API_KEY;

    const response = await fetch(url);
    const data = await response.json();

    if (!response.ok) {
      console.log("Error for " + game.name + ":", data.errors || data);
      continue;
    }

    const articles = data.articles.map(article => ({
      title: article.title,
      description: article.description,
      url: article.url,
      image: article.image,
      publishedAt: article.publishedAt,
      source: article.source.name,
      game: game.id
    }));

    console.log(game.name + ": " + articles.length + " articles");
    allArticles = allArticles.concat(articles);
  }

  // Nothing came back: keep the old news
  if (allArticles.length === 0) {
    console.log("No articles received. news.json was not changed.");
    return;
  }

  // Remove repeated articles
  const seen = new Set();
  allArticles = allArticles.filter(article => {
    if (seen.has(article.url)) return false;
    seen.add(article.url);
    return true;
  });

  // Save
  const result = { updatedAt: new Date().toISOString(), articles: allArticles };
  fs.writeFileSync(newsFile, JSON.stringify(result, null, 2));
  console.log("Saved " + allArticles.length + " articles to data/news.json");
}

main();
