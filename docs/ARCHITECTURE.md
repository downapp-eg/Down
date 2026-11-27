# Architecture

## Android app
A WebView shell (MainActivity) that loads `https://nazlha.wazayef-callcenter.workers.dev/`. All UI is the web app `worker/page.js`. Native code adds: downloads (DownloadManager), share intent, file picking, notifications, ad SDK views, and JS bridges. From 3.18.0 the APK also bundles `assets/offline.html` (a snapshot of the web app) which is shown when the site cannot be reached.
The old secret vault feature was removed in 3.18.0 (web entry hidden, vault folder deleted on launch).

## Worker (`worker/`)
- `worker.js`  router and API. Routes: `/`, `/web`, `/admin`, `/admin2`, `/admin-old`, `/api/*`, `/dl` and `/app.apk`, `/manifest.webmanifest`, `/sw.js`, `/icon-192.png`, `/icon-512.png`, SEO pages.
- `page.js`  the web app HTML/CSS/JS as one template string. No backticks, `${` or backslashes inside it (it sits inside a JS template literal). After any edit run `node --check` on every `<script>` in the built HTML.
- `landing.js`  marketing page. `seo.js`  per-platform pages, sitemap, robots.
- `admin.js` (old dashboard, `/admin-old`), `admin2.js` (current dashboard: Overview with earnings, Devices, Ads, Control).
- `stats.js`  Durable Object: anonymous counters, devices, config store, rate limits, broadcast notices.
- `adslot.js`, `appads.js`, `pop.js`  ad placements for web and app.

## Bindings (set on the Cloudflare script, preserved on deploy via `keep_bindings`)
Secrets: `ADMIN_KEY` (SHA-256 of the admin password), `ADMIN_TOKEN_HASH`, `ADSTERRA_KEY`, `EXOCLICK_TOKEN`, engine URL list. KV: `APK_KV` (holds the APK and the keystore backup). Durable Object `STATS`. Workers AI binding `AI` (translation with m2m100, speech to text).

## Download engines
`/api/resolve` calls free yt-dlp style engines (onrender free instances, listed in engine URL list). Free datacenter IPs are blocked by YouTube; only a residential proxy or cookies would fix that (not available on the free plan).

## Config
Remote config lives in the Durable Object; read at `/api/config` (public subset), edited from the dashboard Control tab (`POST /api/admin/config`, partial keys merge). Examples: `site_net`, `exo_every`, `open_ad_gap`, `site_int_every`, `latest_ver`, `ads_on`.

## Privacy line
Stats are anonymous aggregates: country, device model, app version, counts. No names, phone numbers or account IDs. Do not add personal identifiers.

## Web PWA
`/manifest.webmanifest` + `/sw.js` (v4: app shell /web cached stale-while-revalidate so the UI opens instantly and offline; /api/config network-first with 2.5 s timeout; first online open registers it) make `/web` installable in Chrome/Edge. Desktop layout (sidebar) starts at 760px width.
