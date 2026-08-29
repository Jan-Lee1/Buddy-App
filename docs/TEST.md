# 测试与回归

## 自动检查

```powershell
node test/api-client.test.js
node test/cors.test.js
npm run test:android
node --check server.js
```

覆盖网页与 Android 地址解析、HTTPS 约束、CORS 白名单和预检、Android 容器与权限、静态资源不含密钥，以及本地服务语法。

## 手工回归

1. 启动本地服务，确认 `/api/app/status` 与 `.env` 一致。
2. 确认 Token 获取成功，保存一条记录，检查先本地出现、后同步为 `synced`。
3. 检查五模块的关键规则：财务多项、阅读枚举、日记不编造、日程无结束时间和多时段清单。
4. 破坏外部服务，确认记录保留 `pending` 且可重试。
5. AI 不可用时检查本地解析回退；语音只回填文本，不自动保存。
6. 清除浏览器站点数据后重新访问 `http://localhost:3000`，检查自动识别服务端配置。
7. Android 真机验证录音授权、HTTPS API、飞书、AI、转写和 CORS；Vercel 部署后重复外部服务回归。

## 已验证与未验证

- 已验证：API 地址解析、CORS、Android 容器配置与 debug APK 构建。
- 已验证：本地状态接口和飞书 Token 在正常外网权限的运行环境中可用。
- 未验证：Android 真机录音、Vercel 实际跨域和部署端 AI/飞书/转写全链路。
