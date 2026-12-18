<script setup lang="ts">
import { cloneDeep } from 'lodash-es'
import {
  getCommonModelPresetList,
  removeCommonModelPreset,
  importCommonModelPresetST,
  getCommonModelList,
  triggerCommonModelPreset,
  trialCommonModelPreset
} from '@/api'

definePageMeta({ layout: 'app' })
defineOptions({ name: 'CommonModelPresetList' })

const dialog = useDialog()
const toast = useToast()

type BadgeColor = 'error' | 'primary' | 'secondary' | 'success' | 'info' | 'warning' | 'neutral'

const stateMap: Record<number, [string, BadgeColor]> = {
  2: ['启用', 'success'],
  0: ['关闭', 'error']
}

const typeMap: Record<number, [string, BadgeColor]> = {
  0: ['聊天预设', 'primary'],
  1: ['创作预设', 'warning']
}

const triggerModeOptions = [
  { label: '扮演用户', value: 'impersonation' },
  { label: '新建聊天', value: 'new_chat' },
  { label: '新建群聊', value: 'new_group_chat' },
  { label: '继续对话提醒', value: 'continue_nudge' },
  { label: '群聊提醒', value: 'group_nudge' }
]

const state = reactive({
  loading: false,
  importing: false,
  list: [] as any[],
  isDialog: false,
  currentForm: {},
  importName: '',
  importSummary: null as any,
  showImportSummary: false,
  showTest: false,
  testPreset: null as any,
  testModels: [] as any[],
  testModelsLoading: false,
  testForm: {
    model_id: undefined as number | undefined,
    mode: 'impersonation',
    content: '',
    char_name: '',
    user_name: '',
    group_name: ''
  },
  testLoading: false,
  testErrorMsg: '',
  testResult: '',
  showTrial: false,
  trialPreset: null as any,
  trialForm: {
    model_id: undefined as number | undefined,
    card_json: '',
    input: '',
    user_name: '',
    strict_st: false
  },
  trialLoading: false,
  trialErrorMsg: '',
  trialResult: null as {
    content?: string
    model_used?: string
    backend_id?: number
    diagnostics?: string[]
  } | null
})

const importInputRef = useTemplateRef('importInputRef')

const loadData = async () => {
  state.loading = true
  try {
    const { data } = await getCommonModelPresetList({})
    state.list = data?.list || []
  } finally {
    state.loading = false
  }
}

const handleImportST = (event: Event) => {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  input.value = ''
  if (!file) return
  if (!file.name.toLowerCase().endsWith('.json')) {
    toast.add({ title: '仅支持 .json 文件', color: 'error' })
    return
  }

  const reader = new FileReader()
  reader.onload = async (e) => {
    const content = e.target?.result
    if (typeof content !== 'string' || !content.trim()) {
      toast.add({ title: '文件内容为空', color: 'error' })
      return
    }
    try {
      JSON.parse(content)
    } catch {
      toast.add({ title: 'JSON 解析失败，请检查文件格式', color: 'error' })
      return
    }

    state.importing = true
    try {
      const { error, data } = await importCommonModelPresetST({
        name: file.name.replace(/\.json$/i, '') || file.name,
        ty: 0,
        content
      })
      if (!error) {
        state.importName = file.name.replace(/\.json$/i, '') || file.name
        state.importSummary = data || null
        state.showImportSummary = true
        toast.add({ title: '导入成功', color: 'success' })
        loadData()
      }
    } finally {
      state.importing = false
    }
  }
  reader.readAsText(file)
}

const openTestModal = (record: any) => {
  state.testPreset = record
  state.testForm = {
    model_id: undefined,
    mode: 'impersonation',
    content: '',
    char_name: '',
    user_name: '',
    group_name: ''
  }
  state.testErrorMsg = ''
  state.testResult = ''
  state.showTest = true
  loadTestModels()
}

