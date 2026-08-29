# Android 三端共存：技术方案

## 决策

使用 Capacitor 把现有静态前端资源打包为 Android WebView。它复用 `index.html`、localStorage、IndexedDB 与 MediaRecorder；`server.js` 和 Vercel Functions 始终留在服务端。→ AC-001 至 AC-010

## 运行环境与 API 地址

在前端增加唯一的 API 地址解析器：

- 浏览器端：返回空前缀，现有调用仍为同源 `/api/*`。→ AC-001、AC-002
- Capacitor 端：从构建时生成的 `app-config.js` 读取 `apiBaseUrl`；必须是 HTTPS URL。→ AC-003、AC-005
- 所有 API 调用改为使用该解析器，覆盖状态、飞书、AI、转写和 bitable 请求。→ AC-003

`app-config.js` 不包含密钥；仓库提交只提供空值模板。实际 APK 构建前由本地受控配置填入 Vercel HTTPS 地址。→ AC-005、AC-009

## Android 容器

- 新增 Capacitor 配置、`android/` 原生工程和 `web/` 静态资源目录。
- Android Manifest 声明 `INTERNET` 与 `RECORD_AUDIO`。
- 继续使用浏览器的 `getUserMedia`；Capacitor WebView 的运行时权限由原生工程授予。→ AC-004、AC-006
- PWA 文件仅复制到网页资源，Android 不注册 Service Worker。→ AC-010

## 服务端跨域

对 `/api/*` 的 Vercel Functions 与本地 Node 代理统一处理 CORS：当前 Capacitor Android WebView 的 Origin 为 `https://localhost`；同时兼容 `capacitor://localhost`，并允许明确的本地开发 Origin。响应 `OPTIONS` 并允许 `Authorization`、`Content-Type`。不允许 `*` 与凭据混用。→ AC-003、AC-007、AC-009

## 数据与安全

不改动 DataManager、DBBackup 或 SyncManager 的记录结构。APK 的本地存储与网页端相互独立，卸载 APK 将删除其本地数据；保留既有导出功能。→ AC-008、AC-009

## 验收映射

| AC | 验证 |
| --- | --- |
| AC-001、AC-002 | 本地服务与网页端地址解析检查 |
| AC-003、AC-005 | API 地址解析单元测试 |
| AC-004、AC-006 | Android 真机/模拟器麦克风授权验收 |
| AC-007 | CORS 预检与拒绝响应检查 |
| AC-008、AC-010 | 现有保存与 PWA 回归检查 |
| AC-009 | 打包产物与配置文件检查 |
