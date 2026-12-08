# GGWire – Esports News Website

## Files
| File | What it is |
|---|---|
| `index.html` + `js/main.js` | Home page |
| `games.html` + `js/games.js` | Games page (big game buttons) |
| `game.html` + `js/game.js` | One game page (news + matches) |
| `post.html` + `js/post.js` | Article page (admin posts) |
| `admin.html` + `js/admin.js` | Admin page |
| `js/config.js` | Settings: Supabase keys, site name |
| `js/helpers.js` | Small tools used by all pages |
| `js/cards.js` | News cards and match cards |
| `css/style.css` | Design (colours at the top) |
| `data/games.json` | List of games |
| `data/news.json` | News from GNews |
| `data/matches.json` | Upcoming matches from PandaScore |
| `images/games/` | Game photos |
| `scripts/fetch-news.js` | Gets news from GNews |
| `scripts/fetch-matches.js` | Gets matches from PandaScore |
| `.github/workflows/update-news.yml` | Gets news and matches every 6 hours on GitHub |
| `supabase.sql` | Database setup |

## How to change things
| I want to… | Go to |
|---|---|
| Add or remove a game | `data/games.json` – copy one line and change it, then add its photo in `images/games/` |
| Change a game photo | replace the file in `images/games/` (same name) |
| Change the colours | top of `css/style.css` |
| Change the site name | `js/config.js` and the logo in each `.html` file |
| Change a button or text | the `.html` file – look for the comment above it |
| Get news more or less often | `cron` line in `update-news.yml` |

## Run on your laptop
Open `index.html` in WebStorm and click the browser icon (top right).

## Get new news and matches
`$env:GNEWS_API_KEY="your_key"; node scripts/fetch-news.js`
`$env:PANDASCORE_TOKEN="your_token"; node scripts/fetch-matches.js`

## Put it online (GitHub Pages)
1. Push the folder to a public GitHub repo.
2. Settings → Secrets and variables → Actions → add two secrets: `GNEWS_API_KEY` and `PANDASCORE_TOKEN`.
3. Settings → Pages → Deploy from a branch → `main` / root.
4. Actions → "Update news" → Run workflow.
