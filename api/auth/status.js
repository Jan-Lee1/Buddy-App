const { applyCors } = require('../../cors');
const { configured, getCookie, verifySession } = require('../../auth');

module.exports = function handler(req, res) {
  if (applyCors(req, res, ['GET', 'OPTIONS'])) return;
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method Not Allowed' });
  const ready = configured();
  return res.status(200).json({ required: true, configured: ready, authenticated: ready && verifySession(getCookie(req), process.env.AUTH_SESSION_SECRET) });
};
