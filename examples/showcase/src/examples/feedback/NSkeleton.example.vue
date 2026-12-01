<script setup lang="ts">
import { NAvatar, NButton, NFlex, NSkeleton, NText } from '@teal-ink/vue'
import { ref } from 'vue'

const loading = ref(true)
</script>

<template>
  <NFlex vertical align="start" :size="16" style="max-width: 420px">
    <NFlex :size="12" :wrap="false" style="width: 100%" :aria-busy="loading">
      <NSkeleton v-if="loading" circle :width="40" />
      <NAvatar v-else round :size="40">{{ $t('examples.NSkeleton.initial') }}</NAvatar>
      <NFlex v-if="loading" vertical :size="10" style="flex: 1">
        <NSkeleton text width="40%" />
        <NSkeleton text :repeat="2" />
      </NFlex>
      <NFlex v-else vertical :size="2" style="flex: 1">
        <NText strong>{{ $t('examples.NSkeleton.name') }}</NText>
        <NText>{{ $t('examples.NSkeleton.letter') }}</NText>
      </NFlex>
    </NFlex>
    <NButton size="small" @click="loading = !loading">
      {{ loading ? $t('examples.NSkeleton.show') : $t('examples.NSkeleton.reload') }}
    </NButton>
  </NFlex>
</template>
