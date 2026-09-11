# 运行与部署

## 本地运行

要求 Node.js 18+，并按所用功能在根目录 `.env` 配置变量：

```powershell
node server.js
```

服务监听 `127.0.0.1:3000`，访问 `http://localhost:3000`。运行终端必须保持打开；关闭后所有 `/api/*` 请求都会失败。

启动后先验证：

```powershell
Invoke-WebRequest http://localhost:3000/api/app/status -UseBasicParsing
```

响应中的 `feishu`、`ai` 应与 `.env` 一致。Token 连通性通过页面连接状态或 `POST /api/feishu/token` 验证，但不得记录 token 内容。

双击 `启动应用.bat` 也可启动当前目录的 `server.js`；脚本以自身所在目录定位项目，不会关闭其他占用 3000 端口的进程。窗口保持打开时服务持续运行。

## PWA 排障

Service Worker 会缓存页面资源。服务停止后浏览器可能仍显示缓存页面，但 API 不可用。应先启动 Node 服务、验证状态接口、注销 Service Worker/清除 `localhost` 站点数据，再强制刷新。缓存不能替代后端。

## Android

```powershell
npm run prepare:android
npm run sync:android
npm run test:android
```

在 Android Studio 打开 `android/` 并构建 debug APK。每次修改根目录静态资源或 `app-config.js` 后都必须重新同步和打包；修改 Android 权限清单时也必须重新打包。Android API 服务端必须是 HTTPS 地址。

## Vercel

在 Vercel 单独配置 DashScope、飞书和所需的转写变量，然后部署 `vercel.json` 与 `api/`。部署后依次验证状态、Token、AI、飞书代理和转写。Android 真机还需验证录音授权、HTTPS API 和 CORS。

本地与 Vercel 的语音临时文件实现不同；部署前不得假设二者使用相同的 OSS 或隐私策略。