const loadTestModels = async () => {
  state.testModelsLoading = true
  try {
    const { error, data } = await getCommonModelList({ ty: 0 })
    if (!error) {
      state.testModels = (data?.list || [])
        .filter((item: any) => item.state === 2)
        .map((item: any) => ({
          label: item.name,
          value: item.id,
          description: item.m || undefined
        }))
    }
  } finally {
    state.testModelsLoading = false
  }
}

const closeTestModal = () => {
  state.showTest = false
  state.testPreset = null
  state.testErrorMsg = ''
  state.testResult = ''
}

const runTrigger = async () => {
  if (!state.testPreset?.id) {
    state.testErrorMsg = '请选择预设'
    return
  }
  if (!state.testForm.model_id) {
    state.testErrorMsg = '请选择模型'
    return
  }

  state.testErrorMsg = ''
  state.testResult = ''
  state.testLoading = true
  try {
    const formData = new FormData()
    formData.append('preset_id', String(state.testPreset.id))
    formData.append('model_id', String(state.testForm.model_id))
    formData.append('mode', state.testForm.mode)
    if (state.testForm.content.trim()) {
      formData.append('content', state.testForm.content.trim())
    }
    if (state.testForm.char_name.trim()) {
      formData.append('char_name', state.testForm.char_name.trim())
    }
    if (state.testForm.user_name.trim()) {
      formData.append('user_name', state.testForm.user_name.trim())
    }
    if (state.testForm.group_name.trim()) {
      formData.append('group_name', state.testForm.group_name.trim())
    }

    const { error, data } = await triggerCommonModelPreset(formData)
    if (error) {
      state.testErrorMsg = error.msg
      return
    }
    state.testResult = data?.content || ''
  } finally {
    state.testLoading = false
  }
}

const openTrialModal = (record: any) => {
  state.trialPreset = record
  state.trialForm = {
    model_id: undefined,
    card_json: '',
    input: '',
    user_name: '',
    strict_st: false
  }
  state.trialErrorMsg = ''
  state.trialResult = null
  state.showTrial = true
  loadTestModels()
}

const closeTrialModal = () => {
  state.showTrial = false
  state.trialPreset = null
  state.trialErrorMsg = ''
  state.trialResult = null
}

const runTrial = async () => {
  if (!state.trialPreset?.id) {
    state.trialErrorMsg = '请选择预设'
    return
  }
  if (!state.trialForm.model_id) {
    state.trialErrorMsg = '请选择模型'
    return
  }
  if (!state.trialForm.card_json.trim()) {
    state.trialErrorMsg = '请填写测试角色卡 JSON'
    return
  }
  if (!state.trialForm.input.trim()) {
    state.trialErrorMsg = '请填写本轮输入'
    return
  }

  state.trialErrorMsg = ''
  state.trialResult = null
  state.trialLoading = true
  try {
    const formData = new FormData()
    formData.append('preset_id', String(state.trialPreset.id))
    formData.append('model_id', String(state.trialForm.model_id))
    formData.append('card_json', state.trialForm.card_json.trim())
    formData.append('input', state.trialForm.input.trim())
    if (state.trialForm.user_name.trim()) {
      formData.append('user_name', state.trialForm.user_name.trim())
    }
    if (state.trialForm.strict_st) {
      formData.append('strict_st', '1')
    }

    const { error, data } = await trialCommonModelPreset(formData)
    if (error) {
      state.trialErrorMsg = error.msg
      return
    }
    state.trialResult = data || null
  } finally {
    state.trialLoading = false
  }
}

const closeImportSummary = () => {
  state.showImportSummary = false
  state.importSummary = null
  state.importName = ''
}

const openEditModal = (record?: any) => {
  state.currentForm = record ? cloneDeep(record) : { state: 2 }
  state.isDialog = true
}

const delRowConfirm = async (record: any) => {
  dialog.open({
    color: 'error',
    title: '删除预设',
    description: `确定要删除「${record.name}」吗？`,
    onPositiveClick: async () => {
      const { error } = await removeCommonModelPreset({ id: record.id })
      if (!error) {
        toast.add({ title: '删除成功', color: 'success' })
        loadData()
      }
    }
  })
}

