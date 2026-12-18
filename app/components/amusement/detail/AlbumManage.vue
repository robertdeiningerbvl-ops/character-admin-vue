<script setup lang="ts">
import { h, resolveComponent } from 'vue'
import { getAlbumList, addAlbum, editAlbum, removeAlbum, bindAlbumScene, getAlbumDetail, setAlbumCover, getAmusementSceneList, removeAmusementSceneImage, removeAmusementSceneImageBatch } from '@/api'

const props = withDefaults(defineProps<{
  cardId?: number | null
}>(), {
  cardId: null
})

const emit = defineEmits(['generate-album'])

const toast = useToast()
const dialog = useDialog()

const accessOptions = [
  { label: '免费', value: 0 },
  { label: 'VIP 专属', value: 1 },
  { label: '积分解锁', value: 2 }
]

const statusOptions = [
  { label: '展示', value: 'active' },
  { label: '隐藏', value: 'removed' }
]

const accessLabelMap: Record<number, string> = {
  0: '免费',
  1: 'VIP 专属',
  2: '积分解锁'
}

const statusLabelMap: Record<string, string> = {
  active: '展示',
  removed: '隐藏'
}

const state = reactive({
  loading: false,
  saving: false,
  albums: [] as any[],
  sceneData: null as any,
  scenes: [] as any[],
  albumDialog: false,
  editingAlbum: null as any,
  albumForm: {
    name: '',
    access_type: 0,
    unlock_cost: 0,
    sort: 0,
    description: '',
    status: 'active'
  },
  selectedSceneIds: [] as number[],
  bindAlbumId: 0,
  binding: false,
  albumPreviewDialog: false,
  previewAlbum: null as any,
  albumDetailImages: [] as any[],
  previewLoading: false,
  selectedPreviewImageIds: [] as number[],
  previewImage: '',
  showImagePreview: false
})

const sceneAlbumName = (albumId: number) => {
  if (!albumId) return '未归入图集'
  const album = state.albums.find(item => item.id === albumId)
  return album ? album.name : `图集 ${albumId}`
}

const loadData = async () => {
  if (!props.cardId) return
  state.loading = true
  try {
    const [albumRes, sceneRes] = await Promise.all([
      getAlbumList({ card_id: props.cardId }),
      getAmusementSceneList({ id: props.cardId })
    ])

    state.albums = albumRes.data?.items || []
    state.sceneData = sceneRes.data

    const sceneMap = new Map<number, any>()
    for (const scene of sceneRes.data?.scenes || []) {
      sceneMap.set(scene.scene_id, scene)
    }
    for (const album of sceneRes.data?.albums || []) {
      for (const scene of album.scenes || []) {
        sceneMap.set(scene.scene_id, scene)
      }
    }
    state.scenes = [...sceneMap.values()].sort((a, b) => Number(a.scene_id) - Number(b.scene_id))
    state.selectedSceneIds = []
  } finally {
    state.loading = false
  }
}

const albumCover = (albumId: number) => {
  const album = (state.sceneData?.albums || []).find((item: any) => item.album_id === albumId)
  if (!album) return ''
  for (const scene of album.scenes || []) {
    const image = scene.images?.[0]
    if (image?.img_url) return image.img_url
  }
  return ''
}

const albumSceneCount = (albumId: number) => {
  const album = (state.sceneData?.albums || []).find((item: any) => item.album_id === albumId)
  return album?.scenes?.length || 0
}

const albumScenes = (albumId: number) => {
  const album = (state.sceneData?.albums || []).find((item: any) => item.album_id === albumId)
  return album?.scenes || []
}

const previewAlbumImages = computed(() => {
  return state.albumDetailImages
})

const openAlbumPreview = async (album: any) => {
  state.previewAlbum = album
  state.albumPreviewDialog = true
  state.previewLoading = true
  state.selectedPreviewImageIds = []
  try {
    const { data, error } = await getAlbumDetail({ id: album.id })
    if (!error) {
      const sceneImages = (data?.scenes || []).flatMap((scene: any) =>
        (scene.images || []).map((image: any) => ({
          ...image,
          image_id: image.id,
          scene_id: scene.scene_id,
          scene_name: scene.name || `场景 ${scene.scene_id}`
        }))
      )
      const orphanImages = (data?.orphan_images || []).map((image: any) => ({
        ...image,
        image_id: image.id,
        scene_id: 0,
        scene_name: '未分组图片'
      }))
      state.albumDetailImages = [...sceneImages, ...orphanImages]
    } else {
      state.albumDetailImages = []
    }
  } finally {
    state.previewLoading = false
  }
}

