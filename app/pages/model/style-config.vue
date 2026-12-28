<script setup lang="ts">
import { getStyleConfigList, saveStyleConfig, removeStyleConfig, previewStyleConfig, getLoraList } from '@/api'

definePageMeta({ layout: 'app' })
defineOptions({ name: 'StyleConfig' })

const toast = useToast()
const dialog = useDialog()

const statusOptions = [
  { label: '全部状态', value: null },
  { label: '展示', value: 'active' },
  { label: '隐藏', value: 'hidden' }
]

const statusLabelMap: Record<string, string> = {
  active: '展示',
  hidden: '隐藏'
}

const state = reactive({
  loading: false,
  saving: false,
  list: [] as any[],
  total: 0,
  page: 1,
  pageSize: 30,
  keyword: '',
  status: null as string | null,
  loraOptions: [] as { label: string, value: number }[],
  editDialog: false,
  editing: null as any,
  previewingId: null as number | null,
  previewImage: '',
  showPreview: false,
  editForm: {
    id: 0,
    lora_id: 0,
    name: '',
    name_zhcn: '',
    name_en: '',
    prompt: '',
    user_selectable: 0,
    sort: 0,
    status: 'active'
  }
})

const loadData = async () => {
  state.loading = true
  try {
    const params: any = { page: state.page, pagesize: state.pageSize }
    if (state.status) params.status = state.status
    if (state.keyword.trim()) params.keyword = state.keyword.trim()

    const { error, data } = await getStyleConfigList(params)
    if (!error && data) {
      state.list = data.items || []
      state.total = data.total || 0
    }
  } finally {
    state.loading = false
  }
}

const loadLoraOptions = async () => {
  const { data } = await getLoraList({ kind: 'style', status: 'active', page: 1, pagesize: 100 })
  state.loraOptions = (data?.items || []).map((item: any) => ({
    label: `${item.name || '-'} (ID ${item.id})`,
    value: Number(item.id)
  }))
}

const search = () => {
  state.page = 1
  loadData()
}

const resetFilter = () => {
  state.keyword = ''
  state.status = null
  search()
}

const openAdd = () => {
  state.editing = null
  state.editForm = {
    id: 0,
    lora_id: 0,
    name: '',
    name_zhcn: '',
    name_en: '',
    prompt: '',
    user_selectable: 0,
    sort: 0,
    status: 'active'
  }
  state.editDialog = true
}

const openEdit = (item: any) => {
  state.editing = item
  state.editForm = {
    id: Number(item.id),
    lora_id: Number(item.lora_id || 0),
    name: item.name || '',
    name_zhcn: item.name_zhcn || '',
    name_en: item.name_en || '',
    prompt: item.prompt || '',
    user_selectable: Number(item.user_selectable) === 1 ? 1 : 0,
    sort: Number(item.sort || 0),
    status: item.status || 'active'
  }
  state.editDialog = true
}

const saveEdit = async () => {
  if (!state.editForm.lora_id) {
    toast.add({ title: '请选择画风 LoRA', color: 'error' })
    return
  }
  if (!state.editForm.name.trim() && !state.editForm.name_zhcn.trim() && !state.editForm.name_en.trim()) {
    toast.add({ title: '请填写至少一个名称', color: 'error' })
    return
  }

  state.saving = true
  try {
    const { error } = await saveStyleConfig({
      id: state.editForm.id,
      lora_id: state.editForm.lora_id,
      name: state.editForm.name.trim(),
      name_zhcn: state.editForm.name_zhcn.trim(),
      name_en: state.editForm.name_en.trim(),
      prompt: state.editForm.prompt.trim(),
      user_selectable: state.editForm.user_selectable,
      sort: Number(state.editForm.sort || 0),
      status: state.editForm.status
    })
    if (!error) {
      toast.add({ title: '保存成功', color: 'success' })
      state.editDialog = false
      await loadData()
    }
  } finally {
    state.saving = false
  }
}

const removeItem = (item: any) => {
  dialog.open({
    color: 'error',
    title: '删除画风配置',
    description: `确定删除「${item.name || item.name_zhcn || item.id}」吗？删除后用户侧不再显示该画风。`,
    onPositiveClick: async () => {
      const { error } = await removeStyleConfig({ id: item.id })
      if (!error) {
        toast.add({ title: '已删除', color: 'success' })
        await loadData()
      }
    }
  })
}

