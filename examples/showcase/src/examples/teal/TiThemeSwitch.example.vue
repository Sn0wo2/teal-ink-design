<script setup lang="ts">
import { NFlex, NText, TiThemeSwitch, useTiTheme } from '@teal-ink/vue'

const { mode, theme } = useTiTheme()
</script>

<template>
  <NFlex vertical align="start" :size="12">
    <TiThemeSwitch />
    <NText depth="3">
      {{ $t('examples.TiThemeSwitch.status', { mode: $t(`examples.TiThemeSwitch.modes.${mode}`), theme: $t(`examples.TiThemeSwitch.modes.${theme}`) }) }}
    </NText>
  </NFlex>
</template>
