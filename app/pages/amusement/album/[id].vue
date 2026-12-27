<script setup lang="ts">
import { h, resolveComponent } from 'vue'
import { getAmusementSceneList, suggestAmusementScene, saveAmusementScene, removeAmusementScene, reorderAmusementScene, generateAmusementScene, retryAmusementScene, generateImagePrompt, getAmusementSceneGenerateStatus, getCommonModelList, generateAutoGallery, getAutoGalleryStatus, getAutoGalleryMemories } from '@/api'

definePageMeta({ layout: 'app' })
defineOptions({ name: 'AmusementAlbumManage' })

const route = useRoute()
const router = useRouter()
const toast = useToast()
const dialog = useDialog()

const cardId = computed(() => Number(route.params.id))

type TabKey = 'scenes' | 'albums' | 'preview' | 'memories'
const activeTab = ref<TabKey>('scenes')

const tabItems = [
  { key: 'scenes', label: '场景管理', icon: 'i-lucide-list-tree' },
  { key: 'albums', label: '图集管理', icon: 'i-lucide-library' },
  { key: 'preview', label: '图片预览', icon: 'i-lucide-images' },
  { key: 'memories', label: '回忆插图', icon: 'i-lucide-heart' }
]

const UButton = resolveComponent('UButton')

const sceneColumns = [
  {
    accessorKey: 'scene_id',
    header: '场景 ID',
    meta: { class: { th: 'w-[90px]', td: 'w-[90px]' } },
    cell: ({ row }: any) => h('span', { class: 'font-mono text-(--ui-text-muted)' }, row.original.scene_id)
  },
  {
    accessorKey: 'name',
    header: '名称',
    cell: ({ row }: any) => h('span', { class: 'font-medium' }, row.original.name || '-')
  },
  {
    accessorKey: 'description',
    header: '描述',
    cell: ({ row }: any) => h('span', { class: 'text-(--ui-text-muted) line-clamp-1' }, row.original.description || '-')
  },
  {
    accessorKey: 'album_id',
    header: '所属图集',
    cell: ({ row }: any) => h('span', { class: 'text-(--ui-text-muted)' }, albumName(row.original.album_id))
  },
  {
    accessorKey: 'images',
    header: '图片数',
    meta: { class: { th: 'w-[90px]', td: 'w-[90px]' } },
    cell: ({ row }: any) => h('span', {}, row.original.images?.length || 0)
  },
  {
    id: 'actions',
    header: '操作',
    meta: { class: { th: 'w-[130px]', td: 'w-[130px]' } },
    cell: ({ row }: any) => h('div', { class: 'text-right' }, [
      h(UButton, {
        size: 'xs',
        color: 'neutral',
        variant: 'ghost',
        icon: 'i-lucide-pencil',
        label: '编辑',
        onClick: () => openEditScene(row.original)
      }),
      h(UButton, {
        size: 'xs',
        color: 'error',
        variant: 'ghost',
        icon: 'i-lucide-trash-2',
        label: '删除',
        onClick: () => deleteScene(row.original)
      })
    ])
  }
]

const state = reactive({
  loading: false,
  sceneData: null as any,
  scenes: [] as any[],
  albums: [] as any[],
  sceneDialog: false,
  sceneRows: [] as any[],
  appearanceTags: '',
  sceneSaving: false,
  suggesting: false,
  sceneFormDialog: false,
  sceneFormIndex: -1,
  sceneForm: {
    scene_id: 0,
    name: '',
    description: '',
    prompt_tags: ''
  },
  generateDialog: false,
  generateMode: 'first_batch',
  generateAlbum: null as any,
  generateAlbumId: 0,
  generateSceneId: 0,
  generateCustomPrompt: '',
  showCustomPrompt: false,
  promptGenerating: false,
  generatedNegativePrompt: '',
  generatedModelUsed: 0,
  promptModelId: undefined as number | undefined,
  promptModelOptions: [] as { label: string, value: number }[],
  promptModelLoading: false,
  generating: false,
  taskId: '',
  taskStatus: '',
  taskImages: [] as any[],
  taskFailedScenes: [] as number[],
  taskReason: '',
  polling: null as any,
  previewImage: '',
  showPreview: false,
  autoGenerating: false,
  autoStatus: null as any,
  autoPolling: null as any,
  memories: [] as any[]
})

const albumName = (albumId: number) => {
  if (!albumId) return '未归属图集'
  return state.albums.find(album => album.album_id === albumId)?.name || `图集 ${albumId}`
}

