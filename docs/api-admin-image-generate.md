# 管理后台生图（文生图 / 图生图）

`POST /admin/image-generate`（需后台登录；非超级管理员要在“系统 → 菜单”加接口权限 `image-generate`）

管理后台统一生图接口，用来直接调用文生图 / 图生图模型，方便运营在后台测试模型、出图或做素材。接口只调用 AI Core 并返回图片 base64，**不落库、不上传图床、不扣用户费用**。

## 和前台接口的关系

底层与前台 `x/router-txt2img`、`x/router-img2img` 一样，都走 `pkg/aicore` 的 `/internal/image/generate`。区别是：

- 前台接口按用户计费 / 限流，后台接口按管理员限流。
- 后台接口增加 `model_id` 手动选模型的能力。
- 后台接口只返回 base64，不直接返回上传后的 URL。

## 参数

支持两种请求方式：`multipart/form-data`（推荐给后台上传原图用）和 `application/json`。

| 参数 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `mode` | string | 是 | `txt2img` 文生图 / `img2img` 图生图 |
| `model_id` | int | 否 | 后台模型表 id，手动切换模型用。推荐，与 `model` 二选一；都传时以 `model_id` 为准 |
| `model` | string | 否 | 模型名字符串，`model_id` 为空时使用；都为空时用默认模型 |
| `prompt` | string | 是 | 提示词 |
| `negative_prompt` | string | 否 | 反向提示词 |
| `width` | int | 否 | 图片宽 |
| `height` | int | 否 | 图片高 |
| `steps` | int | 否 | 采样步数 |
| `cfg` | float | 否 | 提示词相关性 |
| `denoise` | float | 否 | 图生图重绘幅度 |
| `seed` | int64 | 否 | 随机种子，用于复现 |
| `style` | string | 否 | 风格 |
| `filename_prefix` | string | 否 | 生成文件名前缀 |
| `image` | file / string | 图生图必填 | multipart 为文件；JSON 为 base64 字符串（也可用 `image_base64`） |
| `image_base64` | string | 否 | 图生图原图 base64，支持 `data:image/...;base64,...` |
| `image_filename` | string | 否 | 图生图原图文件名 |

限流：每个管理员每分钟最多 10 次。图生图原图最大 32MB。

### multipart 示例

```
curl -X POST http://127.0.0.1:8101/admin/image-generate \
  -H "Authorization: Bearer <admin-token>" \
  -F "mode=img2img" \
  -F "model_id=123" \
  -F "prompt=把背景改成雨夜" \
  -F "denoise=0.6" \
  -F "image=@/tmp/source.png"
```

### JSON 示例（文生图）

```json
{
  "mode": "txt2img",
  "model_id": 123,
  "prompt": "一个穿红色旗袍的女孩，夜景，竖构图",
  "negative_prompt": "低质量，模糊",
  "width": 1152,
  "height": 1536,
  "seed": 123456
}
```

## 返回

成功时 `code=1`，`data` 如下：

```json
{
  "code": 1,
  "msg": "success",
  "data": {
    "prompt_id": "",
    "filename": "",
    "mime_type": "image/png",
    "image_base64": "iVBORw0KGgo...",
    "backend_id": 18,
    "backend_name": "image",
    "model": "gpt-image-2.5-flare-p",
    "mode": "txt2img"
  }
}
```

失败时 `code=400`，`msg` 说明原因，例如 `mode必须是 txt2img 或 img2img`、`prompt不能为空`、`图生图必须上传image`、`生图模型不存在或已停用`。

## 模型下拉框数据

后台前端可以直接复用现有模型列表接口获取生图模型：

```
GET /admin/common-model-list?ty=5
```

把返回 `data.list` 里的 `id` 作为 `model_id` 传给生图接口。显示时用 `name`，下拉框建议同时展示 `name` 和 `m`，方便确认到底切到了哪个真实模型。

## 后台前端建议

建议在“生图测试 / 模型调试”菜单下做一个页面，结构如下：

1. 顶部两个 Tab：**文生图**、**图生图**，切换时只改 `mode` 和是否显示原图上传区。
2. 模型选择：下拉框数据来自 `/admin/common-model-list?ty=5`，保存选中项的 `id` 作为 `model_id`；下拉框里展示 `name`，旁边小字展示 `m`。
3. 基础区：
   - 提示词 textarea（必填）
   - 反向提示词 textarea（可选）
4. 高级参数区（默认折叠）：
   - `width` / `height` / `steps` / `cfg` / `denoise` / `seed` / `style`
   - `denoise` 只在图生图 Tab 显示
   - `width`、`height` 按模型常用档位给出快捷选项，如 `1152×1536`、`1344×1344`、`1024×1536`、`1600×896`
5. 图生图原图区：上传图片后本地预览，确认后随请求一起提交；支持拖拽，前端校验 ≤ 32MB 和图片格式。
6. 生成按钮：点击后调用 `POST /admin/image-generate`，请求期间按钮 loading、禁止重复提交。
7. 结果区：把返回的 `image_base64` 按 `mime_type` 拼成 data URL 展示预览；展示 `backend_name`、`model`、`mode`、`mime_type` 等元信息。
8. 结果操作：
   - “重新生成”：保持当前参数，前端每次生成一个随机 `seed` 传入并记录；想复现时填同一个 `seed`
   - “下载图片”：前端直接把 base64 转成文件下载
9. 错误提示：直接展示接口返回的 `msg`；`msg` 带 `fyi[...]` 前缀时去掉前缀展示。

## 说明

当前版本只返回 base64，不做图床上传。如果后续需要“生成即上传、拿 URL”，在服务层调用 `third.CommonImageUploadLocal` 即可，与封面生成流程一致，前端文档再补返回 `image` 字段即可。
