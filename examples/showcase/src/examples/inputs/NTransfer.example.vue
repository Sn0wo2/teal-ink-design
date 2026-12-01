<script setup lang="ts">
import { NTransfer } from '@teal-ink/vue'
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n({ useScope: 'global' })
const readers = ['chenYu', 'hanBo', 'daiLin', 'fangQiao', 'guYan', 'shenHe', 'yeZhou']
const value = ref<Array<string | number>>(['daiLin', 'shenHe'])
const options = computed(() =>
  readers.map((reader) => {
    return { label: t(`examples.NTransfer.readers.${reader}`), value: reader }
  }),
)
</script>

<template>
  <NTransfer
    v-model:value="value"
    :options="options"
    :source-title="t('examples.NTransfer.source')"
    :target-title="t('examples.NTransfer.target')"
    source-filterable
    style="max-width: 560px; height: 300px"
  />
</template>
