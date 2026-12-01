<script setup lang="ts">
import { NFlex, NIcon, NIconWrapper, NText } from '@teal-ink/vue'
</script>

<template>
  <NFlex vertical :size="20">
    <NFlex align="center" :size="20">
      <NIcon :size="18" color="var(--ti-color-text-secondary)">
        <span class="public-icon" aria-hidden="true" style="--icon: url('./icons/sparkle.svg')" />
      </NIcon>
      <NIcon :size="24">
        <span class="public-icon" aria-hidden="true" style="--icon: url('./icons/sparkle.svg')" />
      </NIcon>
      <NIcon :size="32" color="var(--ti-color-accent-text)">
        <span class="public-icon" aria-hidden="true" style="--icon: url('./icons/cube.svg')" />
      </NIcon>
    </NFlex>
    <NFlex align="center" :size="12">
      <NIconWrapper :size="40" :border-radius="12" color="var(--ti-color-selection)" icon-color="var(--ti-color-accent-text)">
        <NIcon :size="22">
          <span class="public-icon" aria-hidden="true" style="--icon: url('./icons/cube.svg')" />
        </NIcon>
      </NIconWrapper>
      <NFlex vertical :size="0">
        <NText>{{ $t('examples.NIcon.title') }}</NText>
        <NText depth="3">{{ $t('examples.NIcon.detail') }}</NText>
      </NFlex>
    </NFlex>
  </NFlex>
</template>