const flattenScenes = (data: any) => {
  const map = new Map<number, any>()
  for (const scene of data?.scenes || []) {
    map.set(scene.scene_id, scene)
  }
  for (const album of data?.albums || []) {
    for (const scene of album.scenes || []) {
      map.set(scene.scene_id, scene)
    }
  }
  return [...map.values()].sort((a, b) => Number(a.scene_id) - Number(b.scene_id))
}

const loadData = async () => {
  if (!cardId.value) return
  state.loading = true
  try {
    const { error, data } = await getAmusementSceneList({ id: cardId.value })
    if (!error && data) {
      state.sceneData = data
      state.albums = data.albums || []
      state.scenes = flattenScenes(data)
      state.sceneRows = state.scenes.map(scene => ({
        scene_id: scene.scene_id,
        name: scene.name || '',
        description: scene.description || '',
        prompt_tags: scene.prompt_tags || ''
      }))
    }
  } finally {
    state.loading = false
  }
}

const openSceneEditor = () => {
  state.appearanceTags = state.sceneData?.appearance_tags || ''
  state.sceneRows = state.scenes.map(scene => ({
    scene_id: scene.scene_id,
    name: scene.name || '',
    description: scene.description || '',
    prompt_tags: scene.prompt_tags || ''
  }))
  if (state.sceneRows.length === 0) {
    state.sceneRows = [
      { scene_id: 0, name: '', description: '', prompt_tags: '' },
      { scene_id: 0, name: '', description: '', prompt_tags: '' }
    ]
  }
  state.sceneDialog = true
}

const runSuggest = async () => {
  if (!cardId.value) return
  state.suggesting = true
  try {
    const { error, data } = await suggestAmusementScene({ card_id: cardId.value })
    if (error) {
      toast.add({ title: error.msg, color: 'error' })
      return
    }

    const scenes = (data?.scenes || []).map((scene: any) => ({
      scene_id: 0,
      name: scene.name || '',
      description: scene.description || '',
      prompt_tags: scene.prompt_tags || ''
    }))
    while (scenes.length < 2) {
      scenes.push({ scene_id: 0, name: '', description: '', prompt_tags: '' })
    }

    state.sceneRows = scenes
    state.appearanceTags = data?.appearance_tags || ''
    state.sceneDialog = true
    toast.add({ title: '已填入建议，请确认后保存', color: 'success' })
  } finally {
    state.suggesting = false
  }
}

const addSceneRow = () => {
  state.sceneRows.push({ scene_id: 0, name: '', description: '', prompt_tags: '' })
}

const removeSceneRow = (index: number) => {
  state.sceneRows.splice(index, 1)
}

const moveSceneRow = (index: number, dir: -1 | 1) => {
  const target = index + dir
  if (target < 0 || target >= state.sceneRows.length) return
  const item = state.sceneRows.splice(index, 1)[0]
  state.sceneRows.splice(target, 0, item)
}

const saveScenes = async () => {
  const rows = state.sceneRows.filter(row => String(row.name || '').trim())
  if (rows.length < 1 || rows.length > 6) {
    toast.add({ title: '场景总数须在 1~6 之间', color: 'error' })
    return
  }

  const nameSet = new Set<string>()
  for (const row of rows) {
    const name = String(row.name || '').trim()
    if (nameSet.has(name)) {
      toast.add({ title: `场景名称重复：${name}`, color: 'error' })
      return
    }
    nameSet.add(name)
    if (String(row.description || '').length > 500) {
      toast.add({ title: `「${name}」的描述不能超过 500 字`, color: 'error' })
      return
    }
  }

  state.sceneSaving = true
  try {
    const { error } = await saveAmusementScene({
      card_id: cardId.value,
      scenes: JSON.stringify(rows.map(row => ({
        scene_id: Number(row.scene_id || 0),
        name: String(row.name || '').trim(),
        description: String(row.description || '').trim(),
        prompt_tags: String(row.prompt_tags || '').trim()
      }))),
      appearance_tags: state.appearanceTags.trim()
    })
    if (!error) {
      toast.add({ title: '场景清单已保存', color: 'success' })
      state.sceneDialog = false
      await loadData()
    }
  } finally {
    state.sceneSaving = false
  }
}

const openAddScene = () => {
  state.sceneFormIndex = -1
  state.sceneForm = { scene_id: 0, name: '', description: '', prompt_tags: '' }
  state.sceneFormDialog = true
}

const openEditScene = (scene: any) => {
  const index = state.sceneRows.findIndex(row => row.scene_id === scene.scene_id)
  state.sceneFormIndex = index
  state.sceneForm = {
    scene_id: scene.scene_id,
    name: scene.name || '',
    description: scene.description || '',
    prompt_tags: scene.prompt_tags || ''
  }
  state.sceneFormDialog = true
}