const openImagePreview = (url: string) => {
  state.previewImage = url
  state.showImagePreview = true
}

const togglePreviewImage = (imageId: number) => {
  const index = state.selectedPreviewImageIds.indexOf(imageId)
  if (index === -1) {
    state.selectedPreviewImageIds.push(imageId)
  } else {
    state.selectedPreviewImageIds.splice(index, 1)
  }
}

const removeSingleImage = (image: any) => {
  dialog.open({
    color: 'error',
    title: '删除图片',
    description: '确定删除这张图片吗？删除后不可恢复。',
    onPositiveClick: async () => {
      const { error } = await removeAmusementSceneImage({ image_id: image.image_id })
      if (!error) {
        toast.add({ title: '图片已删除', color: 'success' })
        await openAlbumPreview(state.previewAlbum)
      }
    }
  })
}

const removeSelectedImages = () => {
  if (state.selectedPreviewImageIds.length === 0) {
    toast.add({ title: '请先勾选要删除的图片', color: 'error' })
    return
  }
  dialog.open({
    color: 'error',
    title: '批量删除图片',
    description: `确定删除选中的 ${state.selectedPreviewImageIds.length} 张图片吗？`,
    onPositiveClick: async () => {
      const { error } = await removeAmusementSceneImageBatch({
        image_ids: state.selectedPreviewImageIds.join(',')
      })
      if (!error) {
        toast.add({ title: '图片已删除', color: 'success' })
        state.selectedPreviewImageIds = []
        await openAlbumPreview(state.previewAlbum)
      }
    }
  })
}

const setCover = (image: any) => {
  dialog.open({
    color: 'primary',
    title: '设为封面',
    description: '确定把这张图设为图集封面吗？',
    onPositiveClick: async () => {
      const { error } = await setAlbumCover({
        album_id: state.previewAlbum.id,
        image_id: image.image_id
      })
      if (!error) {
        toast.add({ title: '封面已更新', color: 'success' })
        await loadData()
      }
    }
  })
}

const removeAlbumConfirm = (album: any) => {
  dialog.open({
    color: 'error',
    title: '删除图集',
    description: `确定删除「${album.name}」吗？图集删除后，旗下场景会回到未归属状态。`,
    onPositiveClick: async () => {
      const { error } = await removeAlbum({ id: album.id })
      if (!error) {
        toast.add({ title: '图集已删除', color: 'success' })
        await loadData()
      }
    }
  })
}

const openAddAlbum = () => {
  state.editingAlbum = null
  state.albumForm = {
    name: '',
    access_type: 0,
    unlock_cost: 0,
    sort: 0,
    description: '',
    status: 'active'
  }
  state.albumDialog = true
}

const openEditAlbum = (album: any) => {
  state.editingAlbum = album
  state.albumForm = {
    name: album.name || '',
    access_type: Number(album.access_type ?? 0),
    unlock_cost: Number(album.unlock_cost ?? 0),
    sort: Number(album.sort ?? 0),
    description: album.description || '',
    status: album.status || 'active'
  }
  state.albumDialog = true
}

const saveAlbum = async () => {
  if (!state.editingAlbum && !props.cardId) {
    toast.add({ title: '请先保存角色卡', color: 'error' })
    return
  }

  if (!state.albumForm.name.trim()) {
    toast.add({ title: '请填写图集名称', color: 'error' })
    return
  }

  const accessType = Number(state.albumForm.access_type)
  if (![0, 1, 2].includes(accessType)) {
    toast.add({ title: '请选择图集访问类型', color: 'error' })
    return
  }

  let unlockCost = 0
  if (accessType === 2) {
    unlockCost = Number(state.albumForm.unlock_cost)
    if (!Number.isInteger(unlockCost) || unlockCost < 0) {
      toast.add({ title: '解锁价格请输入不小于 0 的整数', color: 'error' })
      return
    }
  }

  state.saving = true
  try {
    const payload: any = {
      name: state.albumForm.name.trim(),
      access_type: accessType,
      unlock_cost: unlockCost,
      sort: Number(state.albumForm.sort || 0),
      description: state.albumForm.description.trim()
    }
    if (!state.editingAlbum) {
      payload.card_id = props.cardId
    } else {
      payload.id = state.editingAlbum.id
      payload.status = state.albumForm.status
    }

    const request = state.editingAlbum ? editAlbum : addAlbum
    const { error } = await request(payload)
    if (!error) {
      toast.add({ title: state.editingAlbum ? '图集已更新' : '图集已创建', color: 'success' })
      state.albumDialog = false
      await loadData()
    }
  } finally {
    state.saving = false
  }
}

