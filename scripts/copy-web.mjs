// Kopiert die Web-App (index.html + Icons) nach www/, von dort packt Capacitor sie in die APK.
// Die Web-Version auf GitHub Pages bleibt unverändert: dieselbe index.html.
import { mkdirSync, copyFileSync, rmSync } from 'node:fs';

const FILES = ['index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png',
  'icon-maskable-512.png', 'apple-touch-icon.png'];

rmSync('www', { recursive: true, force: true });
mkdirSync('www');
for (const f of FILES) copyFileSync(f, 'www/' + f);
console.log('www/ bereit:', FILES.join(', '));
