<script setup lang="ts">
import { NDynamicInput, NFlex, NText } from '@teal-ink/vue'
import { useI18n } from 'vue-i18n'
import { useTranslatedRef } from '../../utils/composables'

const { t } = useI18n({ useScope: 'global' })
const sources = useTranslatedRef(() => [t('examples.NDynamicInput.timetable'), t('examples.NDynamicInput.interview')])
</script>

<template>
  <NFlex vertical :size="8" class="example-field">
    <NText depth="3">{{ t('examples.NDynamicInput.label') }}</NText>
    <NDynamicInput v-model:value="sources" :max="5" :placeholder="t('examples.NDynamicInput.placeholder')" />
  </NFlex>
</template>