const bindSelectedScenes = async () => {
  if (state.selectedSceneIds.length === 0) {
    toast.add({ title: '请先勾选要归入图集的场景', color: 'error' })
    return
  }

  state.binding = true
  try {
    const { error } = await bindAlbumScene({
      album_id: Number(state.bindAlbumId || 0),
      scene_ids: state.selectedSceneIds.join(',')
    })
    if (!error) {
      toast.add({ title: '场景已归入图集', color: 'success' })
      state.selectedSceneIds = []
      await loadData()
    }
  } finally {
    state.binding = false
  }
}

const toggleScene = (id: number) => {
  const index = state.selectedSceneIds.indexOf(id)
  if (index === -1) {
    state.selectedSceneIds.push(id)
  } else {
    state.selectedSceneIds.splice(index, 1)
  }
}

const sceneColumns = computed(() => [
  {
    id: 'select',
    meta: { class: { th: 'w-10', td: 'w-10' } },
    header: () => h('input', {
      type: 'checkbox',
      checked: state.scenes.length > 0 && state.selectedSceneIds.length === state.scenes.length,
      onChange: (event: Event) => {
        const checked = (event.target as HTMLInputElement).checked
        state.selectedSceneIds = checked ? state.scenes.map(scene => scene.scene_id) : []
      }
    }),
    cell: ({ row }: any) => h('input', {
      type: 'checkbox',
      checked: state.selectedSceneIds.includes(row.original.scene_id),
      onChange: () => toggleScene(row.original.scene_id)
    })
  },
  {
    accessorKey: 'scene_id',
    header: '场景 ID',
    meta: { class: { th: 'w-[90px]', td: 'w-[90px]' } },
    cell: ({ row }: any) => h('span', { class: 'font-mono text-(--ui-text-muted)' }, row.original.scene_id)
  },
  {
    accessorKey: 'name',
    header: '场景名称',
    cell: ({ row }: any) => h('span', { class: 'font-medium' }, row.original.name || '-')
  },
  {
    accessorKey: 'description',
    header: '描述',
    cell: ({ row }: any) => h('span', { class: 'text-(--ui-text-muted) line-clamp-1' }, row.original.description || '-')
  },
  {
    accessorKey: 'album_id',
    header: '当前归属',
    cell: ({ row }: any) => h('span', { class: 'text-(--ui-text-muted)' }, sceneAlbumName(row.original.album_id))
  },
  {
    accessorKey: 'images',
    header: '图片数',
    meta: { class: { th: 'w-[90px]', td: 'w-[90px]' } },
    cell: ({ row }: any) => h('span', {}, row.original.images?.length || 0)
  }
])

onMounted(loadData)
</script>

