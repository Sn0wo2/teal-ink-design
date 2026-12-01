<script setup lang="ts">
import { NButton, NFlex, NStep, NSteps } from '@teal-ink/vue'
import { ref } from 'vue'

const steps = ['draft', 'edit', 'copyedit', 'publish']
const current = ref(3)
</script>

<template>
  <NFlex vertical :size="20" style="max-width: 720px">
    <NSteps :current="current">
      <NStep
        v-for="step in steps"
        :key="step"
        :title="$t(`examples.NSteps.${step}.title`)"
        :description="$t(`examples.NSteps.${step}.description`)"
      />
    </NSteps>
    <NFlex>
      <NButton size="small" :disabled="current === 1" @click="current--">{{ $t('examples.NSteps.back') }}</NButton>
      <NButton size="small" type="primary" :disabled="current > steps.length" @click="current++">
        {{ $t('examples.NSteps.next') }}
      </NButton>
    </NFlex>
  </NFlex>
</template>
