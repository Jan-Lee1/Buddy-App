const crypto = require('node:crypto');

const COOKIE_NAME = 'pms_session';
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;

function validatePassword(value, expected) {
  const actual = Buffer.from(String(value || ''));
  const target = Buffer.from(String(expected || ''));
  return actual.length === target.length && crypto.timingSafeEqual(actual, target);
}

function sign(payload, secret) {
  return crypto.createHmac('sha256', secret).update(payload).digest('base64url');
}

function createSession(secret, ttl = SESSION_TTL_MS, now = Date.now()) {
  const payload = Buffer.from(JSON.stringify({ exp: now + ttl })).toString('base64url');
  return payload + '.' + sign(payload, secret);
}

function verifySession(token, secret, now = Date.now()) {
  if (!token || !secret) return false;
  const [payload, signature] = String(token).split('.');
  if (!payload || !signature || !validatePassword(signature, sign(payload, secret))) return false;
  try { return JSON.parse(Buffer.from(payload, 'base64url').toString()).exp > now; } catch { return false; }
}

function getCookie(req) {
  const match = String(req.headers.cookie || '').match(new RegExp('(?:^|;\\s*)' + COOKIE_NAME + '=([^;]+)'));
  return match ? decodeURIComponent(match[1]) : '';
}

function configured() {
  return !!(process.env.APP_ACCESS_PASSWORD && process.env.AUTH_SESSION_SECRET);
}

function isSecure(req) {
  return process.env.VERCEL === '1' || req.headers['x-forwarded-proto'] === 'https' || !!req.socket?.encrypted;
}

function sessionCookie(req, value, maxAge = SESSION_TTL_MS) {
  const secure = isSecure(req);
  return `${COOKIE_NAME}=${encodeURIComponent(value)}; Path=/; HttpOnly; SameSite=${secure ? 'None' : 'Lax'}; Max-Age=${Math.floor(maxAge / 1000)}${secure ? '; Secure' : ''}`;
}

function requireAuth(req, res) {
  if (!configured()) {
    res.statusCode = 503;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({ error: { message: '服务端访问保护未配置' } }));
    return false;
  }
  if (verifySession(getCookie(req), process.env.AUTH_SESSION_SECRET)) return true;
  res.statusCode = 401;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify({ error: { message: '需要访问密码' } }));
  return false;
}

module.exports = { SESSION_TTL_MS, configured, createSession, getCookie, requireAuth, sessionCookie, validatePassword, verifySession };
