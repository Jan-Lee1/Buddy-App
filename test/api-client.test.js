const assert = require('node:assert/strict');
const { resolveApiBaseUrl, toApiUrl } = require('../api-client.js');

assert.equal(resolveApiBaseUrl({ isNative: false }), '');
assert.equal(resolveApiBaseUrl({ isNative: true, config: { apiBaseUrl: 'https://example.vercel.app/' } }), 'https://example.vercel.app');
assert.throws(() => resolveApiBaseUrl({ isNative: true, config: {} }), /HTTPS/);
assert.throws(() => resolveApiBaseUrl({ isNative: true, config: { apiBaseUrl: 'http://example.test' } }), /HTTPS/);
assert.equal(toApiUrl('/api/transcribe', 'https://example.vercel.app'), 'https://example.vercel.app/api/transcribe');
assert.equal(toApiUrl('/api/transcribe', ''), '/api/transcribe');

console.log('api-client tests passed');
