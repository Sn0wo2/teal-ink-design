<script setup lang="ts">
import { NFlex, NHighlight, NInput } from '@teal-ink/vue'
import { useI18n } from 'vue-i18n'
import { useTranslatedRef } from '../../utils/composables'

const { t } = useI18n({ useScope: 'global' })
const query = useTranslatedRef(() => t('examples.NHighlight.query'))
</script>

<template>
  <NFlex vertical :size="12" style="max-width: 520px">
    <NInput v-model:value="query" round clearable :placeholder="t('examples.NHighlight.placeholder')" />
    <NHighlight
      :text="t('examples.NHighlight.passage')"
      :patterns="query ? [query] : []"
      :highlight-style="{
        padding: '0 2px',
        borderRadius: '4px',
        background: 'var(--ti-color-selection)',
        color: 'var(--ti-color-on-selection)',
      }"
    />
  </NFlex>
</template>
