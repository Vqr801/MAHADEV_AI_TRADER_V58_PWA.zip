MAHADEV AI TRADER V58 — PWA PACKAGE

Files:
- index.html: original V58 dashboard with PWA metadata and install prompt
- manifest.json: app name, standalone display and icon definitions
- service-worker.js: app-shell caching (market/API requests are NOT cached)
- icons/: 192px and 512px PNG app icons

Deploy:
1. Extract this ZIP.
2. Upload ALL files/folders to the ROOT of one GitHub Pages repository.
3. In GitHub: Settings > Pages > Deploy from a branch > main > /(root).
4. Open the HTTPS GitHub Pages URL in Chrome.
5. Use the on-page INSTALL APP prompt, or Chrome ⋮ > Install app / Add to Home screen.

Important:
- Installability requires HTTPS and the manifest/service-worker/icon files to be served from the same site path.
- The Twelve Data API key and live market feed still require internet access.
- This package does not change the trading/signal strategy or guarantee trade outcomes.
- Keep your API key private; it is stored by the original app in this browser's local storage.
