<script setup lang="ts">
import { cloneDeep } from 'lodash-es'
import { getConfig, updateConfig, getCommonModelList, uploadFile, sendAlertTestRequest } from '@/api'

definePageMeta({ layout: 'app' })
defineOptions({ name: 'SystemConfig' })

const toast = useToast()

/* ================= 状态 ================= */
interface IPItem {
  addr: string
  remarks: string
}
interface HelpItem {
  id: number
  title: string
  content: string
}
interface ConfigForm {
  open?: any
  content?: any
  remarks?: string
  key?: string
  secret?: string
  url?: string
  ip?: IPItem[]
  desc?: any | HelpItem[]
  [prop: string]: any
}
interface SmsRow {
  id: number
  username: string
  password: string
}

const state = reactive({
  currentForm: {} as ConfigForm,
  configs: {} as Record<string, ConfigForm>,
  activeConfigKey: 'SMS'
})

/* ================= 左侧菜单 ================= */
const configGroups = reactive([
  {
    label: '基础能力',
    items: [
      { key: 'SMS', label: '短信服务', icon: 'lucide:message-square' },
      { key: 'GOOGLE_AUTH', label: 'Google 认证', icon: 'lucide:shield-check' },
      { key: 'DISCORD_AUTH', label: 'Discord 认证', icon: 'lucide:message-circle' },
      { key: 'TELEGRAM_AUTH', label: 'Telegram 认证', icon: 'lucide:send' }
    ]
  },
  {
    label: '安全策略',
    items: [
      { key: 'IP_S', label: 'IP 白名单(后台)', icon: 'lucide:server' },
      { key: 'IP_SS', label: 'IP 白名单(前台)', icon: 'lucide:monitor' }
    ]
  },
  {
    label: '存储与资源',
    items: [
      { key: 'MINIO', label: '对象存储', icon: 'lucide:database' }
    ]
  },
  {
    label: '文档与协议',
    items: [
      { key: 'HELP', label: '帮助中心', icon: 'lucide:circle-help' },
      { key: 'COMMUNITY_LINKS', label: '社区链接', icon: 'lucide:link-2' },
      { key: 'PRIVACY', label: '隐私政策', icon: 'lucide:eye-off' },
      { key: 'PROVISION', label: '服务条款', icon: 'lucide:scroll-text' }
    ]
  },
  {
    label: '业务配置',
    items: [
      { key: 'PAY', label: '支付配置', icon: 'lucide:credit-card' },
      { key: 'INVITE', label: '邀请配置', icon: 'lucide:user-plus' },
      { key: 'OS', label: '系统优化', icon: 'lucide:cpu' },
      { key: 'KNOT', label: '聊天总结', icon: 'lucide:message-circle' },
      { key: 'DOCTOR_CONFIG', label: '创作管理', icon: 'lucide:pen-tool' },
      { key: 'SCENE_IMAGE_CONFIG', label: 'Civitai 生图配置', icon: 'lucide:image' },
      { key: 'RIGHT_NAV', label: '右侧导航标记', icon: 'lucide:navigation' },
      { key: 'PRO_DOMAIN', label: '推广域名', icon: 'lucide:link' }
    ]
  },
  {
    label: '运营与风控',
    items: [
      { key: 'SITE_CONFIG', label: 'H5 站点配置', icon: 'lucide:globe' },
      { key: 'LINGDAN_EXCHANGE_BONUS', label: '灵丹换妖力活动', icon: 'lucide:gift' },
      { key: 'AUTHOR_COMMISSION', label: '作者分成', icon: 'lucide:percent' },
      { key: 'CHAT_CONTEXT', label: '聊天上下文', icon: 'lucide:messages-square' },
      { key: 'MEMORY_CONFIG', label: '角色长期记忆', icon: 'lucide:book-heart' },
      { key: 'DEVICE_LOGIN', label: '设备登录', icon: 'lucide:smartphone' },
      { key: 'RISK_CONFIG', label: '关联账号判断', icon: 'lucide:shield-alert' },
      { key: 'IDEMPOTENCY', label: '防重复提交', icon: 'lucide:copy-check' },
      { key: 'ALERT_TG', label: '错误告警', icon: 'lucide:siren' },
      { key: 'OPS_REPORT', label: '运营日报', icon: 'lucide:newspaper' },
      { key: 'SFW_DOMAINS', label: '推广域名', icon: 'lucide:shield-check' }
    ]
  }
])

