<script setup lang="ts">
import { NTree } from '@teal-ink/vue'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n({ useScope: 'global' })
const chapters = (from: number, to: number) =>
  Array.from({ length: to - from + 1 }, (_, index) => {
    return { key: `chapter-${from + index}`, label: t('examples.NTree.chapter', { chapter: from + index }) }
  })
const data = computed(() => [
  {
    key: 'ferry',
    label: t('examples.NTree.ferry'),
    children: [
      { key: 'part-1', label: t('examples.NTree.partOne'), children: chapters(1, 6) },
      { key: 'part-2', label: t('examples.NTree.partTwo'), children: chapters(7, 12) },
    ],
  },
  {
    key: 'extras',
    label: t('examples.NTree.extras'),
    children: [
      { key: 'map', label: t('examples.NTree.map') },
      { key: 'afterword', label: t('examples.NTree.afterword') },
    ],
  },
])
</script>

<template>
  <NTree
    :data="data"
    :default-expanded-keys="['ferry', 'part-2']"
    :default-checked-keys="['part-1', 'chapter-7', 'chapter-8']"
    checkable
    cascade
    block-line
    expand-on-click
    style="max-width: 420px"
  />
</template>
