const { applyCors } = require('../../cors');
const { configured, createSession, sessionCookie, validatePassword } = require('../../auth');

module.exports = function handler(req, res) {
  if (applyCors(req, res, ['POST', 'OPTIONS'])) return;
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method Not Allowed' });
  if (!configured()) return res.status(503).json({ error: '服务端访问保护未配置' });
  if (!validatePassword(req.body && req.body.password, process.env.APP_ACCESS_PASSWORD)) {
    return res.status(401).json({ error: '密码错误' });
  }
  res.setHeader('Set-Cookie', sessionCookie(req, createSession(process.env.AUTH_SESSION_SECRET)));
  return res.status(204).end();
};