const saveSceneForm = async () => {
  const name = String(state.sceneForm.name || '').trim()
  if (!name) {
    toast.add({ title: '请填写场景名称', color: 'error' })
    return
  }

  const duplicate = state.sceneRows.some((row, index) =>
    index !== state.sceneFormIndex && String(row.name || '').trim() === name
  )
  if (duplicate) {
    toast.add({ title: `场景名称重复：${name}`, color: 'error' })
    return
  }
  if (String(state.sceneForm.description || '').length > 500) {
    toast.add({ title: '场景描述不能超过 500 字', color: 'error' })
    return
  }

  const formRow = {
    scene_id: state.sceneForm.scene_id,
    name,
    description: String(state.sceneForm.description || '').trim(),
    prompt_tags: String(state.sceneForm.prompt_tags || '').trim()
  }
  if (state.sceneFormIndex === -1) {
    state.sceneRows.push(formRow)
  } else {
    state.sceneRows[state.sceneFormIndex] = formRow
  }
  state.sceneFormDialog = false
  await saveScenes()
}

const deleteScene = (scene: any) => {
  dialog.open({
    color: 'error',
    title: '删除场景',
    description: `确定删除「${scene.name || scene.scene_id}」吗？删除后不再参与出图和背景切换。`,
    onPositiveClick: async () => {
      const { error } = await removeAmusementScene({
        card_id: cardId.value,
        scene_id: scene.scene_id
      })
      if (!error) {
        toast.add({ title: '场景已删除', color: 'success' })
        await loadData()
      }
    }
  })
}

const saveSceneOrder = async () => {
  const ids = state.sceneRows
    .filter(row => Number(row.scene_id) > 0)
    .map(row => Number(row.scene_id))
  if (ids.length === 0) {
    toast.add({ title: '当前没有可排序的已有场景', color: 'warning' })
    return
  }

  state.sceneSaving = true
  try {
    const { error } = await reorderAmusementScene({
      card_id: cardId.value,
      scene_ids: ids.join(',')
    })
    if (!error) {
      toast.add({ title: '场景排序已保存', color: 'success' })
      state.sceneDialog = false
      await loadData()
    }
  } finally {
    state.sceneSaving = false
  }
}

const retryFailedScene = async (sceneId: number) => {
  state.generating = true
  try {
    const { error, data } = await retryAmusementScene({
      card_id: cardId.value,
      scene_id: sceneId
    })
    if (!error) {
      state.taskId = data?.task_id || ''
      state.taskStatus = data?.status || 'pending'
      state.taskImages = []
      state.taskFailedScenes = []
      state.taskReason = ''
      if (state.taskId) pollGenerateStatus()
    }
  } finally {
    state.generating = false
  }
}

const openGenerateDialog = () => {
  state.generateMode = 'first_batch'
  state.generateAlbum = null
  state.generateAlbumId = 0
  state.generateSceneId = 0
  state.generateCustomPrompt = ''
  state.showCustomPrompt = false
  state.generatedNegativePrompt = ''
  state.generatedModelUsed = 0
  state.taskId = ''
  state.taskStatus = ''
  state.taskImages = []
  state.taskFailedScenes = []
  state.taskReason = ''
  state.generateDialog = true
}

const openAlbumGenerate = (album: any) => {
  state.generateMode = 'first_batch'
  state.generateAlbum = album
  state.generateAlbumId = album.album_id ?? album.id
  state.generateSceneId = 0
  state.generateCustomPrompt = ''
  state.showCustomPrompt = false
  state.generatedNegativePrompt = ''
  state.generatedModelUsed = 0
  state.taskId = ''
  state.taskStatus = ''
  state.taskImages = []
  state.taskFailedScenes = []
  state.taskReason = ''
  state.generateDialog = true
}

const runGeneratePrompt = async () => {
  if (!cardId.value) return
  state.promptGenerating = true
  try {
    const payload: any = { card_id: cardId.value }
    if (state.generateSceneId) {
      payload.scene_id = state.generateSceneId
    }
    if (state.promptModelId) {
      payload.model_id = state.promptModelId
    }
    const { error, data } = await generateImagePrompt(payload)
    if (error) {
      toast.add({ title: error.msg, color: 'error' })
      return
    }
    state.generateCustomPrompt = data?.positive_prompt || ''
    state.generatedNegativePrompt = data?.negative_prompt || ''
    state.generatedModelUsed = Number(data?.model_used || 0)
    state.showCustomPrompt = true
    toast.add({ title: '提示词已生成，可继续微调', color: 'success' })
  } finally {
    state.promptGenerating = false
  }
}

