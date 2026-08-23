# 重要问题与排障记录

## ISSUE-001：飞书同步请求路径缺少表信息（已解决）

- 现象：同步曾请求 `GET /api/bitable/v1/apps`，飞书返回 `404 text/plain`，前端随后把非 JSON 响应当作 JSON 解析。
- 根因：前端构造 records URL 时未正确传入 Base Token、Table ID 和 records 路径。
- 解决：统一由配置中的 `cfg.baseToken` 和模块 Table ID 构造 records URL；请求响应先读取文本并检查 JSON，非 JSON 错误包含 HTTP 状态、URL、Content-Type 和响应片段。
- 防复发：发出请求前校验 Base Token 与 Table ID；保留同步去重和本地 pending 记录。

### 2026-08-23 补充：Vercel 多段代理路由

- 现象：浏览器请求完整的 `/api/bitable/v1/apps/.../records`，但 Vercel 返回 `404 text/plain NOT_FOUND`，请求未进入代理函数。
- 根因：无框架部署中仅靠文件名的多段动态路由未被当前部署可靠匹配。
- 解决：在 `vercel.json` 显式将 `/api/bitable/:path*` 重写到 `api/bitable/[...path]`，并把路径作为 `path` 查询参数传给函数。

## ISSUE-002：外部语音/飞书集成依赖运行环境配置

- 影响：未配置 DashScope、OSS 或飞书凭据时，相关功能不能完成外部调用，但不应阻止本地记录保存。
- 处理：服务端从环境变量读取密钥；前端保存与后台同步解耦，失败记录保留为 `pending`。
- 防复发：发布前按 `docs/OPERATIONS.md` 配置检查，并按 `docs/TEST.md` 执行带凭据的集成回归。
