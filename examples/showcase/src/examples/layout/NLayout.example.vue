<script setup lang="ts">
import { NFlex, NLayout, NLayoutContent, NLayoutFooter, NLayoutHeader, NLayoutSider, NText } from '@teal-ink/vue'

const folders = [
  { key: 'drafts', count: 3 },
  { key: 'scheduled', count: 1 },
  { key: 'published', count: 14 },
]
const padding = 'padding: var(--ti-space-3) var(--ti-space-4)'
</script>

<template>
  <NLayout class="shell" content-style="display: flex; flex-direction: column">
    <NLayoutHeader bordered :style="padding">
      <NText strong>{{ $t('examples.NLayout.studio') }}</NText>
    </NLayoutHeader>
    <NLayout has-sider>
      <NLayoutSider bordered :width="132" :content-style="padding">
        <NFlex vertical :size="8">
          <NFlex v-for="folder in folders" :key="folder.key" justify="space-between" :wrap="false">
            <NText>{{ $t(`examples.NLayout.folders.${folder.key}`) }}</NText>
            <NText depth="3">{{ folder.count }}</NText>
          </NFlex>
        </NFlex>
      </NLayoutSider>
      <NLayoutContent :content-style="padding">
        <NFlex vertical :size="4">
          <NText strong>{{ $t('examples.NLayout.chapter') }}</NText>
          <NText>{{ $t('examples.NLayout.excerpt') }}</NText>
        </NFlex>
      </NLayoutContent>
    </NLayout>
    <NLayoutFooter bordered :style="padding">
      <NText depth="3">{{ $t('examples.NLayout.status') }}</NText>
    </NLayoutFooter>
  </NLayout>
</template>

<style scoped>
.shell {
  max-width: 640px;
  height: 260px;
  border: 1px solid var(--ti-color-border);
  border-radius: var(--ti-radius-surface);
}
</style>
