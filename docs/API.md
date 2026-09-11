# API 边界

前端统一调用 `/api/*`。网页端保持同源；Android 原生容器将其拼接到 `app-config.js` 的 HTTPS 服务端地址。

| 路径 | 方法 | 用途 |
| --- | --- | --- |
| `/api/auth/status` | GET | 返回访问保护是否已配置及当前会话状态。 |
| `/api/auth/login` | POST | 校验共享访问密码并设置 HttpOnly 会话 Cookie。 |
| `/api/auth/logout` | POST | 清除当前会话 Cookie。 |
| `/api/app/status` | GET | 返回 `{ feishu, ai }`，不返回密钥。 |
| `/api/feishu/token` | POST | 服务端获取飞书 tenant access token。 |
| `/api/bitable/*` | GET/POST/PUT/DELETE | 飞书多维表 API 代理。 |
| `/api/dashscope/chat/completions` | POST | DashScope 兼容对话代理。 |
| `/api/transcribe` | POST | 接收音频并提交异步转写任务。 |
| `/api/transcribe/status?taskId=...` | GET | 查询转写状态，完成时返回文本。 |

本地 `server.js` 与 Vercel `api/` 提供同名入口。Token 成功响应包含 `code: 0` 与 `tenant_access_token`；转写提交返回 `{ status: "processing", taskId }`，状态接口可返回 `processing`、`completed`、`failed` 或 `error`。

除 `/api/auth/*` 外，所有 API 均要求已登录会话；未登录返回 401。

## 跨域

所有入口共用 `cors.js`。仅 `https://localhost`、`capacitor://localhost`、`http://localhost`、`http://localhost:3000` 可获得 CORS 响应头；未知 Origin 的预检请求返回 204 且不进入代理。不得使用通配符 CORS。
