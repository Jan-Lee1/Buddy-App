const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const webDir = path.join(root, 'web');
const files = ['index.html', 'api-client.js', 'app-config.js', 'icon-192.png', 'icon-512.png', 'icon.svg', 'manifest.webmanifest', 'service-worker.js'];

fs.mkdirSync(webDir, { recursive: true });
for (const file of files) fs.copyFileSync(path.join(root, file), path.join(webDir, file));
