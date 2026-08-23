# 个人管理系统

多功能个人管理工具，支持记账、阅读、日记、习惯打卡、日程安排，集成 AI 自然语言解析 + 飞书数据同步 + 语音输入。

## 技术栈

- 单页 SPA（`index.html`），无需构建；支持 PWA 安装到桌面，默认直达记账
- Node.js 本地代理服务器（零依赖，内置模块）
- 浏览器 MediaRecorder 录音 + DashScope Paraformer 异步语音转写
- 阿里云 DashScope AI 智能解析
- 飞书 Open API 云端同步

---

## 快速启动

### 1. 安装 Node.js

https://nodejs.org/ （需要 v18+）

### 2. 设置 DashScope API Key

```bash
# Windows PowerShell
$env:DASHSCOPE_API_KEY="sk-your-api-key-here"

# Windows CMD
set DASHSCOPE_API_KEY=sk-your-api-key-here

# macOS / Linux
export DASHSCOPE_API_KEY="sk-your-api-key-here"
```

申请地址：https://dashscope.console.aliyun.com/

### 3. 启动

```bash
npm start
# 或
node server.js
```

浏览器打开 `http://localhost:3000`

服务端已配置 `DASHSCOPE_API_KEY`、`FEISHU_APP_ID` 与 `FEISHU_APP_SECRET` 时，页面会自动识别可用功能；无需在浏览器填写或保存飞书 App Secret、DashScope Key。

---

## 项目结构

```
.
├── AGENTS.md           # Codex 项目入口
├── index.html          # 前端主页面（SPA）
├── server.js           # 本地代理服务器
├── package.json        # 项目配置
├── 启动应用.bat         # Windows 一键启动脚本
├── .env.example        # 环境变量示例
├── docs/               # 项目、架构、接口、运维等文档
├── tasks/              # 当前任务与任务归档
└── .gitignore          # Git 忽略规则
```

## 项目文档

- [项目定义](docs/PROJECT.md)
- [当前需求](docs/REQUIREMENTS.md)
- [系统架构](docs/ARCHITECTURE.md)
- [接口说明](docs/API.md)
- [数据与存储](docs/DATABASE.md)
- [安全与隐私](docs/SECURITY.md)
- [部署与运行](docs/OPERATIONS.md)
- [测试策略](docs/TEST.md)
- [重要问题](docs/ISSUES.md)
- [技术决策](docs/DECISIONS.md)
- [变更记录](docs/CHANGELOG.md)

### server.js 功能

| 路径 | 代理目标 | 说明 |
|------|---------|------|
| `/api/dashscope/*` | `dashscope.aliyuncs.com` | AI 调用，API Key 通过环境变量 `DASHSCOPE_API_KEY` 读取 |
| `/api/feishu/token` | 飞书认证接口 | 服务端获取 tenant access token |
| `/api/app/status` | 本地/Vercel 服务端 | 返回飞书与 AI 是否已配置，不返回密钥 |
| `/api/transcribe*` | OSS + DashScope Paraformer | 提交并查询异步语音转写 |
| `/api/*` | `open.feishu.cn/open-apis` | 飞书 API，解决 CORS |
| `/` | 静态文件 | 服务 `index.html` 等 |

### 安全设计

- **`DASHSCOPE_API_KEY` 绝不硬编码**：通过 `process.env` 读取，`.env` 文件已加入 `.gitignore`
- **前端不接触 API Key**：localhost 模式下 `AIClient` 走 `/api/dashscope/` 代理，无需前端持有密钥
- **飞书与 AI 密钥只在服务端保存**：前端仅通过 `/api/app/status` 判断功能是否可用

---

## 部署到 GitHub

### 安装 Git

如果未安装：https://git-scm.com/downloads

### 推送步骤

```bash
cd "D:\software\CodeBuddy CN\My app"

# 1. 初始化仓库
git init

# 2. 暂存所有文件
git add --all

# 3. 提交
git commit -m "feat: 个人管理系统 v1.0"

# 4. 关联远程仓库（先在 GitHub 创建新仓库，然后复制地址）
git remote add origin https://github.com/你的用户名/仓库名.git

# 5. 推送
git branch -M main
git push -u origin main
```

> **注意**：请先在 https://github.com/new 创建一个空仓库（不要勾选 README/.gitignore），然后替换第 4 步的地址。

---

## 环境变量

| 变量 | 必填 | 说明 |
|------|------|------|
| `DASHSCOPE_API_KEY` | AI/语音需要 | 阿里云 DashScope API Key |
| `FEISHU_APP_ID` / `FEISHU_APP_SECRET` | 服务端飞书 Token 可选 | 飞书应用凭据 |
| `OSS_REGION` / `OSS_BUCKET` / `OSS_ACCESS_KEY_ID` / `OSS_ACCESS_KEY_SECRET` | 语音转写需要 | 临时音频上传到私有 OSS 的配置 |
| `OSS_ENDPOINT` | 否 | 自定义 OSS Endpoint |

## 手机与 PWA

部署到 HTTPS 地址后，可在手机浏览器中选择“安装应用”或“添加到主屏幕”。安装后的图标默认打开记账模块。Windows Edge 可通过 `… → 应用 → 将此站点安装为应用` 安装。

公开 Vercel 部署必须在项目设置中启用 Deployment Protection 或额外身份认证；环境变量不会限制访问者使用接口。

## License

MIT