<template>
  <div class="space-y-6">
    <!-- 图集列表 -->
    <div class="p-5 rounded-xl bg-(--ui-bg-elevated) border border-(--ui-border) space-y-4">
      <div class="flex items-center justify-between gap-3">
        <div class="flex items-center gap-2">
          <UIcon name="i-lucide-library" class="w-4 h-4 text-(--ui-primary)" />
          <span class="text-sm font-medium text-(--ui-text-highlighted)">图集列表</span>
        </div>
        <UButton size="sm" icon="i-lucide-plus" @click="openAddAlbum">
          新建图集
        </UButton>
      </div>

      <div v-if="state.loading" class="flex items-center justify-center py-12">
        <UIcon name="i-lucide-loader" class="w-6 h-6 animate-spin text-(--ui-text-muted)" />
      </div>

      <div v-else-if="state.albums.length === 0" class="text-center py-12 text-(--ui-text-muted)">
        暂无图集，点右上角新建
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div
          v-for="album in state.albums"
          :key="album.id"
          class="rounded-lg border border-(--ui-border) bg-(--ui-bg) p-3 flex gap-3 cursor-pointer hover:border-(--ui-primary)/50"
          @click="openAlbumPreview(album)"
        >
          <img
            v-if="album.cover_url || albumCover(album.id)"
            :src="album.cover_url || albumCover(album.id)"
            class="w-16 h-16 rounded-lg object-cover shrink-0 border border-(--ui-border)"
          >
          <div
            v-else
            class="w-16 h-16 rounded-lg shrink-0 bg-(--ui-bg-elevated) border border-(--ui-border) flex items-center justify-center text-(--ui-text-dimmed)"
          >
            <UIcon name="i-lucide-image" class="w-5 h-5" />
          </div>

          <div class="flex-1 min-w-0">
            <div class="flex items-center justify-between gap-2">
              <span class="font-medium truncate">{{ album.name }}</span>
              <UButton
                size="xs"
                color="primary"
                variant="ghost"
                icon="i-lucide-sparkles"
                @click.stop="emit('generate-album', album)"
              >
                生成
              </UButton>
              <UButton
                size="xs"
                color="neutral"
                variant="ghost"
                icon="i-lucide-pencil"
                @click.stop="openEditAlbum(album)"
              />
              <UButton
                size="xs"
                color="error"
                variant="ghost"
                icon="i-lucide-trash-2"
                @click.stop="removeAlbumConfirm(album)"
              />
            </div>
            <div class="mt-1 text-xs text-(--ui-text-muted) space-x-2">
              <UBadge size="xs" variant="subtle" :color="album.access_type === 2 ? 'warning' : album.access_type === 1 ? 'info' : 'success'">
                {{ accessLabelMap[album.access_type] || album.access_type }}
              </UBadge>
              <UBadge size="xs" variant="subtle" :color="album.status === 'active' ? 'success' : 'neutral'">
                {{ statusLabelMap[album.status] || album.status }}
              </UBadge>
              <span v-if="album.access_type === 2">价格 {{ (Number(album.unlock_cost || 0) / 100) }}</span>
              <span>排序 {{ album.sort }}</span>
              <span>场景 {{ albumSceneCount(album.id) }}</span>
            </div>
            <div v-if="albumScenes(album.id).length" class="mt-1 text-xs text-(--ui-text-muted) line-clamp-1">
              旗下场景：{{ albumScenes(album.id).map(scene => scene.name).join('、') }}
            </div>
            <div v-if="album.description" class="mt-1 text-xs text-(--ui-text-muted) line-clamp-2">
              {{ album.description }}
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 场景归入图集 -->
    <div class="p-5 rounded-xl bg-(--ui-bg-elevated) border border-(--ui-border) space-y-4">
      <div class="flex items-center justify-between gap-3">
        <div class="flex items-center gap-2">
          <UIcon name="i-lucide-gallery-horizontal-end" class="w-4 h-4 text-(--ui-primary)" />
          <span class="text-sm font-medium text-(--ui-text-highlighted)">场景归入图集</span>
        </div>

        <div class="flex items-center gap-2">
          <USelect
            v-model="state.bindAlbumId"
            :items="[{ label: '解除归属（album_id=0）', value: 0 }, ...state.albums.map(a => ({ label: a.name, value: a.id }))]"
            class="w-48"
          />
          <UButton
            size="sm"
            color="neutral"
            :loading="state.binding"
            @click="bindSelectedScenes"
          >
            归入选中的场景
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

    <!-- 新建 / 编辑图集 -->
    <UModal v-model:open="state.albumDialog" :ui="{ content: 'sm:max-w-lg', footer: 'justify-end' }">
      <template #header>
        <div class="flex items-center gap-2">
          <UIcon name="i-lucide-library" class="w-5 h-5 text-(--ui-primary)" />
          <span class="font-semibold">{{ state.editingAlbum ? '编辑图集' : '新建图集' }}</span>
        </div>
      </template>

      <template #body>
        <div class="space-y-4">
          <UFormField label="图集名称" required>
            <UInput v-model="state.albumForm.name" placeholder="如：日常篇" />
          </UFormField>

          <div class="grid grid-cols-2 gap-10">
            <UFormField label="访问类型">
              <USelect v-model="state.albumForm.access_type" :items="accessOptions" class="w-full" />
            </UFormField>
            <UFormField
              v-if="Number(state.albumForm.access_type) === 2"
              label="解锁价格"
              hint="1/100 单位，如 500 表示 5 妖力"
            >
              <UInput
                v-model.number="state.albumForm.unlock_cost"
                type="number"
                :min="0"
                :step="1"
              />
            </UFormField>
            <UFormField label="排序">
              <UInput
                v-model.number="state.albumForm.sort"
                type="number"
                :step="1"
              />
            </UFormField>
          </div>

          <UFormField label="简介">
            <UTextarea v-model="state.albumForm.description" :rows="3" />
          </UFormField>

          <UFormField v-if="state.editingAlbum" label="状态">
            <USelect v-model="state.albumForm.status" :items="statusOptions" />
          </UFormField>
        </div>
      </template>

      <template #footer>
        <UButton label="取消" color="neutral" variant="outline" @click="state.albumDialog = false" />
        <UButton label="保存" :loading="state.saving" @click="saveAlbum" />
      </template>
    </UModal>

    <!-- 图集图片预览 -->
    <UModal v-model:open="state.albumPreviewDialog" :ui="{ content: 'sm:max-w-3xl' }">
      <template #header>
        <div class="flex items-center justify-between gap-3 w-full">
          <div class="flex items-center gap-2">
            <UIcon name="i-lucide-images" class="w-5 h-5 text-(--ui-primary)" />
            <span class="font-semibold">{{ state.previewAlbum?.name }} - 图片预览</span>
          </div>
          <UButton
            v-if="state.selectedPreviewImageIds.length"
            size="sm"
            color="error"
            variant="soft"
            icon="i-lucide-trash-2"
            @click="removeSelectedImages"
          >
            删除选中（{{ state.selectedPreviewImageIds.length }}）
          </UButton>
        </div>
      </template>

      <template #body>
        <div v-if="state.previewLoading" class="flex items-center justify-center py-16">
          <UIcon name="i-lucide-loader" class="w-6 h-6 animate-spin text-(--ui-text-muted)" />
        </div>
        <div v-else-if="previewAlbumImages.length === 0" class="text-center py-16 text-(--ui-text-muted)">
          该图集暂无图片
        </div>
        <div v-else class="grid grid-cols-3 md:grid-cols-4 gap-3 max-h-[70vh] overflow-y-auto">
          <div
            v-for="image in previewAlbumImages"
            :key="image.image_id"
            class="rounded-lg overflow-hidden border border-(--ui-border) bg-(--ui-bg)"
          >
            <div class="relative">
              <input
                type="checkbox"
                class="absolute left-2 top-2 z-10"
                :checked="state.selectedPreviewImageIds.includes(image.image_id)"
                @click.stop
                @change="togglePreviewImage(image.image_id)"
              >
              <img
                :src="image.img_url"
                class="w-full aspect-square object-cover cursor-zoom-in"
                loading="lazy"
                @click="openImagePreview(image.img_url)"
              >
            </div>
            <div class="px-2 py-1 text-xs text-(--ui-text-muted) truncate">{{ image.scene_name }}</div>
            <div class="flex items-center justify-end gap-1 px-2 pb-2">
              <UButton size="xs" color="primary" variant="ghost" icon="i-lucide-image" @click="setCover(image)">
                封面
              </UButton>
              <UButton size="xs" color="error" variant="ghost" icon="i-lucide-trash-2" @click="removeSingleImage(image)">
                删除
              </UButton>
            </div>
          </div>
        </div>
      </template>
    </UModal>

    <!-- 单图放大预览 -->
    <UModal v-model:open="state.showImagePreview" :ui="{ content: 'sm:max-w-3xl' }">
      <template #body>
        <div class="flex items-center justify-center p-4">
          <img :src="state.previewImage" class="max-w-full max-h-[80vh] object-contain rounded-lg">
        </div>
      </template>
    </UModal>
  </div>
</template>
