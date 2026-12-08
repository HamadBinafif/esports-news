// ===== ADMIN PAGE =====

start();

// When the page opens
async function start() {
  if (!db) {
    document.getElementById("login-status").textContent = "Add your Supabase keys in js/config.js.";
    return;
  }

  // Fill the game list in the form
  const games = await loadGames();
  document.getElementById("game").innerHTML =
    games.map(game => `<option value="${game.id}">${game.name}</option>`).join("");

  // Buttons
  document.getElementById("login-form").addEventListener("submit", logIn);
  document.getElementById("post-form").addEventListener("submit", publishPost);
  document.getElementById("logout-button").addEventListener("click", logOut);

  // Already logged in?
  const { data } = await db.auth.getSession();
  showPage(data.session !== null);
}

// Show the login box OR the admin forms
function showPage(isLoggedIn) {
  document.getElementById("login-section").classList.toggle("hidden", isLoggedIn);
  document.getElementById("post-section").classList.toggle("hidden", !isLoggedIn);
  document.getElementById("list-section").classList.toggle("hidden", !isLoggedIn);
  document.getElementById("logout-button").classList.toggle("hidden", !isLoggedIn);
  if (isLoggedIn) showPostList();
}


// ===== Log in / Log out =====

// Log in button
async function logIn(event) {
  event.preventDefault();
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const { error } = await db.auth.signInWithPassword({ email, password });
  if (error) {
    document.getElementById("login-status").textContent = "Wrong email or password.";
    return;
  }
  showPage(true);
}

// Log out button
async function logOut() {
  await db.auth.signOut();
  showPage(false);
}


// ===== Publish a post =====

// Publish button
async function publishPost(event) {
  event.preventDefault();
  const status = document.getElementById("post-status");
  status.textContent = "Publishing...";

  // Upload the photo
  let imageUrl = null;
  const file = document.getElementById("image").files[0];
  if (file) {
    const fileName = Date.now() + "-" + file.name.replaceAll(" ", "-");
    const upload = await db.storage.from("post-images").upload(fileName, file);
    if (upload.error) {
      status.textContent = "Photo upload failed: " + upload.error.message;
      return;
    }
    imageUrl = db.storage.from("post-images").getPublicUrl(fileName).data.publicUrl;
  }

  // Save the post
  const { error } = await db.from("posts").insert({
    title: document.getElementById("title").value,
    game: document.getElementById("game").value,
    summary: document.getElementById("summary").value,
    content: document.getElementById("content").value,
    image_url: imageUrl
  });

  if (error) {
    status.textContent = "Error: " + error.message;
    return;
  }

  status.textContent = "Published!";
  document.getElementById("post-form").reset();
  showPostList();
}


// ===== Published posts list =====

async function showPostList() {
  const list = document.getElementById("post-list");
  const { data: posts } = await db.from("posts").select("id, title, created_at").order("created_at", { ascending: false });

  if (!posts || posts.length === 0) {
    list.innerHTML = `<p class="message">No posts yet.</p>`;
    return;
  }

  // Each post with a Delete button
  list.innerHTML = posts.map(post => `
    <div class="admin-post">
      <a href="post.html?id=${post.id}" target="_blank">${escapeHtml(post.title)}</a>
      <button class="button danger" onclick="deletePost(${post.id})">Delete</button>
    </div>`).join("");
}

// Delete button
async function deletePost(id) {
  if (!confirm("Delete this post?")) return;
  await db.from("posts").delete().eq("id", id);
  showPostList();
}
