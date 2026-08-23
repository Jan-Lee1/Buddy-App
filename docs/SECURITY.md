# 安全与隐私约束

## Secret 管理

- `DASHSCOPE_API_KEY`、`FEISHU_APP_ID`、`FEISHU_APP_SECRET` 以及 `OSS_ACCESS_KEY_ID`、`OSS_ACCESS_KEY_SECRET` 由服务端环境变量提供。
- `.env` 不应提交到版本库；文档、测试输出和日志不得包含完整 token、secret 或签名 URL。
- Vercel 部署必须在平台环境变量中配置服务端密钥。
- 前端不保存飞书 App ID/App Secret 或 DashScope Key；旧版浏览器配置会在启动时清除。

## 数据边界

- 个人账单、日记、习惯、阅读和日程属于隐私数据，默认保存在当前浏览器并按配置同步到飞书。
- 浏览器本地存储不是加密保险库；使用共享设备时应清理本地数据并保护浏览器配置。
- ASR 音频上传到私有 OSS 后使用短时签名 URL 供 DashScope 读取；应配置 OSS 生命周期规则清理临时对象。

## API 安全

- 浏览器不直接持有 DashScope 服务端密钥，AI 与转写请求经过本地/Vercel 服务端代理。
- 代理错误响应应避免回显 secret；调试日志只允许记录脱敏信息。
- 公开部署必须在 Vercel 项目设置中启用 Deployment Protection，或另行实现身份认证；环境变量本身不构成访问控制。
- 飞书 Base Token、Table ID 等配置缺失时不得发送残缺请求。
