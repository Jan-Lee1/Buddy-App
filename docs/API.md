# 接口说明

项目同时提供本地 `server.js` 路由和 Vercel `api/` Functions。接口均由前端通过同源 `/api` 路径调用。

| 路径 | 方法 | 用途 |
| --- | --- | --- |
| `/api/dashscope/chat/completions` | POST | 将 AI 对话请求代理到 DashScope 兼容接口。 |
| `/api/feishu/token` | POST | 服务端获取飞书 tenant access token。 |
| `/api/app/status` | GET | 返回服务端飞书与 AI 是否已配置；不返回密钥。 |
| `/api/transcribe` | POST | 接收 multipart 音频，上传 OSS 并提交 DashScope 异步转写任务。 |
| `/api/transcribe/status?taskId=...` | GET | 查询异步转写状态并返回文本。 |
| `/api/bitable/*` | 按原请求方法 | 飞书多维表 API 代理；具体路径由调用方传递。 |

## 约束

- DashScope、飞书和 OSS 密钥只从服务端环境变量或受控配置读取，不写入文档或代码。
- 前端通过 `/api/app/status` 判断功能可用性，不在浏览器存储 App Secret 或 DashScope Key。
- 飞书 records 请求必须包含 Base Token、Table ID 和 `/records` 路径。
- 前端对飞书响应执行文本读取与 JSON 防御解析；非 JSON 响应应报告状态、URL、Content-Type 和 body 前缀。
- 转写提交返回任务状态；前端通过 status 接口轮询，不在上传请求中等待最终文本。
