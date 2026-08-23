# 个人管理系统：当前架构基线

## 总体结构

```text
浏览器（index.html）
  → PWA Manifest + Service Worker（桌面安装、离线应用壳）
  → /api/app/status（服务端功能可用性，不含密钥）
  → AI / 本地规则 / 本地解析
  → localStorage（主存储）+ IndexedDB（备份）
  → BackgroundSync → 飞书多维表
  → MediaRecorder → /api/transcribe → OSS + DashScope

本地：server.js 提供静态服务和 API 代理
部署：Vercel 的 api/ Functions 提供对应接口
```

## 完整项目目录结构

以下目录树基于当前工作区；`.git/` 为 Git 元数据，未展开其内部文件。

```text
My app/
├── .git/                              # Git 版本控制元数据
├── .env                               # 本地环境变量；不得提交真实密钥
├── .env.example                       # 环境变量示例
├── .gitignore                         # Git 忽略规则
├── AGENTS.md                          # Codex 项目入口与读取路由
├── README.md                          # 面向使用者的安装、运行与文档索引
├── package.json                       # Node 启动命令与项目元数据
├── vercel.json                        # Vercel Functions 配置与路由重写
├── index.html                         # 无构建前端 SPA、业务逻辑与浏览器存储
├── server.js                          # 本地静态服务、AI/飞书/语音代理
├── 启动应用.bat                        # Windows 本地启动脚本
│
├── api/                               # Vercel Serverless Functions
│   ├── test.js                         # 部署连通性测试接口
│   ├── app/
│   │   └── status.js                   # 服务端 AI/飞书配置状态
│   ├── bitable/
│   │   └── [...path].js                # 飞书多维表 API 代理
│   ├── dashscope/
│   │   └── chat/
│   │       └── completions.js         # DashScope 对话代理
│   ├── feishu/
│   │   └── token.js                   # 飞书 tenant access token 获取
│   └── transcribe/
│       ├── transcribe.js               # 音频上传与转写任务提交
│       └── status.js                   # 异步转写任务状态查询
│
├── docs/                              # 当前事实、历史事实与运维文档
│   ├── PROJECT_RULES.md                # 日常项目文档规则
│   ├── PROJECT.md                      # 项目定位、范围和当前边界
│   ├── REQUIREMENTS.md                 # 当前有效业务需求
│   ├── ARCHITECTURE.md                 # 当前系统架构与目录树（本文件）
│   ├── API.md                          # 内部/外部接口边界
│   ├── DATABASE.md                     # localStorage、IndexedDB 与同步数据生命周期
│   ├── SECURITY.md                     # 密钥、隐私数据和 API 安全约束
│   ├── OPERATIONS.md                   # 本地与 Vercel 运行、配置和排障
│   ├── TEST.md                         # 测试策略和关键回归清单
│   ├── ISSUES.md                       # 可复用的重要问题结论
│   ├── DECISIONS.md                    # 长期技术与业务取舍
│   └── CHANGELOG.md                    # 已验收版本的交付历史
│
├── tasks/                             # 当前任务与任务归档
│   ├── CURRENT_TASK.md                 # 当前文档初始化任务状态
│   └── archive/
│       └── README.md                   # 归档任务的命名和保留约定
│
└── temp/                              # 本地运行期间使用的临时目录
```

## 关键调用与数据流

### 录入、确认与本地保存

```text
文本输入 / 语音转写文本
  → processModuleInput
  → AI（已配置且启用时）或 LocalRules / Engine 回退
  → 用户确认表单
  → 对应保存函数 → DataManager.add
  → localStorage（主存储）+ IndexedDB（备份）
  → UI 刷新 → BackgroundSync.queue
```

财务输入中，多项且每项金额明确时先进入 `Cart` 逐项确认；单项直接回填表单。
日程输入中出现多个独立时间段时进入 `ScheduleCart`，用户可编辑每项后逐项或批量保存；保存后的记录仍走相同的本地优先与后台飞书同步路径。

### 后台飞书同步

```text
syncStatus = pending
  → SyncManager.syncModule
  → 以 Local_ID 查询飞书记录去重
  → _convertFields 转换日期与习惯字段
  → FeishuAPI.createRecord
  → DataManager.markAsSynced
```

模块表配置键为 `finance → bill`、`habit → habit`、`reading → read`、`diary → diary`、`schedule → day`。当前同步仅从本地写入飞书，不包含远端列表拉取、冲突合并或本地更新。

### 语音转写

```text
MediaRecorder
  → POST /api/transcribe
  → 服务端上传私有 OSS 并提交 DashScope Paraformer 异步任务
  → GET /api/transcribe/status 轮询
  → 文本追加到当前模块输入框
```

## 存储与服务端边界

本地记录使用 `id`、`syncStatus`、`syncId`、`data`、`timestamp` 外层结构。`localStorage` 是主存储，IndexedDB 是备份/恢复存储；历史字段在读取时保留兼容。详细数据生命周期见 `docs/DATABASE.md`。

`server.js` 仅依赖 Node 内置 `http`、`https`、`fs`、`path` 与 `crypto`。`api/` 对应 Vercel 部署端的代理和转写 Functions。密钥通过环境变量或受控浏览器配置提供，不得写入版本库；详细安全与部署要求分别见 `docs/SECURITY.md`、`docs/OPERATIONS.md`。
