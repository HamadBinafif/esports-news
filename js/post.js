// ===== ARTICLE PAGE (post.html?id=5) =====

showPost();

async function showPost() {
  const box = document.getElementById("post");
  const id = new URLSearchParams(window.location.search).get("id");

  // Get the post
  if (!db || !id) {
    box.innerHTML = `<p class="message">Post not found.</p>`;
    return;
  }

  const { data: post, error } = await db.from("posts").select("*").eq("id", id).single();

  if (error || !post) {
    box.innerHTML = `<p class="message">Post not found.</p>`;
    return;
  }

  const games = await loadGames();
  const game = findGame(games, post.game);
  document.title = SITE_NAME + " - " + post.title;

  // Show the post
  box.innerHTML = `
    <!-- Game label -->
    <span class="badge" style="--game-color:${game.color}">${game.name}</span>

    <!-- Title and date -->
    <h1>${escapeHtml(post.title)}</h1>
    <p class="meta">${SITE_NAME} · ${new Date(post.created_at).toLocaleDateString()}</p>

    <!-- Photo -->
    ${post.image_url ? `<img src="${escapeHtml(post.image_url)}" alt="">` : ""}

    <!-- Text -->
    <div class="content">${escapeHtml(post.content)}</div>

    <!-- Back button -->
    <a class="back" href="index.html">← Back to all news</a>`;
}
