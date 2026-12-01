<script setup lang="ts">
import { NFlex, NSwitch, NText } from '@teal-ink/vue'
import { reactive } from 'vue'

const settings = reactive({ emailSubscribers: true, comments: false, autosave: true })
</script>

<template>
  <NFlex vertical :size="16" style="max-width: 420px">
    <NFlex v-for="(_, key) in settings" :key="key" align="center" justify="space-between" :wrap="false">
      <NFlex vertical :size="2">
        <NText>{{ $t(`examples.NSwitch.${key}.label`) }}</NText>
        <NText depth="3" style="font-size: var(--ti-font-size-label)">{{ $t(`examples.NSwitch.${key}.detail`) }}</NText>
      </NFlex>
      <NSwitch v-model:value="settings[key]" :aria-label="$t(`examples.NSwitch.${key}.label`)" />
    </NFlex>
  </NFlex>
</template>
