# Build

## Worker
Needs Node 18+.
```
npm i esbuild
npx esbuild worker/worker.js --bundle --format=esm --keep-names --external:cloudflare:workers --outfile=worker.bundle.js
node --check worker.bundle.js
```
`worker/icons.js` (base64 PNG icons, exports I192 and I512) is generated from `worker/icon.svg`: render 192 and 512 PNGs (ImageMagick `convert -background none -density 600 icon.svg -resize 192x192 -depth 8 icon192.png`), base64 them into `icons.js`.
Check the page scripts: fetch `/web`, extract each `<script>` and run `node --check` on it.

## Deploy
```
curl -X PUT -H "Authorization: Bearer $CF_TOKEN" \
  -F "metadata=@worker/meta.example.json;type=application/json" \
  -F "worker.js=@worker.bundle.js;type=application/javascript+module;filename=worker.js" \
  https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/workers/scripts/nazlha
```
`keep_bindings` in the metadata keeps secrets, KV and the Durable Object. Wait a few seconds after deploy before testing config keys (the Durable Object picks up new code lazily).
Account ID: your Cloudflare account ID.

## Android APK
Tools (all free): Java 11+, apktool 2.9.3, Android build-tools 34 (zipalign, apksigner, d8, aapt2), platform android.jar (platform-34), ecj (Eclipse compiler, `ecj-3.33.0.jar`).
Steps are scripted in `apk-patch/build.sh`:
1. Download the current APK (`https://getdown.pages.dev/app.apk`), `apktool d`.
2. Compile `apk-patch/java/*.java` with ecj against android.jar, convert with d8 to a dex file.
3. Patch smali (see `apk-patch/PATCHES.md`), refresh `assets/offline.html`, bump `versionCode`/`versionName` in `apktool.yml`.
4. `apktool b`, add the helper dex as the next `classesN.dex`, `zipalign -p 4`, `apksigner sign` with the release keystore.
5. Verify: `apksigner verify --print-certs` must show SHA-256 `8e4f05c9e33a7bea5fc1bbe7f3db7d57213a661606744ed0c55269fc94564f37`. A different cert means users cannot update in place.
No Android emulator is available in the build sandbox (no KVM). Test on a real phone before wide release.
