<script setup lang="ts">
import { NButton, NDrawer, NDrawerContent, NFlex, NText } from '@teal-ink/vue'
import { ref } from 'vue'

const show = ref(false)
const notes = ['opening', 'dates', 'bell']
</script>

<template>
  <NButton @click="show = true">{{ $t('examples.NDrawer.open', { count: notes.length }) }}</NButton>
  <NDrawer v-model:show="show" placement="right" width="min(400px, 100vw)">
    <NDrawerContent :title="$t('examples.NDrawer.title')" closable>
      <NFlex vertical :size="16">
        <NFlex v-for="note in notes" :key="note" vertical :size="2">
          <NText depth="3">{{ $t(`examples.NDrawer.notes.${note}.author`) }}</NText>
          <NText>{{ $t(`examples.NDrawer.notes.${note}.text`) }}</NText>
        </NFlex>
      </NFlex>
      <template #footer>
        <NFlex justify="end">
          <NButton @click="show = false">{{ $t('examples.NDrawer.later') }}</NButton>
          <NButton type="primary" @click="show = false">{{ $t('examples.NDrawer.resolve') }}</NButton>
        </NFlex>
      </template>
    </NDrawerContent>
  </NDrawer>
</template>
