# 安全与隐私

## 密钥边界

- `DASHSCOPE_API_KEY`、`FEISHU_APP_ID`、`FEISHU_APP_SECRET` 与 OSS Access Key 仅存于本地 `.env`、系统环境变量或 Vercel 环境变量。
- `.env` 已被 Git 忽略；不得提交真实密钥、token、签名 URL、录音或个人记录。
- 页面启动会删除旧版浏览器配置中的 App ID、App Secret 与 DashScope Key。
- `/api/app/status` 只返回可用性布尔值；代理不得回显密钥。
- `APP_ACCESS_PASSWORD` 与 `AUTH_SESSION_SECRET` 仅存于本地 `.env` 或 Vercel 环境变量；页面不保存密码，服务端以 HttpOnly 签名 Cookie 维护会话。

## 个人数据

账单、日记、日程、语音和本地规则都可能含个人信息。localStorage 与 IndexedDB 不是加密存储；共享设备应使用独立浏览器配置并在必要时清除网站数据。

本地语音转写将临时音频上传私有 OSS，并向 DashScope 提供短时签名 URL；应给 `asr/` 配置短保留期。当前 Vercel 转写实现使用第三方临时上传服务，部署生产前必须确认其隐私、保留和合规性是否可接受。

## 部署与接口

- CORS 只允许明确的 Android 与开发 Origin，禁止 `Access-Control-Allow-Origin: *`。
- Vercel 不会继承本地 `.env`，必须单独配置环境变量。
- 业务 API 使用共享密码会话保护；访问密码 `123456` 强度较低，仅适合受限分享，扩大范围前必须更换为高强度随机密码。
- 排障日志、截图和文档只能使用脱敏信息。
