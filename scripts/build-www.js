// Web files ko www/ aur android/app/src/main/assets/www/ dono mein copy karta hai.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const targets = [
  path.join(root, 'www'),
  path.join(root, 'android', 'app', 'src', 'main', 'assets', 'www')
];
const files = [
  'index.html', 'app.css', 'app.js', 'db.js', 'i18n.js',
  'data.js', 'config.js', 'mascots.js', 'manifest.json', 'sw.js'
];
for (const out of targets) {
  fs.rmSync(out, { recursive: true, force: true });
  fs.mkdirSync(out, { recursive: true });
  for (const f of files) fs.copyFileSync(path.join(root, f), path.join(out, f));
  fs.cpSync(path.join(root, 'assets'), path.join(out, 'assets'), { recursive: true });
}
console.log('www/ and android assets synced');
