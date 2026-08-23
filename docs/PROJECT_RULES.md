# 日常项目规则

`PROJECT_SETUP.md` 只用于初始化项目文档体系；后续普通任务不默认读取它。

## 文档路径

- 根目录：`AGENTS.md`（项目入口）、`README.md`（使用说明）。
- 当前事实：`docs/PROJECT.md`、`docs/REQUIREMENTS.md`、`docs/ARCHITECTURE.md`，以及按需的 `API.md`、`DATABASE.md`、`SECURITY.md`、`OPERATIONS.md`。
- 历史事实：`docs/DECISIONS.md`、`docs/CHANGELOG.md`、`docs/ISSUES.md`、`tasks/archive/`。
- 当前任务：`tasks/CURRENT_TASK.md`。

## 日常读取规则

每个任务先读取 `AGENTS.md`、本文件、`docs/PROJECT.md`、`docs/ARCHITECTURE.md`、`docs/DECISIONS.md` 和 `tasks/CURRENT_TASK.md`。随后只按任务类型读取必要文档：需求读取 `REQUIREMENTS.md`，接口读取 `API.md`，数据读取 `DATABASE.md`，安全读取 `SECURITY.md`，部署读取 `OPERATIONS.md`，排障读取 `ISSUES.md` 与 `TEST.md`，版本问题读取 `CHANGELOG.md`。

不默认读取全部历史、全部文档或 `PROJECT_SETUP.md`。

## 文档更新映射

| 变化 | 更新主文档 |
| --- | --- |
| 项目定位或对外使用方式 | `README.md`、`PROJECT.md` |
| 当前需求或业务规则 | `REQUIREMENTS.md` |
| 架构、模块、数据流 | `ARCHITECTURE.md` |
| API、数据模型、安全、部署 | 对应条件文档；必要时同步 `ARCHITECTURE.md` |
| 长期方案取舍 | `DECISIONS.md` |
| 测试策略或关键验收 | `TEST.md` |
| 有复用价值的问题结论 | `ISSUES.md` |
| 已验收的正式版本 | `CHANGELOG.md` |
| 当前任务状态 | `tasks/CURRENT_TASK.md` |

## 当前事实与历史事实

当前事实只写系统现在的目标、需求、架构和运行方式；历史事实只写决策原因、已交付版本、问题结论和归档任务。每项重要事实保留一个主要归属文档，避免跨文档复制和冲突。

## 任务完成后的文档同步

完成任务后，先更新 `tasks/CURRENT_TASK.md` 的结果；再仅同步实际受到影响的主文档和相关测试记录。用户验收并形成正式迭代后才更新 `CHANGELOG.md`；需要保留任务历史时归档到 `tasks/archive/`。
