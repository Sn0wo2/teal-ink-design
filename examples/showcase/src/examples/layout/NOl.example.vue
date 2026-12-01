<script setup lang="ts">
import { NFlex, NLi, NOl, NText, NUl } from '@teal-ink/vue'

const steps = ['draft', 'edit', 'copyedit', 'send']
const parcel = ['copy', 'bookmark', 'postcard']
</script>

<template>
  <NFlex :size="[48, 16]">
    <div>
      <NText strong>{{ $t('examples.NOl.stepsTitle') }}</NText>
      <NOl>
        <NLi v-for="step in steps" :key="step">{{ $t(`examples.NOl.steps.${step}`) }}</NLi>
      </NOl>
    </div>
    <div>
      <NText strong>{{ $t('examples.NOl.parcelTitle') }}</NText>
      <NUl>
        <NLi v-for="item in parcel" :key="item">{{ $t(`examples.NOl.parcel.${item}`) }}</NLi>
      </NUl>
    </div>
  </NFlex>
</template>
