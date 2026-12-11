# Frequency Oasis — Reverb Masterclass (PWA)

Reverb from start to finish: every type, every parameter, when to use it — and when not to.
12 lessons, a live audio playground (hear all 7 reverb types), a scenario quiz, cheat sheet, and reference.

## Run it (any one way)

1. **Local computer:** open a terminal in this folder and run
   `python3 -m http.server 8000` then visit http://localhost:8000
   (install/offline needs http(s), not a file:// double-click — except plain viewing works from file too)
2. **Any static host:** upload this whole folder (GitHub Pages, Netlify, Vercel, Cloudflare Pages, any web server).

## Install on Android (Chrome)

Serve it over HTTPS (or localhost), open it in Chrome, then tap **Install app**
(the button appears at the bottom) or ⋮ → "Install app" / "Add to Home screen".
It then runs fullscreen, offline, with its own home-screen icon — no Play Store needed.

iPhone/iPad: Safari → Share → Add to Home Screen.

## What's inside

| File | What it is |
|---|---|
| `index.html` | App shell + splash screen + service-worker registration |
| `manifest.webmanifest` | PWA name, icons, theme color, shortcuts |
| `sw.js` | Offline cache (works with no connection after first load) |
| `app.config.js` | App name, screens, storage |
| `custom.js` | All lessons, playground audio engine, quiz, cheat sheet |
| `theme.css` | Frequency Oasis "oasis" look (light + dark) |
| `engine/` | App framework (tabs, saving, settings) — don't edit |
| `icons/` | App icons 180 / 192 / 512 + maskable 512 |

Progress (lessons done, best quiz score) is saved in the browser on each device.
No server, no account, no tracking. Audio is generated live in the browser.
