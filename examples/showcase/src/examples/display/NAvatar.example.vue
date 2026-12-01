<script setup lang="ts">
import { NAvatar, NAvatarGroup, NFlex, NText } from '@teal-ink/vue'

const reviewers = Array.from({ length: 5 }, () => {
  return { src: './images/portrait.svg' }
})
</script>

<template>
  <NFlex vertical :size="20">
    <NFlex align="center" :size="16">
      <NAvatar round :size="56" src="./images/portrait.svg" :img-props="{ alt: $t('examples.NAvatar.portrait') }" />
      <NAvatar round :size="48">{{ $t('examples.NAvatar.initial') }}</NAvatar>
      <NAvatar :size="40">{{ $t('examples.NAvatar.studio') }}</NAvatar>
    </NFlex>
    <NFlex align="center" :size="12">
      <NAvatarGroup :options="reviewers" :max="3" :size="32" />
      <NText depth="3">{{ $t('examples.NAvatar.reviewers', { count: reviewers.length }) }}</NText>
    </NFlex>
  </NFlex>
</template>
