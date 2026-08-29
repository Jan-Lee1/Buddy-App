# Android 三端共存：阶段二完成报告

日期：2026-08-28

## 已完成

- 生成 Capacitor Android 工程，声明网络与录音权限，并构建 debug APK。
- Android API 地址配置为 `https://life-manage-rho.vercel.app`，APK 内不含服务端密钥。
- 本地 Node 与全部 Vercel API 入口改用同一 CORS 白名单；预检请求不再进入代理。

## 验证

- `node test/cors.test.js`、`node test/api-client.test.js`、`npm run test:android` 通过。
- 本地 `OPTIONS /api/transcribe` 验证：`https://localhost` 返回精确允许头；未知 Origin 无允许头。
- `aapt dump badging` 验证 APK 包名及 `INTERNET`、`RECORD_AUDIO` 权限。

## 未验证

- 真机录音授权、Vercel 实际跨域调用及真实 AI/飞书/转写服务留待 T-005。
