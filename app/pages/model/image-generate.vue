<script setup lang="ts">
import { adminImageGenerate, getCommonModelList } from '@/api'

definePageMeta({ layout: 'app' })
defineOptions({ name: 'ModelImageGenerate' })

const toast = useToast()
const fileInputRef = useTemplateRef('fileInputRef')

type Mode = 'txt2img' | 'img2img'

interface ModelOption {
  label: string
  value: number
  description?: string
}

interface GenerateResult {
  prompt_id?: string
  filename?: string
  mime_type?: string
  image_base64?: string
  backend_id?: number
  backend_name?: string
  model?: string
  mode?: string
  dataUrl: string
  downloadName: string
}

const tabs = [
  { label: '文生图', value: 'txt2img' as Mode },
  { label: '图生图', value: 'img2img' as Mode }
]

const sizePresets = [
  { label: '1152×1536', width: 1152, height: 1536 },
  { label: '1344×1344', width: 1344, height: 1344 },
  { label: '1024×1536', width: 1024, height: 1536 },
  { label: '1600×896', width: 1600, height: 896 }
]

const state = reactive({
  mode: 'txt2img' as Mode,
  modelId: undefined as number | undefined,
  modelsLoading: false,
  models: [] as ModelOption[],
  prompt: '',
  negativePrompt: '',
  width: 1152 as number | undefined,
  height: 1536 as number | undefined,
  steps: undefined as number | undefined,
  cfg: undefined as number | undefined,
  denoise: 0.6 as number | undefined,
  seed: '',
  style: '',
  filenamePrefix: '',
  showAdvanced: false,
  sourceImage: null as File | null,
  sourceImagePreview: '',
  generating: false,
  errorMsg: '',
  result: null as GenerateResult | null
})

const loadModels = async () => {
  state.modelsLoading = true
  try {
    const { error, data } = await getCommonModelList({ ty: 5 })
    if (!error) {
      state.models = (data?.list || [])
        .filter((item: any) => item.state === 2)
        .map((item: any) => ({
          label: item.name,
          value: item.id,
          description: item.m || undefined
        }))
    }
  } finally {
    state.modelsLoading = false
  }
}

const applySize = (preset: { width: number, height: number }) => {
  state.width = preset.width
  state.height = preset.height
}

const validateSourceImage = (file: File) => {
  if (!file.type.startsWith('image/')) {
    toast.add({ title: '请选择图片文件', color: 'error' })
    return false
  }
  if (file.size > 32 * 1024 * 1024) {
    toast.add({ title: '原图不能超过 32MB', color: 'error' })
    return false
  }
  return true
}

const setSourceImage = (file?: File | null) => {
  if (!file || !validateSourceImage(file)) return
  if (state.sourceImagePreview) {
    URL.revokeObjectURL(state.sourceImagePreview)
  }
  state.sourceImage = file
  state.sourceImagePreview = URL.createObjectURL(file)
}

const onFileInput = (event: Event) => {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  input.value = ''
  setSourceImage(file)
}

const onDrop = (event: DragEvent) => {
  setSourceImage(event.dataTransfer?.files?.[0])
}

const clearSourceImage = () => {
  if (state.sourceImagePreview) {
    URL.revokeObjectURL(state.sourceImagePreview)
  }
  state.sourceImage = null
  state.sourceImagePreview = ''
}

const randomSeed = () => String(Math.floor(Math.random() * 2_147_483_647))

const normalizeErrorMsg = (msg?: string) => {
  const raw = String(msg || '')
  const match = raw.match(/^fyi\[(.*?)]\s*(.*)$/)
  return match ? `${match[1]}${match[2]}`.trim() : raw
}

