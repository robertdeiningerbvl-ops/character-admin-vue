# 管理后台：酒馆预设导入、绑定与触发测试

本方案让后台能像 SillyTavern 一样导入 `.json` 预设，把预设绑定到模型，并在后台直接触发 ST 模板做验证。

## 1. 接口总览

| 接口 | 作用 |
|---|---|
| `GET /admin/common-model-preset-list` | 预设列表 |
| `GET /admin/common-model-preset-get?id=` | 单个预设详情（`content` 里是规范化后的配置 JSON） |
| `POST /admin/common-model-preset-import-st` | 导入 SillyTavern 预设 JSON |
| `POST /admin/common-model-preset-trigger` | 用指定预设 + 模型触发一次 ST 模板生成 |
| `GET /admin/common-model-list?ty=0` | 聊天模型列表，用于模型下拉框 |
| `POST /admin/common-model-edit` | 给模型设置 `preset_id` |

## 2. 导入酒馆预设

`POST /admin/common-model-preset-import-st`，`multipart/form-data`。

参数：

| 参数 | 必填 | 说明 |
|---|---|---|
| `name` | 是 | 预设名称 |
| `ty` | 是 | 预设类型，聊天预设填 `0` |
| `content` | 是 | SillyTavern 预设 JSON 原文 |

后台会解析 ST 的 `prompts`、`prompt_order`、`forbid_overrides`、`assistant_prefill`、正则脚本，以及 `impersonation_prompt`、`new_chat_prompt`、`new_group_chat_prompt`、`continue_nudge_prompt`、`group_nudge_prompt`、`scenario_format`、`personality_format`、`wi_format` 等字段，规范化后写入 `common_model_preset.content`。

导入时会按平台策略自动清洗：

- `openai_max_context` / `openai_max_tokens` 收敛到平台默认上限，防止社区预设携带超大值。
- 含 `eval(`、`window.`、`SillyTavern`、`<script` 等脚本语义的正则会被移除，只保留纯文本替换正则。
- 第三方预设默认忽略 `forbid_overrides`，优先保留角色卡 `system_prompt`；如果确实需要预设覆盖卡片，再在平台侧单独放开。

## 3. 预设级平台开关

预设内容里支持以下平台字段，用于处理“社区预设自带格式”和“平台服务控制”的冲突：

| 字段 | 说明 |
|---|---|
| `disable_forbid_overrides` | 忽略 ST 的 `forbid_overrides`，卡片 system_prompt 优先 |
| `disable_state` | 不注入平台状态快照 JSON |
| `disable_reply_chars` | 不注入平台篇幅控制 |
| `disable_dialogue_focus` | 不注入朗读 / 对白优化控制 |

这些字段在导入时写入预设内容，也可以由运营在后台编辑。

返回：

```json
{
  "id": 123,
  "summary": {
    "prompts": 37,
    "enabled_prompts": 20,
    "prompt_orders": 1,
    "regex": 2,
    "assistant_prefill": true
  }
}
```

`summary` 用于导入完成后的预览确认，不需要再额外解析原始 JSON。

## 3. 给模型绑定预设

模型编辑页调用 `POST /admin/common-model-edit`，传 `id`（模型 id）和 `preset_id`（导入返回的 id）即可。

模型下拉框数据用 `GET /admin/common-model-list?ty=0`，展示 `name` 和 `m`，保存时传 `id`。

严格 ST 模式按模型固定：在模型 `extra_params` 里配置 `{"strict_st":1}`，后端聊天时会自动为该模型开启严格 ST；H5 用户端无需传参。后台模型编辑页建议增加一个「严格 ST」开关，保存时把 `extra_params` 合并写入。

## 4. 触发 ST 模板测试

`POST /admin/common-model-preset-trigger`，`multipart/form-data`。

参数：

