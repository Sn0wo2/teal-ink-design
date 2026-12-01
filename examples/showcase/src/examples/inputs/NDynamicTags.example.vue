<script setup lang="ts">
import { NDynamicTags, NFlex, NText } from '@teal-ink/vue'
import { useI18n } from 'vue-i18n'
import { useTranslatedRef } from '../../utils/composables'

const { t } = useI18n({ useScope: 'global' })
const keywords = useTranslatedRef(() => [
  t('examples.NDynamicTags.river'),
  t('examples.NDynamicTags.fog'),
  t('examples.NDynamicTags.smallTowns'),
])
</script>

<template>
  <NFlex vertical :size="8">
    <NText depth="3">{{ t('examples.NDynamicTags.label') }}</NText>
    <NDynamicTags v-model:value="keywords" :max="6" />
  </NFlex>
</template>
