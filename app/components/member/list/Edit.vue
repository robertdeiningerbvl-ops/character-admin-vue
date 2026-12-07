<script setup lang="ts">
import { cloneDeep } from 'lodash-es'
import { uploadFile, updateMember, getMemberLevelList, getCommonVipList } from '@/api'

const props = withDefaults(defineProps<{
  dialog?: boolean
  currentForm?: any
}>(), {
  dialog: false,
  currentForm: () => ({})
})

const emit = defineEmits(['update:dialog', 'refresh'])

const drawerVisible = computed({
  get() {
    return props.dialog
  },
  set(visible) {
    emit('update:dialog', visible)
  }
})

const closeModal = () => {
  drawerVisible.value = false
}

const formRef = useTemplateRef('formRef')
const fileRef = ref<HTMLInputElement>()

const stateOptions = [
  { label: '启用', value: 2 },
  { label: '待审核', value: 1 },
  { label: '已删除', value: 4 }
]

const sexOptions = [
  { label: '保密', value: 0 },
  { label: '男', value: 1 },
  { label: '女', value: 2 }
]

const isAdminOptions = [
  { label: '否', value: 0 },
  { label: '是', value: 2 }
]

const isAgentOptions = [
  { label: '否', value: 0 },
  { label: '是', value: 1 }
]

const state = reactive({
  loading: false,
  avatarLoading: false,
  form: {} as any,
  levelOptions: [] as any[],
  vipOptions: [] as any[],
  initialVip: {
    lv: 0,
    expireAt: ''
  }
})

async function onFileChange(e: Event) {
  const input = e.target as HTMLInputElement
  if (!input.files?.length) return
  if (imageFormat(input.files[0])) {
    state.avatarLoading = true
    const { data } = await uploadFile({ image: input.files[0] })
    if (data) state.form.avatar = data.uri
    state.avatarLoading = false
  }
}

function onFileClick() {
  fileRef.value?.click()
}

const toast = useToast()

async function fetchLevelList() {
  const { data, error } = await getMemberLevelList()
  if (!error && data?.list) {
    state.levelOptions = data.list.map((item: any) => ({ label: item.name, value: item.id }))
  }
}

async function fetchVipList() {
  const { data, error } = await getCommonVipList()
  if (!error && data?.list) {
    state.vipOptions = [
      { label: '无（取消 VIP）', value: 0 },
      ...data.list.map((item: any) => ({ label: item.title, value: item.id }))
    ]
  }
}

const vipExpired = computed(() => {
  const expireAt = state.form.vip_expire_at
  if (!expireAt) return false
  const time = new Date(String(expireAt).replace(' ', 'T')).getTime()
  return Number.isFinite(time) && time < Date.now()
})

const vipStatus = computed<{ label: string, color: 'success' | 'error' | 'neutral' | 'warning' }>(() => {
  if (!Number(state.form.vip_lv)) return { label: '未开通', color: 'neutral' }
  if (vipExpired.value) return { label: '已过期', color: 'error' }
  return { label: '生效中', color: 'success' }
})

function cleanExpireString(value: any) {
  return String(value || '').trim()
    .replace('T', ' ')
    .replace(/\s*[+-]\d{2}:\d{2}$/, '')
    .replace(/\.\d+Z$/, '')
}

const displayVipExpire = computed(() => {
  const value = cleanExpireString(state.form.vip_expire_at)
  return value || '未设置'
})

const vipExpireInput = computed({
  get: () => {
    const value = cleanExpireString(state.form.vip_expire_at)
    if (!value) return ''
    const [date, time = '00:00'] = value.split(' ')
    return `${date}T${time.slice(0, 5)}`
  },
  set: (value: string) => {
    state.form.vip_expire_at = value
  }
})

function normalizeExpire(value: any) {
  let v = cleanExpireString(value)
  if (!v) return ''
  if (/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/.test(v)) v += ':00'
  return v
}

