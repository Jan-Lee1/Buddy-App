const { applyCors } = require('../../cors');
const { requireAuth } = require('../../auth');

module.exports = function handler(req, res) {
  if (applyCors(req, res, ['GET', 'OPTIONS'])) return;
  if (!requireAuth(req, res)) return;
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method Not Allowed' });
  return res.status(200).json({
    feishu: !!(process.env.FEISHU_APP_ID && process.env.FEISHU_APP_SECRET),
    ai: !!process.env.DASHSCOPE_API_KEY,
  });
};
