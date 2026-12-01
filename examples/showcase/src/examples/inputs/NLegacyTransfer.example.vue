<script setup lang="ts">
import { NLegacyTransfer } from '@teal-ink/vue'
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n({ useScope: 'global' })
const essays = ['well', 'tea', 'letters', 'bus', 'pines', 'snow']
const value = ref<Array<string | number>>(['well', 'letters'])
const options = computed(() =>
  essays.map((essay) => {
    return { label: t(`examples.NLegacyTransfer.essays.${essay}`), value: essay }
  }),
)
</script>

<template>
  <NLegacyTransfer
    v-model:value="value"
    :options="options"
    :source-title="t('examples.NLegacyTransfer.drafts')"
    :target-title="t('examples.NLegacyTransfer.book')"
    filterable
    style="max-width: 100%"
  />
</template>
