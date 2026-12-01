<script setup lang="ts">
import { NButton, NFlex, NModal, NP, useMessage } from '@teal-ink/vue'
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n({ useScope: 'global' })
const message = useMessage()
const show = ref(false)

function sendTest() {
  show.value = false
  message.success(t('examples.NModal.sent'))
}
</script>

<template>
  <NButton @click="show = true">{{ t('examples.NModal.open') }}</NButton>
  <NModal
    v-model:show="show"
    preset="card"
    :title="t('examples.NModal.title')"
    :bordered="false"
    style="width: min(480px, calc(100vw - 32px))"
  >
    <NP class="excerpt">{{ t('examples.NModal.excerpt') }}</NP>
    <template #footer>
      <NFlex justify="end">
        <NButton @click="show = false">{{ t('examples.NModal.close') }}</NButton>
        <NButton type="primary" @click="sendTest">{{ t('examples.NModal.sendTest') }}</NButton>
      </NFlex>
    </template>
  </NModal>
</template>

<style scoped>
.excerpt {
  margin: 0;
}
</style>
