# Patches on top of 3.17.0 (producing 3.18.0)

1. `MainActivity$3.onReceivedError` (main-frame errors): before the old "retry in 4 seconds" code, call `Offline.show(webView)`. If it returns true the bundled page is shown and the old code is skipped.
2. `MainActivity.onCreate`: right after `super.onCreate`, call `Offline.wipe(this)`, which deletes `noBackupFilesDir/vault` (the removed vault feature's storage).
3. `apktool.yml`: versionCode 33 to 34, versionName 3.17.0 to 3.18.0.
4. New `assets/offline.html` (a copy of `/web` plus a script that reloads on the `online` event).
5. New class `com.farloko.nazlha.Offline` (java/Offline.java) shipped as an extra dex.
Status: built and signature-checked; not run on a device at the time of writing.
