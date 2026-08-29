# Android 三端共存

## 背景

现有个人生活管理应用需要同时支持电脑本地浏览器、Vercel 网页端和 Android APK，五个业务模块及其本地优先保存、飞书异步同步、AI 解析、语音转写规则保持不变。

## 范围

- 增加可打包的 Android APK 前端入口。
- 让前端 API 地址随运行环境切换：本地与 Vercel 继续同源，APK 使用构建时配置的 HTTPS 服务端地址。
- 为 APK 增加网络和麦克风权限。
- 服务端允许受控的 APK 跨域请求，且不向 APK 暴露密钥。

## 非范围

- 不改动五个模块的业务字段、保存规则或飞书同步方向。
- 不实现飞书远端拉取、账号体系、发布到应用商店或线上部署。
- 不把服务端密钥、Vercel 访问令牌或固定 API 密钥打包进 APK。

## 验收标准

### 正常流程

- AC-001：Given 用户在电脑本地运行 `node server.js`，When 页面请求服务端功能，Then 请求继续使用本地同源 `/api/*` 路径且五个模块可正常保存。
- AC-002：Given 用户通过 Vercel 网页端访问，When 页面请求服务端功能，Then 请求继续使用 Vercel 同源 `/api/*` 路径。
- AC-003：Given 已为 Android 构建配置有效的 HTTPS 服务端地址，When 用户打开 APK 并使用 AI、飞书同步或语音转写，Then 请求发送到该服务端地址对应的 `/api/*` 接口。
- AC-004：Given 用户首次在 APK 中录音，When 点击语音输入，Then 应用请求麦克风权限；授权后可开始录音。

### 边界与异常

- AC-005：Given APK 未配置有效的 HTTPS 服务端地址，When 用户触发需服务端的功能，Then 应显示明确配置错误且不发送到 `capacitor://localhost`。
- AC-006：Given 用户拒绝麦克风权限，When 点击语音输入，Then 应显示权限提示，已有输入内容不被覆盖。
- AC-007：Given 服务端拒绝跨域请求，When APK 调用接口失败，Then 应显示可诊断错误且本地已保存的数据不被撤销。

### 业务与安全规则

- AC-008：Given 任一访问端，When 保存记录，Then 维持 localStorage 主存储、IndexedDB 备份和飞书异步同步的现有顺序。
- AC-009：Given Android APK 被安装或反编译，When 检查其中的文件，Then 不包含 DashScope、飞书或 OSS 密钥。
- AC-010：Given 现有网页端 PWA，When Android 支持加入后，Then PWA Manifest 与 Service Worker 仍可供浏览器端使用。
