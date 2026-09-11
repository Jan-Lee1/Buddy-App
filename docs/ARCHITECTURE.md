# 当前架构

## 系统边界

```text
网页浏览器 / PWA
  ├─ index.html：界面、解析、存储、同步
  ├─ localStorage（主）+ IndexedDB（备份）
  └─ 同源 /api/*
       ├─ 本地 server.js → 飞书、DashScope、OSS
       └─ Vercel api/ Functions → 飞书、DashScope、临时文件服务

Android Capacitor WebView
  ├─ web/ 静态资源
  └─ app-config.js 的 HTTPS 服务端地址 + /api/*
```

`api-client.js` 统一解析地址：网页端保留相对路径，Android 原生端使用显式 HTTPS 地址。

## 数据流

```text
共享密码登录 → 文本 / 语音转写 → AI 或本地规则 / Engine → 用户确认
→ DataManager（pending）→ localStorage + IndexedDB → 人工审核并点击同步
→ 飞书去重、创建 → synced + record_id
```

页面通过服务端签名 Cookie 维持共享访问会话；所有业务 API 均需会话。`GET /api/app/status` 在登录后获取 `{ feishu, ai }`，不获取密钥。语音提交后轮询任务状态并回填文本。

本地转写使用私有 OSS 与短时签名 URL；当前 Vercel 转写入口使用 Litterbox 临时上传服务，属于运行时差异，生产部署前必须核对隐私与可用性。

## 完整项目目录结构

```text
个人生活管理/
├── AGENTS.md, README.md, .env.example
├── package.json, package-lock.json
├── index.html, api-client.js, app-config.js
├── server.js, cors.js, service-worker.js, manifest.webmanifest
├── icon-192.png, icon-512.png, icon.svg
├── vercel.json, capacitor.config.json, 启动应用.bat
├── api/                              # Vercel Functions
│   ├── app/status.js
│   ├── bitable/[...path].js
│   ├── dashscope/chat/completions.js
│   ├── feishu/token.js
│   ├── transcribe.js, transcribe/status.js
│   └── test.js
├── scripts/prepare-web.js             # 复制 Android 静态资源
├── web/                               # Android 打包用资源副本
├── android/                           # Capacitor Android 工程
├── test/                              # 地址、CORS、容器测试
├── specs/features/                    # Android 三端共存资料
├── tasks/                             # 当前与归档任务
└── docs/                              # 当前文档与开发记录
```

本地服务仅使用 Node 内置模块并监听 `127.0.0.1:3000`。Android 使用 Capacitor 8、Android SDK 和项目 Gradle Wrapper（配置版本 8.14.3）。