const refresh = () => {
  state.isDialog = false
  loadData()
}

onMounted(() => loadData())
</script>

<template>
  <DashboardLayout>
    <template #actions>
      <input
        ref="importInputRef"
        type="file"
        accept=".json"
        class="hidden"
        @change="handleImportST"
      >
      <UButton
        label="导入酒馆预设"
        icon="i-lucide-upload"
        :loading="state.importing"
        @click="importInputRef?.click()"
      />
      <UButton label="新增" icon="i-lucide-plus" @click="openEditModal()" />
    </template>

    <!-- 加载中 -->
    <div v-if="state.loading" class="flex items-center justify-center py-20">
      <UIcon name="i-lucide-loader" class="w-8 h-8 animate-spin text-(--ui-text-muted)" />
    </div>

    <!-- 卡片列表 -->
    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      <div
        v-for="item in state.list"
        :key="item.id"
        class="p-4 rounded-xl bg-(--ui-bg-elevated) border border-(--ui-border) hover:border-(--ui-primary) transition-all"
      >
        <!-- 头部 -->
        <div class="flex items-center justify-between mb-3">
          <div class="flex items-center gap-2">
            <div class="w-8 h-8 rounded-lg bg-(--ui-primary)/10 flex items-center justify-center">
              <UIcon name="i-lucide-settings-2" class="w-4 h-4 text-(--ui-primary)" />
            </div>
            <div>
              <div class="font-medium">
                {{ item.name }}
              </div>
              <div class="text-xs text-(--ui-text-muted)">
                ID: {{ item.id }}
              </div>
            </div>
          </div>
          <div class="flex flex-col items-end gap-1">
            <UBadge :color="typeMap[item.ty]?.[1] || 'neutral'" variant="solid">
              {{ typeMap[item.ty]?.[0] || '未知' }}
            </UBadge>
            <UBadge :color="stateMap[item.state]?.[1] || 'neutral'" variant="subtle">
              {{ stateMap[item.state]?.[0] || '未知' }}
            </UBadge>
          </div>
        </div>

        <!-- 时间 -->
        <div class="text-xs text-(--ui-text-muted) mb-3">
          更新于 {{ formatToDateTime(item.updated_at) }}
        </div>

        <!-- 操作 -->
        <div class="flex items-center justify-end gap-2 pt-3 border-t border-(--ui-border)">
          <UButton
            size="xs"
            color="neutral"
            variant="ghost"
            icon="i-lucide-flask-conical"
            label="测试"
            @click="openTestModal(item)"
          />
          <UButton
            size="xs"
            color="neutral"
            variant="ghost"
            icon="i-lucide-terminal"
            label="试跑"
            @click="openTrialModal(item)"
          />
          <UButton
            size="xs"
            color="neutral"
            variant="ghost"
            icon="i-lucide-pencil"
            label="编辑"
            @click="openEditModal(item)"
          />
          <UButton
            size="xs"
            color="error"
            variant="ghost"
            icon="i-lucide-trash-2"
            label="删除"
            @click="delRowConfirm(item)"
          />
        </div>
      </div>
    </div>

    <!-- 空状态 -->
    <div v-if="!state.loading && state.list.length === 0" class="text-center py-20 text-(--ui-text-muted)">
      <UIcon name="i-lucide-settings" class="w-12 h-12 mx-auto mb-2 opacity-50" />
      <p>暂无模型预设</p>
    </div>
  </DashboardLayout>

  <CommonModelPresetEdit
    v-model:dialog="state.isDialog"
    :current-form="state.currentForm"
    @refresh="refresh"
  />

  <!-- 导入预览确认 -->
  <UModal v-model:open="state.showImportSummary" :ui="{ content: 'sm:max-w-md', footer: 'justify-end' }">
    <template #header>
      <div class="flex items-center gap-2">
        <UIcon name="i-lucide-upload" class="w-5 h-5 text-(--ui-primary)" />
        <span class="font-semibold">导入预览</span>
      </div>
    </template>

    <template #body>
      <div class="space-y-4">
        <p class="text-sm">
          「{{ state.importName }}」导入成功，解析结果如下：
        </p>

        <dl class="space-y-2 text-sm">
          <div class="flex justify-between gap-4">
            <dt class="text-(--ui-text-muted)">提示词总数</dt>
            <dd class="font-medium">{{ state.importSummary?.summary?.prompts ?? 0 }}</dd>
          </div>
          <div class="flex justify-between gap-4">
            <dt class="text-(--ui-text-muted)">启用提示词</dt>
            <dd class="font-medium">{{ state.importSummary?.summary?.enabled_prompts ?? 0 }}</dd>
          </div>
          <div class="flex justify-between gap-4">
            <dt class="text-(--ui-text-muted)">顺序配置</dt>
            <dd class="font-medium">{{ state.importSummary?.summary?.prompt_orders ?? 0 }}</dd>
          </div>
          <div class="flex justify-between gap-4">
            <dt class="text-(--ui-text-muted)">正则脚本</dt>
            <dd class="font-medium">{{ state.importSummary?.summary?.regex ?? 0 }}</dd>
          </div>
          <div class="flex justify-between gap-4">
            <dt class="text-(--ui-text-muted)">助手预填充</dt>
            <dd class="font-medium">{{ state.importSummary?.summary?.assistant_prefill ? '有' : '无' }}</dd>
          </div>
        </dl>
      </div>
    </template>

    <template #footer>
      <UButton label="确定" @click="closeImportSummary" />
    </template>
  </UModal>

  <!-- 模板触发测试 -->
  <UModal v-model:open="state.showTest" :ui="{ content: 'sm:max-w-2xl', footer: 'justify-end' }">
    <template #header>
      <div class="flex items-center gap-2">
        <UIcon name="i-lucide-flask-conical" class="w-5 h-5 text-(--ui-primary)" />
        <span class="font-semibold">模板触发测试</span>
      </div>
    </template>

    <template #body>
      <div class="space-y-4">
        <div class="text-sm">
          预设：<span class="font-medium">{{ state.testPreset?.name }}</span>
        </div>

        <div class="grid grid-cols-2 gap-4">
          <UFormField label="模型" required>
            <USelect
              v-model="state.testForm.model_id"
              :items="state.testModels"
              :loading="state.testModelsLoading"
              placeholder="选择聊天模型"
              class="w-full"
            />
          </UFormField>
          <UFormField label="模板" required>
            <USelect
              v-model="state.testForm.mode"
              :items="triggerModeOptions"
              placeholder="选择模板"
              class="w-full"
            />
          </UFormField>
        </div>

        <UFormField label="用户输入">
          <UTextarea
            v-model="state.testForm.content"
            :rows="3"
            placeholder="可选，作为 user 消息一起发送"
          />
        </UFormField>

        <div class="grid grid-cols-3 gap-4">
          <UFormField label="角色名">
            <UInput v-model="state.testForm.char_name" placeholder="Character" />
          </UFormField>
          <UFormField label="用户名">
            <UInput v-model="state.testForm.user_name" placeholder="User" />
          </UFormField>
          <UFormField label="群名">
            <UInput v-model="state.testForm.group_name" placeholder="Group" />
          </UFormField>
        </div>

        <UAlert
          v-if="state.testErrorMsg"
          color="error"
          variant="subtle"
          icon="i-lucide-triangle-alert"
          :title="state.testErrorMsg"
        />

        <div v-if="state.testResult" class="space-y-2">
          <div class="text-sm font-medium text-(--ui-text-highlighted)">生成结果</div>
          <div class="rounded-lg bg-(--ui-bg) border border-(--ui-border) p-3 text-sm whitespace-pre-wrap break-words max-h-72 overflow-y-auto">
            {{ state.testResult }}
          </div>
        </div>
      </div>
    </template>

    <template #footer>
      <UButton
        label="关闭"
        color="neutral"
        variant="outline"
        @click="closeTestModal"
      />
      <UButton
        label="触发测试"
        icon="i-lucide-play"
        :loading="state.testLoading"
        :disabled="state.testLoading"
        @click="runTrigger"
      />
    </template>
  </UModal>

  <!-- 完整试跑预设 -->
  <UModal v-model:open="state.showTrial" :ui="{ content: 'sm:max-w-3xl', footer: 'justify-end' }">
    <template #header>
      <div class="flex items-center gap-2">
        <UIcon name="i-lucide-terminal" class="w-5 h-5 text-(--ui-primary)" />
        <span class="font-semibold">完整试跑预设</span>
      </div>
    </template>

    <template #body>
      <div class="space-y-4">
        <div class="text-sm">
          预设：<span class="font-medium">{{ state.trialPreset?.name }}</span>
        </div>

        <div class="grid grid-cols-2 gap-4">
          <UFormField label="模型" required>
            <USelect
              v-model="state.trialForm.model_id"
              :items="state.testModels"
              :loading="state.testModelsLoading"
              placeholder="选择聊天模型"
              class="w-full"
            />
          </UFormField>
          <UFormField label="用户名">
            <UInput v-model="state.trialForm.user_name" placeholder="User" />
          </UFormField>
        </div>

        <UFormField label="测试角色卡 JSON" required hint="支持 V1 / V2 / V3">
          <UTextarea
            v-model="state.trialForm.card_json"
            :rows="8"
            placeholder="粘贴角色卡 JSON"
          />
        </UFormField>

        <UFormField label="本轮输入" required>
          <UTextarea
            v-model="state.trialForm.input"
            :rows="3"
            placeholder="输入本轮用户消息"
          />
        </UFormField>

        <UFormField label="严格 ST">
          <div class="flex items-center h-9">
            <USwitch v-model="state.trialForm.strict_st" />
            <span class="ml-2 text-sm">{{ state.trialForm.strict_st ? '开启' : '关闭' }}</span>
          </div>
        </UFormField>

        <UAlert
          v-if="state.trialErrorMsg"
          color="error"
          variant="subtle"
          icon="i-lucide-triangle-alert"
          :title="state.trialErrorMsg"
        />

        <div v-if="state.trialResult" class="space-y-3">
          <div class="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            <span>
              真实模型：<span class="font-medium">{{ state.trialResult.model_used || '-' }}</span>
            </span>
            <span>
              后端 ID：<span class="font-medium">{{ state.trialResult.backend_id ?? '-' }}</span>
            </span>
          </div>

          <div v-if="state.trialResult.diagnostics?.length" class="space-y-1">
            <div class="text-xs font-medium text-(--ui-text-muted)">Diagnostics</div>
            <div
              v-for="(item, index) in state.trialResult.diagnostics"
              :key="index"
              class="rounded bg-(--ui-bg) px-2 py-1 font-mono text-xs text-(--ui-text-muted)"
            >
              {{ item }}
            </div>
          </div>

          <div class="space-y-2">
            <div class="text-sm font-medium text-(--ui-text-highlighted)">生成结果</div>
            <div class="rounded-lg bg-(--ui-bg) border border-(--ui-border) p-3 text-sm whitespace-pre-wrap break-words max-h-80 overflow-y-auto">
              {{ state.trialResult.content }}
            </div>
          </div>
        </div>
      </div>
    </template>

    <template #footer>
      <UButton
        label="关闭"
        color="neutral"
        variant="outline"
        @click="closeTrialModal"
      />
      <UButton
        label="开始试跑"
        icon="i-lucide-terminal"
        :loading="state.trialLoading"
        :disabled="state.trialLoading"
        @click="runTrial"
      />
    </template>
  </UModal>
</template>