async function onSubmit() {
  const postForm = cloneDeep(state.form)
  delete postForm.vip_name

  const vipLv = Number(state.form.vip_lv || 0)
  const vipExpireAt = normalizeExpire(state.form.vip_expire_at)
  const vipDays = String(state.form.vip_days || '').trim()

  if (vipExpireAt && vipDays) {
    toast.add({ title: '到期时间和增加天数只能填写一个', color: 'error' })
    return
  }

  const expireChanged = vipExpireAt !== normalizeExpire(state.initialVip.expireAt)
  const vipTouched = vipLv !== state.initialVip.lv || expireChanged || Boolean(vipDays)
  delete postForm.vip_lv
  delete postForm.vip_expire_at
  delete postForm.vip_days

  if (vipTouched) {
    postForm.vip_lv = vipLv
    if (expireChanged && vipExpireAt) postForm.vip_expire_at = vipExpireAt
    if (vipDays) postForm.vip_days = vipDays
  }

  state.loading = true
  const { error } = await updateMember(postForm)
  if (!error) {
    toast.add({ title: '操作成功', color: 'success' })
    emit('refresh')
  }
  state.loading = false
}

watch(() => props.dialog, (newValue) => {
  if (newValue) {
    state.loading = false
    state.form = cloneDeep(props.currentForm)
    const currentVipLv = Number(state.form.vip_lv ?? state.form.lv ?? 0)
    state.form.vip_lv = currentVipLv
    state.form.vip_expire_at = state.form.vip_expire_at || ''
    state.form.vip_days = ''
    state.initialVip = {
      lv: currentVipLv,
      expireAt: props.currentForm.vip_expire_at || ''
    }
    fetchLevelList()
    fetchVipList()
  }
})
</script>

