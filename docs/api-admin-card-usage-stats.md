# 单卡使用统计（管理后台）

## 接口

`GET /admin/card-usage-stats`

需要管理后台登录态。基于 `common_model_consume_statistics` 聚合，不新增表结构。

## 请求参数

| 参数 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `start_time` | string | 是 | 开始时间，`2006-01-02` 或 `2006-01-02 15:04:05` |
| `end_time` | string | 是 | 结束时间，格式同上；只给日期时包含结束当天 |
| `dimension` | string | 否 | `day` / `week` / `month` / `total`，默认 `day` |
| `sort` | string | 否 | `cost` / `chat_turns` / `chat_users`，默认 `cost` |
| `biz_id` | int64 | 否 | 单卡查询，不传返回全部卡 |
| `limit` | int | 否 | 返回条数，默认 100，最大 500 |

时间范围：`day`、`week` 最多 31 天；`month`、`total` 最多 366 天。

## 请求示例

```bash
curl 'https://<admin-host>/admin/card-usage-stats?start_time=2026-11-01&end_time=2026-11-30&dimension=month&sort=cost&limit=20'
```

## 成功返回

```json
{
  "code": 1,
  "data": {
    "list": [
      {
        "biz_id": 1001,
        "card_name": "狐千代",
        "period": "2026-11",
        "cost_battery": 12000,
        "cost_radish": 3000,
        "chat_users": 310,
        "chat_sessions": 420,
        "chat_turns": 1280
      }
    ]
  }
}
```

## 返回字段

| 字段 | 类型 | 说明 |
|---|---|---|
| `biz_id` | int64 | 角色卡 id |
| `card_name` | string | 角色卡名 |
| `period` | string | 天 `YYYY-MM-DD`、周 `YYYY-MM-DD`（周一）、月 `YYYY-MM`，累计为 `累计` |
| `cost_battery` | int64 | 妖力消耗合计（1/100 单位） |
| `cost_radish` | int64 | 萝卜消耗合计（1/100 单位） |
| `chat_users` | int64 | 聊天人次（去重用户数） |
| `chat_sessions` | int64 | 聊天会话数（去重会话） |
| `chat_turns` | int64 | 对话轮次（成功 AI 回复数） |

## 错误返回

```json
{
  "code": 100,
  "msg": "开始时间格式不正确（2006-01-02 或 2006-01-02 15:04:05）"
}
```

## 口径说明

- 妖力 / 萝卜消耗覆盖 `chat / tts / scene_image / asr` 全部模型使用行为。
- 聊天人次、会话数、对话轮次只统计 `feature=chat`。
- 对话轮次按成功 AI 回复数计（`outcome=ok`）。
