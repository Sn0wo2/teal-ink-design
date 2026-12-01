<script setup lang="ts">
import { NButton, NFlex, NH3, NP, NThemeEditor } from '@teal-ink/vue'
</script>

<template>
  <NThemeEditor>
    <NFlex vertical align="start" :size="12" style="max-width: 560px">
      <NH3>{{ $t('examples.NThemeEditor.title') }}</NH3>
      <NP>{{ $t('examples.NThemeEditor.description') }}</NP>
      <NFlex>
        <NButton type="primary">{{ $t('examples.NThemeEditor.publish') }}</NButton>
        <NButton secondary>{{ $t('examples.NThemeEditor.saveDraft') }}</NButton>
      </NFlex>
    </NFlex>
  </NThemeEditor>
</template>