/* ================= 运营与风控：按字段定义编辑，保存时只写这些字段（保留库里其他字段） ================= */
type AdvField = {
  k: string
  label: string
  type: 'switch01' | 'switch02' | 'number' | 'text' | 'password' | 'select'
  hint?: string
  min?: number
  max?: number
  step?: number
  def?: any // 库里没有该字段时显示的值（与后端默认一致）
  options?: { label: string, value: string }[]
}
const advancedSchemas: Record<string, { desc: string[], fields: AdvField[] }> = {
  SITE_CONFIG: {
    desc: [
      'H5 通过 GET /x/common-site-config 读取，所有值对访客公开，不要填任何密钥（bot token 等）。',
      '保存时后端逐项校验，填错会提示“以下字段格式不正确：…”。开关未填写时按各自默认处理。'
    ],
    fields: [
      { k: 'lingdan_withdraw_enabled', label: '灵丹提取（兑换 USDT）入口', type: 'switch01', def: 1, hint: '关闭后 H5 入口禁用，后端也拒绝提取（提示“提取暂未开放”）' },
      { k: 'lingdan_exchange_enabled', label: '灵丹换妖力入口', type: 'switch01', def: 1, hint: '关闭后 H5 隐藏“換妖力”按钮，后端也拒绝兑换（提示“兑换暂未开放”）' },
      { k: 'telegram_login_enabled', label: 'Telegram 登录', type: 'switch01', def: 0 },
      { k: 'telegram_bind_enabled', label: 'Telegram 绑定', type: 'switch01', def: 0 },
      { k: 'message_estimate_enabled', label: '聊天消耗预估', type: 'switch01', def: 0 },
      { k: 'attribution_login_params_enabled', label: '登录携带渠道参数', type: 'switch01', def: 0 },
      { k: 'telegram_bot_id', label: 'Telegram 机器人 ID', type: 'text', hint: '纯数字（不是 token）。多个域名时在「Telegram 认证」的网页登录机器人里按域名配置，这里是没有配置的域名的默认值' },
      { k: 'telegram_bot_name', label: 'Telegram 机器人用户名', type: 'text', hint: '字母数字下划线，可带 @' },
      { k: 'google_login_enabled', label: 'Google 登录', type: 'switch01', def: 1 },
      { k: 'google_client_id', label: 'Google OAuth Client ID', type: 'text', hint: 'Google OAuth 公开 client id' },
      { k: 'discord_login_enabled', label: 'Discord 登录', type: 'switch01', def: 1 },
      { k: 'discord_client_id', label: 'Discord OAuth Client ID', type: 'text', hint: 'Discord OAuth 公开 client id' },
      { k: 'support_provider', label: '在线客服供应商', type: 'text', def: 'papercups', hint: '例如 papercups' },
      { k: 'papercups_account_id', label: 'Papercups Account ID', type: 'text', def: 'd7de9b79-52aa-4d45-a61e-13ce1457e78a' },
      { k: 'papercups_inbox_id', label: 'Papercups Inbox ID', type: 'text', def: 'f0656961-8154-43b3-addb-a7441e367c04' },
      { k: 'papercups_base_url', label: 'Papercups Base URL', type: 'text', def: 'https://pc.clawpapa.win' },
      { k: 'papercups_chat_url', label: 'Papercups Chat URL', type: 'text', def: 'https://pc.clawpapa.win/chat/index.html' },
      { k: 'posthog_key', label: 'PostHog Key', type: 'text', hint: 'phc_ 开头的公开 key' },
      { k: 'posthog_host', label: 'PostHog Host', type: 'text', hint: 'https:// 地址' },
      { k: 'sentry_dsn', label: 'Sentry DSN', type: 'text' },
      { k: 'sentry_environment', label: 'Sentry 环境名', type: 'text', def: 'production' },
      { k: 'sentry_sample_rate', label: 'Sentry 采样率', type: 'number', min: 0, max: 1, step: 0.1, def: 1, hint: '0–1' },
      { k: 'web_vitals_sample_rate', label: 'Web Vitals 采样率', type: 'number', min: 0, max: 1, step: 0.1, def: 1, hint: '0–1' },
      { k: 'card_scene_generate_enabled', label: '建卡出图总开关', type: 'switch01', def: 0, hint: '关闭时作者侧 LoRA 选择、场景清单、出图按钮全部隐藏' },
      { k: 'lora_picker_enabled', label: 'LoRA 选择器', type: 'switch01', def: 0, hint: '建卡页「绑定 LoRA」入口，依赖建卡出图总开关' },
      { k: 'scene_auto_bg_enabled', label: '背景随剧情切换', type: 'switch01', def: 0, hint: '关闭时所有会话不再自动切换背景' },
      { k: 'scene_image_publish_enabled', label: '场景插图公开入口', type: 'switch01', def: 0, hint: '关闭时用户不显示「公开」按钮' }
    ]
  },
  SCENE_IMAGE_CONFIG: {
    desc: [
      '生图后端配置，只影响服务端生成逻辑，不会下发给 H5 用户。',
      '只改需要调整的字段，其他字段会保留原值；修改 Civitai 参数前请先确认已测试。'
    ],
    fields: [
      { k: 'scene_image_price', label: '场景插图价格', type: 'number', min: 0, step: 1, def: 600, hint: '1/100 妖力，600 = 6 妖力' },
      { k: 'card_regen_price', label: '建卡出图重抽价格', type: 'number', min: 0, step: 1, def: 300, hint: '1/100 妖力，300 = 3 妖力' },
      { k: 'card_first_batch_free_daily', label: '首批出图每日免费次数', type: 'number', min: 0, step: 1, def: 2 },
      { k: 'scene_image_vip_free_daily.0', label: '普通用户每日免费次数', type: 'number', min: 0, step: 1, def: 0 },
      { k: 'scene_image_vip_free_daily.1', label: 'VIP1 每日免费次数', type: 'number', min: 0, step: 1, def: 2 },
      { k: 'scene_image_vip_free_daily.2', label: 'VIP2 每日免费次数', type: 'number', min: 0, step: 1, def: 5 },
      { k: 'scene_image_vip_free_daily.3', label: 'VIP3 每日免费次数', type: 'number', min: 0, step: 1, def: 15 },
      { k: 'publish_reward_user', label: '公开者奖励', type: 'number', min: 0, step: 1, def: 0, hint: '1/100 妖力，0 = 不发' },
      { k: 'publish_reward_author', label: '作者奖励', type: 'number', min: 0, step: 1, def: 0, hint: '1/100 妖力，0 = 不发' },
      { k: 'ip_card_policy', label: 'IP 角色卡政策', type: 'select', def: 'restrict', options: [
        { label: 'restrict（默认，不发作者分成）', value: 'restrict' },
        { label: 'forbid（隐藏 IP LoRA，禁止出图）', value: 'forbid' },
        { label: 'allow（完全放开）', value: 'allow' }
      ] },
      { k: 'image_content_level', label: '内容级别', type: 'select', def: 'conservative', options: [
        { label: 'conservative（默认，拒绝露骨内容）', value: 'conservative' },
        { label: 'explicit（允许成人卡露骨内容）', value: 'explicit' }
      ] },
      { k: 'scene_switch_confirm_count', label: '场景确认次数', type: 'number', min: 1, max: 5, step: 1, def: 2, hint: '连续几条回复判断到同一场景才切换' },
      { k: 'scene_switch_min_dwell_turns', label: '切换后最少停留轮数', type: 'number', min: 3, max: 10, step: 1, def: 5 },
      { k: 'scene_wrong_auto_disable_rate', label: '「画面不对」自动关闭阈值', type: 'number', min: 0.01, max: 0.2, step: 0.01, def: 0.03, hint: '近 7 天点击率超过该比例自动关闭该卡背景切换' },
      { k: 'scene_auto_bg_allow_no_lora', label: '无角色 LoRA 也允许背景切换', type: 'switch01', def: 0 },
      { k: 'scene_image_reuse_enabled', label: '复用已有匹配图片', type: 'switch01', def: 0, hint: '相同场景 / 时段 / 表情直接返回，不重新生图' },
      { k: 'civitai_checkpoint_air', label: '底模 AIR', type: 'text', def: 'urn:air:sdxl:checkpoint:civitai:827184@2883731', hint: '已验证值，不要随意改' },
      { k: 'civitai_image_width', label: '生成宽度', type: 'number', min: 64, step: 8, def: 832 },
      { k: 'civitai_image_height', label: '生成高度', type: 'number', min: 64, step: 8, def: 1216 },
      { k: 'civitai_steps', label: '采样步数', type: 'number', min: 1, step: 1, def: 25 },
      { k: 'civitai_cfg_scale', label: '提示词引导强度', type: 'number', min: 0, step: 0.5, def: 6 },
      { k: 'lora_sync_limit', label: 'LoRA 同步上限', type: 'number', min: 0, step: 1, def: 2000 },
      { k: 'lora_sync_base_models', label: 'LoRA 同步底模', type: 'text', def: '["Illustrious","SDXL 1.0"]', hint: 'JSON 数组或逗号分隔字符串' }
    ]
  },
  LINGDAN_EXCHANGE_BONUS: {
    desc: [
      '用户用灵丹换妖力时（1 灵丹 = 10 妖力，比例不变），按换得的妖力额外加赠萝卜。',
      '加赠的萝卜 30 天后过期，只能站内消费，不能提现 / 转让。H5 从站点配置读取当前加赠比例显示活动文案。'
    ],
    fields: [
      { k: 'open', label: '开启活动', type: 'switch01', def: 0 },
      { k: 'rate', label: '加赠比例（%）', type: 'number', min: 0, max: 50, step: 1, def: 5, hint: '0–50。如 5 表示换 100 妖力加赠 5 萝卜' },
      { k: 'daily_cap', label: '每人每天上限（萝卜）', type: 'number', min: 0, step: 1, def: 0, hint: '整数，0 = 不限' }
    ]
  },
  AUTHOR_COMMISSION: {
    desc: [
      '用户在角色卡里聊天消费时，按比例给作者发灵丹（灵丹 = 消费 × 0.1 × 比例%）。',
      'H5 创作收益页从站点配置读取这两个比例显示分成标签；关闭时不显示。'
    ],
    fields: [
      { k: 'open', label: '开启作者分成', type: 'switch02', def: 0 },
      { k: 'rate', label: '妖力消费分成比例（%）', type: 'number', min: 0, max: 100, step: 0.5, def: 6 },
      { k: 'radish_rate', label: '萝卜消费分成比例（%）', type: 'number', min: 0, max: 100, step: 0.5, def: 4 }
    ]
  },
  CHAT_CONTEXT: {
    desc: ['聊天时发给模型的上下文长度与回复长度上限（token）。超出范围的值不生效，按默认处理。'],
    fields: [
      { k: 'max_context', label: '输入上限（token）', type: 'number', min: 1024, max: 1048576, step: 1024, def: 8192, hint: '1024–1048576，默认 8192' },
      { k: 'max_tokens', label: '回复上限（token）', type: 'number', min: 100, max: 65536, step: 100, def: 5000, hint: '100–65536，默认 5000' }
    ]
  },
  DEVICE_LOGIN: {
    desc: [
      '访客设备登录。强制校验设备密钥要等新版 H5 上线、老访客补发密钥后再开（约上线 2 周后），开之前请通知前端。'
    ],
    fields: [
      { k: 'enforce_secret', label: '强制校验设备密钥', type: 'switch01', def: 0 },
      { k: 'ip_login_per_min', label: '同 IP 每分钟登录次数上限', type: 'number', min: 1, step: 1, def: 20 },
      { k: 'ip_register_per_hour', label: '同 IP 每小时注册次数上限', type: 'number', min: 1, step: 1, def: 10 }
    ]
  },
  RISK_CONFIG: {
    desc: ['判断“关联账号”（疑似同一人多号）时使用的条件。'],
    fields: [
      { k: 'match_ip', label: '同 IP 视为关联', type: 'switch01', def: 1 },
      { k: 'match_device', label: '同设备视为关联', type: 'switch01', def: 1 }
    ]
  },
  SFW_DOMAINS: {
    desc: [
      '这些域名上不提供成人角色卡：首页、搜索、发现、个人作品 / 收藏列表都不返回，打开详情或开始聊天会提示“该角色在本站暂不提供”；H5 不显示成人内容开关与年龄确认。',
      '其他域名照常。账号互通，聊天模型不变。填写域名会包含其子域名（填 tuniang.site 也匹配 www.tuniang.site），多个用逗号分隔。',
      '内容对这些域名的所有访问者都一样，请勿用于只给审核看的“伪装”页面（会被推广平台封禁）。'
    ],
    fields: [
      { k: 'open', label: '启用', type: 'switch01', def: 1 },
      { k: 'domains', label: '推广域名', type: 'text', hint: '例如 tuniang.site, promo.tuniang.online（逗号分隔，不要带 https://）' }
    ]
  },
  ALERT_TG: {
    desc: [
      '支付、接口崩溃、钱包 / 提现、聊天生成、语音 / 图片 / 视频出错时，后端发消息到 Telegram 告警群（同一种错误 5 分钟内只发一条，之后合并成“又出现 N 次”）。',
      '在 BotFather 新建一个专用机器人，拉进告警群，填机器人 token 和群组 chat_id（-100 开头）。保存后点“发送测试告警”确认能收到。',
      '只在正式环境开启；测试环境保持关闭（服务配置 [system] env = "test" 时也不会发）。'
    ],
    fields: [
      { k: 'open', label: '开启错误告警', type: 'switch01', def: 0 },
      { k: 'bot_token', label: '告警机器人 Token', type: 'password', hint: 'BotFather 给的完整 token（数字:字母串），只在服务端使用' },
      { k: 'chat_id', label: '告警群 chat_id', type: 'text', hint: '群组 id，通常以 -100 开头' }
    ]
  },
  OPS_REPORT: {
    desc: [
      '每天定时把前一天的运营数据（活跃、留存、首充、付费、模型等）整理成 Telegram 日报发送到指定群。',
      '先关闭错误告警以外的空配置，确认 chat_id 正确后再开启。'
    ],
    fields: [
      { k: 'enabled', label: '开启运营日报', type: 'switch01', def: 0 },
      { k: 'chat_id', label: '日报群 chat_id', type: 'text', hint: '群组 id，通常以 -100 开头' },
      { k: 'thread_id', label: '话题 thread_id', type: 'number', min: 0, step: 1, def: 0, hint: '0 表示普通消息，不指定话题' },
      { k: 'hour', label: '发送时间（小时）', type: 'number', min: 0, max: 23, step: 1, def: 9, hint: '0–23，默认 9 点' }
    ]
  },
  MEMORY_CONFIG: {
    desc: [
      '角色在每段对话里自动整理要点（用户喜好、重要事件、约定），之后每次回复都会带上。按对话保存：同一张卡开新对话从头开始，删除对话时一起删除。',
      '用户可在 H5 会话「⋯」›「角色記憶」查看、新增、编辑、删除；用户写过或改过的条目 AI 不会改动。',
      '整理由 AI Core /internal/memory/extract 完成（每次调用一次小模型，不向用户扣费）；需先部署支持该接口的 dev-llm。'
    ],
    fields: [
      { k: 'open', label: '开启长期记忆', type: 'switch01', def: 1, hint: '关闭后不再整理，也不再带入回复；已有记忆保留' },
      { k: 'every_turns', label: '每几轮整理一次', type: 'number', min: 2, max: 50, step: 1, def: 6, hint: '默认 6（用户发一句、角色回一句算一轮）' },
      { k: 'free_limit', label: '免费用户每段对话上限（条）', type: 'number', min: 0, max: 500, step: 1, def: 30, hint: '默认 30；0 为免费用户不使用长期记忆' },
      { k: 'vip_limit', label: 'VIP 每段对话上限（条）', type: 'number', min: 0, max: 500, step: 1, def: 100, hint: '默认 100' },
      { k: 'model', label: '整理用的模型', type: 'text', def: '', hint: '留空用 AI Core 默认（gemma）；可填路由里的模型名' }
    ]
  },
  IDEMPOTENCY: {
    desc: ['前端带 X-Request-Id 的写请求，在保留时间内重复提交会直接返回第一次的结果，不会重复执行。'],
    fields: [
      { k: 'payment_ttl', label: '下单保留时间（秒）', type: 'number', min: 60, step: 60, def: 86400, hint: '默认 86400（24 小时）' },
      { k: 'default_ttl', label: '其他接口保留时间（秒）', type: 'number', min: 60, step: 60, def: 600, hint: '默认 600（10 分钟）' }
    ]
  }
}
const isAdvancedKey = (key: string) => key in advancedSchemas

