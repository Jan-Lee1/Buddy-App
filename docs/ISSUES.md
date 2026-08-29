# 可复用问题记录

## ISSUE-001：PWA 缓存可掩盖本地服务未运行

- **现象**：`localhost` 页面仍显示，但 `/api/app/status`、飞书 Token 或其他 API 请求失败。
- **根因**：Service Worker 可回退到缓存页面；缓存页面不代表 Node 服务仍监听 3000 端口。
- **处理**：启动 `node server.js`，验证状态接口，注销 Service Worker、清除站点数据并强制刷新。
- **防复发**：先验证 `/api/app/status`，不要只看页面是否显示。

## ISSUE-002：Token 502 位于服务端外部连接阶段

- **现象**：`POST /api/feishu/token` 返回 502，前端提示服务端凭据不可用。
- **根因范围**：请求已进入本地 API；问题在服务端到 `open.feishu.cn` 的网络、代理、运行权限或飞书凭据，而非页面 API 路径。
- **处理**：先检查 `feishu:true`，再从运行 `server.js` 的同一环境验证外网和 Token；不得输出凭据。

## ISSUE-003：Windows 启动脚本的过期绝对路径（已修复）

原脚本指向旧工作区，并会强制关闭占用 3000 端口的进程。现改用 `%~dp0` 定位当前脚本目录，以前台方式运行 `node server.js`，不再杀进程。

## ISSUE-004：Vercel 多段飞书代理路由

`vercel.json` 将 `/api/bitable/:path*` 重写到 `api/bitable/[...path]`，函数以查询参数重建目标路径，避免多段路径未命中 Function。
