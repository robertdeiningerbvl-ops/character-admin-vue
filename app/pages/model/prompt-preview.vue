<script setup lang="ts">
import {
  getAmusementChatHistory,
  getChatPromptPreview,
  getCommonModelList,
  getCommonModelTokenList
} from '@/api'

definePageMeta({ layout: 'app' })
defineOptions({ name: 'ModelPromptPreview' })

const toast = useToast()

const state = reactive({
  loading: false,
  fetchingInput: false,
  uid: '',
  bizId: '',
  conId: '',
  modelId: '' as any,
  tokenId: '' as any,
  content: '',
  models: [] as any[],
  tokens: [] as any[],
  result: null as any
})

const modelOptions = computed(() =>
  state.models
    .filter((item: any) => item.state === 2)
    .map((item: any) => ({ label: item.name || String(item.id), value: item.id }))
)

const tokenOptions = computed(() =>
  state.tokens.map((item: any) => ({ label: item.name || String(item.id), value: item.id }))
)

const loadModels = async () => {
  const { data } = await getCommonModelList({ ty: 0 })
  state.models = data?.list || []
}

const loadTokens = async () => {
  if (!state.modelId) {
    state.tokens = []
    state.tokenId = ''
    return
  }
  const { data } = await getCommonModelTokenList({ biz_id: state.modelId })
  state.tokens = data?.list || []
  state.tokenId = state.tokens[0]?.id ?? ''
}

watch(() => state.modelId, loadTokens)

const fetchLastUserInput = async () => {
  if (!state.uid || !state.bizId || !state.conId) {
    toast.add({ title: '请先填用户ID、角色卡ID、会话ID', color: 'warning' })
    return
  }
  state.fetchingInput = true
  try {
    const { data } = await getAmusementChatHistory({
      uid: state.uid,
      biz_id: state.bizId,
      con_id: state.conId,
      page: 1,
      pagesize: 20
    })
    const list = data?.history || []
    const lastUser = [...list].reverse().find((item: any) => item.role === 'user')
    state.content = lastUser?.content || ''
    if (!lastUser) toast.add({ title: '没有找到用户消息', color: 'warning' })
  } finally {
    state.fetchingInput = false
  }
}

const copyPrompt = async () => {
  if (!state.result?.prompt_text) return
  await navigator.clipboard.writeText(state.result.prompt_text)
  toast.add({ title: '已复制', color: 'success' })
}

const loadPreview = async () => {
  if (!state.uid || !state.bizId || !state.conId || !state.modelId || !state.tokenId || !state.content) {
    toast.add({ title: '请补全参数', color: 'warning' })
    return
  }
  state.loading = true
  try {
    const { data } = await getChatPromptPreview({
      uid: state.uid,
      biz_id: state.bizId,
      con_id: state.conId,
      model_id: state.modelId,
      token_id: state.tokenId,
      content: state.content
    })
    state.result = data || null
  } finally {
    state.loading = false
  }
}

onMounted(loadModels)
</script>

<template>
  <DashboardLayout>
    <div class="flex items-center gap-2 mb-6 flex-wrap">
      <UInput v-model="state.uid" placeholder="用户ID" class="w-28" />
      <UInput v-model="state.bizId" placeholder="角色卡ID" class="w-28" />
      <UInput v-model="state.conId" placeholder="会话ID" class="w-28" />
      <USelect
        v-model="state.modelId"
        :options="modelOptions"
        placeholder="模型"
        class="w-44"
      />
      <USelect
        v-model="state.tokenId"
        :options="tokenOptions"
        placeholder="上下文"
        class="w-44"
      />
      <UButton
        icon="i-lucide-history"
        label="最近用户输入"
        color="neutral"
        variant="outline"
        :loading="state.fetchingInput"
        @click="fetchLastUserInput"
      />
      <UButton
        icon="i-lucide-eye"
        label="预览"
        :loading="state.loading"
        @click="loadPreview"
      />
    </div>

    <div class="mb-4">
      <UTextarea v-model="state.content" placeholder="本轮用户输入" :rows="3" />
    </div>

    <div v-if="state.result" class="space-y-4">
      <div class="flex items-center justify-between">
        <div class="grid grid-cols-3 gap-3 flex-1">
          <div class="rounded-xl bg-(--ui-bg-elevated) border border-(--ui-border) p-4">
            <div class="text-xs text-(--ui-text-muted)">
              输入 token 估算
            </div>
            <div class="text-xl font-semibold">
              {{ state.result.input_tokens_estimate }}
            </div>
          </div>
          <div class="rounded-xl bg-(--ui-bg-elevated) border border-(--ui-border) p-4">
            <div class="text-xs text-(--ui-text-muted)">
              历史消息
            </div>
            <div class="text-sm">
              {{ state.result.included_history_messages }} / {{ state.result.original_history_messages }}（丢弃 {{ state.result.dropped_history_messages }}）
            </div>
          </div>
          <div class="rounded-xl bg-(--ui-bg-elevated) border border-(--ui-border) p-4">
            <div class="text-xs text-(--ui-text-muted)">
              上下文 / 预留输出
            </div>
            <div class="text-sm">
              {{ state.result.max_context_tokens }} / {{ state.result.reserved_output_tokens }}
            </div>
          </div>
        </div>
        <UButton
          icon="i-lucide-copy"
          label="复制"
          color="neutral"
          variant="outline"
          class="ml-3"
          @click="copyPrompt"
        />
      </div>

      <div v-if="state.result.error" class="text-sm text-red-500">
        {{ state.result.error }}
      </div>

      <div class="rounded-xl bg-(--ui-bg-elevated) border border-(--ui-border) p-4">
        <div class="text-xs text-(--ui-text-muted) mb-2">
          完整 Prompt
        </div>
        <pre class="whitespace-pre-wrap break-words text-xs leading-relaxed max-h-[70vh] overflow-auto">{{ state.result.prompt_text }}</pre>
      </div>
    </div>
  </DashboardLayout>
</template>