function getNested(obj: Record<string, any>, key: string) {
  return key.split('.').reduce((acc: any, part: string) => (acc == null ? undefined : acc[part]), obj)
}

function setNested(obj: Record<string, any>, key: string, value: any) {
  const parts = key.split('.')
  let current = obj
  for (let i = 0; i < parts.length - 1; i++) {
    const part = parts[i]!
    if (current[part] == null || typeof current[part] !== 'object') {
      current[part] = {}
    }
    current = current[part]
  }
  current[parts[parts.length - 1]!] = value
}

/* 错误告警：发送测试消息（按已保存的配置） */
const alertTesting = ref(false)
const sendAlertTest = async () => {
  alertTesting.value = true
  try {
    const { error } = await sendAlertTestRequest()
    if (!error) toast.add({ title: '已发送，请到告警群查看', color: 'success' })
  } finally {
    alertTesting.value = false
  }
}

const adv = reactive({
  raw: {} as Record<string, any>, // 库里原有内容（保存时保留不认识的字段）
  form: {} as Record<string, any>,
  missing: false
})

const fetchAdvanced = async (key: string) => {
  adv.raw = {}
  adv.form = {}
  adv.missing = false
  state.currentForm = { remarks: '' }
  const { data, error } = await getConfig({ key })
  if (error || !data) {
    adv.missing = true
    return
  }
  const raw = cloneDeep(data)
  const remarks = raw.remarks || ''
  delete raw.id
  delete raw.remarks
  adv.raw = raw
  const form: Record<string, any> = {}
  for (const f of advancedSchemas[key]!.fields) {
    const v = getNested(raw, f.k)
    const has = v !== undefined && v !== null && v !== ''
    if (f.type === 'switch01') form[f.k] = has ? (v === true || Number(v) === 1) : Number(f.def) === 1
    else if (f.type === 'switch02') form[f.k] = has ? Number(v) === 2 : Number(f.def) === 2
    else if (f.type === 'number') form[f.k] = has ? Number(v) : f.def
    else if (f.type === 'select') form[f.k] = has ? String(v) : (f.def ?? f.options?.[0]?.value ?? '')
    else form[f.k] = has ? String(v) : (f.def ?? '')
  }
  adv.form = form
  state.currentForm = { remarks }
}

const saveAdvanced = async () => {
  const key = state.activeConfigKey
  const out: Record<string, any> = { ...adv.raw }
  for (const f of advancedSchemas[key]!.fields) {
    const v = adv.form[f.k]
    if (f.type === 'switch01') setNested(out, f.k, v ? 1 : 0)
    else if (f.type === 'switch02') setNested(out, f.k, v ? 2 : 0)
    else if (f.type === 'number') {
      const n = Number(v)
      if (v === '' || v === null || v === undefined || !Number.isFinite(n)) {
        toast.add({ title: `请填写${f.label}`, color: 'error' })
        return
      }
      if ((f.min !== undefined && n < f.min) || (f.max !== undefined && n > f.max)) {
        toast.add({ title: `${f.label}须在 ${f.min ?? '-∞'}–${f.max ?? '∞'} 之间`, color: 'error' })
        return
      }
      setNested(out, f.k, n)
    } else setNested(out, f.k, String(v ?? '').trim())
  }
  saving.value = true
  try {
    const { error } = await updateConfig({ key, content: JSON.stringify(out), remarks: state.currentForm.remarks || '' })
    if (!error) {
      adv.raw = out
      toast.add({ title: '操作成功', color: 'success' })
    }
  } finally {
    saving.value = false
  }
}

const communityGroups = [
  { key: 'tg_group', label: 'Telegram 群组' },
  { key: 'x', label: 'X' },
  { key: 'discord', label: 'Discord' }
] as const

function normalizeCommunityLinks(raw: any): Record<string, any> {
  let parsed = raw
  if (typeof raw === 'string') {
    try {
      parsed = JSON.parse(raw)
    } catch {
      parsed = {}
    }
  }

  if (parsed && typeof parsed === 'object' && !Array.isArray(parsed) && parsed.content !== undefined) {
    parsed = typeof parsed.content === 'string'
      ? (() => {
          try {
            return JSON.parse(parsed.content)
          } catch {
            return {}
          }
        })()
      : parsed.content
  }

  const source = parsed && typeof parsed === 'object' && !Array.isArray(parsed)
    ? parsed
    : {}
  const result: Record<string, any> = {}

  for (const group of communityGroups) {
    const rawGroup = source[group.key]
    const groupItem = rawGroup && typeof rawGroup === 'object' && !Array.isArray(rawGroup)
      ? { ...rawGroup }
      : Array.isArray(rawGroup) && rawGroup.length > 0
        ? { ...rawGroup[0] }
        : {}

    result[group.key] = {
      link: groupItem.link || '',
      img: groupItem.img || '',
      remark: groupItem.remark || ''
    }
  }

  return result
}

/* ================= 获取配置 ================= */
const fetchConfig = async (key: string) => {
  try {
    const { data, error } = await getConfig({ key })
    if (!error) {
      const useNumericOpen = ['KNOT', 'DOCTOR_CONFIG'].includes(key)

      // 处理推广域名的特殊逻辑
      let content = data.content
      if (key === 'PRO_DOMAIN') {
        if (typeof data.content === 'string') {
          // 如果是逗号分隔的字符串，直接split
          content = data.content.split(',').filter((url: string) => url.trim())
        } else if (data.content && typeof data.content === 'object' && !Array.isArray(data.content)) {
          // 如果是对象且有content属性
          if (typeof data.content.content === 'string') {
            content = data.content.content.split(',').filter((url: string) => url.trim())
          } else {
            content = []
          }
        } else if (Array.isArray(data.content)) {
          // 如果已经是数组，直接使用
          content = data.content
        } else {
          content = []
        }
      } else if (key === 'COMMUNITY_LINKS') {
        content = normalizeCommunityLinks(data)
      } else {
        content = data.content
          ? typeof data.content === 'string' || Array.isArray(data.content)
            ? data.content
            : { ...data.content }
          : ''
      }

      const form: ConfigForm = {
        ...cloneDeep(data),
        open: useNumericOpen ? Number(data.open) : Boolean(data.open),
        ip: Array.isArray(data.ip) ? data.ip : [],
        desc: data.desc
          ? typeof data.desc === 'string' || Array.isArray(data.desc)
            ? data.desc
            : { ...data.desc }
          : '',
        content,
        right_nav: Array.isArray(data.right_nav) ? data.right_nav : [],
        key: data.key || '',
        secret: data.secret || '',
        url: data.url || ''
      }
      state.configs[key] = form
      state.currentForm = form
    }
  } catch (err) {
    console.error(err)
    toast.add({ title: '获取配置失败', color: 'error' })
  }
}

