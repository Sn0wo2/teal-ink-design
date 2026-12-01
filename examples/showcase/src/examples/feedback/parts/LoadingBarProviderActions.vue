<script setup lang="ts">
import { NButton, NFlex, useLoadingBar } from '@teal-ink/vue'
import { onBeforeUnmount } from 'vue'

const loadingBar = useLoadingBar()
let timer: number | undefined

function load(outcome: 'finish' | 'error') {
  window.clearTimeout(timer)
  loadingBar.start()
  timer = window.setTimeout(() => loadingBar[outcome](), outcome === 'finish' ? 1200 : 800)
}

onBeforeUnmount(() => window.clearTimeout(timer))
</script>

<template>
  <NFlex>
    <NButton @click="load('finish')">{{ $t('examples.NLoadingBarProvider.open') }}</NButton>
    <NButton @click="load('error')">{{ $t('examples.NLoadingBarProvider.missing') }}</NButton>
  </NFlex>
</template>
