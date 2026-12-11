# AI Core 迁移与酒馆预设导入 - 变更与执行说明

生成日期：2026-12-10

## 一、SQL 执行清单

### 必做

无。本次迁移没有新增表，也没有新增 `common_model_preset` 或 `common_model` 的数据库列。新增的 `assistant_prefill`、`forbid_overrides`、`regex` 字段都存放在 `common_model_preset.content` 这个 JSON 字符串里，不依赖新列。

### 可选

如果你希望 `llm_router_backend` 能按后端单独配置并发、队列深度和超时时间，再执行下面的 ALTER。不执行也能运行，代码会用默认值：

```sql
ALTER TABLE `llm_router_backend`
  ADD COLUMN `concurrency` INT NOT NULL DEFAULT 0 COMMENT '并发上限，0=使用默认值8' AFTER `priority`,
  ADD COLUMN `max_queue_depth` INT NOT NULL DEFAULT 0 COMMENT '排队深度，0=使用默认值' AFTER `concurrency`,
  ADD COLUMN `backend_timeout_seconds` INT NOT NULL DEFAULT 0 COMMENT '后端超时秒数，0=使用默认值600' AFTER `max_queue_depth`;
```

## 二、Admin 侧改动

### 已完成的代码改动

1. 新增后台接口 `POST /admin/common-model-preset-import-st`
   - 路由：[admin/http/router.go](/Users/zhangjin/Desktop/工作文件/ai项目/character-card/admin/http/router.go)
   - 处理函数：[admin/http/common/model_preset.go](/Users/zhangjin/Desktop/工作文件/ai项目/character-card/admin/http/common/model_preset.go)
   - 入参：`name`、`ty`、`content`（原始 SillyTavern 预设 JSON）
   - 行为：解析 ST 预设 → 规范化 `prompt_order`、`forbid_overrides`、`assistant_prefill`、正则脚本 → 存到 `common_model_preset.content`

2. 模型绑定无需新开发
   - `common_model.preset_id` 已存在，模型编辑时选择导入后的预设即可。

### 需要 Admin/H5 后续做的产品化改动

1. 预设列表页增加“导入酒馆预设”按钮，上传 `.json` 文件，前端读取文本后调用 `/admin/common-model-preset-import-st`，参数 `name=文件名`、`ty=0`、`content=文件内容`。
2. 导入成功后刷新预设列表，让模型编辑页的 `preset_id` 下拉能选到新预设。
3. 如果要在模型编辑页直接“上传并绑定”，可以在上传成功后把返回的 `id` 写入当前模型的 `preset_id`。

## 三、H5 侧改动

本次迁移没有修改 H5 代码。`api/build/chat.html` 里已有的预设导入是存 IndexedDB 的本地直连方案，不调用后端导入接口，也不写 `common_model_preset`。

H5 目前只是“半兼容” ST，导入时只处理了 `prompts`、`prompt_order` 和采样参数，下面这些 ST 语义没有落地，需要补：

1. `presetImportInput` 导入逻辑：补解析 `forbid_overrides`、`assistant_prefill`、`extensions.RegexBinding.regexes`、顶层 `regex_scripts`，并一起存进 IndexedDB。
2. `constructFinalPrompt()`：拼装时尊重 `forbid_overrides`，把 `assistant_prefill` 作为最后一条 assistant 消息追加。
3. 正则执行：发送前对 prompt 执行 `promptOnly` 正则，流式/最终正文执行 `markdownOnly` 和默认作用域正则。
4. 模型绑定：把当前选择的预设名存到 API 配置或模型配置里，切换模型时自动加载对应预设。

如果希望 H5 也用后端预设，再新增：

1. 预设列表接口对接：读取 `/admin/common-model-preset-list`，展示后端预设。
2. 上传入口：调用 `/admin/common-model-preset-import-st`。
3. 模型绑定：选择预设后写入模型的 `preset_id`。

## 四、运行开关

本地迁移链路默认关闭，当前仍走 AI Core。要切到本地实现：

```bash
LLM_USE_LOCAL_ROUTER=1
```

设置后，以下调用走本地 `pkg/llm`：

- 聊天、续写、回复建议、记忆抽取、自动压缩
- 语音、图片、视频

不设置该环境变量时，所有调用点仍走 AI Core，便于灰度回退。

## 五、验证清单

1. 后台导入一份 ST 预设 JSON，确认 `common_model_preset.content` 已保存且能被解析。
2. 在模型编辑页给模型设置 `preset_id`。
3. 启动服务时设置 `LLM_USE_LOCAL_ROUTER=1`。
4. 用该模型聊天，检查提示词是否正确应用了 `prompt_order`、`forbid_overrides`、`assistant_prefill`。
5. 检查回复是否按预设正则完成了发送侧和显示侧处理。