/* ================= 保存配置 ================= */
const saving = ref(false)
const saveConfig = async () => {
  if (isAdvancedKey(state.activeConfigKey)) return saveAdvanced()
  try {
    saving.value = true

    // 处理推广域名的特殊逻辑
    let contentForSave = state.currentForm.content
    if (state.activeConfigKey === 'PRO_DOMAIN' && Array.isArray(state.currentForm.content)) {
      const validDomains = state.currentForm.content.filter((url: string) => url.trim())
      contentForSave = validDomains.join(',')
    }

    const formCopy: ConfigForm = {
      ...state.currentForm,
      open: typeof state.currentForm.open === 'boolean' ? (state.currentForm.open ? 2 : 0) : state.currentForm.open,
      content: contentForSave,
      ip: Array.isArray(state.currentForm.ip) ? state.currentForm.ip : [],
      desc: state.currentForm.desc
    }
    const payload = {
      key: state.activeConfigKey,
      content: JSON.stringify(formCopy),
      remarks: formCopy.remarks || ''
    }
    const { error } = await updateConfig(payload)
    if (!error) {
      toast.add({ title: '操作成功', color: 'success' })
      // 保存成功后，保持原始表单数据（数组格式）
      const cacheForm = cloneDeep(state.currentForm)
      state.configs[state.activeConfigKey] = cacheForm
    } else {
      toast.add({ title: '保存失败', color: 'error' })
    }
  } catch (err) {
    console.error(err)
    toast.add({ title: '请求出错', color: 'error' })
  } finally {
    saving.value = false
  }
}

/* ================= 切换配置 ================= */
const selectConfig = async (key: string) => {
  state.activeConfigKey = key
  if (isAdvancedKey(key)) {
    await fetchAdvanced(key)
    return
  }
  if (!state.configs[key]) {
    await fetchConfig(key)
  } else {
    const data = state.configs[key]
    const useNumericOpen = ['KNOT', 'DOCTOR_CONFIG'].includes(key)

    // 处理推广域名的特殊逻辑
    let content
    if (key === 'PRO_DOMAIN' && typeof data.content === 'string') {
      content = data.content.split(',').filter((url: string) => url.trim())
    } else if (key === 'COMMUNITY_LINKS') {
      content = normalizeCommunityLinks(data.content)
    } else {
      content = data.content
        ? typeof data.content === 'string' || Array.isArray(data.content)
          ? data.content
          : { ...data.content }
        : ''
    }

    state.currentForm = {
      ...cloneDeep(data),
      open: useNumericOpen ? Number(data.open) : Boolean(data.open),
      remarks: data.remarks || '',
      ip: Array.isArray(data.ip) ? data.ip : [],
      desc: data.desc
        ? typeof data.desc === 'string' || Array.isArray(data.desc)
          ? data.desc
          : { ...data.desc }
        : '',
      content
    }
  }
}

/* ================= SMS 列表操作 ================= */
const confirmAddSMS = () => {
  state.currentForm.content.push({
    id: Date.now(),
    username: '',
    password: ''
  })
}

const delSMSItem = (id: number) => {
  const content = state.currentForm.content as SmsRow[]
  state.currentForm.content = content.filter(i => i.id !== id)
}

/* ================= IP / 帮助中心操作 ================= */
const addIP = (): void => {
  if (!state.currentForm.ip) state.currentForm.ip = []
  state.currentForm.ip.push({ addr: '', remarks: '' })
}
const delIP = (index: number) => state.currentForm.ip?.splice(index, 1)

/* Telegram 网页登录：一个域名一个机器人（TELEGRAM_AUTH.web_bots） */
const addWebBot = (): void => {
  if (!Array.isArray(state.currentForm.web_bots)) state.currentForm.web_bots = []
  state.currentForm.web_bots.push({ domain: '', key: '', name: '' })
}
const delWebBot = (index: number) => state.currentForm.web_bots?.splice(index, 1)

const addHelpItem = (): void => {
  if (!state.currentForm.desc) state.currentForm.desc = []
  state.currentForm.desc.push({ id: Date.now(), title: '', content: '' })
}
const delHelpItem = (id: number) => {
  state.currentForm.desc = state.currentForm.desc?.filter((i: HelpItem) => i.id !== id)
}

/* ================= 推广域名操作 ================= */
const addDomain = (): void => {
  if (!Array.isArray(state.currentForm.content)) {
    state.currentForm.content = []
  }
  state.currentForm.content.push('')
}

const removeDomain = (index: number): void => {
  if (Array.isArray(state.currentForm.content)) {
    state.currentForm.content.splice(index, 1)
  }
}

/* ================= 社区链接操作 ================= */
const communityUploading = ref(false)

const isCommunityLinksReady = computed(() => {
  const content = state.currentForm.content
  return Boolean(content && typeof content === 'object' && !Array.isArray(content))
})

const uploadCommunityImage = async (groupKey: string, row: any, event: Event) => {
  const file = (event.target as HTMLInputElement).files?.[0]
  if (!file) return

  communityUploading.value = true
  try {
    const formData = new FormData()
    formData.append('image', file)
    const { data } = await uploadFile(formData)
    if (data?.uri) {
      row.img = data.uri
      toast.add({ title: '图片上传成功', color: 'success' })
    }
  } catch (err: any) {
    toast.add({ title: err.message || '图片上传失败', color: 'error' })
  } finally {
    communityUploading.value = false
    ;(event.target as HTMLInputElement).value = ''
  }
}

/* ================= 模型列表 ================= */
const modelOptions = ref<{ label: string, value: number }[]>([])
const modelOptionsTy1 = ref<{ label: string, value: number }[]>([])
const fetchModelList = async () => {
  const [res0, res1] = await Promise.all([getCommonModelList({ ty: 0 }), getCommonModelList({ ty: 1 })])
  if (res0.data?.list) modelOptions.value = res0.data.list.map((m: any) => ({ label: m.name, value: m.id }))
  if (res1.data?.list) modelOptionsTy1.value = res1.data.list.map((m: any) => ({ label: m.name, value: m.id }))
}

/* ================= 当前菜单项标签 ================= */
const activeLabel = computed(() => {
  for (const group of configGroups) {
    const item = group.items.find(i => i.key === state.activeConfigKey)
    if (item) return item.label
  }
  return state.activeConfigKey
})

/* ================= 初始化 ================= */
const init = async () => {
  await fetchModelList()
  await selectConfig(state.activeConfigKey)
}

onActivated(() => init())
</script>

