<script setup lang="ts">
import { getChatPromptPreview } from '@/api'

definePageMeta({ layout: 'app' })
defineOptions({ name: 'ModelPromptPreview' })

const state = reactive({
  loading: false,
  uid: '',
  bizId: '',
  conId: '',
  modelId: '',
  tokenId: '',
  content: '',
  result: null as any
})

const loadPreview = async () => {
  if (!state.uid || !state.bizId || !state.conId || !state.modelId || !state.tokenId || !state.content) {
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
</script>

<template>
  <DashboardLayout>
    <div class="flex items-center gap-2 mb-6 flex-wrap">
      <UInput v-model="state.uid" placeholder="用户ID" class="w-28" />
      <UInput v-model="state.bizId" placeholder="角色卡ID" class="w-28" />
      <UInput v-model="state.conId" placeholder="会话ID" class="w-28" />
      <UInput v-model="state.modelId" placeholder="模型ID" class="w-28" />
      <UInput v-model="state.tokenId" placeholder="tokenID" class="w-28" />
      <UInput v-model="state.content" placeholder="本轮用户输入" class="w-64" />
      <UButton icon="i-lucide-eye" label="预览" :loading="state.loading" @click="loadPreview" />
    </div>

    <div v-if="state.result" class="space-y-4">
      <div class="grid grid-cols-3 gap-3">
        <div class="rounded-xl bg-(--ui-bg-elevated) border border-(--ui-border) p-4">
          <div class="text-xs text-(--ui-text-muted)">输入 token 估算</div>
          <div class="text-xl font-semibold">{{ state.result.input_tokens_estimate }}</div>
        </div>
        <div class="rounded-xl bg-(--ui-bg-elevated) border border-(--ui-border) p-4">
          <div class="text-xs text-(--ui-text-muted)">历史消息</div>
          <div class="text-sm">{{ state.result.included_history_messages }} / {{ state.result.original_history_messages }}（丢弃 {{ state.result.dropped_history_messages }}）</div>
        </div>
        <div class="rounded-xl bg-(--ui-bg-elevated) border border-(--ui-border) p-4">
          <div class="text-xs text-(--ui-text-muted)">上下文 / 预留输出</div>
          <div class="text-sm">{{ state.result.max_context_tokens }} / {{ state.result.reserved_output_tokens }}</div>
        </div>
      </div>

      <div v-if="state.result.error" class="text-sm text-red-500">{{ state.result.error }}</div>

      <div class="rounded-xl bg-(--ui-bg-elevated) border border-(--ui-border) p-4">
        <div class="text-xs text-(--ui-text-muted) mb-2">完整 Prompt</div>
        <pre class="whitespace-pre-wrap break-words text-xs leading-relaxed max-h-[70vh] overflow-auto">{{ state.result.prompt_text }}</pre>
      </div>
    </div>
  </DashboardLayout>
</template>
