<script setup lang="ts">
import { h } from 'vue'
import { getTagUsageStats } from '@/api'

definePageMeta({ layout: 'app' })
defineOptions({ name: 'OpsTagUsage' })

const range = opsRecentRange(7)
const state = reactive({
  loading: false,
  start: range.start,
  end: range.end,
  feature: 'all',
  list: [] as any[]
})

const featureOptions = [
  { label: '全部功能', value: 'all' },
  { label: '聊天', value: 'chat' },
  { label: '语音朗读', value: 'tts' },
  { label: '场景插图', value: 'scene_image' },
  { label: '语音识别', value: 'asr' }
]

async function loadData() {
  state.loading = true
  try {
    const { data } = await getTagUsageStats({
      start_time: state.start,
      end_time: state.end,
      feature: state.feature === 'all' ? '' : state.feature,
      limit: 100
    })
    state.list = data?.list || []
  } finally {
    state.loading = false
  }
}

onMounted(loadData)

const summary = computed(() => {
  const rows = state.list
  const sum = (k: string) => rows.reduce((s: number, r: any) => s + (r[k] || 0), 0)
  return {
    tags: rows.length,
    calls: sum('calls'),
    users: sum('users'),
    battery: sum('cost_battery'),
    radish: sum('cost_radish')
  }
})

const cards = computed(() => [
  { label: '标签数', value: opsNum(summary.value.tags), hint: '有调用记录的标签', icon: 'lucide:tag' },
  { label: '总调用次数', value: opsNum(summary.value.calls), hint: '跨标签累计（一卡多标签会重叠计入）', icon: 'lucide:activity' },
  { label: '总使用人数', value: opsNum(summary.value.users), hint: '跨标签累计（同上）', icon: 'lucide:users' },
  { label: '实收妖力', value: opsCents(summary.value.battery), hint: `萝卜 ${opsCents(summary.value.radish)}`, icon: 'lucide:zap' }
])

const columns = [
  { id: 'rank', header: '排名', cell: ({ row }: any) => row.index + 1 },
  {
    id: 'tag',
    header: '标签',
    cell: ({ row }: any) => h('div', { class: 'flex items-center gap-2' }, [
      h('span', { class: 'font-medium' }, row.original.tag_name),
      h('span', { class: 'text-xs text-(--ui-text-dimmed)' }, `#${row.original.tag_id}`)
    ])
  },
  { id: 'calls', header: '调用次数', cell: ({ row }: any) => opsNum(row.original.calls) },
  { id: 'users', header: '使用人数', cell: ({ row }: any) => opsNum(row.original.users) },
  {
    id: 'calls_per_user',
    header: '人均调用',
    cell: ({ row }: any) => {
      const r = row.original
      if (!r.users) return '—'
      return (r.calls / r.users).toFixed(1)
    }
  },
  {
    id: 'tokens',
    header: 'Token 入 / 出',
    cell: ({ row }: any) => `${opsNum(row.original.input_tokens)} / ${opsNum(row.original.output_tokens)}`
  },
  {
    id: 'income',
    header: '实收 妖力 / 萝卜',
    cell: ({ row }: any) => `${opsCents(row.original.cost_battery)} / ${opsCents(row.original.cost_radish)}`
  }
]
</script>

<template>
  <DashboardLayout>
    <div class="p-4 md:p-6">
      <OpsRangeFilter
        v-model:start="state.start"
        v-model:end="state.end"
        :loading="state.loading"
        :max-days="31"
        @search="loadData"
      >
        <UFormField label="功能" class="w-[140px]">
          <USelect v-model="state.feature" :items="featureOptions" @change="loadData" />
        </UFormField>
      </OpsRangeFilter>

      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <OpsStatCard
          v-for="c in cards"
          :key="c.label"
          v-bind="c"
          :loading="state.loading"
        />
      </div>

      <UCard :ui="{ body: 'p-0 sm:p-0' }">
        <UTable
          :data="state.list"
          :columns="columns"
          :loading="state.loading"
          empty="这段时间没有数据"
          :ui="{ base: 'min-w-[800px]', th: 'py-3 whitespace-nowrap', td: 'whitespace-nowrap' }"
        />
      </UCard>

      <p class="mt-4 text-xs text-(--ui-text-dimmed) leading-5">
        一张卡有多个标签时，它的一次使用会同时归到每个标签，因此总调用 / 总人数跨标签会重叠，不等于全站合计。只统计 state=1 的标签关联。
      </p>
    </div>
  </DashboardLayout>
</template>