<template>
  <ConfigLayout>
    <div class="flex gap-6 p-6">
      <!-- 左侧导航 -->
      <nav class="w-56 shrink-0 space-y-1">
        <template v-for="group in configGroups" :key="group.label">
          <p class="px-3 pt-4 pb-1 text-xs font-semibold text-(--ui-text-dimmed) uppercase tracking-wider">
            {{ group.label }}
          </p>
          <button
            v-for="item in group.items"
            :key="item.key"
            class="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors cursor-pointer"
            :class="state.activeConfigKey === item.key
              ? 'bg-(--ui-bg-elevated) text-(--ui-text-highlighted) font-medium shadow-sm'
              : 'text-(--ui-text-muted) hover:text-(--ui-text) hover:bg-(--ui-bg-elevated)/50'"
            @click="selectConfig(item.key)"
          >
            <UIcon :name="item.icon" class="size-4 shrink-0" />
            <span>{{ item.label }}</span>
          </button>
        </template>
      </nav>

      <!-- 右侧内容 -->
      <div class="flex-1 min-w-0">
        <!-- 卡片头部：标题 + 开关 -->
        <div class="mb-4 flex items-center justify-between">
          <div>
            <h2 class="text-lg font-semibold text-(--ui-text-highlighted)">
              {{ activeLabel }}
            </h2>
            <p v-if="state.currentForm.remarks" class="mt-0.5 text-sm text-(--ui-text-muted)">
              {{ state.currentForm.remarks }}
            </p>
          </div>
          <USwitch
            v-if="state.currentForm.open !== undefined && !['DOCTOR_CONFIG', 'KNOT'].includes(state.activeConfigKey)"
            v-model="state.currentForm.open"
          />
        </div>

        <USeparator class="mb-6" />

        <!-- SMS -->
        <div v-if="state.activeConfigKey === 'SMS'" class="space-y-4">
          <!-- 说明卡片 -->
          <div class="p-4 rounded-lg bg-(--ui-bg-elevated) border border-(--ui-border)">
            <div class="flex items-start gap-3">
              <UIcon name="i-lucide-info" class="w-5 h-5 text-(--ui-primary) shrink-0 mt-0.5" />
              <div class="text-sm text-(--ui-text-muted)">
                <p class="font-medium text-(--ui-text-highlighted) mb-1">
                  短信服务配置说明
                </p>
                <p>配置短信服务商账号信息，用于发送验证码、通知等短信。支持配置多个账号实现负载均衡和故障转移。</p>
              </div>
            </div>
          </div>

          <div v-for="row in state.currentForm.content" :key="row.id" class="flex items-center gap-3">
            <UInput v-model="row.username" placeholder="邮箱 / 账号" class="flex-1" />
            <UInput
              v-model="row.password"
              placeholder="密码"
              type="password"
              class="flex-1"
            />
            <UButton
              size="sm"
              color="error"
              variant="soft"
              icon="i-lucide-trash-2"
              @click="delSMSItem(row.id)"
            />
          </div>

          <div class="flex justify-end">
            <UButton
              size="sm"
              color="neutral"
              variant="soft"
              icon="i-lucide-plus"
              label="新增账号"
              @click="confirmAddSMS"
            />
          </div>

          <UFormField label="备注">
            <UInput v-model="state.currentForm.remarks" placeholder="备注" class="w-full" />
          </UFormField>
        </div>

        <!-- GOOGLE_AUTH -->
        <div v-if="state.activeConfigKey === 'GOOGLE_AUTH'" class="space-y-4">
          <UFormField label="Client ID" hint="Google OAuth 2.0 客户端 ID">
            <UInput
              v-model="state.currentForm.content"
              placeholder="例如: xxxxx.apps.googleusercontent.com"
              class="w-full"
            />
          </UFormField>
          <UFormField label="Secret" hint="Google OAuth 2.0 客户端密钥">
            <UInput
              v-model="state.currentForm.secret"
              type="password"
              placeholder="请输入 Secret"
              class="w-full"
            />
          </UFormField>
        </div>

        <!-- TELEGRAM_AUTH -->
        <div v-if="state.activeConfigKey === 'DISCORD_AUTH'" class="space-y-4">
          <UFormField label="Client ID" hint="Discord OAuth 2.0 客户端 ID">
            <UInput
              v-model="state.currentForm.client_id"
              placeholder="请输入 Client ID"
              class="w-full"
            />
          </UFormField>
          <UFormField label="Secret" hint="Discord OAuth 2.0 客户端密钥">
            <UInput
              v-model="state.currentForm.secret"
              type="password"
              placeholder="请输入 Secret"
              class="w-full"
            />
          </UFormField>
        </div>

        <!-- TELEGRAM_AUTH -->
        <div v-if="state.activeConfigKey === 'TELEGRAM_AUTH'" class="space-y-4">
          <div class="grid grid-cols-2 gap-4">
            <UFormField label="机器人密钥 (key)">
              <UInput v-model="state.currentForm.key" placeholder="Bot Token" class="w-full" />
            </UFormField>
            <UFormField label="角色卡分享群密钥 (send_key)">
              <UInput v-model="state.currentForm.send_key" placeholder="Send Key" class="w-full" />
            </UFormField>
            <UFormField label="群组链接 (group_url)">
              <UInput v-model="state.currentForm.group_url" placeholder="https://t.me/..." class="w-full" />
            </UFormField>
            <UFormField label="角色卡群ID (channel_id)">
              <UInput v-model="state.currentForm.channel_id" placeholder="-100xxxxxxxxx" class="w-full" />
            </UFormField>
            <UFormField label="机器人链接 (bot_url)">
              <UInput v-model="state.currentForm.bot_url" placeholder="https://t.me/xxx_bot" class="w-full" />
            </UFormField>
            <UFormField label="小程序链接 (bot_app_url)">
              <UInput v-model="state.currentForm.bot_app_url" placeholder="https://t.me/xxx_bot/app" class="w-full" />
            </UFormField>
            <UFormField label="网站链接 (app_url)" class="col-span-2">
              <UInput v-model="state.currentForm.app_url" placeholder="https://example.com" class="w-full" />
            </UFormField>
          </div>
          <!-- 网页登录机器人：一个域名一个 -->
          <div class="space-y-3 rounded-lg border border-(--ui-border) p-4">
            <div class="text-sm">
              <p class="font-medium text-(--ui-text-highlighted)">
                网页登录机器人（多域名）
              </p>
              <p class="mt-1 text-(--ui-text-muted)">
                Telegram 一个机器人只能在一个域名上网页登录。每个 H5 域名在 BotFather 建一个机器人、用 /setdomain 绑定该域名，再在这里加一行。
                H5 按当前域名选机器人；没有配置的域名用「H5 站点配置」里的 Telegram 机器人 ID。上面的「机器人密钥 (key)」仍用于小程序登录。
              </p>
            </div>
            <div
              v-for="(row, index) in state.currentForm.web_bots"
              :key="index"
              class="flex items-center gap-3"
            >
              <UInput v-model="row.domain" placeholder="域名，如 tuniang.online" class="flex-1" />
              <UInput
                v-model="row.key"
                type="password"
                placeholder="Bot Token（BotFather → API Token）"
                class="flex-[2]"
              />
              <UInput v-model="row.name" placeholder="机器人用户名（可选）" class="flex-1" />
              <UButton
                size="sm"
                color="error"
                variant="soft"
                icon="i-lucide-trash-2"
                @click="delWebBot(index)"
              />
            </div>
            <UButton
              size="sm"
              variant="soft"
              icon="i-lucide-plus"
              @click="addWebBot"
            >
              新增域名机器人
            </UButton>
          </div>
          <UFormField label="备注">
            <UTextarea v-model="state.currentForm.remarks" placeholder="请输入说明内容" :rows="2" class="w-full" />
          </UFormField>
        </div>

        <!-- IP 白名单 (IP_S / IP_SS) -->
        <div v-if="state.activeConfigKey === 'IP_S' || state.activeConfigKey === 'IP_SS'" class="space-y-4">
          <!-- 说明卡片 -->
          <div class="p-4 rounded-lg bg-(--ui-bg-elevated) border border-(--ui-border)">
            <div class="flex items-start gap-3">
              <UIcon name="i-lucide-shield-alert" class="w-5 h-5 text-(--ui-warning) shrink-0 mt-0.5" />
              <div class="text-sm text-(--ui-text-muted)">
                <p class="font-medium text-(--ui-text-highlighted) mb-1">
                  {{ state.activeConfigKey === 'IP_S' ? 'IP 白名单（后台）' : 'IP 白名单（前台）' }}配置说明
                </p>
                <p v-if="state.activeConfigKey === 'IP_S'">
                  限制后台管理系统的访问 IP，只有白名单内的 IP 才能访问管理后台。留空则不限制。
                </p>
                <p v-else>
                  限制前台接口的访问 IP，用于 API 调用限制。留空则不限制。
                </p>
                <p class="mt-2 text-xs text-(--ui-text-dimmed)">
                  支持单个 IP（如 192.168.1.1）或 IP 段（如 192.168.1.0/24）
                </p>
              </div>
            </div>
          </div>

          <div
            v-for="(row, index) in state.currentForm.ip"
            :key="index"
            class="flex items-center gap-3"
          >
            <UInput v-model="row.addr" placeholder="IP 地址，如 192.168.1.1" class="flex-1" />
            <UInput v-model="row.remarks" placeholder="备注，如：办公室" class="flex-1" />
            <UButton
              size="sm"
              color="error"
              variant="soft"
              icon="i-lucide-trash-2"
              @click="delIP(index)"
            />
          </div>
          <UButton
            size="sm"
            color="neutral"
            variant="soft"
            icon="i-lucide-plus"
            label="新增 IP"
            @click="addIP"
          />
        </div>

        <!-- MINIO -->
        <div v-if="state.activeConfigKey === 'MINIO'" class="space-y-4">
          <!-- 说明卡片 -->
          <div class="p-4 rounded-lg bg-(--ui-bg-elevated) border border-(--ui-border)">
            <div class="flex items-start gap-3">
              <UIcon name="i-lucide-info" class="w-5 h-5 text-(--ui-primary) shrink-0 mt-0.5" />
              <div class="text-sm text-(--ui-text-muted) space-y-2">
                <p class="font-medium text-(--ui-text-highlighted)">
                  对象存储配置说明
                </p>
                <p>配置 MinIO 或兼容 S3 协议的对象存储服务，用于存储图片、文件等静态资源。</p>
                <div class="mt-2 p-3 rounded bg-(--ui-bg) text-xs space-y-1">
                  <p class="font-medium text-(--ui-text)">
                    配置说明：
                  </p>
                  <p>• Access Key: 访问密钥 ID，用于身份验证</p>
                  <p>• Secret Key: 访问密钥密码，请妥善保管</p>
                  <p>• 访问域名: 对外访问的 CDN 或存储桶域名</p>
                </div>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <UFormField label="Access Key" hint="访问密钥 ID">
              <UInput v-model="state.currentForm.key" placeholder="请输入 Access Key" class="w-full" />
            </UFormField>
            <UFormField label="Secret Key" hint="访问密钥密码">
              <UInput
                v-model="state.currentForm.secret"
                placeholder="请输入 Secret Key"
                type="password"
                class="w-full"
              />
            </UFormField>
          </div>
          <UFormField label="访问域名" hint="对外访问的域名地址">
            <UInput v-model="state.currentForm.url" placeholder="例如 https://cdn.example.com" class="w-full" />
          </UFormField>
          <UFormField label="说明">
            <UInput v-model="state.currentForm.remarks" placeholder="说明信息" class="w-full" />
          </UFormField>
        </div>

        <!-- 帮助中心 -->
        <div v-if="state.activeConfigKey === 'HELP'" class="space-y-4">
          <!-- 说明卡片 -->
          <div class="p-4 rounded-lg bg-(--ui-bg-elevated) border border-(--ui-border)">
            <div class="flex items-start gap-3">
              <UIcon name="i-lucide-info" class="w-5 h-5 text-(--ui-primary) shrink-0 mt-0.5" />
              <div class="text-sm text-(--ui-text-muted)">
                <p class="font-medium text-(--ui-text-highlighted) mb-1">帮助中心说明</p>
                <p>配置帮助中心的常见问题列表和客服联系方式，用户可在 App 内查看。</p>
              </div>
            </div>
          </div>

          <!-- 客服配置 -->
          <div class="p-4 rounded-lg border border-(--ui-border) space-y-4">
            <p class="font-medium text-(--ui-text-highlighted)">客服配置</p>
            <div class="grid grid-cols-2 gap-4">
              <UFormField label="客服链接 1" hint="如 Telegram 链接">
                <UInput v-model="state.currentForm.kefu" placeholder="https://t.me/xxx" class="w-full" />
              </UFormField>
              <UFormField label="客服链接 2" hint="备用客服链接">
                <UInput v-model="state.currentForm.kefu2" placeholder="https://t.me/xxx" class="w-full" />
              </UFormField>
            </div>
            <UFormField label="网页客服链接" hint="Tawk.to 等在线客服链接">
              <UInput v-model="state.currentForm.kefu_web" placeholder="https://tawk.to/chat/xxx" class="w-full" />
            </UFormField>
            <UFormField label="网页客服嵌入代码" hint="Tawk.to 等在线客服的嵌入脚本代码">
              <UTextarea
                v-model="state.currentForm.kefu_web_script"
                :rows="6"
                placeholder="粘贴客服脚本代码，如 Tawk.to 的嵌入代码"
                class="w-full font-mono text-xs"
              />
            </UFormField>
          </div>

          <!-- 常见问题列表 -->
          <div class="space-y-3">
            <p class="font-medium text-(--ui-text-highlighted)">常见问题列表</p>
            <div
              v-for="row in state.currentForm.desc"
              :key="row.id"
              class="flex items-start gap-3"
            >
              <UInput v-model="row.title" placeholder="标题" class="w-48 shrink-0" />
              <UTextarea v-model="row.content" :rows="2" placeholder="内容" class="flex-1" />
              <UButton size="sm" color="error" variant="soft" icon="i-lucide-trash-2" class="mt-1" @click="delHelpItem(row.id)" />
            </div>
            <UButton size="sm" color="neutral" variant="soft" icon="i-lucide-plus" label="新增条目" @click="addHelpItem" />
          </div>

          <UFormField label="备注">
            <UInput v-model="state.currentForm.remarks" placeholder="备注" class="w-full" />
          </UFormField>
        </div>

        <!-- 社区链接 -->
        <div v-if="state.activeConfigKey === 'COMMUNITY_LINKS' && isCommunityLinksReady" class="space-y-5">
          <div class="p-4 rounded-lg bg-(--ui-bg-elevated) border border-(--ui-border)">
            <div class="flex items-start gap-3">
              <UIcon name="i-lucide-link-2" class="w-5 h-5 text-(--ui-primary) shrink-0 mt-0.5" />
              <div class="text-sm text-(--ui-text-muted)">
                <p class="font-medium text-(--ui-text-highlighted) mb-1">社区链接配置说明</p>
                <p>配置 Telegram、X、Discord 等社区入口，可为每个入口设置链接、备注和图片。</p>
              </div>
            </div>
          </div>

          <div
            v-for="group in communityGroups"
            :key="group.key"
            class="p-4 rounded-lg border border-(--ui-border) space-y-3"
          >
            <p class="font-medium text-(--ui-text-highlighted)">{{ group.label }}</p>

            <div
              class="flex items-start gap-3"
            >
              <UInput
                v-model="state.currentForm.content[group.key].link"
                placeholder="链接"
                class="flex-1"
              />
              <UInput
                v-model="state.currentForm.content[group.key].remark"
                placeholder="备注"
                class="flex-1"
              />
              <div class="flex items-center gap-2">
                <NuxtImg
                  v-if="state.currentForm.content[group.key].img"
                  :src="state.currentForm.content[group.key].img"
                  class="h-9 w-9 rounded-lg object-cover"
                />
                <label class="cursor-pointer inline-flex items-center gap-1 text-sm text-(--ui-primary)">
                  <UIcon name="i-lucide-image-plus" class="size-4" />
                  {{ state.currentForm.content[group.key].img ? '更换' : '上传' }}
                  <input
                    type="file"
                    accept="image/*"
                    class="hidden"
                    :disabled="communityUploading"
                    @change="uploadCommunityImage(group.key, state.currentForm.content[group.key], $event)"
                  >
                </label>
              </div>
            </div>
          </div>

          <UFormField label="备注">
            <UInput v-model="state.currentForm.remarks" placeholder="备注" class="w-full" />
          </UFormField>
        </div>

        <!-- PAY 支付配置 -->
        <div v-if="state.activeConfigKey === 'PAY'" class="space-y-4">
          <div class="p-4 rounded-lg bg-(--ui-bg-elevated) border border-(--ui-border)">
            <div class="flex items-start gap-3">
              <UIcon name="i-lucide-info" class="w-5 h-5 text-(--ui-primary) shrink-0 mt-0.5" />
              <div class="text-sm text-(--ui-text-muted)">
                <p class="font-medium text-(--ui-text-highlighted) mb-1">支付配置说明</p>
                <p>配置支付相关的说明信息，如支付方式、注意事项等，展示给用户。</p>
              </div>
            </div>
          </div>

          <div
            v-for="row in state.currentForm.desc"
            :key="row.id"
            class="flex items-start gap-3"
          >
            <UInput v-model="row.title" placeholder="标题" class="w-48 shrink-0" />
            <UTextarea v-model="row.content" :rows="2" placeholder="内容" class="flex-1" />
            <UButton size="sm" color="error" variant="soft" icon="i-lucide-trash-2" class="mt-1" @click="delHelpItem(row.id)" />
          </div>
          <UButton size="sm" color="neutral" variant="soft" icon="i-lucide-plus" label="新增条目" @click="addHelpItem" />
          <UFormField label="备注">
            <UInput v-model="state.currentForm.remarks" placeholder="备注" class="w-full" />
          </UFormField>
        </div>

        <!-- 富文本协议 (PRIVACY / PROVISION) -->
        <div v-if="['PRIVACY', 'PROVISION'].includes(state.activeConfigKey)" class="space-y-4">
          <!-- 说明卡片 -->
          <div class="p-4 rounded-lg bg-(--ui-bg-elevated) border border-(--ui-border)">
            <div class="flex items-start gap-3">
              <UIcon name="i-lucide-file-text" class="w-5 h-5 text-(--ui-primary) shrink-0 mt-0.5" />
              <div class="text-sm text-(--ui-text-muted)">
                <p class="font-medium text-(--ui-text-highlighted) mb-1">
                  {{ state.activeConfigKey === 'PRIVACY' ? '隐私政策' : '服务条款' }}配置说明
                </p>
                <p v-if="state.activeConfigKey === 'PRIVACY'">
                  配置应用的隐私政策内容，说明如何收集、使用和保护用户数据。根据法规要求必须提供。
                </p>
                <p v-else>
                  配置应用的服务条款/用户协议，明确用户使用服务的权利和义务。
                </p>
              </div>
            </div>
          </div>

          <RichTextEditor v-model="state.currentForm.content" min-height="300px" />

          <UFormField label="备注">
            <UInput v-model="state.currentForm.remarks" placeholder="请输入备注信息" class="w-full" />
          </UFormField>
        </div>

        <!-- INVITE 邀请配置 -->
        <div v-if="state.activeConfigKey === 'INVITE'" class="space-y-5">
          <!-- 说明卡片 -->
          <div class="p-4 rounded-lg bg-(--ui-bg-elevated) border border-(--ui-border)">
            <div class="flex items-start gap-3">
              <UIcon name="i-lucide-info" class="w-5 h-5 text-(--ui-primary) shrink-0 mt-0.5" />
              <div class="text-sm text-(--ui-text-muted)">
                <p class="font-medium text-(--ui-text-highlighted) mb-1">
                  邀请配置说明
                </p>
                <p>配置邀请活动的展示内容和奖励规则，用户可通过分享邀请链接获得奖励。</p>
              </div>
            </div>
          </div>

          <UFormField label="概要" hint="邀请活动的简短描述">
            <UInput v-model="state.currentForm.summary" placeholder="请输入概要" class="w-full" />
          </UFormField>

          <UFormField label="详细说明">
            <UTextarea
              v-model="state.currentForm.desc"
              placeholder="请输入详细说明"
              :rows="4"
              class="w-full"
            />
          </UFormField>

          <div class="space-y-2">
            <label class="text-sm font-medium text-(--ui-text)">相关链接</label>
            <div
              v-for="(url, index) in state.currentForm.link"
              :key="index"
              class="flex items-center gap-3"
            >
              <UInput v-model="state.currentForm.link[index]" placeholder="请输入链接" class="flex-1" />
              <UButton
                size="sm"
                color="error"
                variant="soft"
                icon="i-lucide-trash-2"
                @click="state.currentForm.link.splice(index, 1)"
              />
            </div>
            <UButton
              size="sm"
              color="neutral"
              variant="soft"
              icon="i-lucide-plus"
              label="新增链接"
              @click="state.currentForm.link.push('')"
            />
          </div>

          <div class="space-y-2">
            <label class="text-sm font-medium text-(--ui-text)">奖励规则条目</label>
            <div
              v-for="(item, index) in state.currentForm.regular"
              :key="index"
              class="flex items-center gap-3 p-3 rounded-lg border border-(--ui-border)"
            >
              <UInput v-model="item.content" placeholder="条目内容" class="flex-1" />
              <div class="flex items-center gap-2 shrink-0">
                <span class="text-sm text-(--ui-text-muted)">重点</span>
                <USwitch v-model="item.is_big" />
              </div>
              <UButton
                size="sm"
                color="error"
                variant="soft"
                icon="i-lucide-trash-2"
                @click="state.currentForm.regular.splice(index, 1)"
              />
            </div>
            <UButton
              size="sm"
              color="neutral"
              variant="soft"
              icon="i-lucide-plus"
              label="新增条目"
              @click="state.currentForm.regular.push({ content: '', is_big: false })"
            />
          </div>

          <UFormField label="备注">
            <UInput v-model="state.currentForm.remarks" placeholder="备注信息" class="w-full" />
          </UFormField>
        </div>

        <!-- OS 系统优化 -->
        <div v-if="state.activeConfigKey === 'OS'" class="space-y-5">
          <!-- 缓存配置说明 -->
          <div class="p-4 rounded-lg bg-(--ui-bg-elevated) border border-(--ui-border)">
            <div class="flex items-start gap-3">
              <UIcon name="i-lucide-info" class="w-5 h-5 text-(--ui-primary) shrink-0 mt-0.5" />
              <div class="text-sm text-(--ui-text-muted)">
                <p class="font-medium text-(--ui-text-highlighted) mb-1">
                  缓存配置说明
                </p>
                <p>缓存默认开启，可有效减少服务器压力，提升响应速度。如需调试可临时关闭。</p>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div class="flex items-center justify-between p-4 rounded-lg border border-(--ui-border)">
              <div>
                <p class="font-medium text-(--ui-text-highlighted)">
                  关闭客户端缓存
                </p>
                <p class="text-xs text-(--ui-text-muted)">
                  开启后将禁用客户端缓存
                </p>
              </div>
              <USwitch
                :model-value="state.currentForm.client_cache === 0"
                @update:model-value="state.currentForm.client_cache = $event ? 0 : 60"
              />
            </div>
            <div class="flex items-center justify-between p-4 rounded-lg border border-(--ui-border)">
              <div>
                <p class="font-medium text-(--ui-text-highlighted)">
                  关闭服务器缓存
                </p>
                <p class="text-xs text-(--ui-text-muted)">
                  开启后将禁用服务器缓存
                </p>
              </div>
              <USwitch
                :model-value="state.currentForm.server_cache === 0"
                @update:model-value="state.currentForm.server_cache = $event ? 0 : 60"
              />
            </div>
          </div>

          <UFormField label="公开数量限制" hint="限制用户可公开发布的内容数量">
            <UInput
              v-model="state.currentForm.publish"
              type="number"
              placeholder="请输入公开数量限制"
              class="w-full"
            />
          </UFormField>

          <USeparator />

          <!-- 费率配置说明 -->
          <div class="p-4 rounded-lg bg-(--ui-bg-elevated) border border-(--ui-border)">
            <div class="flex items-start gap-3">
              <UIcon name="i-lucide-percent" class="w-5 h-5 text-(--ui-primary) shrink-0 mt-0.5" />
              <div class="text-sm text-(--ui-text-muted)">
                <p class="font-medium text-(--ui-text-highlighted) mb-1">
                  费率配置说明
                </p>
                <p>配置各类业务的费率百分比，数值范围 0-100。</p>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <UFormField label="邀请返现费率 (%)" hint="邀请用户充值时的返现比例">
              <UInput
                v-model="state.currentForm.invite_rate"
                type="number"
                placeholder="例如 50"
                class="w-full"
              />
            </UFormField>
            <UFormField label="返现次数" hint="-1:无限制 0:不返现 1:首充 其他:指定次数">
              <UInput
                v-model="state.currentForm.invite_times"
                type="number"
                placeholder="例如 -1"
                class="w-full"
              />
            </UFormField>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <UFormField label="游戏费率 (%)" hint="游戏收益分成比例">
              <UInput
                v-model="state.currentForm.game_rate"
                type="number"
                placeholder="例如 90"
                class="w-full"
              />
            </UFormField>
            <UFormField label="游戏提现费率 (%)" hint="提现手续费比例">
              <UInput
                v-model="state.currentForm.game_tx_rate"
                type="number"
                placeholder="例如 50"
                class="w-full"
              />
            </UFormField>
          </div>

          <UFormField label="备注">
            <UInput v-model="state.currentForm.remarks" placeholder="备注信息" class="w-full" />
          </UFormField>
        </div>

        <!-- KNOT 聊天总结 -->
        <div v-if="state.activeConfigKey === 'KNOT'" class="space-y-5">
          <div class="p-4 rounded-lg bg-(--ui-bg-elevated) border border-(--ui-border)">
            <div class="flex items-start gap-3">
              <UIcon name="i-lucide-info" class="w-5 h-5 text-(--ui-primary) shrink-0 mt-0.5" />
              <div class="text-sm text-(--ui-text-muted)">
                <p class="font-medium text-(--ui-text-highlighted) mb-1">
                  聊天总结设计说明
                </p>
                <p>配置角色扮演对话的记忆助手，用于将对话压缩成简洁的记忆摘要。</p>
              </div>
            </div>
          </div>

          <UFormField label="模型" hint="选择用于生成摘要的模型">
            <USelect
              v-model="state.currentForm.model_id"
              :items="modelOptions"
              placeholder="请选择模型"
              class="w-full"
            />
          </UFormField>

          <UFormField label="提示词" hint="生成摘要时使用的提示词">
            <UTextarea
              v-model="state.currentForm.prompt"
              :rows="4"
              placeholder="请输入提示词"
              class="w-full"
            />
          </UFormField>

          <div class="flex items-center justify-between p-4 rounded-lg border border-(--ui-border)">
            <div>
              <p class="font-medium text-(--ui-text-highlighted)">
                启用
              </p>
              <p class="text-xs text-(--ui-text-muted)">
                开启后将启用聊天总结功能
              </p>
            </div>
            <USwitch
              :model-value="state.currentForm.open === 2"
              @update:model-value="state.currentForm.open = $event ? 2 : 0"
            />
          </div>

          <UFormField label="数量" hint="摘要相关数量配置">
            <UInput
              v-model="state.currentForm.num"
              type="number"
              placeholder="请输入数量"
              class="w-full"
            />
          </UFormField>

          <UFormField label="备注">
            <UInput v-model="state.currentForm.remarks" placeholder="备注信息" class="w-full" />
          </UFormField>
        </div>

        <!-- DOCTOR_CONFIG 创作管理 -->
        <div v-if="state.activeConfigKey === 'DOCTOR_CONFIG'" class="space-y-5">
          <div class="p-4 rounded-lg bg-(--ui-bg-elevated) border border-(--ui-border)">
            <div class="flex items-start gap-3">
              <UIcon name="i-lucide-info" class="w-5 h-5 text-(--ui-primary) shrink-0 mt-0.5" />
              <div class="text-sm text-(--ui-text-muted)">
                <p class="font-medium text-(--ui-text-highlighted) mb-1">
                  创作管理配置说明
                </p>
                <p>配置创作审核流程的模型、提示词和迭代次数等参数。</p>
              </div>
            </div>
          </div>

          <div class="flex items-center justify-between p-4 rounded-lg border border-(--ui-border)">
            <div>
              <p class="font-medium text-(--ui-text-highlighted)">
                启用
              </p>
              <p class="text-xs text-(--ui-text-muted)">
                开启后将启用创作管理功能
              </p>
            </div>
            <USwitch
              :model-value="state.currentForm.open === 2"
              @update:model-value="state.currentForm.open = $event ? 2 : 0"
            />
          </div>

          <UFormField label="最大迭代次数">
            <UInput
              v-model="state.currentForm.max_iterations"
              type="number"
              placeholder="请输入最大迭代次数"
              class="w-full"
            />
          </UFormField>

          <UFormField label="系统提示词" hint="系统级别的提示词">
            <UTextarea
              v-model="state.currentForm.system_prompt"
              :rows="4"
              placeholder="请输入系统提示词"
              class="w-full"
            />
          </UFormField>

          <UFormField label="初始用户消息模板" hint="初始用户消息的模板">
            <UTextarea
              v-model="state.currentForm.initial_prompt"
              :rows="4"
              placeholder="请输入初始用户消息模板"
              class="w-full"
            />
          </UFormField>

          <UFormField label="条目注入消息模板" hint="条目注入时使用的消息模板">
            <UTextarea
              v-model="state.currentForm.inject_prompt"
              :rows="4"
              placeholder="请输入条目注入消息模板"
              class="w-full"
            />
          </UFormField>

          <UFormField label="强制终审消息模板" hint="强制终审时使用的消息模板">
            <UTextarea
              v-model="state.currentForm.final_prompt"
              :rows="4"
              placeholder="请输入强制终审消息模板"
              class="w-full"
            />
          </UFormField>

          <UFormField label="备注">
            <UInput v-model="state.currentForm.remarks" placeholder="备注信息" class="w-full" />
          </UFormField>
        </div>

        <!-- RIGHT_NAV 右侧导航标记配置 -->
        <div v-if="state.activeConfigKey === 'RIGHT_NAV'" class="space-y-4">
          <div class="p-4 rounded-lg bg-(--ui-bg-elevated) border border-(--ui-border)">
            <div class="flex items-start gap-3">
              <UIcon name="i-lucide-info" class="w-5 h-5 text-(--ui-primary) shrink-0 mt-0.5" />
              <div class="text-sm text-(--ui-text-muted)">
                <p class="font-medium text-(--ui-text-highlighted) mb-1">右侧导航标记配置说明</p>
                <p>配置右侧导航各菜单项的标记内容（如"热"、"新"等），标题不可修改。</p>
              </div>
            </div>
          </div>

          <div class="space-y-3">
            <div
              v-for="item in state.currentForm.right_nav"
              :key="item.type"
              class="flex items-center gap-4 p-3 rounded-lg border border-(--ui-border) bg-(--ui-bg-elevated)"
            >
              <span class="w-24 shrink-0 text-sm font-medium text-(--ui-text-highlighted)">{{ item.title }}</span>
              <UInput v-model="item.content" placeholder="标记内容（如：热、新）" class="flex-1" />
            </div>
          </div>
        </div>

        <!-- 运营与风控（按字段定义渲染） -->
        <div v-if="isAdvancedKey(state.activeConfigKey)" class="space-y-5">
          <div class="p-4 rounded-lg bg-(--ui-bg-elevated) border border-(--ui-border)">
            <div class="flex items-start gap-3">
              <UIcon name="i-lucide-info" class="w-5 h-5 text-(--ui-primary) shrink-0 mt-0.5" />
              <div class="text-sm text-(--ui-text-muted) space-y-1">
                <p v-for="(line, i) in advancedSchemas[state.activeConfigKey]?.desc" :key="i">
                  {{ line }}
                </p>
              </div>
            </div>
          </div>

          <div v-if="adv.missing" class="p-4 rounded-lg border border-(--ui-warning) text-sm text-(--ui-warning)">
            库里还没有 {{ state.activeConfigKey }} 这项配置（后端未执行对应的上线 SQL），目前按默认值运行；执行 SQL 后再来修改。
          </div>

          <template v-else>
            <template v-for="f in advancedSchemas[state.activeConfigKey]?.fields" :key="f.k">
              <div
                v-if="f.type === 'switch01' || f.type === 'switch02'"
                class="flex items-center justify-between p-4 rounded-lg border border-(--ui-border)"
              >
                <div>
                  <p class="font-medium text-(--ui-text-highlighted)">
                    {{ f.label }}
                  </p>
                  <p v-if="f.hint" class="text-xs text-(--ui-text-muted)">
                    {{ f.hint }}
                  </p>
                </div>
                <USwitch v-model="adv.form[f.k]" />
              </div>
              <UFormField v-else :label="f.label" :hint="f.hint">
                <USelect
                  v-if="f.type === 'select'"
                  v-model="adv.form[f.k]"
                  :items="f.options || []"
                  class="w-full"
                />
                <UInput
                  v-else-if="f.type === 'number'"
                  v-model.number="adv.form[f.k]"
                  type="number"
                  :min="f.min"
                  :max="f.max"
                  :step="f.step"
                  class="w-full"
                />
                <UInput
                  v-else
                  v-model.trim="adv.form[f.k]"
                  :type="f.type === 'password' ? 'password' : 'text'"
                  autocomplete="off"
                  class="w-full"
                />
              </UFormField>
            </template>

            <div v-if="state.activeConfigKey === 'ALERT_TG'" class="flex items-center gap-3">
              <UButton
                size="sm"
                variant="soft"
                icon="i-lucide-send"
                :loading="alertTesting"
                @click="sendAlertTest"
              >
                发送测试告警
              </UButton>
              <span class="text-xs text-(--ui-text-muted)">
                按已保存的配置发送，修改后请先保存
              </span>
            </div>

            <UFormField label="备注">
              <UInput v-model="state.currentForm.remarks" placeholder="备注信息" class="w-full" />
            </UFormField>
          </template>
        </div>

        <!-- PRO_DOMAIN 推广域名配置 -->
        <div v-if="state.activeConfigKey === 'PRO_DOMAIN'" class="space-y-4">
          <!-- 说明卡片 -->
          <div class="p-4 rounded-lg bg-(--ui-bg-elevated) border border-(--ui-border)">
            <div class="flex items-start gap-3">
              <UIcon name="i-lucide-info" class="w-5 h-5 text-(--ui-primary) shrink-0 mt-0.5" />
              <div class="text-sm text-(--ui-text-muted)">
                <p class="font-medium text-(--ui-text-highlighted) mb-1">
                  推广域名配置说明
                </p>
                <p>配置用于推广的域名列表，每个域名占一行。点击"新增域名"可以添加更多域名。</p>
              </div>
            </div>
          </div>

          <!-- 域名列表 -->
          <div class="space-y-3">
            <div
              v-for="(domain, index) in state.currentForm.content"
              :key="index"
              class="flex items-center gap-3"
            >
              <UFormField :label="`域名 ${index + 1}`" class="flex-1">
                <UInput
                  v-model="state.currentForm.content[index]"
                  placeholder="请输入推广域名，例如：https://www.example.com"
                  class="w-full"
                />
              </UFormField>
              <UButton
                size="sm"
                color="error"
                variant="soft"
                icon="i-lucide-trash-2"
                class="mt-6"
                @click="removeDomain(index)"
              />
            </div>

            <!-- 空状态提示 -->
            <div
              v-if="!state.currentForm.content || state.currentForm.content.length === 0"
              class="p-8 text-center rounded-lg border border-dashed border-(--ui-border)"
            >
              <UIcon name="i-lucide-link-2" class="w-10 h-10 mx-auto mb-2 text-(--ui-text-dimmed)" />
              <p class="text-sm text-(--ui-text-muted)">
                暂无推广域名，点击下方按钮添加
              </p>
            </div>
          </div>

          <!-- 添加按钮 -->
          <div class="flex justify-start">
            <UButton
              size="sm"
              color="neutral"
              variant="soft"
              icon="i-lucide-plus"
              label="新增域名"
              @click="addDomain"
            />
          </div>

          <UFormField label="备注">
            <UInput v-model="state.currentForm.remarks" placeholder="备注信息" class="w-full" />
          </UFormField>
        </div>

        <!-- 底部保存按钮 -->
        <USeparator class="mt-6 mb-4" />
        <div class="flex justify-end">
          <UButton
            color="primary"
            icon="i-lucide-save"
            label="保存配置"
            :loading="saving"
            @click="saveConfig"
          />
        </div>
      </div>
    </div>
  </ConfigLayout>