<template>
  <UModal v-model:open="drawerVisible" :ui="{ content: 'sm:max-w-2xl', footer: 'justify-end' }">
    <template #header>
      <div class="flex items-center gap-2">
        <UIcon name="i-lucide-user-cog" class="w-5 h-5 text-(--ui-primary)" />
        <span class="font-semibold">{{ currentForm.id ? '编辑用户' : '新增用户' }}</span>
      </div>
    </template>

    <template #body>
      <UForm
        ref="formRef"
        :state="state.form"
        class="space-y-4"
        @submit="onSubmit"
      >
        <!-- 用户概览 -->
        <div class="p-4 rounded-lg bg-(--ui-bg-elevated) border border-(--ui-border)">
          <div class="flex items-center gap-4">
            <div class="relative group cursor-pointer" @click="onFileClick">
              <UAvatar :src="state.form.avatar" :alt="state.form.username" size="xl" />
              <div class="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-full flex items-center justify-center">
                <UIcon name="i-lucide-camera" class="w-5 h-5 text-white" />
              </div>
              <input
                ref="fileRef"
                type="file"
                class="hidden"
                accept=".jpg,.jpeg,.png"
                @change="onFileChange"
              >
            </div>
            <div class="flex-1 min-w-0">
              <div class="flex items-center gap-2 mb-1">
                <span class="font-semibold text-lg">{{ state.form.username || '未设置' }}</span>
                <UBadge
                  v-if="state.form.is_admin === 2"
                  color="warning"
                  variant="solid"
                  size="xs"
                >
                  官方
                </UBadge>
              </div>
              <div class="text-sm text-(--ui-text-muted)">
                ID: {{ state.form.id }} · {{ state.form.source || '-' }}
              </div>
              <div class="text-xs text-(--ui-text-muted)">
                邀请码: {{ state.form.parent_code || '-' }}
              </div>
            </div>
          </div>
        </div>

        <!-- 数据统计 -->
        <div class="p-4 rounded-lg bg-(--ui-bg-elevated) border border-(--ui-border)">
          <div class="flex items-center gap-2 mb-3">
            <UIcon name="i-lucide-bar-chart-2" class="w-4 h-4 text-(--ui-primary)" />
            <span class="text-sm font-medium">数据统计</span>
          </div>
          <div class="grid grid-cols-4 gap-3 text-center">
            <div class="p-2 rounded bg-(--ui-bg) border border-(--ui-border)">
              <div class="text-lg font-semibold text-pink-500">
                {{ state.form.fans || 0 }}
              </div>
              <div class="text-xs text-(--ui-text-muted)">
                粉丝
              </div>
            </div>
            <div class="p-2 rounded bg-(--ui-bg) border border-(--ui-border)">
              <div class="text-lg font-semibold text-blue-500">
                {{ state.form.focus || 0 }}
              </div>
              <div class="text-xs text-(--ui-text-muted)">
                关注
              </div>
            </div>
            <div class="p-2 rounded bg-(--ui-bg) border border-(--ui-border)">
              <div class="text-lg font-semibold text-orange-500">
                {{ state.form.publish_count || 0 }}
              </div>
              <div class="text-xs text-(--ui-text-muted)">
                发布
              </div>
            </div>
            <div class="p-2 rounded bg-(--ui-bg) border border-(--ui-border)">
              <div class="text-lg font-semibold text-teal-500">
                {{ state.form.game_num || 0 }}
              </div>
              <div class="text-xs text-(--ui-text-muted)">
                游戏
              </div>
            </div>
            <div class="p-2 rounded bg-(--ui-bg) border border-(--ui-border)">
              <div class="text-lg font-semibold text-purple-500">
                {{ state.form.invite || 0 }}
              </div>
              <div class="text-xs text-(--ui-text-muted)">
                邀请人数
              </div>
            </div>
            <div class="p-2 rounded bg-(--ui-bg) border border-(--ui-border)">
              <div class="text-lg font-semibold text-yellow-500">
                {{ state.form.battery ?  ((state.form.battery || 0) / 100).toFixed(2): '0.00' }}
              </div>
              <div class="text-xs text-(--ui-text-muted)">
                现有妖力
              </div>
            </div>
            <div class="p-2 rounded bg-(--ui-bg) border border-(--ui-border)">
              <div class="text-lg font-semibold text-orange-500">
                {{ ((state.form.income_battery || 0) / 100).toFixed(2) }}
              </div>
              <div class="text-xs text-(--ui-text-muted)">
                赠送妖力
              </div>
            </div>
            <div class="p-2 rounded bg-(--ui-bg) border border-(--ui-border)">
              <div class="text-lg font-semibold text-purple-500">
                {{ state.form.invite_battery || 0 }}
              </div>
              <div class="text-xs text-(--ui-text-muted)">
                邀请积分
              </div>
            </div>
            <div class="p-2 rounded bg-(--ui-bg) border border-(--ui-border)">
              <div class="text-lg font-semibold text-green-500">
                ¥{{ (state.form.invite_amount || 0) / 100 }}
              </div>
              <div class="text-xs text-(--ui-text-muted)">
                邀请金额
              </div>
            </div>
            <div class="p-2 rounded bg-(--ui-bg) border border-(--ui-border)">
              <div class="text-lg font-semibold text-gray-500">
                {{ ((state.form.income_amount || 0) / 10000).toFixed(4) }}
              </div>
              <div class="text-xs text-(--ui-text-muted)">
                累计收益
              </div>
            </div>
            <div class="p-2 rounded bg-(--ui-bg) border border-(--ui-border)">
              <div class="text-lg font-semibold text-green-600">
                {{ ((state.form.amount || 0) / 10000).toFixed(4) }}
              </div>
              <div class="text-xs text-(--ui-text-muted)">
                可提现
              </div>
            </div>
          </div>
        </div>

        <!-- 基本信息 -->
        <div class="p-4 rounded-lg bg-(--ui-bg-elevated) border border-(--ui-border) space-y-4">
          <div class="flex items-center gap-2">
            <UIcon name="i-lucide-user" class="w-4 h-4 text-(--ui-primary)" />
            <span class="text-sm font-medium">基本信息</span>
          </div>
          <UFormField label="昵称" name="username">
            <UInput v-model.trim="state.form.username" placeholder="请输入昵称" class="w-full" />
          </UFormField>
          <div class="grid grid-cols-2 gap-4">
            <UFormField label="性别" name="sex">
              <USelect
                v-model="state.form.sex"
                :items="sexOptions"
                placeholder="请选择"
                class="w-full"
              />
            </UFormField>
            <UFormField label="状态" name="state">
              <USelect
                v-model="state.form.state"
                :items="stateOptions"
                placeholder="请选择"
                class="w-full"
              />
            </UFormField>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <UFormField label="官方号" name="is_admin">
              <USelect
                v-model="state.form.is_admin"
                :items="isAdminOptions"
                placeholder="请选择"
                class="w-full"
              />
            </UFormField>
            <UFormField label="修改密码" name="password">
              <UInput
                v-model.trim="state.form.password"
                type="password"
                placeholder="留空则不修改"
                class="w-full"
              />
            </UFormField>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <UFormField label="是否代理" name="is_agent">
              <USelect v-model="state.form.is_agent" :items="isAgentOptions" placeholder="请选择" class="w-full" />
            </UFormField>
            <UFormField label="代理分佣比例" name="agent_commission">
              <UInput v-model.number="state.form.agent_commission" type="number" :min="0" :max="100" placeholder="0-100" class="w-full" />
            </UFormField>
          </div>
          <UFormField label="邮箱" name="email">
            <UInput v-model.trim="state.form.email" placeholder="请输入邮箱" class="w-full" />
          </UFormField>
          <UFormField label="备注" name="remarks">
            <UTextarea
              v-model.trim="state.form.remarks"
              placeholder="请输入备注"
              class="w-full"
              :rows="2"
            />
          </UFormField>
        </div>

        <!-- VIP 会员 -->
        <div class="p-4 rounded-lg bg-(--ui-bg-elevated) border border-(--ui-border) space-y-4">
          <div class="flex items-center gap-2">
            <UIcon name="i-lucide-crown" class="w-4 h-4 text-(--ui-warning)" />
            <span class="text-sm font-medium">VIP 会员</span>
          </div>

          <div class="flex items-center justify-between gap-4 p-3 rounded-lg bg-(--ui-bg) border border-(--ui-border)">
            <div class="flex flex-col gap-2 text-sm sm:flex-row sm:items-center sm:gap-6">
              <div>
                <span class="text-(--ui-text-muted)">当前档位：</span>
                <span class="font-medium text-(--ui-text-highlighted)">{{ state.form.vip_name || '-' }}</span>
              </div>
              <div>
                <span class="text-(--ui-text-muted)">当前到期：</span>
                <span class="font-medium text-(--ui-text-highlighted)">{{ displayVipExpire }}</span>
              </div>
            </div>
            <UBadge :color="vipStatus.color" variant="subtle">{{ vipStatus.label }}</UBadge>
          </div>

          <UFormField label="VIP 档位" name="vip_lv">
            <USelect
              v-model="state.form.vip_lv"
              :items="state.vipOptions"
              placeholder="请选择 VIP 套餐"
              class="w-full"
            />
          </UFormField>

          <div class="grid grid-cols-2 gap-4">
            <UFormField label="到期时间" name="vip_expire_at">
              <UInput
                v-model="vipExpireInput"
                type="datetime-local"
                step="1"
                class="w-full"
              />
            </UFormField>
            <UFormField label="增加天数" name="vip_days">
              <UInput
                v-model.trim="state.form.vip_days"
                type="number"
                placeholder="正数增加，负数扣减"
                class="w-full"
              />
            </UFormField>
          </div>
          <p class="text-xs text-(--ui-text-muted)">
            到期时间和增加天数只能填写一个；选择「无（取消 VIP）」可取消当前 VIP。
          </p>
        </div>

        <!-- 详细信息 -->
        <div class="p-4 rounded-lg bg-(--ui-bg-elevated) border border-(--ui-border) space-y-4">
          <div class="flex items-center gap-2">
            <UIcon name="i-lucide-file-text" class="w-4 h-4 text-(--ui-primary)" />
            <span class="text-sm font-medium">详细信息</span>
          </div>
          <UFormField label="简介" name="summary">
            <UTextarea
              v-model.trim="state.form.summary"
              placeholder="请输入简介"
              class="w-full"
              :rows="2"
            />
          </UFormField>
          <UFormField label="爱好" name="fetish">
            <UTextarea
              v-model.trim="state.form.fetish"
              placeholder="请输入爱好"
              class="w-full"
              :rows="2"
            />
          </UFormField>
        </div>
      </UForm>
    </template>

    <template #footer>
      <UButton
        label="取消"
        color="neutral"
        variant="outline"
        @click="closeModal"
      />
      <UButton :loading="state.loading" label="确认" @click="formRef?.submit()" />
    </template>
  </UModal>
</template>
