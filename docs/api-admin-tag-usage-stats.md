# 角色卡标签使用排行（管理后台）

## 接口

`GET /admin/tag-usage-stats`

需要管理后台登录态。基于现有 `common_model_consume_statistics`、`amusement_tag`、`common_tag` 三张表聚合，不新增表结构。

## 请求参数

| 参数 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `start_time` | string | 是 | 开始时间，`2006-01-02` 或 `2006-01-02 15:04:05` |
| `end_time` | string | 是 | 结束时间，格式同上；只给日期时包含结束当天 |
| `feature` | string | 否 | `chat` / `tts` / `scene_image` / `asr`，不传为全部 |
| `limit` | int | 否 | 返回条数，默认 100，最大 500 |

时间范围最多 31 天。

## 请求示例

```bash
curl 'https://<admin-host>/admin/tag-usage-stats?start_time=2026-11-01&end_time=2026-11-28&feature=chat&limit=20'
```

## 成功返回

```json
{
  "code": 1,
  "data": {
    "list": [
      {
        "tag_id": 18,
        "tag_name": "古风",
        "calls": 1240,
        "users": 310,
        "input_tokens": 182000,
        "output_tokens": 96000,
        "cost_battery": 12000,
        "cost_radish": 3000
      }
    ]
  }
}
```

## 返回字段

| 字段 | 类型 | 说明 |
|---|---|---|
| `tag_id` | int64 | 标签 id |
| `tag_name` | string | 标签名 |
| `calls` | int64 | 使用次数 |
| `users` | int64 | 使用人数（去重） |
| `input_tokens` | int64 | 输入 token 合计 |
| `output_tokens` | int64 | 输出 token 合计 |
| `cost_battery` | int64 | 消耗妖力合计（1/100 单位） |
| `cost_radish` | int64 | 消耗萝卜合计（1/100 单位） |

`list` 按 `calls` 从高到低排序。

## 错误返回

```json
{
  "code": 100,
  "msg": "开始时间格式不正确（2006-01-02 或 2006-01-02 15:04:05）"
}
```

常见错误：时间格式错误、时间范围超过 31 天、`feature` 值不合法。

## 口径说明

- 统计范围是模型使用行为：`chat / tts / scene_image / asr`，不含浏览、收藏等非模型行为。
- 一张卡有多个标签时，它的一次使用会同时归到每个标签上，因此该排行是“标签归因”统计，不是卡片去重后的统计。
- 只统计 `state=1` 的标签和卡片标签关联。
