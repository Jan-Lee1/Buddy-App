const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const config = fs.readFileSync(path.join(root, 'capacitor.config.json'), 'utf8');
const manifest = fs.readFileSync(path.join(root, 'android', 'app', 'src', 'main', 'AndroidManifest.xml'), 'utf8');
const html = fs.readFileSync(path.join(root, 'web', 'index.html'), 'utf8');
const gradleProperties = fs.readFileSync(path.join(root, 'android', 'gradle.properties'), 'utf8');

assert.match(config, /"appId":\s*"com\.personalmanagement\.app"/);
assert.match(config, /"webDir":\s*"web"/);
assert.match(manifest, /android\.permission\.INTERNET/);
assert.match(manifest, /android\.permission\.RECORD_AUDIO/);
assert.match(manifest, /android\.permission\.MODIFY_AUDIO_SETTINGS/);
assert.match(html, /app-config\.js/);
assert.match(gradleProperties, /^android\.overridePathCheck=true$/m);
const appConfig = fs.readFileSync(path.join(root, 'web', 'app-config.js'), 'utf8');
assert.match(appConfig, /https:\/\/life-manage-rho\.vercel\.app/);
assert.doesNotMatch(appConfig, /DASHSCOPE_API_KEY|FEISHU_APP_SECRET|OSS_ACCESS_KEY_SECRET/);

console.log('android container tests passed');
