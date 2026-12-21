# Android prototype build

The GitHub Actions workflow `.github/workflows/android-apk.yml` builds a debug APK from this Capacitor-wrapped Three.js prototype and uploads it as the `Apex-Drive-debug-APK` artifact. This is an early driving prototype, not the full Unity game.

The Android SDK setup was corrected to install explicit supported packages (platform-tools, Android platform 35, and build-tools 35.0.0). A successful workflow run is required before an APK artifact exists.
