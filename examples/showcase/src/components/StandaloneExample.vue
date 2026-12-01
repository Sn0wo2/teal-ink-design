<script setup lang="ts">
import { NEmpty } from '@teal-ink/vue'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { examples } from '../examples'

const props = defineProps<{ name: string }>()
const { t } = useI18n({ useScope: 'global' })
const example = computed(() => examples.find(({ name }) => name === props.name))
</script>

<template>
  <main class="standalone">
    <component :is="example.component" v-if="example" />
    <NEmpty v-else :description="t('standalone.missing', { name })" />
  </main>
</template>

<style scoped>
.standalone { padding: var(--ti-space-6); }
</style>
