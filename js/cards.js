// ===== NEWS AND MATCHES (used by the home page and the game pages) =====


// ===== Get the news =====

// API news + admin posts, newest first
async function loadAllNews() {
  const apiNews = await loadApiNews();
  const adminPosts = await loadAdminPosts();
  const allNews = apiNews.concat(adminPosts);
  allNews.sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
  return allNews;
}

// News from the API (data/news.json)
async function loadApiNews() {
  try {
    const response = await fetch("data/news.json");
    const data = await response.json();
    return data.articles;
  } catch (error) {
    return [];
  }
}

// Posts written by the admin (Supabase)
async function loadAdminPosts() {
  if (!db) return [];

  const { data, error } = await db
    .from("posts")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) return [];

  return data.map(post => ({
    title: post.title,
    description: post.summary,
    url: "post.html?id=" + post.id,
    image: post.image_url,
    publishedAt: post.created_at,
    source: SITE_NAME,
    game: post.game,
    isOriginal: true
  }));
}


// ===== News card =====

function createCard(article, games, isBig) {
  const game = findGame(games, article.game);
  const opensNewTab = article.isOriginal ? "" : `target="_blank"`;

  // Photo (if there is no photo, a coloured box with the game name is shown)
  const image = article.image
    ? `<img src="${escapeHtml(article.image)}" alt="" loading="lazy" onerror="this.parentElement.classList.add('no-image'); this.remove();">`
    : "";

  return `
    <a class="card ${isBig ? "featured" : ""}" href="${escapeHtml(article.url)}" ${opensNewTab} style="--game-color:${game.color}">

      <!-- Photo + game label -->
      <div class="card-image ${article.image ? "" : "no-image"}" data-game="${escapeHtml(game.name)}">
        ${image}
        <span class="badge">${game.name}</span>
        ${article.isOriginal ? `<span class="badge original">Original</span>` : ""}
      </div>

      <!-- Title, text, source and time -->
      <div class="card-body">
        <h3>${escapeHtml(article.title)}</h3>
        <p>${escapeHtml(article.description)}</p>
        <small>${escapeHtml(article.source)} · ${timeAgo(article.publishedAt)}</small>
      </div>

    </a>`;
}


// ===== Get the matches =====

// Upcoming matches (data/matches.json), only the ones that have not started
async function loadMatches() {
  try {
    const response = await fetch("data/matches.json");
    const data = await response.json();
    return data.matches.filter(match => new Date(match.time) > new Date());
  } catch (error) {
    return [];
  }
}


// ===== Match card =====

function createMatch(match, games) {
  const game = findGame(games, match.game);

  // Team 1 and Team 2 (if not decided yet: "TBD")
  const team1 = match.teams[0] || { name: "TBD", image: "" };
  const team2 = match.teams[1] || { name: "TBD", image: "" };

  return `
    <div class="match" style="--game-color:${game.color}">

      <!-- Game and time -->
      <div class="match-top">
        <span class="match-game">${game.name}</span>
        <span>${matchTime(match.time)}</span>
      </div>

      <!-- Teams -->
      <div class="match-teams">
        ${createTeam(team1)}
        <span class="vs">VS</span>
        ${createTeam(team2)}
      </div>

      <!-- League -->
      <div class="match-league">${escapeHtml(match.league)}</div>

      <!-- Watch button -->
      ${match.stream ? `<a class="watch" href="${escapeHtml(match.stream)}" target="_blank">Watch live</a>` : ""}

    </div>`;
}

// One team: logo + name (the first letter is under the logo, so it shows if there is no logo)
function createTeam(team) {
  const logo = team.image
    ? `<img src="${escapeHtml(team.image)}" alt="" onerror="this.remove()">`
    : "";

  return `
    <div class="team">
      <div class="team-logo">
        ${escapeHtml(team.name.charAt(0))}
        ${logo}
      </div>
      <span>${escapeHtml(team.name)}</span>
    </div>`;
}

// Show the match time like "Fri, 12 Dec, 20:00"
function matchTime(dateText) {
  return new Date(dateText).toLocaleString("en-GB", {
    weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit"
  });
}
