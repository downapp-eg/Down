# Release checklist

1. Web-only change: build and deploy the worker (BUILD.md), reload `/web`, run the page script syntax check, test phone width (390px) and desktop (1280px).
2. App release:
   - Build the APK (BUILD.md). Confirm cert SHA-256 and a higher versionCode than the published one.
   - Install on a real phone over the previous version. Test: opens online, opens with airplane mode, a download, share-to-app, translation.
   - Keep the previous APK under another KV key (rollback).
   - Publish: put the APK in KV namespace `nazlha-apk` as chunks `app.apk.0..N` plus `app.apk.meta` (served at `/app.apk` and `/dl`; the previous build lives under `stable.apk.*`, served at `/dl-stable`; the admin APK is the single key `admin.apk`) (see `worker.js`), then set config `latest_ver` to the new version from the dashboard Control tab so the update notice fires.
   - Check `https://getdown.pages.dev/dl` returns the new size and the badging version.
3. Roll back: restore the previous KV key and set `latest_ver` back.
Never change the signing key. The keystore backup is in KV `nazlha-apk` and in the owner's records; its password is not stored in this repo.

## Release log
- 3.18.0 (versionCode 34) published 2026-11-27: vault storage wiped on launch, bundled offline page, native loading screen without the "Down" text and status line. Previous 3.17.0 (versionCode 33) is kept in KV as `v317.apk.0..2` + `v317.apk.meta`.
- Rollback to 3.17.0: copy values `v317.apk.0`, `.1`, `.2` onto `app.apk.0..2`, write `app.apk.meta` = `{"n":3,"size":61700083}`, then set config `latest_ver` to `3.17.0` in /admin. Note Android will not downgrade an installed 3.18.0 in place (lower versionCode); users must uninstall first, or ship 3.17 re-signed as versionCode 35.
