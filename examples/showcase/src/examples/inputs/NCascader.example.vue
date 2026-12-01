<script setup lang="ts">
import { NCascader } from '@teal-ink/vue'
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n({ useScope: 'global' })
const value = ref<string | null>('zine-7')
const options = computed(() => [
  {
    label: t('examples.NCascader.ferry'),
    value: 'ferry',
    children: [
      { label: t('examples.NCascader.partOne'), value: 'ferry-1' },
      { label: t('examples.NCascader.partTwo'), value: 'ferry-2' },
    ],
  },
  {
    label: t('examples.NCascader.hills'),
    value: 'hills',
    children: [
      { label: t('examples.NCascader.spring'), value: 'hills-spring' },
      { label: t('examples.NCascader.autumn'), value: 'hills-autumn' },
    ],
  },
  {
    label: t('examples.NCascader.zine'),
    value: 'zine',
    children: [
      { label: t('examples.NCascader.issue', { issue: 6 }), value: 'zine-6', disabled: true },
      { label: t('examples.NCascader.issue', { issue: 7 }), value: 'zine-7' },
    ],
  },
])
</script>

<template>
  <NCascader
    v-model:value="value"
    :options="options"
    :placeholder="t('examples.NCascader.placeholder')"
    check-strategy="child"
    class="example-field"
  />
</template>
