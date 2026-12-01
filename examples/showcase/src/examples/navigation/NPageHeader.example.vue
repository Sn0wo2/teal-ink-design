<script setup lang="ts">
import { NBreadcrumb, NBreadcrumbItem, NButton, NFlex, NPageHeader, NStatistic } from '@teal-ink/vue'
import { useI18n } from 'vue-i18n'

const { t, n } = useI18n({ useScope: 'global' })
</script>

<template>
  <NPageHeader :subtitle="t('examples.NPageHeader.subtitle')" style="max-width: 720px">
    <template #header>
      <NBreadcrumb>
        <NBreadcrumbItem href="#studio">{{ t('examples.NPageHeader.studio') }}</NBreadcrumbItem>
        <NBreadcrumbItem href="#works">{{ t('examples.NPageHeader.works') }}</NBreadcrumbItem>
      </NBreadcrumb>
    </template>
    <template #title>
      <span class="title">{{ t('examples.NPageHeader.title') }}</span>
    </template>
    <template #extra>
      <NFlex :size="8">
        <NButton>{{ t('examples.NPageHeader.share') }}</NButton>
        <NButton type="primary">{{ t('examples.NPageHeader.newChapter') }}</NButton>
      </NFlex>
    </template>
    <NFlex :size="[40, 16]">
      <NStatistic :label="t('examples.NPageHeader.chapters')" :value="12" tabular-nums />
      <NStatistic :label="t('examples.NPageHeader.words')" :value="n(58_300)" tabular-nums />
      <NStatistic :label="t('examples.NPageHeader.subscribers')" :value="n(1286)" tabular-nums />
    </NFlex>
    <template #footer>{{ t('examples.NPageHeader.next') }}</template>
  </NPageHeader>
</template>

<style scoped>
.title {
  font-family: var(--ti-font-serif);
}
</style>
