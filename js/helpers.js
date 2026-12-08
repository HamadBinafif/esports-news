// ===== Small tools used by all pages =====

// Get the list of games
async function loadGames() {
  const response = await fetch("data/games.json");
  return await response.json();
}

// Find one game by its id
function findGame(games, id) {
  return games.find(game => game.id === id) || { id: id, name: id, color: "#888888" };
}

// Show a date as "3 hours ago"
function timeAgo(dateText) {
  const seconds = (Date.now() - new Date(dateText)) / 1000;
  if (seconds < 3600) return Math.max(1, Math.floor(seconds / 60)) + " min ago";
  if (seconds < 86400) return Math.floor(seconds / 3600) + " hours ago";
  return Math.floor(seconds / 86400) + " days ago";
}

// Full address of a photo (needed when the photo is used in CSS)
function photoUrl(path) {
  return "url('" + new URL(path, window.location.href).href + "')";
}

// Make text safe to show on the page
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text || "";
  return div.innerHTML.replaceAll('"', "&quot;");
}
