<script setup lang="ts">
import { NButton, NDialog, NFlex, NModal, NText } from '@teal-ink/vue'
import { ref } from 'vue'

const show = ref(false)
const live = ref(true)

function unpublish() {
  live.value = false
  show.value = false
}
</script>

<template>
  <NFlex align="center" :size="16">
    <NText aria-live="polite">{{ live ? $t('examples.NDialog.live') : $t('examples.NDialog.hidden') }}</NText>
    <NButton v-if="live" @click="show = true">{{ $t('examples.NDialog.open') }}</NButton>
    <NButton v-else type="primary" @click="live = true">{{ $t('examples.NDialog.republish') }}</NButton>
    <NModal v-model:show="show">
      <NDialog
        type="warning"
        :title="$t('examples.NDialog.title')"
        :content="$t('examples.NDialog.content')"
        :positive-text="$t('examples.NDialog.confirm')"
        :negative-text="$t('examples.NDialog.cancel')"
        style="width: min(440px, calc(100vw - 32px))"
        @positive-click="unpublish"
        @negative-click="show = false"
        @close="show = false"
      />
    </NModal>
  </NFlex>
</template>