const buildFormData = () => {
  const fd = new FormData()
  fd.append('mode', state.mode)
  if (state.modelId != null) {
    fd.append('model_id', String(state.modelId))
  }
  fd.append('prompt', state.prompt.trim())
  if (state.negativePrompt.trim()) {
    fd.append('negative_prompt', state.negativePrompt.trim())
  }

  const appendNumber = (key: string, value: number | undefined) => {
    if (value != null && !Number.isNaN(Number(value))) {
      fd.append(key, String(value))
    }
  }

  appendNumber('width', state.width)
  appendNumber('height', state.height)
  appendNumber('steps', state.steps)
  appendNumber('cfg', state.cfg)
  if (state.mode === 'img2img') {
    appendNumber('denoise', state.denoise)
  }

  if (state.seed.trim()) {
    fd.append('seed', state.seed.trim())
  }
  if (state.style.trim()) {
    fd.append('style', state.style.trim())
  }
  if (state.filenamePrefix.trim()) {
    fd.append('filename_prefix', state.filenamePrefix.trim())
  }

  if (state.mode === 'img2img' && state.sourceImage) {
    fd.append('image', state.sourceImage)
    fd.append('image_filename', state.sourceImage.name)
  }
  return fd
}

const extensionFromMime = (mime?: string) => {
  switch (mime) {
    case 'image/jpeg':
    case 'image/jpg':
      return 'jpg'
    case 'image/webp':
      return 'webp'
    case 'image/gif':
      return 'gif'
    default:
      return 'png'
  }
}

const buildDownloadName = (data: any) => {
  const base = data?.filename || `image-${Date.now()}`
  const name = base.replace(/\.[^./\\]+$/, '')
  return `${name}.${extensionFromMime(data?.mime_type)}`
}

const doGenerate = async (randomizeSeed: boolean) => {
  state.errorMsg = ''

  if (!state.prompt.trim()) {
    state.errorMsg = 'prompt不能为空'
    return
  }
  if (state.mode === 'img2img' && !state.sourceImage) {
    state.errorMsg = '图生图必须上传image'
    return
  }

  if (randomizeSeed || !state.seed.trim()) {
    state.seed = randomSeed()
  }

  state.generating = true
  try {
    const { error, data } = await adminImageGenerate(buildFormData())
    if (error) {
      state.errorMsg = normalizeErrorMsg(error.msg)
      return
    }

    const mime = data?.mime_type || 'image/png'
    const rawBase64 = data?.image_base64 || ''
    const dataUrl = rawBase64.startsWith('data:')
      ? rawBase64
      : `data:${mime};base64,${rawBase64}`

    state.result = {
      ...data,
      dataUrl,
      downloadName: buildDownloadName(data)
    }
  } finally {
    state.generating = false
  }
}

const onGenerate = () => doGenerate(false)

const onRegenerate = () => doGenerate(true)

const downloadResult = () => {
  if (!state.result) return
  const a = document.createElement('a')
  a.href = state.result.dataUrl
  a.download = state.result.downloadName
  document.body.appendChild(a)
  a.click()
  a.remove()
}

onBeforeUnmount(() => {
  if (state.sourceImagePreview) {
    URL.revokeObjectURL(state.sourceImagePreview)
  }
})

onMounted(loadModels)
</script>

