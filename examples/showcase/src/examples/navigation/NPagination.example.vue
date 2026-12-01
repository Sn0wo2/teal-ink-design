<script setup lang="ts">
import { NFlex, NPagination, NText } from '@teal-ink/vue'
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const { t, n } = useI18n({ useScope: 'global' })
const total = 1286
const page = ref(3)
const pageSize = ref(20)
const range = computed(() => {
  return {
    from: n((page.value - 1) * pageSize.value + 1),
    to: n(Math.min(page.value * pageSize.value, total)),
    total: n(total),
  }
})

watch(pageSize, (size) => {
  page.value = Math.min(page.value, Math.ceil(total / size))
})
</script>

<template>
  <NFlex vertical :size="12">
    <NText depth="3">{{ t('examples.NPagination.range', range) }}</NText>
    <NPagination
      v-model:page="page"
      v-model:page-size="pageSize"
      :item-count="total"
      :page-sizes="[20, 50, 100]"
      :page-slot="7"
      show-size-picker
      style="flex-wrap: wrap; row-gap: 8px"
    />
  </NFlex>
</template>
