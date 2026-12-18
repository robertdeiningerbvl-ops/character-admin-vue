<script setup lang="ts">
import { getLoraList, editLora } from '@/api'

definePageMeta({ layout: 'app' })
defineOptions({ name: 'LoraWhitelist' })

const toast = useToast()

const kindOptions = [
  { label: '全部类型', value: '' },
  { label: '角色 LoRA', value: 'character' },
  { label: '画风 LoRA', value: 'style' }
]

const statusOptions = [
  { label: '全部状态', value: '' },
  { label: '正常', value: 'active' },
  { label: '已失效', value: 'invalid' },
  { label: '已隐藏', value: 'hidden' }
]

const kindLabelMap: Record<string, string> = {
  character: '角色',
  style: '画风'
}

const statusLabelMap: Record<string, string> = {
  active: '正常',
  invalid: '已失效',
  hidden: '已隐藏'
}

const state = reactive({
  loading: false,
  saving: false,
  list: [] as any[],
  page: 1,
  pageSize: 30,
  total: 0,
  keyword: '',
  kind: '',
  status: '',
  editDialog: false,
  editing: null as any,
  editForm: {
    name: '',
    kind: 'character',
    status: 'active',
    is_ip: 0,
    default_strength: 0.8
  }
})

const loadData = async () => {
  state.loading = true
  try {
    const params: any = { page: state.page }
    if (state.kind) params.kind = state.kind
    if (state.status) params.status = state.status
    if (state.keyword.trim()) params.keyword = state.keyword.trim()

    const { error, data } = await getLoraList(params)
    if (!error && data) {
      state.list = data.items || []
      state.total = data.total || 0
    }
  } finally {
    state.loading = false
  }
}

const search = () => {
  state.page = 1
  loadData()
}

const resetFilter = () => {
  state.keyword = ''
  state.kind = ''
  state.status = ''
  search()
}

const openEdit = (item: any) => {
  state.editing = item
  state.editForm = {
    name: item.name || '',
    kind: item.kind || 'character',
    status: item.status || 'active',
    is_ip: Number(item.is_ip) === 1 ? 1 : 0,
    default_strength: item.default_strength ?? 0.8
  }
  state.editDialog = true
}

const saveEdit = async () => {
  if (!state.editing?.id) return
  const strength = Number(state.editForm.default_strength)
  if (!Number.isFinite(strength) || strength < 0 || strength > 2) {
    toast.add({ title: 'default_strength 应为 0~2 的小数', color: 'error' })
    return
  }

  state.saving = true
  try {
    const payload: any = {
      id: state.editing.id,
      kind: state.editForm.kind,
      status: state.editForm.status,
      is_ip: state.editForm.is_ip,
      default_strength: strength
    }
    if (state.editForm.name.trim()) {
      payload.name = state.editForm.name.trim()
    }

    const { error } = await editLora(payload)
    if (!error) {
      toast.add({ title: '保存成功', color: 'success' })
      state.editDialog = false
      loadData()
    }
  } finally {
    state.saving = false
  }
}

const handlePageChange = (page: number) => {
  state.page = page
  loadData()
}

const formatDate = (value?: string) => (value ? formatToDateTime(value) : '-')

