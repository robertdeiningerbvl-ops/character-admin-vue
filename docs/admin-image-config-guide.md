# 生图功能后台配置手册

> 适用人员：运维、产品运营。  
> 所有配置在管理后台「更多参数配置」页面修改，保存后立即生效（无需重启）。

---

## 一、功能开关（SITE_CONFIG）

入口：管理后台 → 参数配置 → key = `SITE_CONFIG`

这四个开关默认全部关闭（`0`），按节奏逐步打开。

| 字段 | 说明 | 取值 | 默认 |
|---|---|---|---|
| `card_scene_generate_enabled` | 建卡出图总开关。关闭时作者侧 LoRA 选择、场景清单、出图按钮全部隐藏 | `0` 关 / `1` 开 | `0` |
| `lora_picker_enabled` | LoRA 选择器。建卡页「绑定 LoRA」入口，依赖上面的总开关 | `0` 关 / `1` 开 | `0` |
| `scene_auto_bg_enabled` | 背景随剧情切换总开关。关闭时所有会话不再自动切换背景 | `0` 关 / `1` 开 | `0` |
| `scene_image_publish_enabled` | 场景插图公开入口。关闭时用户不显示「公開」按钮 | `0` 关 / `1` 开 | `0` |

**示例（只开建卡出图 + LoRA 选择器）：**
```json
{
  "card_scene_generate_enabled": 1,
  "lora_picker_enabled": 1,
  "scene_auto_bg_enabled": 0,
  "scene_image_publish_enabled": 0,
  ...（其余现有字段不变）
}
```

---

## 二、生图后端配置（SCENE_IMAGE_CONFIG）

入口：管理后台 → 参数配置 → key = `SCENE_IMAGE_CONFIG`

> 此配置只在服务端使用，不会下发给前端用户。  
> 格式为 JSON 对象，只改需要调整的字段，其余保留原值即可。

### 2.1 价格与计费

| 字段 | 说明 | 单位 | 默认值 |
|---|---|---|---|
| `scene_image_price` | 场景插图每张价格（会话页付费生成） | 1/100 妖力（`600` = 6 妖力） | `600` |
| `card_regen_price` | 建卡出图单张重抽价格 | 1/100 妖力（`300` = 3 妖力） | `300` |
| `card_first_batch_free_daily` | 作者首批出图每日免费次数（首批不扣费，占用此额度） | 次 | `2` |

### 2.2 场景插图免费次数（按 VIP 档位）

字段：`scene_image_vip_free_daily`，值为 JSON 对象，键为 VIP 档位（`"0"` 表示非 VIP）。

| 键 | 说明 | 默认值 |
|---|---|---|
| `"0"` | 普通用户每日免费次数 | `0` |
| `"1"` | VIP 1 每日免费次数 | `2` |
| `"2"` | VIP 2 每日免费次数 | `5` |
| `"3"` | VIP 3 每日免费次数 | `15` |

**示例（普通用户也给 1 次免费）：**
```json
"scene_image_vip_free_daily": {"0": 1, "1": 3, "2": 6, "3": 20}
```

### 2.3 插图公开奖励

| 字段 | 说明 | 单位 | 默认值 |
|---|---|---|---|
| `publish_reward_user` | 插图审核通过后奖励给公开者 | 1/100 妖力（`0` = 不发） | `0` |
| `publish_reward_author` | 插图审核通过后奖励给卡作者 | 1/100 妖力（`0` = 不发） | `0` |

> **注意**：`ip_card_policy = restrict` 且卡绑定的角色 LoRA 被标记为 `is_ip = 1` 时，不发作者奖励。

### 2.4 IP 角色卡政策

字段：`ip_card_policy`

| 取值 | 效果 |
|---|---|
| `restrict`（默认） | IP 角色 LoRA 在列表里显示，但审核通过插图时不发作者分成 |
| `forbid` | IP 角色 LoRA 在列表里隐藏，绑定了 IP LoRA 的卡无法使用建卡出图 |
| `allow` | 完全放开，IP 角色 LoRA 与普通 LoRA 相同对待 |

### 2.5 内容级别

字段：`image_content_level`

| 取值 | 效果 |
|---|---|
| `conservative`（默认） | 只生成普通画面，明确拒绝露骨内容 |
| `explicit` | 允许成人卡生成露骨内容（需同时在成人卡的卡设置里开启） |

### 2.6 背景随剧情切换参数

