#!/usr/bin/env bash
# Creates and configures the Android project for Run Wild.
# Usage: scripts/setup-android.sh <versionCode> <versionName>
set -euo pipefail
VCODE="$1"; VNAME="$2"
npx cap add android
sed -i -E 's/minSdkVersion = [0-9]+/minSdkVersion = 24/; s/compileSdkVersion = [0-9]+/compileSdkVersion = 36/; s/targetSdkVersion = [0-9]+/targetSdkVersion = 36/' android/variables.gradle
echo "android.suppressUnsupportedCompileSdk=36" >> android/gradle.properties
M=android/app/src/main/AndroidManifest.xml
sed -i 's#<activity#<activity android:screenOrientation="portrait"#; s#<application#<application android:appCategory="game" android:largeHeap="true"#' "$M"
sed -i 's#</manifest>#    <uses-feature android:glEsVersion="0x00030000" android:required="true" />\n</manifest>#' "$M"
cp scripts/MainActivity.java android/app/src/main/java/com/imaginaryworks/runwild/MainActivity.java
sed -i -E "s/versionCode [0-9]+/versionCode ${VCODE}/; s/versionName \"[^\"]*\"/versionName \"${VNAME}\"/" android/app/build.gradle
npx capacitor-assets generate --android --iconBackgroundColor "#220E30" --splashBackgroundColor "#3B2C85" --splashBackgroundColorDark "#3B2C85"
npx cap sync android
chmod +x android/gradlew
