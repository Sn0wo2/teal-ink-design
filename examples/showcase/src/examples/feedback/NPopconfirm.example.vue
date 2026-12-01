<script setup lang="ts">
import { NButton, NFlex, NPopconfirm, NText } from '@teal-ink/vue'
import { ref } from 'vue'

const hidden = ref(false)
</script>

<template>
  <NFlex vertical align="start" :size="12" style="max-width: 420px">
    <NFlex vertical :size="2" aria-live="polite">
      <NText v-if="hidden" depth="3">{{ $t('examples.NPopconfirm.hidden') }}</NText>
      <template v-else>
        <NText depth="3">{{ $t('examples.NPopconfirm.reader') }}</NText>
        <NText>{{ $t('examples.NPopconfirm.comment') }}</NText>
      </template>
    </NFlex>
    <NButton v-if="hidden" size="small" @click="hidden = false">{{ $t('examples.NPopconfirm.undo') }}</NButton>
    <NPopconfirm
      v-else
      :positive-text="$t('examples.NPopconfirm.confirm')"
      :negative-text="$t('examples.NPopconfirm.cancel')"
      @positive-click="hidden = true"
    >
      <template #trigger>
        <NButton size="small">{{ $t('examples.NPopconfirm.hide') }}</NButton>
      </template>
      {{ $t('examples.NPopconfirm.question') }}
    </NPopconfirm>
  </NFlex>
</template>