</template>

<style scoped>
/* TipTap 编辑器样式 */
.editor-content :deep(.ProseMirror) {
  outline: none;
  min-height: 300px;
}

.editor-content :deep(.ProseMirror) h1 {
  font-size: 2em;
  font-weight: bold;
  margin-top: 0.67em;
  margin-bottom: 0.67em;
}

.editor-content :deep(.ProseMirror) h2 {
  font-size: 1.5em;
  font-weight: bold;
  margin-top: 0.83em;
  margin-bottom: 0.83em;
}

.editor-content :deep(.ProseMirror) h3 {
  font-size: 1.17em;
  font-weight: bold;
  margin-top: 1em;
  margin-bottom: 1em;
}

.editor-content :deep(.ProseMirror) p {
  margin: 1em 0;
}

.editor-content :deep(.ProseMirror) ul,
.editor-content :deep(.ProseMirror) ol {
  padding-left: 2em;
  margin: 1em 0;
}

.editor-content :deep(.ProseMirror) ul {
  list-style-type: disc;
}

.editor-content :deep(.ProseMirror) ol {
  list-style-type: decimal;
}

.editor-content :deep(.ProseMirror) li {
  margin: 0.5em 0;
}

.editor-content :deep(.ProseMirror) blockquote {
  border-left: 3px solid var(--ui-border);
  padding-left: 1em;
  margin-left: 0;
  font-style: italic;
  color: var(--ui-text-muted);
}

.editor-content :deep(.ProseMirror) hr {
  border: none;
  border-top: 2px solid var(--ui-border);
  margin: 2em 0;
}

.editor-content :deep(.ProseMirror) strong {
  font-weight: bold;
}

.editor-content :deep(.ProseMirror) em {
  font-style: italic;
}

.editor-content :deep(.ProseMirror) s {
  text-decoration: line-through;
}
</style>
