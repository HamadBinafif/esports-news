// ===== Settings for the whole website =====
// Put your own Supabase details here (Supabase dashboard > Project Settings > API).
// The "anon" key is safe to put in the website: the database rules (supabase.sql)
// only let a logged-in admin add or delete posts.

const SUPABASE_URL = "https://drpzvkcvlmzluphskdtp.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_VmUt5otNyZ7W9WiCe0i63Q_VVtkPI7H";

// Name of the website (shown in the header and the browser tab)
const SITE_NAME = "GGWire";

// Connect to Supabase (only if the details above are filled in)
let db = null;
if (SUPABASE_URL && SUPABASE_ANON_KEY) {
  db = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
}
