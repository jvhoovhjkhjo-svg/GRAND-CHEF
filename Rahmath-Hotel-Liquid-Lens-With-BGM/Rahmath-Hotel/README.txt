RAHMATH HOTEL — LATEST GAME PACKAGE

Includes:
- Your supplied background MP3 (public/audio/hotel-background.mp3).
- Looping background music at 12% volume, with mute controls.
  Music starts after a user gesture and pauses in hidden browser tabs.
- Hireable AI human cooks (25 in-game rupees) and waiters (20).
  Available in single-player; up to two per role. Multiplayer guests cannot hire.
- Liquid-glass button styling and the existing Rust/WASM integration.

PLAY / DEPLOY THE READY BUILD
The dist/ directory contains the built static website, including the MP3.
Upload the CONTENTS of dist/ to your static web host.
Opening index.html directly as a file is not supported; use an HTTP server.
Example with Python installed: python -m http.server 8080 --directory dist
Then open http://localhost:8080 in your browser.

EDIT THE SOURCE
Install Node.js, then run in this folder:
  npm ci
  npm run dev
Production build: npm run build
The prebuilt WASM is included; Rust is only needed to rebuild the Rust source.

This ZIP does not publish or update your existing Vercel website automatically.
Node dependencies and Rust build caches are intentionally excluded.

SALARY UPDATE
Each hired cook/waiter earns 150 in-game rupees per shift. Payroll runs at 06:00 and 18:00 game time (300 per person per full day). Hire fees remain 25/20. Insufficient funds become persistent salary debt; staff pause until debt is paid automatically from available coins. Payroll follows game time, including hotel-closed time, not offline real-world time.

THEME UPDATE: White liquid-glass buttons; emerald-green / midnight-blue glass menus.
