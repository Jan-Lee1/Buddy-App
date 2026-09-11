# 个人生活管理

一个支持本地使用、Vercel 部署和 Android APK 的个人生活管理工具。通过文本、语音或自然语言快速记录生活信息；用户确认后先保存到本地，人工审核待同步记录后再同步到飞书多维表。

![个人生活管理界面](https://github.com/user-attachments/assets/18e15e2d-495e-4186-89dc-0ba9fbb59bcb)

## 系统特点

- **一句话记录**：支持文字输入、语音转写和手工填写。
- **智能解析**：DashScope AI 可提取日期、金额、时间、标题和备注；不可用时回退本地规则与解析器。
- **人工确认**：解析结果必须由用户检查确认，系统不会直接替用户保存。
- **本地优先**：确认后立即写入当前设备；飞书或网络失败不会丢失记录。
- **批量处理**：多笔账单或多个明确时间段先进入可编辑清单，支持逐项或批量确认。
- **飞书同步**：待同步记录经人工审核后，手动同步到飞书多维表并去重。
- **本地规则学习**：系统可根据已确认内容形成规则，后续相似输入优先本地识别。
- **三端入口**：支持浏览器、PWA 与 Android Capacitor APK。

## 功能模块

| 模块 | 记录内容 |
| --- | --- |
| 记一笔账 | 收入/支出、金额、日期、分类、备注；多项记录可进入购物车。 |
| 习惯打卡 | 日期与睡眠、饮食、运动、阅读等固定习惯。 |
| 阅读记录 | 书名、方式、进度、日期、感悟、提问、字数与分类。 |
| 写日记 | 日期、标题、正文、情绪、能量、感悟、复盘与标签。 |
| 日程安排 | 标题、开始/结束时间、备注；多个时间段可进入临时清单。 |

例如，记账可输入：

```text
午饭花了 28 元
工资到账 8000 元
西瓜 12 元，牛奶 18 元
```

## 使用流程

```text
输入文本或语音
→ AI / 本地规则解析
→ 用户确认或编辑
→ 本地立即保存
→ 人工审核并手动同步飞书
```

飞书同步失败时，记录保留为待同步状态，可稍后重试。

## 本地启动

要求 Node.js 18 或更高版本。

1. 将 `.env.example` 复制为 `.env`，填写实际服务端变量。
2. 双击 `启动应用.bat`，或在项目根目录执行：

   ```powershell
   node server.js
   ```

3. 访问 [http://localhost:3000](http://localhost:3000)。

请保持启动窗口打开；关闭后本地服务端接口会停止。不要双击 `index.html` 或使用其他静态服务器，因为它们无法提供 `/api/*`。

启动后可访问 `http://localhost:3000/api/app/status`。当 `.env` 配置完整时，应返回：

```json
{"feishu":true,"ai":true}
```

## 服务端配置

| 变量 | 用途 |
| --- | --- |
| `DASHSCOPE_API_KEY` | AI 解析与语音转写。 |
| `FEISHU_APP_ID`、`FEISHU_APP_SECRET` | 获取飞书 tenant access token。 |
| `OSS_REGION`、`OSS_BUCKET`、`OSS_ACCESS_KEY_ID`、`OSS_ACCESS_KEY_SECRET` | 本地语音临时文件上传。 |
| `OSS_ENDPOINT` | 可选自定义 OSS 端点。 |

密钥只保留在本地 `.env`、系统环境变量或 Vercel 环境变量中。浏览器和 APK 不保存服务端密钥；页面只读取服务端能力状态。

## 网页、PWA 与 Android

- **网页端**：使用当前站点的同源 `/api/*`。本地网页必须从 `http://localhost:3000` 访问。
- **PWA**：浏览器会缓存页面资源；服务停止后可能仍显示旧页面，但 API 不可用。此时启动服务、清除站点缓存并强制刷新。
- **Android APK**：使用 `app-config.js` 的 HTTPS 服务端地址。更新前端静态资源后执行：

  ```powershell
  npm run prepare:android
  npm run sync:android
  ```

  然后在 Android Studio 打开 `android/` 构建 debug APK。当前产物位于 `android/app/build/outputs/apk/debug/app-debug.apk`。

## Vercel 部署

`api/` 下的 Functions 提供与本地同名的接口。部署时必须在 Vercel 项目中单独配置飞书、DashScope 和所需语音变量；本地 `.env` 不会自动同步到 Vercel。公开部署还应启用 Deployment Protection 或提供其他访问控制。

更多技术细节见 [项目说明](docs/PROJECT.md)、[接口文档](docs/API.md)、[运行手册](docs/OPERATIONS.md) 和 [测试清单](docs/TEST.md)。
