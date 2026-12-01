<script setup lang="ts">
import { NAvatar, NButton, NFlex, NText, NThing } from '@teal-ink/vue'
</script>

<template>
  <NThing content-indented style="max-width: 560px">
    <template #avatar>
      <NAvatar round :size="40">{{ $t('examples.NThing.initials') }}</NAvatar>
    </template>
    <template #header>{{ $t('examples.NThing.name') }}</template>
    <template #header-extra>
      <NText depth="3">{{ $t('examples.NThing.time') }}</NText>
    </template>
    <template #description>
      <NText depth="3">{{ $t('examples.NThing.reader') }}</NText>
    </template>
    {{ $t('examples.NThing.letter') }}
    <template #action>
      <NFlex :size="8">
        <NButton size="small">{{ $t('examples.NThing.reply') }}</NButton>
        <NButton size="small" quaternary>{{ $t('examples.NThing.feature') }}</NButton>
      </NFlex>
    </template>
  </NThing>
</template>
