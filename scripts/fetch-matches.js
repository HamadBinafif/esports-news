// ===== GET UPCOMING MATCHES FROM PANDASCORE AND SAVE THEM IN data/matches.json =====
// Run:  $env:PANDASCORE_TOKEN="your_token"; node scripts/fetch-matches.js

const fs = require("fs");
const path = require("path");

// Settings
const TOKEN = process.env.PANDASCORE_TOKEN;
const MATCHES_PER_GAME = 10;

const gamesFile = path.join(__dirname, "..", "data", "games.json");
const matchesFile = path.join(__dirname, "..", "data", "matches.json");

async function main() {
  if (!TOKEN) {
    console.log("Missing PANDASCORE_TOKEN.");
    process.exit(1);
  }

  const games = JSON.parse(fs.readFileSync(gamesFile, "utf8"));
  let allMatches = [];

  // Get matches for each game
  for (const game of games) {
    if (!game.pandascore) continue; // game not covered by PandaScore

    const url = "https://api.pandascore.co/" + game.pandascore + "/matches/upcoming"
      + "?sort=begin_at&per_page=" + MATCHES_PER_GAME
      + "&token=" + TOKEN;

    const response = await fetch(url);
    const data = await response.json();

    if (!response.ok) {
      console.log("Error for " + game.name + ":", data);
      continue;
    }

    const matches = data.map(match => ({
      game: game.id,
      time: match.begin_at || match.scheduled_at,
      league: match.league ? match.league.name : "",
      teams: match.opponents.map(o => ({
        name: o.opponent.acronym || o.opponent.name,
        image: o.opponent.image_url || ""
      })),
      stream: match.streams_list && match.streams_list.length > 0 ? match.streams_list[0].raw_url : ""
    }));

    console.log(game.name + ": " + matches.length + " matches");
    allMatches = allMatches.concat(matches);
  }

  // Nothing came back: keep the old matches
  if (allMatches.length === 0) {
    console.log("No matches received. matches.json was not changed.");
    return;
  }

  // Soonest first
  allMatches.sort((a, b) => new Date(a.time) - new Date(b.time));

  // Save
  const result = { updatedAt: new Date().toISOString(), matches: allMatches };
  fs.writeFileSync(matchesFile, JSON.stringify(result, null, 2));
  console.log("Saved " + allMatches.length + " matches to data/matches.json");
}

main();
