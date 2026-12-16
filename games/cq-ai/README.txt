V7: 100 direct missions, five chapters. Run python -m http.server 8080. Same origin retains progress. New missions use scenario choices and reused vision, maze and command games; speech and generative AI are simulations, not real models. Back up previous files.

V7.1.1 - Auto Cache Update only
- Upload all files to the existing site, with sw.js uploaded last.
- On Apache/Hostinger, merge the supplied .htaccess rules into an existing .htaccess if needed.
- Keep the same HTTPS origin to preserve saved levels, XP, coins and stars.
- The first transition from a pre-V7.1.1 build can need an extra reload or reopening the app. Do not clear site data.
- New versions are checked on startup, focus, returning online or becoming visible; once the new service worker takes control, the app reloads once. Unsaved in-mission actions may restart.
- After a successful download, older CodeQuest AI Cache Storage entries are removed. Offline play remains available; no localStorage is deleted.
- For each future release, increment the cache identifier in sw.js and asset query versions in index.html and the FILES list together.
