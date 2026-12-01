<script setup lang="ts">
import { NButton, NDropdown, NFlex, NIcon, NText } from '@teal-ink/vue'
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n({ useScope: 'global' })
const last = ref<string>()
const options = computed(() => [
  { key: 'pin', label: t('examples.NDropdown.actions.pin') },
  { key: 'duplicate', label: t('examples.NDropdown.actions.duplicate') },
  {
    key: 'move',
    label: t('examples.NDropdown.actions.move'),
    children: [
      { key: 'partOne', label: t('examples.NDropdown.actions.partOne') },
      { key: 'partTwo', label: t('examples.NDropdown.actions.partTwo'), disabled: true },
    ],
  },
  { key: 'divider', type: 'divider' },
  { key: 'archive', label: t('examples.NDropdown.actions.archive') },
])
</script>

<template>
  <NFlex align="center" :size="16">
    <NDropdown :options="options" trigger="click" @select="(key: string | number) => (last = String(key))">
      <NButton icon-placement="right">
        <template #icon>
          <NIcon>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
            </svg>
          </NIcon>
        </template>
        {{ t('examples.NDropdown.button') }}
      </NButton>
    </NDropdown>
    <NText depth="3" aria-live="polite">
      {{ last ? t(`examples.NDropdown.done.${last}`) : '' }}
    </NText>
  </NFlex>
</template>