<template>
  <DashboardLayout>
    <div class="max-w-5xl mx-auto space-y-5 pb-10">
      <UTabs
        v-model="state.mode"
        :items="tabs"
        :content="false"
        class="w-fit"
      />

      <!-- 基础设置 -->
      <div class="p-5 rounded-xl bg-(--ui-bg-elevated) border border-(--ui-border) space-y-5">
        <div class="flex items-center gap-2">
          <UIcon name="i-lucide-sliders-horizontal" class="w-4 h-4 text-(--ui-primary)" />
          <span class="text-sm font-medium text-(--ui-text-highlighted)">基础设置</span>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div class="space-y-4">
            <UFormField label="模型" hint="留空使用系统默认生图模型">
              <USelect
                v-model="state.modelId"
                :items="state.models"
                :loading="state.modelsLoading"
                :disabled="state.generating"
                placeholder="选择生图模型（可选）"
                class="w-full"
              />
            </UFormField>

            <UFormField label="提示词" required>
              <UTextarea
                v-model="state.prompt"
                :rows="5"
                :disabled="state.generating"
                placeholder="描述要生成的画面，例如：一个穿红色旗袍的女孩，夜景，竖构图"
              />
            </UFormField>

            <UFormField label="反向提示词">
              <UTextarea
                v-model="state.negativePrompt"
                :rows="3"
                :disabled="state.generating"
                placeholder="不希望出现的内容，例如：低质量，模糊"
              />
            </UFormField>
          </div>

          <div>
            <div v-if="state.mode === 'img2img'" class="space-y-4">
              <UFormField label="原图" required hint="支持拖拽上传，常见图片格式，最大 32MB">
                <div
                  class="rounded-lg border border-dashed border-(--ui-border) bg-(--ui-bg) p-4 min-h-56 flex flex-col items-center justify-center text-center transition-colors hover:border-(--ui-primary)"
                  @dragover.prevent
                  @drop.prevent="onDrop"
                >
                  <input
                    ref="fileInputRef"
                    type="file"
                    accept="image/*"
                    class="hidden"
                    @change="onFileInput"
                  >

                  <template v-if="!state.sourceImagePreview">
                    <UIcon name="i-lucide-image-plus" class="w-10 h-10 text-(--ui-text-muted)" />
                    <p class="mt-3 text-sm text-(--ui-text-muted)">
                      点击选择或拖拽图片到这里
                    </p>
                    <UButton
                      size="sm"
                      color="neutral"
                      variant="outline"
                      label="选择图片"
                      class="mt-4"
                      @click="fileInputRef?.click()"
                    />
                  </template>

                  <template v-else>
                    <img
                      :src="state.sourceImagePreview"
                      alt="原图预览"
                      class="max-h-72 max-w-full rounded-lg object-contain"
                    >
                    <div class="mt-4 flex items-center gap-2">
                      <UButton
                        size="sm"
                        color="neutral"
                        variant="outline"
                        label="重新选择"
                        @click="fileInputRef?.click()"
                      />
                      <UButton
                        size="sm"
                        color="error"
                        variant="ghost"
                        label="移除"
                        @click="clearSourceImage"
                      />
                    </div>
                  </template>
                </div>
              </UFormField>
            </div>

            <div v-else class="rounded-lg border border-(--ui-border) bg-(--ui-bg) p-4 min-h-56 flex flex-col items-center justify-center text-center">
              <UIcon name="i-lucide-sparkles" class="w-10 h-10 text-(--ui-text-muted)" />
              <p class="mt-3 text-sm text-(--ui-text-muted)">
                文生图模式，无需上传原图
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- 高级参数 -->
      <div class="p-5 rounded-xl bg-(--ui-bg-elevated) border border-(--ui-border)">
        <UButton
          variant="ghost"
          color="neutral"
          :icon="state.showAdvanced ? 'i-lucide-chevron-up' : 'i-lucide-chevron-down'"
          :label="state.showAdvanced ? '收起高级参数' : '高级参数'"
          @click="state.showAdvanced = !state.showAdvanced"
        />

        <div v-if="state.showAdvanced" class="pt-5 space-y-5">
          <div>
            <div class="text-xs text-(--ui-text-muted) mb-2">常用尺寸</div>
            <div class="flex flex-wrap gap-2">
              <UButton
                v-for="preset in sizePresets"
                :key="preset.label"
                size="xs"
                color="neutral"
                variant="outline"
                :label="preset.label"
                @click="applySize(preset)"
              />
            </div>
          </div>

          <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <UFormField label="宽度">
              <UInput
                v-model.number="state.width"
                type="number"
                :min="64"
                :max="4096"
                :disabled="state.generating"
                placeholder="width"
              />
            </UFormField>
            <UFormField label="高度">
              <UInput
                v-model.number="state.height"
                type="number"
                :min="64"
                :max="4096"
                :disabled="state.generating"
                placeholder="height"
              />
            </UFormField>
            <UFormField label="采样步数">
              <UInput
                v-model.number="state.steps"
                type="number"
                :min="1"
                :max="100"
                :disabled="state.generating"
                placeholder="steps"
              />
            </UFormField>
            <UFormField label="提示词相关性">
              <UInput
                v-model.number="state.cfg"
                type="number"
                :min="1"
                :max="30"
                :step="0.5"
                :disabled="state.generating"
                placeholder="cfg"
              />
            </UFormField>
            <UFormField v-if="state.mode === 'img2img'" label="重绘幅度">
              <UInput
                v-model.number="state.denoise"
                type="number"
                :min="0"
                :max="1"
                :step="0.1"
                :disabled="state.generating"
                placeholder="denoise"
              />
            </UFormField>
            <UFormField label="随机种子" hint="留空自动随机，重新生成会更换随机 seed">
              <UInput
                v-model="state.seed"
                :disabled="state.generating"
                placeholder="seed"
              />
            </UFormField>
            <UFormField label="风格">
              <UInput
                v-model="state.style"
                :disabled="state.generating"
                placeholder="style"
              />
            </UFormField>
            <UFormField label="文件名前缀">
              <UInput
                v-model="state.filenamePrefix"
                :disabled="state.generating"
                placeholder="filename_prefix"
              />
            </UFormField>
          </div>
        </div>
      </div>

      <!-- 操作 -->
      <div class="flex items-center gap-3">
        <UButton
          icon="i-lucide-sparkles"
          label="生成"
          :loading="state.generating"
          :disabled="state.generating"
          @click="onGenerate"
        />
        <UButton
          v-if="state.result"
          icon="i-lucide-refresh-cw"
          color="neutral"
          variant="outline"
          label="重新生成"
          :loading="state.generating"
          :disabled="state.generating"
          @click="onRegenerate"
        />
      </div>

      <UAlert
        v-if="state.errorMsg"
        color="error"
        variant="subtle"
        icon="i-lucide-triangle-alert"
        :title="state.errorMsg"
      />

      <!-- 生成结果 -->
      <div
        v-if="state.result"
        class="p-5 rounded-xl bg-(--ui-bg-elevated) border border-(--ui-border)"
      >
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div class="rounded-lg bg-(--ui-bg) border border-(--ui-border) p-3 flex items-center justify-center min-h-64">
            <img
              :src="state.result.dataUrl"
              alt="生成结果"
              class="max-h-[480px] max-w-full rounded-lg object-contain"
            >
          </div>

          <div class="space-y-4">
            <div class="flex items-center gap-2">
              <UIcon name="i-lucide-image" class="w-4 h-4 text-(--ui-primary)" />
              <span class="text-sm font-medium text-(--ui-text-highlighted)">生成信息</span>
            </div>

            <dl class="space-y-2 text-sm">
              <div class="flex justify-between gap-4">
                <dt class="text-(--ui-text-muted)">模型</dt>
                <dd class="font-mono text-right">{{ state.result.model || '-' }}</dd>
              </div>
              <div class="flex justify-between gap-4">
                <dt class="text-(--ui-text-muted)">模式</dt>
                <dd>{{ state.result.mode || '-' }}</dd>
              </div>
              <div class="flex justify-between gap-4">
                <dt class="text-(--ui-text-muted)">后端</dt>
                <dd>{{ state.result.backend_name || '-' }}</dd>
              </div>
              <div class="flex justify-between gap-4">
                <dt class="text-(--ui-text-muted)">MIME</dt>
                <dd class="font-mono">{{ state.result.mime_type || '-' }}</dd>
              </div>
              <div class="flex justify-between gap-4">
                <dt class="text-(--ui-text-muted)">seed</dt>
                <dd class="font-mono">{{ state.seed || '-' }}</dd>
              </div>
              <div class="flex justify-between gap-4">
                <dt class="text-(--ui-text-muted)">文件名</dt>
                <dd class="font-mono break-all text-right">{{ state.result.filename || '-' }}</dd>
              </div>
            </dl>

            <div class="flex flex-wrap gap-2 pt-2">
              <UButton
                icon="i-lucide-download"
                color="neutral"
                variant="outline"
                label="下载图片"
                @click="downloadResult"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </DashboardLayout>
</template>
