<script setup lang="ts">
import { h } from 'vue'
import dayjs from 'dayjs'
import { getCardUsageStats } from '@/api'

definePageMeta({ layout: 'app' })
defineOptions({ name: 'OpsCardUsage' })

const range = opsRecentRange(7)
const state = reactive({
  loading: false,
  start: range.start,
  end: range.end,
  dimension: 'day',
  sort: 'cost',
  bizId: '',
  limit: 100,
  list: [] as any[]
})

const dimensionOptions = [
  { label: '按天', value: 'day' },
  { label: '按周', value: 'week' },
  { label: '按月', value: 'month' },
  { label: '累计', value: 'total' }
]

const sortOptions = [
  { label: '消耗', value: 'cost' },
  { label: '对话轮次', value: 'chat_turns' },
  { label: '聊天人次', value: 'chat_users' }
]

const limitOptions = [20, 50, 100, 200, 500].map(n => ({ label: `${n} 条`, value: n }))

const maxDays = computed(() => (state.dimension === 'day' || state.dimension === 'week') ? 31 : 366)

const toast = useToast()

async function loadData() {
  const span = state.start && state.end ? dayjs(state.end).diff(dayjs(state.start), 'day') + 1 : 0
  if (span <= 0) {
    toast.add({ title: '请选择开始和结束日期', color: 'warning' })
    return
  }
  if (span > maxDays.value) {
    toast.add({ title: `该维度一次最多查询 ${maxDays.value} 天`, color: 'warning' })
    return
  }

  state.loading = true
  try {
    const params: any = {
      start_time: state.start,
      end_time: state.end,
      dimension: state.dimension,
      sort: state.sort,
      limit: state.limit
    }
    const bizId = Number(state.bizId)
    if (state.bizId !== '' && Number.isInteger(bizId) && bizId > 0) {
      params.biz_id = bizId
    }
    const { data } = await getCardUsageStats(params)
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
    cards: new Set(rows.map(r => r.biz_id)).size,
    battery: sum('cost_battery'),
    radish: sum('cost_radish'),
    users: sum('chat_users'),
    sessions: sum('chat_sessions'),
    turns: sum('chat_turns')
  }
})

const cards = computed(() => [
  { label: '角色卡数', value: opsNum(summary.value.cards), hint: '结果中的去重卡片', icon: 'lucide:id-card' },
  { label: '妖力消耗', value: opsCents(summary.value.battery), hint: `萝卜 ${opsCents(summary.value.radish)}`, icon: 'lucide:zap' },
  { label: '聊天人次', value: opsNum(summary.value.users), hint: '跨卡片 / 跨周期会重叠', icon: 'lucide:users' },
  { label: '聊天会话', value: opsNum(summary.value.sessions), hint: '跨周期可能重叠', icon: 'lucide:message-circle' },
  { label: '对话轮次', value: opsNum(summary.value.turns), hint: '成功 AI 回复数', icon: 'lucide:messages-square' }
])

const columns = [
  { id: 'rank', header: '排名', cell: ({ row }: any) => row.index + 1 },
  {
    id: 'card',
    header: '角色卡',
    cell: ({ row }: any) => h('div', { class: 'flex items-center gap-2' }, [
      h('span', { class: 'font-medium' }, row.original.card_name || '—'),
      h('span', { class: 'text-xs text-(--ui-text-dimmed)' }, `#${row.original.biz_id}`)
    ])
  },
  { id: 'period', header: '周期', cell: ({ row }: any) => row.original.period },
  { id: 'battery', header: '妖力消耗', cell: ({ row }: any) => opsCents(row.original.cost_battery) },
  { id: 'radish', header: '萝卜消耗', cell: ({ row }: any) => opsCents(row.original.cost_radish) },
  { id: 'users', header: '聊天人次', cell: ({ row }: any) => opsNum(row.original.chat_users) },
  { id: 'sessions', header: '会话数', cell: ({ row }: any) => opsNum(row.original.chat_sessions) },
  { id: 'turns', header: '对话轮次', cell: ({ row }: any) => opsNum(row.original.chat_turns) }
]
</script>

<template>
  <DashboardLayout>
    <div class="p-4 md:p-6">
      <OpsRangeFilter
        v-model:start="state.start"
        v-model:end="state.end"
        :loading="state.loading"
        :max-days="maxDays"
        @search="loadData"
      >
        <UFormField label="维度" class="w-[130px]">
          <USelect v-model="state.dimension" :items="dimensionOptions" @change="loadData" />
        </UFormField>
        <UFormField label="排序" class="w-[150px]">
          <USelect v-model="state.sort" :items="sortOptions" @change="loadData" />
        </UFormField>
        <UFormField label="卡片 ID" class="w-[160px]">
          <UInput
            v-model="state.bizId"
            type="text"
            inputmode="numeric"
            placeholder="全部卡片"
            clearable
            @change="loadData"
          />
        </UFormField>
        <UFormField label="条数" class="w-[120px]">
          <USelect v-model="state.limit" :items="limitOptions" @change="loadData" />
        </UFormField>
      </OpsRangeFilter>

      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-6">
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
          :ui="{ base: 'min-w-[960px]', th: 'py-3 whitespace-nowrap', td: 'whitespace-nowrap' }"
        />
      </UCard>

      <p class="mt-4 text-xs text-(--ui-text-dimmed) leading-5">
        妖力 / 萝卜消耗覆盖 chat、tts、scene_image、asr 全部模型使用行为；聊天人次、会话数、对话轮次只统计 feature=chat，对话轮次按成功 AI 回复数（outcome=ok）计。
        顶部汇总按当前返回行求和，聊天人次跨卡片 / 跨周期会重叠，聊天会话跨周期可能重叠。
      </p>
    </div>
  </DashboardLayout>
</template>
