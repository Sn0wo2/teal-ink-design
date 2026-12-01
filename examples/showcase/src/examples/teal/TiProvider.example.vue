<script setup lang="ts">
import { dateEnUS, dateZhCN, enUS, NFlex, NText, TiCard, type TiColorMode, TiProvider, TiThemeSwitch, zhCN } from '@teal-ink/vue'
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'

const { locale, t } = useI18n({ useScope: 'global' })
const mode = ref<TiColorMode>('dark')
</script>

<template>
  <TiProvider
    v-model:mode="mode"
    :locale="locale === 'en' ? enUS : zhCN"
    :date-locale="locale === 'en' ? dateEnUS : dateZhCN"
  >
    <TiCard :title="t('examples.TiProvider.title')" style="max-width: 440px">
      {{ t('examples.TiProvider.body') }}
      <template #footer>
        <NFlex align="center" justify="space-between">
          <NText depth="3">{{ t('examples.TiProvider.hint') }}</NText>
          <TiThemeSwitch />
        </NFlex>
      </template>
    </TiCard>
  </TiProvider>
</template>
