<script setup lang="ts">
import { type MenuOption, NMenu } from '@teal-ink/vue'
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n({ useScope: 'global' })
const active = ref('drafts')
const options = computed<MenuOption[]>(() => [
  {
    type: 'group',
    key: 'writing',
    label: t('examples.NMenu.writing'),
    children: [
      { key: 'drafts', label: t('examples.NMenu.drafts'), extra: '3' },
      { key: 'scheduled', label: t('examples.NMenu.scheduled'), extra: '1' },
      { key: 'published', label: t('examples.NMenu.published') },
    ],
  },
  {
    key: 'readers',
    label: t('examples.NMenu.readers'),
    children: [
      { key: 'subscribers', label: t('examples.NMenu.subscribers') },
      { key: 'letters', label: t('examples.NMenu.letters') },
    ],
  },
  { key: 'settings', label: t('examples.NMenu.settings') },
])
</script>

<template>
  <NMenu v-model:value="active" :options="options" :default-expanded-keys="['readers']" style="max-width: 280px" />
</template>
