# Ambi

App fürs Ambientelicht (Magic-CarLight-Controller „MHRS-…“) per Bluetooth.

- Web-App: https://treszone.github.io/Amby/ (Chrome auf Android, Bluefy auf dem iPhone)
- Android-App (APK): https://github.com/TresZone/Amby/releases/latest/download/Ambi.apk
- Alte Testseite: https://treszone.github.io/Amby/test.html

## Dateien

- `index.html`: die ganze App (Web und Android nutzen dieselbe Datei)
- `manifest.webmanifest`, Icons, `sw.js`: installierbare Web-App, startet auch ohne Netz
- `android/`, `capacitor.config.json`, `package.json`, `scripts/`: Android-Hülle (Capacitor).
  In der App läuft Bluetooth über das Plugin `@capacitor-community/bluetooth-le` statt Web Bluetooth.
- `.github/workflows/android.yml`: baut bei jeder Änderung automatisch die APK

## Android-App aktualisieren

1. Änderung an `index.html` (oder an der Android-Hülle) nach `main` pushen.
2. GitHub baut die APK (ca. 5 Minuten) und veröffentlicht sie als Release `android-<Build>`.
3. Die App meldet „Neue Version da“ → „Laden“ → APK antippen → „Aktualisieren“.

Signiert wird mit dem Repository-Secret `AMBI_SIGNING` (Zeile 1 Passwort, danach der Schlüssel als Base64).
Den Schlüssel nie verlieren: nur mit demselben Schlüssel lassen sich Updates drüber installieren.
