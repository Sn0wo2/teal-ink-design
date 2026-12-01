<script setup lang="ts">
import { createThemeOverrides, NAlert, NButton, NConfigProvider, NFlex, NP, TiButton, useTiTheme } from '@teal-ink/vue'

const { theme } = useTiTheme()
</script>

<template>
  <NConfigProvider preflight-style-disabled :theme-overrides="createThemeOverrides(theme)">
    <NFlex vertical :size="16" style="max-width: 560px">
      <NP>{{ $t('examples.NConfigProvider.description') }}</NP>
      <NFlex align="center">
        <TiButton variant="primary">{{ $t('examples.NConfigProvider.publish') }}</TiButton>
        <NButton secondary>{{ $t('examples.NConfigProvider.later') }}</NButton>
      </NFlex>
      <NAlert type="success" :title="$t('examples.NConfigProvider.saved')" :bordered="false">
        {{ $t('examples.NConfigProvider.savedDetail') }}
      </NAlert>
    </NFlex>
  </NConfigProvider>
</template>