const generatePreview = async (item: any) => {
  state.previewingId = item.id
  const { error } = await previewStyleConfig({ id: item.id })
  if (error) {
    state.previewingId = null
    toast.add({ title: '生成失败', color: 'error' })
    return
  }
  toast.add({ title: '预览生成中，稍后刷新查看', color: 'success' })

  let tried = 0
  const timer = setInterval(async () => {
    tried++
    await loadData()
    const latest = state.list.find((row: any) => row.id === item.id)
    if (latest?.preview_url || tried >= 12) {
      clearInterval(timer)
      state.previewingId = null
    }
  }, 5000)
}

const handlePageChange = (page: number) => {
  state.page = page
  loadData()
}

const openPreview = (url: string) => {
  state.previewImage = url
  state.showPreview = true
}

onMounted(() => {
  loadData()
  loadLoraOptions()
})
</script>

<template>
  <DashboardLayout>
    <!-- 筛选 -->
    <div class="flex flex-wrap items-center gap-2 mb-4">
      <UInput
        v-model="state.keyword"
        placeholder="按名称搜索"
        class="w-48"
        @keyup.enter="search"
      />
      <USelect v-model="state.status" :items="statusOptions" class="w-32" />
      <UButton icon="i-lucide-search" label="查询" color="neutral" @click="search" />
      <UButton icon="i-lucide-rotate-ccw" label="重置" color="neutral" variant="outline" @click="resetFilter" />
      <UButton icon="i-lucide-plus" label="新增画风" class="ml-auto" @click="openAdd" />
    </div>

    <div v-if="state.loading" class="flex items-center justify-center py-20">
      <UIcon name="i-lucide-loader" class="w-8 h-8 animate-spin text-(--ui-text-muted)" />
    </div>

    <div v-else-if="state.list.length === 0" class="text-center py-20 text-(--ui-text-muted)">
      暂无画风配置
    </div>

    <div v-else class="overflow-x-auto rounded-lg border border-(--ui-border)">
      <table class="min-w-full text-sm">
        <thead class="bg-(--ui-bg-elevated) text-(--ui-text-muted)">
          <tr>
            <th class="px-3 py-3 text-left font-medium">ID</th>
            <th class="px-3 py-3 text-left font-medium">预览</th>
            <th class="px-3 py-3 text-left font-medium">名称</th>
            <th class="px-3 py-3 text-left font-medium">LoRA</th>
            <th class="px-3 py-3 text-left font-medium">对用户开放</th>
            <th class="px-3 py-3 text-left font-medium">排序</th>
            <th class="px-3 py-3 text-left font-medium">状态</th>
            <th class="px-3 py-3 text-left font-medium">提示词</th>
            <th class="px-3 py-3 text-right font-medium">操作</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-(--ui-border)">
          <tr v-for="item in state.list" :key="item.id" class="hover:bg-(--ui-bg-elevated)/50">
            <td class="px-3 py-3 text-(--ui-text-muted)">{{ item.id }}</td>
            <td class="px-3 py-3">
              <img
                v-if="item.preview_url"
                :src="item.preview_url"
                class="w-14 h-14 rounded-lg object-cover border border-(--ui-border) cursor-zoom-in"
                loading="lazy"
                @click="openPreview(item.preview_url)"
              >
              <div
                v-else
                class="w-14 h-14 rounded-lg bg-(--ui-bg-elevated) flex items-center justify-center text-(--ui-text-dimmed)"
              >
                <UIcon :name="state.previewingId === item.id ? 'i-lucide-loader' : 'i-lucide-image-off'" class="w-5 h-5" :class="state.previewingId === item.id ? 'animate-spin' : ''" />
              </div>
            </td>
            <td class="px-3 py-3">
              <div class="font-medium">{{ item.name || item.name_zhcn || '-' }}</div>
              <div v-if="item.name_en" class="text-xs text-(--ui-text-muted)">{{ item.name_en }}</div>
            </td>
            <td class="px-3 py-3 text-(--ui-text-muted)">ID {{ item.lora_id }}</td>
            <td class="px-3 py-3">
              <UBadge :color="Number(item.user_selectable) === 1 ? 'success' : 'neutral'" variant="subtle">
                {{ Number(item.user_selectable) === 1 ? '是' : '否' }}
              </UBadge>
            </td>
            <td class="px-3 py-3">{{ item.sort }}</td>
            <td class="px-3 py-3">
              <UBadge :color="item.status === 'active' ? 'success' : 'neutral'" variant="subtle">
                {{ statusLabelMap[item.status] || item.status || '-' }}
              </UBadge>
            </td>
            <td class="px-3 py-3 text-(--ui-text-muted) max-w-[220px] truncate">
              {{ item.prompt || '-' }}
            </td>
            <td class="px-3 py-3 text-right whitespace-nowrap">
              <UButton
                size="xs"
                color="neutral"
                variant="ghost"
                icon="i-lucide-sparkles"
                label="生成预览"
                :loading="state.previewingId === item.id"
                @click="generatePreview(item)"
              />
              <UButton
                size="xs"
                color="neutral"
                variant="ghost"
                icon="i-lucide-pencil"
                label="编辑"
                @click="openEdit(item)"
              />
              <UButton
                size="xs"
                color="error"
                variant="ghost"
                icon="i-lucide-trash-2"
                @click="removeItem(item)"
              />
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-if="state.total > state.pageSize" class="flex justify-center mt-6">
      <UPagination
        :page="state.page"
        :items-per-page="state.pageSize"
        :total="state.total"
        @update:page="handlePageChange"
      />
    </div>

    <!-- 编辑弹窗 -->
    <UModal v-model:open="state.editDialog" :ui="{ content: 'sm:max-w-xl', footer: 'justify-end' }">
      <template #header>
        <div class="flex items-center gap-2">
          <UIcon name="i-lucide-palette" class="w-5 h-5 text-(--ui-primary)" />
          <span class="font-semibold">{{ state.editing ? '编辑画风' : '新增画风' }}</span>
        </div>
      </template>

      <template #body>
        <div class="space-y-4">
          <UFormField label="画风 LoRA" required>
            <USelect
              v-model="state.editForm.lora_id"
              :items="state.loraOptions"
              placeholder="选择画风 LoRA"
              searchable
            />
          </UFormField>

          <div class="grid grid-cols-3 gap-4">
            <UFormField label="名称（繁）">
              <UInput v-model="state.editForm.name" />
            </UFormField>
            <UFormField label="名称（简）">
              <UInput v-model="state.editForm.name_zhcn" />
            </UFormField>
            <UFormField label="名称（英）">
              <UInput v-model="state.editForm.name_en" />
            </UFormField>
          </div>

          <UFormField label="提示词" hint="画风提示词片段，生成演示预览时拼到固定模板后，用于调整画面">
            <UTextarea v-model="state.editForm.prompt" :rows="3" placeholder="如：watercolor, soft light, pastel colors" />
          </UFormField>

          <div class="grid grid-cols-3 gap-4">
            <UFormField label="对用户开放">
              <USelect
                v-model="state.editForm.user_selectable"
                :items="[{ label: '否', value: 0 }, { label: '是', value: 1 }]"
              />
            </UFormField>
            <UFormField label="排序">
              <UInput v-model.number="state.editForm.sort" type="number" />
            </UFormField>
            <UFormField label="状态">
              <USelect
                v-model="state.editForm.status"
                :items="[{ label: '展示', value: 'active' }, { label: '隐藏', value: 'hidden' }]"
              />
            </UFormField>
          </div>
        </div>
      </template>

      <template #footer>
        <UButton label="取消" color="neutral" variant="outline" @click="state.editDialog = false" />
        <UButton label="保存" :loading="state.saving" @click="saveEdit" />
      </template>
    </UModal>

    <UModal v-model:open="state.showPreview" :ui="{ content: 'sm:max-w-3xl' }">
      <template #body>
        <div class="flex items-center justify-center p-4">
          <img :src="state.previewImage" class="max-w-full max-h-[80vh] object-contain rounded-lg">
        </div>
      </template>
    </UModal>
  </DashboardLayout>
</template>
