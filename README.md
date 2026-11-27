# Down

Free video and audio downloader for Android, with an Arabic-first interface. Paste a link, pick video or audio, tap download.

[![Download APK](https://img.shields.io/badge/Download-Android%20APK-C6FF3D?style=for-the-badge&logo=android&logoColor=black)](https://getdown.pages.dev/dl)

Web version (also installable as a desktop app): https://getdown.pages.dev/web

<p>
<img src="screenshots/home.png" width="240" alt="Home">
<img src="screenshots/tools.png" width="240" alt="Tools">
<img src="screenshots/settings.png" width="240" alt="Settings">
</p>

## What it does
- Download video or audio from a pasted link.
- Library of finished downloads, history, share sheet.
- Fast tools: link cleaner, QR, connection speed, translation (Arabic, English and more).
- Opens instantly and works offline for its screens (downloading itself needs internet).
- Installable on desktop from the web version (PWA).

## How it is built
The Android app is a thin WebView shell. The whole interface is a web app served from a Cloudflare Worker (`worker/`). The APK is signed with one fixed key; updates ship by patching the live APK (`apk-patch/`).

- `worker/`: the web app, landing page, service worker, stats and ad-slot modules.
- `docs/`: architecture, build and release notes.
- `apk-patch/`: how the Android shell is patched and re-signed.

## Honest notes
- The app shows ads (web ad networks). It is free and the ads pay for hosting.
- The app collects anonymous aggregate stats only: country, device type, app version and download counts. No names, no numbers, no link history tied to a person. See the in-app privacy page.
- Not included in this repo: the admin dashboard, an ad-network script, and all secrets and keys. The worker will not build as-is without those modules. It is published for reading and learning, not as a turnkey template.
- Down is a tool. You are responsible for what you download and for respecting the rights of its owners.
- YouTube downloads do not work reliably on the free infrastructure this runs on.

## Status
Version 3.18.0. Made by farloko.

## License
MIT. See LICENSE.
