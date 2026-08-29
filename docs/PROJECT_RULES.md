# 项目文档规则

## 职责

- `README.md`：安装、配置、运行与使用入口。
- `PROJECT.md`：当前定位、范围与边界。
- `REQUIREMENTS.md`：有效业务规则与验收。
- `ARCHITECTURE.md`：当前实现、数据流、接口边界和目录树。
- `API.md`、`DATABASE.md`、`SECURITY.md`、`OPERATIONS.md`：专项事实。
- `DECISIONS.md`：长期取舍；`TEST.md`：回归与验证；`ISSUES.md`：可复用问题。
- `CHANGELOG.md`：已验收发布；`tasks/CURRENT_TASK.md`：当前任务状态。

## 读取与更新

每个任务先读根目录 `AGENTS.md`、本文件、`PROJECT.md`、`ARCHITECTURE.md`、`DECISIONS.md` 和 `tasks/CURRENT_TASK.md`，再按任务类型读取专项文档。

文档只记录已实现或已验证事实。发生冲突时以当前代码、任务和验证结果复核；一项事实只保留一个主要归属。任务完成后先更新 `CURRENT_TASK.md`，再更新受影响主文档；只有正式验收后才更新 `CHANGELOG.md`。