onMounted(loadData)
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
      <USelect v-model="state.kind" :items="kindOptions" class="w-32" />
      <USelect v-model="state.status" :items="statusOptions" class="w-32" />
      <UButton icon="i-lucide-search" label="查询" color="neutral" @click="search" />
      <UButton icon="i-lucide-rotate-ccw" label="重置" color="neutral" variant="outline" @click="resetFilter" />
    </div>

    <div v-if="state.loading" class="flex items-center justify-center py-20">
      <UIcon name="i-lucide-loader" class="w-8 h-8 animate-spin text-(--ui-text-muted)" />
    </div>

    <div v-else-if="state.list.length === 0" class="text-center py-20 text-(--ui-text-muted)">
      暂无 LoRA 记录
    </div>

    <div v-else class="overflow-x-auto rounded-lg border border-(--ui-border)">
      <table class="min-w-full text-sm">
        <thead class="bg-(--ui-bg-elevated) text-(--ui-text-muted)">
          <tr>
            <th class="px-3 py-3 text-left font-medium">ID</th>
            <th class="px-3 py-3 text-left font-medium">预览</th>
            <th class="px-3 py-3 text-left font-medium">名称</th>
            <th class="px-3 py-3 text-left font-medium">类型</th>
            <th class="px-3 py-3 text-left font-medium">状态</th>
            <th class="px-3 py-3 text-left font-medium">IP</th>
            <th class="px-3 py-3 text-left font-medium">默认权重</th>
            <th class="px-3 py-3 text-left font-medium">Civitai ID</th>
            <th class="px-3 py-3 text-left font-medium">同步时间</th>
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
                class="w-12 h-12 rounded-lg object-cover border border-(--ui-border)"
                loading="lazy"
              >
              <span v-else class="text-(--ui-text-dimmed)">-</span>
            </td>
            <td class="px-3 py-3">
              <div class="font-medium">{{ item.name || '-' }}</div>
              <div v-if="item.trigger_words?.length" class="text-xs text-(--ui-text-muted) line-clamp-1">
                {{ item.trigger_words.join(', ') }}
              </div>
            </td>
            <td class="px-3 py-3">
              <UBadge :color="item.kind === 'style' ? 'warning' : 'primary'" variant="subtle">
                {{ kindLabelMap[item.kind] || item.kind || '-' }}
              </UBadge>
            </td>
            <td class="px-3 py-3">
              <UBadge :color="item.status === 'active' ? 'success' : item.status === 'hidden' ? 'neutral' : 'error'" variant="subtle">
                {{ statusLabelMap[item.status] || item.status || '-' }}
              </UBadge>
            </td>
            <td class="px-3 py-3">
              <UBadge :color="Number(item.is_ip) === 1 ? 'error' : 'neutral'" variant="subtle">
                {{ Number(item.is_ip) === 1 ? '是' : '否' }}
              </UBadge>
            </td>
            <td class="px-3 py-3">{{ item.default_strength }}</td>
            <td class="px-3 py-3 text-(--ui-text-muted)">
              <div>{{ item.civitai_model_id || '-' }}</div>
              <div class="text-xs">v{{ item.civitai_version_id || '-' }}</div>
            </td>
            <td class="px-3 py-3 text-(--ui-text-muted)">{{ formatDate(item.checked_at) }}</td>
            <td class="px-3 py-3 text-right">
              <UButton
                size="xs"
                color="neutral"
                variant="ghost"
                icon="i-lucide-pencil"
                label="编辑"
                @click="openEdit(item)"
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
    <UModal v-model:open="state.editDialog" :ui="{ content: 'sm:max-w-lg', footer: 'justify-end' }">
      <template #header>
        <div class="flex items-center gap-2">
          <UIcon name="i-lucide-pencil" class="w-5 h-5 text-(--ui-primary)" />
          <span class="font-semibold">编辑 LoRA 条目</span>
        </div>
      </template>

      <template #body>
        <div class="space-y-4">
          <UFormField label="名称">
            <UInput v-model="state.editForm.name" placeholder="修正名称" />
          </UFormField>
          <div class="grid grid-cols-2 gap-4">
            <UFormField label="类型">
              <USelect
                v-model="state.editForm.kind"
                :items="kindOptions.filter(item => item.value)"
              />
            </UFormField>
            <UFormField label="状态">
              <USelect
                v-model="state.editForm.status"
                :items="statusOptions.filter(item => item.value)"
              />
            </UFormField>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <UFormField label="IP 角色">
              <USelect
                v-model="state.editForm.is_ip"
                :items="[{ label: '否', value: 0 }, { label: '是', value: 1 }]"
              />
            </UFormField>
            <UFormField label="默认权重" hint="0~2，通常 0.6~1.0">
              <UInput
                v-model.number="state.editForm.default_strength"
                type="number"
                :min="0"
                :max="2"
                :step="0.1"
              />
            </UFormField>
          </div>
          <p class="text-xs text-(--ui-text-muted)">
            air、Civitai model id / version id 由每日同步任务维护，不可在此修改。
          </p>
        </div>
      </template>

      <template #footer>
        <UButton label="取消" color="neutral" variant="outline" @click="state.editDialog = false" />
        <UButton label="保存" :loading="state.saving" @click="saveEdit" />
      </template>
    </UModal>
  </DashboardLayout>
</template>
