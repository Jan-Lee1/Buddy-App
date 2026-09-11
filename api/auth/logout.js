const { applyCors } = require('../../cors');
const { sessionCookie } = require('../../auth');

module.exports = function handler(req, res) {
  if (applyCors(req, res, ['POST', 'OPTIONS'])) return;
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method Not Allowed' });
  res.setHeader('Set-Cookie', sessionCookie(req, '', 0));
  return res.status(204).end();
};
