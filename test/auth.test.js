const assert = require('node:assert/strict');
const { createSession, getCookie, verifySession, validatePassword } = require('../auth.js');

const secret = 'test-session-secret';
assert.equal(validatePassword('123456', '123456'), true);
assert.equal(validatePassword('wrong', '123456'), false);

const token = createSession(secret, 60_000, 0);
assert.equal(verifySession(token, secret, 1), true);
assert.equal(verifySession(token + 'x', secret, 1), false);
assert.equal(verifySession(token, secret, 60_001), false);
assert.equal(getCookie({ headers: { cookie: 'x=1; pms_session=' + token } }), token);

console.log('auth tests passed');
