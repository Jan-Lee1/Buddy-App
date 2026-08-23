# 部署与运行

## 本地运行

要求 Node.js 18 或更高版本；项目无运行时 npm 依赖。

```powershell
node server.js
```

浏览器访问 `http://localhost:3000`。Windows 也可使用 `启动应用.bat`。

手机桌面入口需要通过 HTTPS 部署站点访问（localhost 开发环境也支持）。在手机浏览器中选择“安装应用”或“添加到主屏幕”；安装后的默认入口为记账。

## 环境变量

- `DASHSCOPE_API_KEY`：AI 与语音转写。
- `FEISHU_APP_ID`、`FEISHU_APP_SECRET`：服务端获取飞书 token。
- `OSS_REGION`、`OSS_BUCKET`、`OSS_ACCESS_KEY_ID`、`OSS_ACCESS_KEY_SECRET`、可选 `OSS_ENDPOINT`：语音临时音频上传。

飞书 Base Token、Table ID 等前端配置按项目设置界面提供；真实凭据不得写入 Git。

页面启动会通过 `/api/app/status` 自动识别服务端的飞书和 AI 配置，无需在浏览器填写或保存 App Secret、DashScope Key。公开 Vercel 部署还必须在项目设置中启用 Deployment Protection；该账号级设置不能由本仓库代码代替。

## Vercel

`vercel.json` 将 DashScope、飞书 token、语音转写和飞书多维表代理映射到 `api/` Functions。飞书请求 `/api/bitable/*` 由 `api/bitable/[...path].js` 承接。部署后应先验证健康页面，再按 `docs/TEST.md` 执行 AI、语音和飞书集成回归。

## 故障排查

- 本地保存成功但飞书失败：检查记录是否保持 `pending`，再检查 token、Base Token、Table ID 和飞书响应日志。
- 语音失败：检查 DashScope、OSS 环境变量及 OSS 生命周期/签名 URL 有效期。
- AI 失败：确认 `DASHSCOPE_API_KEY`，并验证本地规则回退是否仍可用。
