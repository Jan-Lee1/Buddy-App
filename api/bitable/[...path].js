/**
 * Vercel Serverless: 飞书多维表 API 代理
 * /api/bitable/* → open.feishu.cn/open-apis/bitable/*
 */
const https = require('https');
const FEISHU_HOST = 'open.feishu.cn';

module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }

  try {
    const pathSegments = req.query && req.query.path;
    let apiPath = Array.isArray(pathSegments) ? pathSegments.join('/') : (pathSegments || '');
    if (!apiPath) {
      res.status(400).json({ code: -1, msg: '缺少 API 路径' });
      return;
    }
    if (!apiPath.startsWith('/')) apiPath = '/' + apiPath;
    const queryIdx = (req.url || '').indexOf('?');
    const targetPath = '/open-apis/bitable' + apiPath + (queryIdx === -1 ? '' : req.url.substring(queryIdx));

    const headers = { host: FEISHU_HOST };
    if (req.headers['content-type']) headers['content-type'] = req.headers['content-type'];
    if (req.headers.authorization) headers.authorization = req.headers.authorization;

    const body = req.body ? Buffer.from(typeof req.body === 'string' ? req.body : JSON.stringify(req.body), 'utf8') : null;
    if (body) headers['content-length'] = String(body.length);

    await new Promise((resolve, reject) => {
      const proxyReq = https.request({ hostname: FEISHU_HOST, port: 443, path: targetPath, method: req.method, headers, timeout: 25000 }, (proxyRes) => {
        const chunks = [];
        proxyRes.on('data', (chunk) => chunks.push(chunk));
        proxyRes.on('end', () => {
          const responseHeaders = { ...proxyRes.headers, 'Access-Control-Allow-Origin': '*' };
          delete responseHeaders['transfer-encoding'];
          delete responseHeaders['content-encoding'];
          res.writeHead(proxyRes.statusCode || 200, responseHeaders);
          res.end(Buffer.concat(chunks));
          resolve();
        });
        proxyRes.on('error', reject);
      });
      proxyReq.on('error', reject);
      proxyReq.on('timeout', () => proxyReq.destroy(new Error('飞书 API 连接超时')));
      if (body) proxyReq.write(body);
      proxyReq.end();
    });
  } catch (error) {
    if (!res.headersSent) res.status(502).json({ code: -1, msg: '飞书代理连接失败: ' + error.message });
  }
};

module.exports.config = { api: { bodyParser: { sizeLimit: '1mb' } } };