const loadPromptModels = async () => {
  state.promptModelLoading = true
  try {
    const { error, data } = await getCommonModelList({ ty: 0 })
    if (!error) {
      state.promptModelOptions = (data?.list || [])
        .filter((item: any) => item.state === 2)
        .map((item: any) => ({ label: item.name, value: item.id }))
    }
  } finally {
    state.promptModelLoading = false
  }
}

const clearCustomPrompt = () => {
  state.generateCustomPrompt = ''
  state.generatedNegativePrompt = ''
  state.generatedModelUsed = 0
}

const pollGenerateStatus = async () => {
  if (!state.taskId) return
  try {
    const { error, data } = await getAmusementSceneGenerateStatus({
      task_id: state.taskId,
      card_id: cardId.value
    })
    if (error) {
      state.taskStatus = 'failed'
      state.taskReason = error.msg
      return
    }
    state.taskStatus = data?.status || 'pending'
    state.taskImages = data?.images || []
    state.taskFailedScenes = data?.failed_scenes || []
    state.taskReason = data?.reason || ''
    if (data?.status === 'pending') {
      state.polling = setTimeout(pollGenerateStatus, 3000)
    } else if (data?.status === 'success') {
      toast.add({ title: '出图完成', color: 'success' })
      await loadData()
    }
  } catch {
    state.taskStatus = 'failed'
    state.taskReason = '查询任务状态失败'
  }
}

const submitGenerate = async () => {
  if (!cardId.value) return
  if (state.generateMode === 'single' && !state.generateSceneId) {
    toast.add({ title: '单张生成时请选择场景', color: 'error' })
    return
  }

  state.generating = true
  try {
    const payload: any = { card_id: cardId.value, mode: state.generateMode }
    if (state.generateMode === 'first_batch' && state.generateAlbumId) {
      payload.album_id = state.generateAlbumId
    }
    if (state.generateMode === 'single') {
      payload.scene_id = state.generateSceneId
      if (state.generateAlbumId) {
        payload.album_id = state.generateAlbumId
      }
    }
    if (state.generateCustomPrompt.trim()) {
      payload.custom_prompt = state.generateCustomPrompt.trim()
    }
    const { error, data } = await generateAmusementScene(payload)
    if (!error) {
      state.taskId = data?.task_id || ''
      state.taskStatus = data?.status || 'pending'
      state.taskImages = []
      state.taskFailedScenes = []
      state.taskReason = ''
      if (state.taskId) {
        pollGenerateStatus()
      }
    }
  } finally {
    state.generating = false
  }
}

const previewGroups = computed(() => {
  const groups: { title: string, images: any[] }[] = []
  const pushGroup = (title: string, scenes: any[]) => {
    const images = scenes.flatMap(scene =>
      (scene.images || []).map((image: any) => ({
        ...image,
        scene_name: scene.name || `场景 ${scene.scene_id}`
      }))
    )
    if (images.length > 0) groups.push({ title, images })
  }

  pushGroup('未归属图集', state.sceneData?.scenes || [])
  for (const album of state.sceneData?.albums || []) {
    pushGroup(album.name, album.scenes || [])
  }
  return groups
})

const albumSelectOptions = computed(() =>
  state.albums.map(album => ({ label: album.name, value: album.album_id }))
)

const singleAlbumOptions = computed(() => [
  { label: '不绑定图集', value: 0 },
  ...albumSelectOptions.value
])

const openImagePreview = (url: string) => {
  state.previewImage = url
  state.showPreview = true
}

onBeforeUnmount(() => {
  if (state.polling) clearTimeout(state.polling)
})

const loadAutoGalleryStatus = async () => {
  if (!cardId.value) return
  const { data, error } = await getAutoGalleryStatus({ card_id: cardId.value })
  if (!error && data) {
    state.autoStatus = data
  }
}

const loadMemories = async () => {
  if (!cardId.value) return
  const { data, error } = await getAutoGalleryMemories({ card_id: cardId.value })
  if (!error && data) {
    state.memories = data.items || []
  }
}

const runAutoGallery = async () => {
  if (!cardId.value) return
  state.autoGenerating = true
  const { error } = await generateAutoGallery({ card_id: cardId.value })
  state.autoGenerating = false
  if (!error) {
    toast.add({ title: '已加入生成队列', color: 'success' })
    await loadAutoGalleryStatus()
    startAutoGalleryPolling()
  }
}

