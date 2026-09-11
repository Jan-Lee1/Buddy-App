const assert = require('node:assert/strict');
const fs = require('node:fs');

const source = fs.readFileSync(require.resolve('../index.html'), 'utf8');
const start = source.indexOf('function finishLocalSave(');
const end = source.indexOf('\n}', start) + 2;
const finishLocalSave = source.slice(start, end);

assert.doesNotMatch(finishLocalSave, /BackgroundSync\.queue/);
assert.match(finishLocalSave, /待同步/);

console.log('manual sync tests passed');
