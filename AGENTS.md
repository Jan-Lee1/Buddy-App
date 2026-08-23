# 项目规则入口

本项目的日常文档管理规则位于 [`docs/PROJECT_RULES.md`](docs/PROJECT_RULES.md)。

开始任务时按以下顺序读取：

1. `docs/PROJECT_RULES.md`
2. `docs/PROJECT.md`
3. `docs/ARCHITECTURE.md`
4. `docs/DECISIONS.md`
5. `tasks/CURRENT_TASK.md`

再根据任务类型按需读取 `docs/REQUIREMENTS.md`、`docs/API.md`、`docs/DATABASE.md`、`docs/SECURITY.md`、`docs/OPERATIONS.md`、`docs/TEST.md`、`docs/ISSUES.md` 或 `docs/CHANGELOG.md`。

项目文档应描述真实当前状态；修改前先保留已有有效内容，并执行最小必要修改与相关验证。

不得只完成 UI 而没有真实后端能力。
不得使用 Demo Data 冒充已经实现的真实功能。
如果必须使用 Demo / Mock：
必须明确标记：
DEMO / MOCK / NOT IMPLEMENTED
版本迭代更新必须明确已实现、未实现内容