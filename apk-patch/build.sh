#!/usr/bin/env bash
# Usage: KS=/path/keystore.p12 KSPASS=... ./build.sh   (tools must be in ./tools: apktool.jar ecj.jar android-34/android.jar android-14/ build-tools on PATH)
set -euo pipefail
T=${T:-./tools}; export PATH="$T/android-14:$PATH"
rm -rf work && mkdir work && cd work
curl -sL -o app.apk https://getdown.pages.dev/app.apk
java -jar ../$T/apktool.jar d -f -o dec app.apk
mkdir cls dexout && java -jar ../$T/ecj.jar -1.8 -cp ../$T/android-34/android.jar -d cls ../java/com/farloko/nazlha/Offline.java
d8 --release --min-api 24 --lib ../$T/android-34/android.jar --output dexout cls/com/farloko/nazlha/*.class
# apply the smali patches from PATCHES.md here, then:
curl -s https://nazlha.wazayef-callcenter.workers.dev/web -o dec/assets/offline.html
java -jar ../$T/apktool.jar b -o built.apk dec
cp dexout/classes.dex classesN.dex   # rename N to the next free number
zip -q built.apk classesN.dex
zipalign -p -f 4 built.apk aligned.apk
apksigner sign --ks "$KS" --ks-pass "pass:$KSPASS" --ks-key-alias nazlha --out Down.apk aligned.apk
apksigner verify --print-certs Down.apk | grep SHA-256
