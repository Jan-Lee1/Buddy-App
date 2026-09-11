const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { applyCors } = require('../cors.js');

function response() {
  return {
    headers: {}, statusCode: 200, ended: false,
    setHeader(name, value) { this.headers[name] = value; },
    getHeader(name) { return this.headers[name]; },
    end() { this.ended = true; },
  };
}

let res = response();
assert.equal(applyCors({ method: 'POST', headers: { origin: 'https://localhost' } }, res, ['POST', 'OPTIONS']), false);
assert.equal(res.headers['Access-Control-Allow-Origin'], 'https://localhost');
assert.equal(res.headers['Access-Control-Allow-Methods'], 'POST, OPTIONS');
assert.equal(res.headers['Access-Control-Allow-Credentials'], 'true');
assert.equal(res.headers.Vary, 'Origin');

res = response();
assert.equal(applyCors({ method: 'OPTIONS', headers: { origin: 'https://localhost' } }, res, ['POST', 'OPTIONS']), true);
assert.equal(res.statusCode, 204);
assert.equal(res.ended, true);

res = response();
assert.equal(applyCors({ method: 'OPTIONS', headers: { origin: 'https://untrusted.example' } }, res), true);
assert.equal(res.headers['Access-Control-Allow-Origin'], undefined);
assert.equal(res.ended, true);

for (const file of ['server.js', 'api/app/status.js', 'api/bitable/[...path].js', 'api/dashscope/chat/completions.js', 'api/feishu/token.js', 'api/transcribe.js', 'api/transcribe/status.js']) {
  const source = fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
  assert.doesNotMatch(source, /Access-Control-Allow-Origin['"]\s*[:,]\s*['"]\*/);
}

for (const file of ['api/app/status.js', 'api/bitable/[...path].js', 'api/dashscope/chat/completions.js', 'api/feishu/token.js', 'api/transcribe.js', 'api/transcribe/status.js']) {
  assert.match(fs.readFileSync(path.join(__dirname, '..', file), 'utf8'), /requireAuth\(req, res\)/);
}

console.log('cors tests passed');
