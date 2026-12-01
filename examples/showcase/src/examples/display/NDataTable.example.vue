<script setup lang="ts">
import { type DataTableColumns, NDataTable, TiTag } from '@teal-ink/vue'
import { computed, h } from 'vue'
import { useI18n } from 'vue-i18n'

const { t, locale } = useI18n({ useScope: 'global' })
const tones = {
  draft: 'neutral',
  review: 'info',
  copyediting: 'warning',
  scheduled: 'accent',
  published: 'success',
} as const
interface Manuscript {
  id: string
  author: string
  status: keyof typeof tones
  words: number
}
const manuscripts: Manuscript[] = [
  { id: 'ferry12', author: 'linQing', status: 'copyediting', words: 4820 },
  { id: 'ferry13', author: 'linQing', status: 'draft', words: 1960 },
  { id: 'well', author: 'linQing', status: 'scheduled', words: 2310 },
  { id: 'zine7', author: 'suWan', status: 'review', words: 6400 },
  { id: 'pines', author: 'linQing', status: 'published', words: 1870 },
  { id: 'foreword', author: 'suWan', status: 'published', words: 1250 },
]

const columns = computed<DataTableColumns<Manuscript>>(() => [
  { title: t('examples.NDataTable.title'), key: 'id', render: (row) => t(`examples.NDataTable.rows.${row.id}.title`) },
  { title: t('examples.NDataTable.author'), key: 'author', render: (row) => t(`examples.NDataTable.people.${row.author}`) },
  {
    title: t('examples.NDataTable.status'),
    key: 'status',
    render: (row) =>
      h(TiTag, { tone: tones[row.status], size: 'small' }, () => t(`examples.NDataTable.statuses.${row.status}`)),
  },
  {
    title: t('examples.NDataTable.words'),
    key: 'words',
    align: 'right',
    sorter: (a, b) => a.words - b.words,
    render: (row) => row.words.toLocaleString(locale.value),
  },
  { title: t('examples.NDataTable.updated'), key: 'updated', render: (row) => t(`examples.NDataTable.rows.${row.id}.updated`) },
])
</script>

<template>
  <NDataTable
    :columns="columns"
    :data="manuscripts"
    :row-key="(row: Manuscript) => row.id"
    :pagination="{ pageSize: 4 }"
    :scroll-x="640"
  />
</template>
