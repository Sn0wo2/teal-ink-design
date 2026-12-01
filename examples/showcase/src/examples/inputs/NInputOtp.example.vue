<script setup lang="ts">
import { NFlex, NInputOtp, NText, useMessage } from '@teal-ink/vue'
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n({ useScope: 'global' })
const message = useMessage()
const code = ref<string[] | null>(['3', '8', '1', '', '', ''])
</script>

<template>
  <NFlex vertical :size="12">
    <NText depth="3">{{ t('examples.NInputOtp.hint') }}</NText>
    <NInputOtp v-model:value="code" :length="6" @finish="message.success(t('examples.NInputOtp.verified'))" />
  </NFlex>
</template>
