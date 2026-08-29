# 本地数据与生命周期

项目没有关系数据库。浏览器存储是记录主副本，飞书是可选的单向同步目标。

| 位置 | 键或对象存储 | 用途 |
| --- | --- | --- |
| localStorage | `pms_config_v2` | 同步配置与 AI 开关等客户端配置。 |
| localStorage | `pms_data_<module>` | 五个模块的记录主数据。 |
| localStorage | `pms_local_rules_v1` | 已确认输入形成的本地规则，最多 200 条。 |
| IndexedDB `PMSBackup` | `config`、`data`、`memory` | 配置、记录和记忆的备份与恢复。 |

```json
{
  "id": "UUID",
  "syncStatus": "pending | synced",
  "syncId": "飞书 record_id 或 null",
  "data": { "模块业务字段": "..." },
  "timestamp": 0
}
```

确认后记录同时写入 localStorage 与 IndexedDB，初始为 `pending`。后台同步先按 `Local_ID` 去重，成功后标记 `synced` 并保存飞书 `record_id`。失败时保留 `pending`。只有本地模块数据为空时才从 IndexedDB 恢复，避免覆盖已有数据。更新记录会重新进入 `pending`；当前删除不向飞书同步。

浏览器存储不加密，也不会跨设备自动同步。
