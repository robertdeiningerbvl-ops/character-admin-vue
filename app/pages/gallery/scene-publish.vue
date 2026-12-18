<script setup lang="ts">
import { getScenePublishList, reviewScenePublish } from '@/api'

definePageMeta({ layout: 'app' })
defineOptions({ name: 'ScenePublishReview' })

const dialog = useDialog()
const toast = useToast()

const state = reactive({
  loading: false,
  list: [] as any[],
  page: 1,
  hasMore: false,
  previewUrl: '',
  showPreview: false
})

const loadData = async () => {
  state.loading = true
  try {
    const { error, data } = await getScenePublishList({ page: state.page })
    if (!error && data) {
      state.list = data.items || []
      state.hasMore = Boolean(data.has_more)
    }
  } finally {
    state.loading = false
  }
}

const handlePageChange = (page: number) => {
  state.page = page
  loadData()
}

const openPreview = (url: string) => {
  state.previewUrl = url
  state.showPreview = true
}

const review = (item: any, action: 'approve' | 'reject') => {
  const isApprove = action === 'approve'
  dialog.open({
    color: isApprove ? 'success' : 'error',
    title: isApprove ? '通过插图' : '拒绝插图',
    description: isApprove
      ? `确认通过图片 ${item.image_id}？通过后将进入角色图集，并按配置发放奖励。`
      : `确认拒绝图片 ${item.image_id}？拒绝后图片保留在用户私有相册。`,
    onPositiveClick: async () => {
      const { error } = await reviewScenePublish({ image_id: item.image_id, action })
      if (!error) {
        toast.add({ title: isApprove ? '已通过' : '已拒绝', color: 'success' })
        loadData()
      }
    }
  })
}

const formatDate = (value?: string) => (value ? formatToDateTime(value) : '-')

onMounted(loadData)
</script>

<template>
  <DashboardLayout>
    <div v-if="state.loading" class="flex items-center justify-center py-20">
      <UIcon name="i-lucide-loader" class="w-8 h-8 animate-spin text-(--ui-text-muted)" />
    </div>

    <div v-else-if="state.list.length === 0" class="text-center py-20 text-(--ui-text-muted)">
      暂无待审核插图
    </div>

    <div v-else class="space-y-4">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        <div
          v-for="item in state.list"
          :key="item.image_id"
          class="rounded-xl bg-(--ui-bg-elevated) border border-(--ui-border) overflow-hidden"
        >
          <div
            class="aspect-square relative bg-(--ui-bg) cursor-zoom-in"
            @click="openPreview(item.img_url)"
          >
            <img
              v-if="item.img_url"
              :src="item.img_url"
              loading="lazy"
              class="w-full h-full object-cover"
            >
            <div v-else class="w-full h-full flex items-center justify-center text-(--ui-text-dimmed)">
              无图片
            </div>
          </div>

          <div class="p-3 space-y-2 text-xs">
            <div class="flex items-center justify-between gap-2">
              <span class="text-(--ui-text-muted)">图片 ID</span>
              <span class="font-mono">{{ item.image_id }}</span>
            </div>
            <div class="flex items-center justify-between gap-2">
              <span class="text-(--ui-text-muted)">卡片 ID</span>
              <span class="font-mono">{{ item.card_id }}</span>
            </div>
            <div class="flex items-center justify-between gap-2">
              <span class="text-(--ui-text-muted)">提交人</span>
              <span class="font-mono">{{ item.owner_user_id }}</span>
            </div>
            <div class="flex items-center justify-between gap-2">
              <span class="text-(--ui-text-muted)">提交时间</span>
              <span>{{ formatDate(item.created_at) }}</span>
            </div>
          </div>

          <div class="p-3 pt-0 flex gap-2">
            <UButton
              block
              size="sm"
              color="success"
              variant="soft"
              label="通过"
              @click="review(item, 'approve')"
            />
            <UButton
              block
              size="sm"
              color="error"
              variant="soft"
              label="拒绝"
              @click="review(item, 'reject')"
            />
          </div>
        </div>
      </div>

      <div class="flex items-center justify-between pt-2">
        <div class="text-sm text-(--ui-text-muted)">第 {{ state.page }} 页</div>
        <div class="flex gap-2">
          <UButton
            size="sm"
            color="neutral"
            variant="outline"
            :disabled="state.page <= 1"
            @click="handlePageChange(state.page - 1)"
          >
            上一页
          </UButton>
          <UButton
            size="sm"
            color="neutral"
            variant="outline"
            :disabled="!state.hasMore"
            @click="handlePageChange(state.page + 1)"
          >
            下一页
          </UButton>
        </div>
      </div>
    </div>

    <UModal v-model:open="state.showPreview" :ui="{ content: 'sm:max-w-3xl' }">
      <template #body>
        <div class="flex items-center justify-center p-4">
          <img :src="state.previewUrl" class="max-w-full max-h-[80vh] object-contain rounded-lg">
        </div>
      </template>
    </UModal>
  </DashboardLayout>
</template>
