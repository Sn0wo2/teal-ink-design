<script setup lang="ts">
import { NAvatar, NFlex, NList, NListItem, NText } from '@teal-ink/vue'

const letters = ['chenYu', 'daiLin', 'shenHe']
</script>

<template>
  <NList bordered style="max-width: 560px">
    <template #header>
      <NText strong>{{ $t('examples.NList.header', { count: letters.length }) }}</NText>
    </template>
    <NListItem v-for="letter in letters" :key="letter">
      <template #prefix>
        <NAvatar round :size="36">{{ $t(`examples.NList.letters.${letter}.initials`) }}</NAvatar>
      </template>
      <NFlex vertical :size="2">
        <NText strong>{{ $t(`examples.NList.letters.${letter}.name`) }}</NText>
        <NText depth="3">{{ $t(`examples.NList.letters.${letter}.excerpt`) }}</NText>
      </NFlex>
      <template #suffix>
        <NText depth="3" style="white-space: nowrap">{{ $t(`examples.NList.letters.${letter}.date`) }}</NText>
      </template>
    </NListItem>
  </NList>
</template>