| 字段 | 说明 | 默认值 | 建议范围 |
|---|---|---|---|
| `scene_switch_confirm_count` | 连续几条回复判断到同一场景才切换（防误切） | `2` | 1–5 |
| `scene_switch_min_dwell_turns` | 切换后最少停留几轮才允许再切换 | `5` | 3–10 |
| `scene_wrong_auto_disable_rate` | 「画面不对」点击率超过此比例（近 7 天）自动关闭该卡的背景切换 | `0.03`（3%） | 0.01–0.2 |
| `scene_auto_bg_allow_no_lora` | 没有绑定角色 LoRA 的卡是否也允许背景切换 | `0`（否） | `0` / `1` |
| `scene_image_reuse_enabled` | 是否复用已有匹配图片（相同场景/时段/表情直接返回，不重新生图） | `0`（否） | `0` / `1` |

### 2.7 Civitai 出图参数（调整前确认已测试）

| 字段 | 说明 | 默认值 |
|---|---|---|
| `civitai_checkpoint_air` | 底模 AIR（第 0 步已验证的值，不要随意改） | `urn:air:sdxl:checkpoint:civitai:827184@2883731` |
| `civitai_image_width` | 生成图片宽度（像素） | `832` |
| `civitai_image_height` | 生成图片高度（像素） | `1216` |
| `civitai_steps` | 采样步数（越大越慢越贵） | `25` |
| `civitai_cfg_scale` | 提示词引导强度 | `6` |

### 2.8 LoRA 白名单同步参数

| 字段 | 说明 | 默认值 |
|---|---|---|
| `lora_sync_limit` | 每次同步最多收录几条 LoRA | `2000` |
| `lora_sync_base_models` | 同步的底模来源（JSON 数组或逗号分隔字符串） | `["Illustrious", "SDXL 1.0"]` |

---

## 三、LoRA 白名单人工管理

### 查看列表

```
GET /admin/lora-list
```

| 参数 | 说明 |
|---|---|
| `kind` | `character`（角色 LoRA）/ `style`（画风 LoRA），不填返回全部 |
| `status` | `active`（正常）/ `invalid`（已失效）/ `hidden`（人工隐藏），不填返回全部 |
| `keyword` | 按名称模糊搜索 |
| `page` | 页码，每页 30 条 |

### 修改单条记录

```
POST /admin/lora-edit
```

| 参数 | 说明 | 取值 |
|---|---|---|
| `id` | 记录 ID（从列表获取） | 必填 |
| `is_ip` | 是否标记为现成 IP 角色 | `0` 否 / `1` 是 |
| `kind` | 人工纠正类别 | `character` / `style` |
| `status` | 人工上下架 | `active` / `hidden`（隐藏但不删）/ `invalid` |
| `name` | 修正名称 | 文本 |
| `default_strength` | 默认权重（影响出图效果） | `0` ~ `2` 的小数，通常 `0.6`~`1.0` |

> `air`、`civitai_model_id`、`civitai_version_id` 由每日同步任务维护，不可在此处修改。

---

## 四、插图公开审核

### 待审核列表

```
GET /admin/scene-publish-list?page=1
```

返回所有 `publish_status = pending` 的插图，含 `image_id`、`img_url`（点开预览）、`card_id`、提交人 `owner_user_id`、提交时间。

### 通过 / 拒绝

```
POST /admin/scene-publish-review
```

| 参数 | 说明 |
|---|---|
| `image_id` | 图片 ID |
| `action` | `approve`（通过）/ `reject`（拒绝） |

- **通过**：图片进入角色图集，`source` 改为 `user_public`；若配置了奖励金额，自动发给公开者和卡作者（IP 卡不发作者奖励）。
- **拒绝**：图片留在用户私有相册，不出现在角色图集，用户可重新申请。

---

## 五、常用配置示例

### 灰度上线第一阶段（只开建卡出图）

`SITE_CONFIG` 添加：
```json
"card_scene_generate_enabled": 1,
"lora_picker_enabled": 1
```

### 全量上线（开启所有功能）

`SITE_CONFIG` 添加：
```json
"card_scene_generate_enabled": 1,
"lora_picker_enabled": 1,
"scene_auto_bg_enabled": 1,
"scene_image_publish_enabled": 1
```

### 开启复用（降低 Civitai 费用）

`SCENE_IMAGE_CONFIG` 修改：
```json
"scene_image_reuse_enabled": 1
```

### 开启插图公开奖励（通过审核发 5 妖力给公开者）

`SCENE_IMAGE_CONFIG` 修改：
```json
"publish_reward_user": 500
```