const startAutoGalleryPolling = () => {
  stopAutoGalleryPolling()
  state.autoPolling = setInterval(async () => {
    await loadAutoGalleryStatus()
    if (state.autoStatus?.done && !state.autoStatus?.pending_image_tasks) {
      stopAutoGalleryPolling()
      await loadData()
      await loadMemories()
      toast.add({ title: '图册与回忆生成完成', color: 'success' })
    }
  }, 5000)
}

const stopAutoGalleryPolling = () => {
  if (state.autoPolling) {
    clearInterval(state.autoPolling)
    state.autoPolling = null
  }
}

onMounted(() => {
  loadData()
  loadPromptModels()
  loadAutoGalleryStatus()
  loadMemories()
})

onUnmounted(() => {
  stopAutoGalleryPolling()
})
</script>

<template>
  <DashboardLayout>
    <div class="mb-4 flex items-center gap-3">
      <UButton icon="i-lucide-arrow-left" color="neutral" variant="ghost" @click="router.push('/amusement/list')" />
      <h2 class="text-lg font-semibold">图集管理</h2>
      <UBadge color="neutral" variant="subtle">卡 ID：{{ cardId }}</UBadge>
      <UButton
        icon="i-lucide-sparkles"
        :loading="state.autoGenerating"
        class="ml-auto"
        @click="runAutoGallery"
      >
        生成图册与回忆
      </UButton>
    </div>

    <UTabs v-model="activeTab" :items="tabItems" value-key="key" :content="false" class="w-fit" />

    <div
      v-if="state.autoStatus"
      class="mt-4 p-4 rounded-lg border border-(--ui-border) bg-(--ui-bg-elevated)"
    >
      <div class="flex items-center justify-between gap-3">
        <div class="flex items-center gap-2">
          <UIcon name="i-lucide-activity" class="w-4 h-4 text-(--ui-primary)" />
          <span class="text-sm font-medium text-(--ui-text-highlighted)">图册与回忆生成进度</span>
          <UBadge
            size="xs"
            :color="state.autoStatus.done ? 'success' : 'warning'"
            variant="subtle"
          >
            {{ state.autoStatus.done ? '已补齐' : '生成中' }}
          </UBadge>
        </div>
        <UButton
          size="xs"
          color="neutral"
          variant="ghost"
          icon="i-lucide-refresh-cw"
          @click="loadAutoGalleryStatus"
        >
          刷新
        </UButton>
      </div>
      <div class="mt-3 grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
        <div>
          <div class="text-(--ui-text-muted) text-xs">图册图片</div>
          <div class="font-medium">{{ state.autoStatus.album_image_count }} 张</div>
        </div>
        <div>
          <div class="text-(--ui-text-muted) text-xs">回忆阶段</div>
          <div class="font-medium">{{ state.autoStatus.stage_count }} 个</div>
        </div>
        <div>
          <div class="text-(--ui-text-muted) text-xs">回忆插图</div>
          <div class="font-medium">{{ state.autoStatus.stage_images_done }} / {{ state.autoStatus.stage_count }}</div>
        </div>
        <div>
          <div class="text-(--ui-text-muted) text-xs">排队 / 失败</div>
          <div class="font-medium">
            {{ state.autoStatus.pending_image_tasks }} / {{ state.autoStatus.failed_image_tasks }}
          </div>
        </div>
      </div>
    </div>

    <div v-if="state.loading" class="flex items-center justify-center py-20">
      <UIcon name="i-lucide-loader" class="w-8 h-8 animate-spin text-(--ui-text-muted)" />
    </div>

    <div v-else class="pt-6">
      <!-- 场景管理 -->
      <div v-if="activeTab === 'scenes'" class="space-y-4">
        <div class="flex items-center justify-between gap-3">
          <div class="text-sm text-(--ui-text-muted)">
            共 {{ state.scenes.length }} 个场景
          </div>
          <div class="flex gap-2">
            <UButton
              size="sm"
              color="neutral"
              variant="outline"
              icon="i-lucide-wand-sparkles"
              :loading="state.suggesting"
              @click="runSuggest"
            >
              自动提取
            </UButton>
            <UButton size="sm" color="neutral" variant="outline" icon="i-lucide-plus" @click="openAddScene">
              新增场景
            </UButton>
            <UButton size="sm" color="neutral" variant="outline" icon="i-lucide-pencil" @click="openSceneEditor">
              编辑场景清单
            </UButton>
            <UButton size="sm" icon="i-lucide-sparkles" @click="openGenerateDialog">
              生成图片
            </UButton>
          </div>
        </div>

        <UTable
          :data="state.scenes"
          :columns="sceneColumns"
          empty="暂无场景"
          class="flex-1"
          :ui="{ th: 'py-2', td: 'py-2' }"
        />
      </div>

      <!-- 图集管理 -->
      <AmusementDetailAlbumManage
        v-else-if="activeTab === 'albums'"
        :card-id="cardId"
        @generate-album="openAlbumGenerate"
      />

      <!-- 回忆插图 -->
      <div v-else-if="activeTab === 'memories'" class="space-y-4">
        <div class="flex items-center justify-between gap-3">
          <div class="text-sm text-(--ui-text-muted)">
            共 {{ state.memories.length }} 个回忆阶段
          </div>
          <UButton
            size="sm"
            color="neutral"
            variant="outline"
            icon="i-lucide-refresh-cw"
            @click="loadMemories"
          >
            刷新
          </UButton>
        </div>

        <div v-if="state.memories.length === 0" class="text-center py-16 text-(--ui-text-muted)">
          暂无回忆，点右上角「生成图册与回忆」创建
        </div>

        <div v-else class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          <div
            v-for="m in state.memories"
            :key="m.id"
            class="rounded-lg overflow-hidden border border-(--ui-border) bg-(--ui-bg)"
          >
            <div class="relative aspect-square bg-(--ui-bg-elevated)">
              <img
                v-if="m.img_url"
                :src="m.img_url"
                class="w-full h-full object-cover"
                loading="lazy"
              >
              <div
                v-else
                class="w-full h-full flex items-center justify-center text-(--ui-text-dimmed)"
              >
                <UIcon name="i-lucide-image-off" class="w-6 h-6" />
              </div>
              <UBadge
                v-if="!m.img_url"
                size="xs"
                variant="subtle"
                color="warning"
                class="absolute top-2 right-2"
              >
                生成中
              </UBadge>
            </div>
            <div class="p-2 space-y-1">
              <div class="text-sm font-medium truncate">{{ m.title || '-' }}</div>
              <div class="text-xs text-(--ui-text-muted)">解锁轮数：{{ m.unlock_turns }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 图片预览 -->
      <div v-else class="space-y-6">
        <div v-if="previewGroups.length === 0" class="text-center py-20 text-(--ui-text-muted)">
          暂无图片
        </div>
        <div v-for="group in previewGroups" v-else :key="group.title" class="space-y-3">
          <div class="text-sm font-medium text-(--ui-text-highlighted)">{{ group.title }}</div>
          <div class="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            <div
              v-for="image in group.images"
              :key="image.image_id"
              class="rounded-lg overflow-hidden border border-(--ui-border) bg-(--ui-bg) cursor-zoom-in"
              @click="openImagePreview(image.img_url)"
            >
              <img :src="image.img_url" class="w-full aspect-square object-cover" loading="lazy">
              <div class="px-2 py-1 text-xs text-(--ui-text-muted) truncate">
                {{ image.scene_name }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 场景编辑弹窗 -->
    <UModal v-model:open="state.sceneDialog" :ui="{ content: 'sm:max-w-3xl', footer: 'justify-end' }">
      <template #header>
        <div class="flex items-center gap-2">
          <UIcon name="i-lucide-list-tree" class="w-5 h-5 text-(--ui-primary)" />
          <span class="font-semibold">编辑场景清单</span>
        </div>
      </template>

      <template #body>
        <div class="space-y-4">
          <UFormField label="外貌标签" hint="可选">
            <UInput v-model="state.appearanceTags" placeholder="appearance_tags" />
          </UFormField>

          <div class="flex items-center gap-2">
            <UButton
              size="sm"
              color="neutral"
              variant="outline"
              icon="i-lucide-wand-sparkles"
              :loading="state.suggesting"
              @click="runSuggest"
            >
              自动提取
            </UButton>
          </div>

          <div class="space-y-2">
            <div
              v-for="(row, index) in state.sceneRows"
              :key="index"
              class="rounded-lg border border-(--ui-border) bg-(--ui-bg) p-3 space-y-2"
            >
              <div class="flex items-center gap-2">
                <span class="text-xs text-(--ui-text-muted) w-8">#{{ index + 1 }}</span>
                <UInput v-model="row.name" placeholder="场景名称" class="flex-1" />
                <UButton size="xs" color="neutral" variant="ghost" icon="i-lucide-chevron-up" :disabled="index === 0" @click="moveSceneRow(index, -1)" />
                <UButton size="xs" color="neutral" variant="ghost" icon="i-lucide-chevron-down" :disabled="index === state.sceneRows.length - 1" @click="moveSceneRow(index, 1)" />
                <UButton size="xs" color="error" variant="ghost" icon="i-lucide-trash-2" @click="removeSceneRow(index)" />
              </div>
              <UInput v-model="row.description" placeholder="场景描述（可选）" />
              <UInput v-model="row.prompt_tags" placeholder="prompt_tags（可选）" />
            </div>
          </div>

          <UButton size="sm" color="neutral" variant="outline" icon="i-lucide-plus" @click="addSceneRow">
            添加场景
          </UButton>
        </div>
      </template>

      <template #footer>
        <UButton label="取消" color="neutral" variant="outline" @click="state.sceneDialog = false" />
        <UButton
          label="保存排序"
          color="neutral"
          variant="outline"
          :loading="state.sceneSaving"
          @click="saveSceneOrder"
        />
        <UButton label="保存" :loading="state.sceneSaving" @click="saveScenes" />
      </template>
    </UModal>

    <!-- 单个场景编辑 / 新增弹窗 -->
    <UModal v-model:open="state.sceneFormDialog" :ui="{ content: 'sm:max-w-lg', footer: 'justify-end' }">
      <template #header>
        <div class="flex items-center gap-2">
          <UIcon name="i-lucide-list-tree" class="w-5 h-5 text-(--ui-primary)" />
          <span class="font-semibold">{{ state.sceneForm.scene_id ? '编辑场景' : '新增场景' }}</span>
        </div>
      </template>

      <template #body>
        <div class="space-y-4">
          <UFormField label="场景名称" required>
            <UInput v-model="state.sceneForm.name" placeholder="如：咖啡厅" />
          </UFormField>
          <UFormField label="描述" hint="最长 500 字">
            <UTextarea v-model="state.sceneForm.description" :rows="3" />
          </UFormField>
          <UFormField label="prompt_tags" hint="可选">
            <UInput v-model="state.sceneForm.prompt_tags" placeholder="cafe, indoors" />
          </UFormField>
        </div>
      </template>

      <template #footer>
        <UButton label="取消" color="neutral" variant="outline" @click="state.sceneFormDialog = false" />
        <UButton label="保存" :loading="state.sceneSaving" @click="saveSceneForm" />
      </template>
    </UModal>

    <!-- 出图弹窗 -->
    <UModal v-model:open="state.generateDialog" :ui="{ content: 'sm:max-w-xl', footer: 'justify-end' }">
      <template #header>
        <div class="flex items-center gap-2">
          <UIcon name="i-lucide-sparkles" class="w-5 h-5 text-(--ui-primary)" />
          <span class="font-semibold">生成图片</span>
        </div>
      </template>

      <template #body>
        <div class="space-y-4">
          <div class="grid grid-cols-2 gap-4">
            <UFormField label="生成模式">
              <USelect
                v-model="state.generateMode"
                :items="[
                  { label: '首批全场景', value: 'first_batch' },
                  { label: '单张生成', value: 'single' }
                ]"
              />
            </UFormField>
            <UFormField v-if="state.generateMode === 'first_batch'" label="绑定图集" hint="选图集后首批生图会归属该图集；不选则不归属">
              <USelect
                v-model="state.generateAlbumId"
                :items="singleAlbumOptions"
                placeholder="不绑定图集"
              />
            </UFormField>
            <UFormField v-if="state.generateMode === 'single'" label="绑定图集" hint="不选则不归属图集">
              <USelect
                v-model="state.generateAlbumId"
                :items="singleAlbumOptions"
                placeholder="不绑定图集"
              />
            </UFormField>
            <UFormField v-if="state.generateMode === 'single'" label="场景">
              <USelect
                v-model="state.generateSceneId"
                :items="state.scenes.map(scene => ({ label: scene.name || `场景 ${scene.scene_id}`, value: scene.scene_id }))"
                placeholder="选择场景"
              />
            </UFormField>
          </div>

          <div class="rounded-lg border border-(--ui-border) bg-(--ui-bg) p-4">
            <div class="flex items-center justify-between gap-3">
              <button
                type="button"
                class="flex items-center gap-2 text-sm font-medium text-(--ui-text-highlighted)"
                @click="state.showCustomPrompt = !state.showCustomPrompt"
              >
                <UIcon name="i-lucide-pen-line" class="w-4 h-4 text-(--ui-primary)" />
                自定义提示词
                <UBadge v-if="state.generateCustomPrompt" size="xs" color="primary" variant="subtle">
                  已填写
                </UBadge>
                <UIcon
                  :name="state.showCustomPrompt ? 'i-lucide-chevron-up' : 'i-lucide-chevron-down'"
                  class="w-4 h-4 text-(--ui-text-muted)"
                />
              </button>
              <div class="flex items-center gap-2">
                <USelect
                  v-model="state.promptModelId"
                  :items="state.promptModelOptions"
                  :loading="state.promptModelLoading"
                  placeholder="默认模型"
                  size="sm"
                  class="w-40"
                />
                <UButton
                  size="xs"
                  color="primary"
                  variant="ghost"
                  icon="i-lucide-wand-sparkles"
                  :loading="state.promptGenerating"
                  @click="runGeneratePrompt"
                >
                  生成提示词
                </UButton>
                <UButton
                  v-if="state.generateCustomPrompt"
                  size="xs"
                  color="neutral"
                  variant="ghost"
                  icon="i-lucide-x"
                  @click="clearCustomPrompt"
                >
                  清空
                </UButton>
              </div>
            </div>
            <div v-if="state.showCustomPrompt" class="mt-4 space-y-4">
              <UFormField label="正向提示词" hint="填写后完全使用该提示词，外貌标签和场景标签不会自动拼入">
                <UTextarea
                  v-model="state.generateCustomPrompt"
                  :rows="5"
                  placeholder="例如：anime style, 2d, 1girl, teacher outfit, classroom, afternoon light, masterpiece"
                />
              </UFormField>

              <UFormField v-if="state.generatedNegativePrompt" label="负向提示词（仅展示）">
                <div class="rounded-lg bg-(--ui-bg-elevated) border border-(--ui-border) p-3 text-sm whitespace-pre-wrap break-words max-h-40 overflow-y-auto">
                  {{ state.generatedNegativePrompt }}
                </div>
              </UFormField>

              <div v-if="state.generatedModelUsed" class="flex items-center gap-2 text-xs text-(--ui-text-muted)">
                <UIcon name="i-lucide-cpu" class="w-3.5 h-3.5" />
                生成模型：{{ state.generatedModelUsed }}
              </div>
            </div>
          </div>

          <div v-if="state.taskId" class="rounded-lg border border-(--ui-border) bg-(--ui-bg) p-3 space-y-2 text-sm">
            <div class="flex items-center gap-2">
              <UIcon
                v-if="state.taskStatus === 'pending'"
                name="i-lucide-loader"
                class="w-4 h-4 animate-spin text-(--ui-primary)"
              />
              <span class="text-(--ui-text-muted)">任务状态</span>
              <UBadge
                :color="state.taskStatus === 'success' ? 'success' : state.taskStatus === 'failed' ? 'error' : 'warning'"
                variant="subtle"
              >
                {{ state.taskStatus || 'pending' }}
              </UBadge>
            </div>
            <div v-if="state.taskStatus === 'pending'" class="text-xs text-(--ui-text-muted)">
              正在生成，请稍候…
            </div>
            <div class="font-mono text-xs break-all">{{ state.taskId }}</div>
            <div v-if="state.taskReason" class="text-xs text-(--ui-error)">{{ state.taskReason }}</div>
            <div v-if="state.taskFailedScenes.length" class="space-y-1">
              <div class="text-xs text-(--ui-text-muted)">失败场景</div>
              <div
                v-for="sceneId in state.taskFailedScenes"
                :key="sceneId"
                class="flex items-center justify-between gap-2 rounded bg-(--ui-bg-elevated) px-2 py-1"
              >
                <span class="font-mono text-xs">{{ sceneId }}</span>
                <UButton
                  size="xs"
                  color="warning"
                  variant="ghost"
                  icon="i-lucide-rotate-cw"
                  label="重试"
                  :loading="state.generating"
                  @click="retryFailedScene(sceneId)"
                />
              </div>
            </div>
            <div v-if="state.taskImages.length" class="grid grid-cols-4 gap-2">
              <img
                v-for="image in state.taskImages"
                :key="image.image_id"
                :src="image.img_url"
                class="w-full aspect-square object-cover rounded"
              >
            </div>
          </div>
        </div>
      </template>

      <template #footer>
        <UButton label="关闭" color="neutral" variant="outline" @click="state.generateDialog = false" />
        <UButton label="开始生成" :loading="state.generating" @click="submitGenerate" />
      </template>
    </UModal>

    <!-- 图片放大预览 -->
    <UModal v-model:open="state.showPreview" :ui="{ content: 'sm:max-w-3xl' }">
      <template #body>
        <div class="flex items-center justify-center p-4">
          <img :src="state.previewImage" class="max-w-full max-h-[80vh] object-contain rounded-lg">
        </div>
      </template>
    </UModal>
  </DashboardLayout>
</template>
