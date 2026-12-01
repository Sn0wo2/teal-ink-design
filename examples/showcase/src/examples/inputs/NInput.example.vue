<script setup lang="ts">
import { NFlex, NInput } from '@teal-ink/vue'
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useTranslatedRef } from '../../utils/composables'

const { t } = useI18n({ useScope: 'global' })
const subject = useTranslatedRef(() => t('examples.NInput.subjectValue'))
const excerpt = ref('')
const search = ref('')
</script>

<template>
  <NFlex vertical :size="12" class="example-field">
    <NInput v-model:value="subject" :placeholder="t('examples.NInput.subject')" clearable />
    <NInput
      v-model:value="excerpt"
      type="textarea"
      :placeholder="t('examples.NInput.excerpt')"
      :maxlength="140"
      show-count
      :autosize="{ minRows: 2, maxRows: 5 }"
    />
    <NInput v-model:value="search" round clearable :placeholder="t('examples.NInput.search')" />
  </NFlex>
</template>
