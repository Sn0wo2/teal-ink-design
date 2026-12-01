<script setup lang="ts">
import { NFlex, NTag } from '@teal-ink/vue'
import { reactive, ref } from 'vue'

const topics = reactive({ fiction: true, essays: false, poetry: true })
const showCity = ref(true)
</script>

<template>
  <NFlex vertical :size="16">
    <NFlex>
      <NTag>{{ $t('examples.NTag.draft') }}</NTag>
      <NTag type="info">{{ $t('examples.NTag.review') }}</NTag>
      <NTag type="warning">{{ $t('examples.NTag.copyediting') }}</NTag>
      <NTag type="success">{{ $t('examples.NTag.published') }}</NTag>
      <NTag type="error">{{ $t('examples.NTag.returned') }}</NTag>
    </NFlex>
    <NFlex align="center">
      <NTag v-for="(_, topic) in topics" :key="topic" v-model:checked="topics[topic]" checkable>
        {{ $t(`examples.NTag.topics.${topic}`) }}
      </NTag>
      <NTag v-if="showCity" round closable @close="showCity = false">{{ $t('examples.NTag.city') }}</NTag>
    </NFlex>
  </NFlex>
</template>