| 参数 | 必填 | 说明 |
|---|---|---|
| `preset_id` | 是 | 导入后的预设 id |
| `model_id` | 是 | 聊天模型 id |
| `mode` | 是 | `impersonation` / `new_chat` / `new_group_chat` / `continue_nudge` / `group_nudge` |
| `content` | 否 | 用户输入内容 |
| `char_name` | 否 | 替换 `{{char}}`，默认 `Character` |
| `user_name` | 否 | 替换 `{{user}}`，默认 `User` |
| `group_name` | 否 | 替换 `{{group}}`，默认 `Group` |

返回：

```json
{
  "content": "模型按该 ST 模板生成的结果"
}
```

该接口是非流式生成，用于后台快速验证“导入的预设里某一条模板到底长什么样、效果如何”，不会写入聊天记录、不扣用户费用。

## 5. 完整试跑预设

`POST /admin/common-model-preset-trial`，`multipart/form-data`。

参数：

| 参数 | 必填 | 说明 |
|---|---|---|
| `preset_id` | 是 | 预设 id |
| `model_id` | 是 | 聊天模型 id |
| `card_json` | 是 | 测试角色卡 JSON（V1 / V2 / V3） |
| `input` | 是 | 用户本轮输入 |
| `user_name` | 否 | 替换 `{{user}}` |
| `strict_st` | 否 | `1` 开启严格 ST |

返回：

```json
{
  "content": "完整拼装后的生成结果",
  "model_used": "真实模型名",
  "backend_id": 18,
  "diagnostics": ["prompt assembled by dev-llm"]
}
```

该接口走真实拼装链路，适合做“导入后验收”：选 2～3 张代表性卡片，分别试跑，检查格式、思考泄漏、正则、卡片指令是否被覆盖、语言和篇幅是否符合平台要求。

## 6. 正式聊天里的 ST 触发参数

前台 / 测试客户端在聊天接口上可以传两个额外参数：

| 参数 | 说明 |
|---|---|
| `nudge` | `continue` 使用 `continue_nudge_prompt`；`group` 使用 `group_nudge_prompt` |
| `strict_st` | `1` / `true` 开启严格 ST 模式，关闭本平台额外加的语言、篇幅、朗读、状态等控制消息 |

它们同时适用于 `POST /x/chat-completions` 和 `POST /x/chat-completions-stream`。

## 7. 后台前端页面建议

建议做一个「模型预设」管理页，包含以下区块：

1. **预设列表**：调用 `common-model-preset-list`，展示名称、类型、更新时间，提供编辑、删除。
2. **导入酒馆预设**：上传 `.json`，前端读取文本后调 `common-model-preset-import-st`，参数 `name=文件名`、`ty=0`、`content=文件内容`；成功后用返回的 `summary` 弹一个预览确认框。
3. **预览确认**：展示 prompts 总数、启用条数、prompt_order 数量、正则数量、是否有 assistant_prefill；用户确认后关闭弹窗。
4. **模型绑定**：在模型编辑页增加「预设」下拉框，数据来自 `common-model-list?ty=0` 的 `id` + `name`，保存时把选中预设 id 写入 `preset_id`。
5. **模板触发测试**：在预设详情或模型编辑页放一个测试面板：
   - 选择模型（`ty=0` 聊天模型）
   - 选择 `mode`（五个 ST 模板）
   - 填 `content`、`char_name`、`user_name`、`group_name`
   - 点击「触发测试」，调 `common-model-preset-trigger`，展示返回的 `content`
6. **完整试跑**：在预设详情增加“试跑”面板，选模型、填测试卡 JSON 和输入，调 `common-model-preset-trial`，展示内容、真实模型名和 diagnostics。
7. **权限**：非超级管理员需要在“系统 → 菜单”里加 `common-model-preset-import-st`、`common-model-preset-trigger`、`common-model-preset-trial` 权限。

## 8. 说明

`impersonation_prompt`、`new_chat_prompt`、`new_group_chat_prompt` 目前通过后台触发测试接口验证；正式产品里的“扮演用户 / 新建聊天 / 新建群聊”如果要做成独立功能，再在对应业务入口调用相同的模板即可。
