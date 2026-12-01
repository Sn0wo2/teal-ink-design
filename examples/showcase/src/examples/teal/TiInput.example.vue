<script setup lang="ts">
import { NFlex, TiInput } from '@teal-ink/vue'
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useTranslatedRef } from '../../utils/composables'

const { t } = useI18n({ useScope: 'global' })
const title = useTranslatedRef(() => t('examples.TiInput.titleValue'))
const penName = useTranslatedRef(() => t('examples.TiInput.penNameValue'))
const note = ref('')
</script>

<template>
  <NFlex vertical :size="20" class="example-field">
    <TiInput
      v-model="title"
      :label="t('examples.TiInput.title')"
      :hint="t('examples.TiInput.titleHint')"
      :maxlength="30"
      clearable
    />
    <TiInput v-model="penName" :label="t('examples.TiInput.penName')" :hint="t('examples.TiInput.penNameTaken')" status="error" />
    <TiInput v-model="note" type="textarea" :label="t('examples.TiInput.note')" :placeholder="t('examples.TiInput.notePlaceholder')" />
  </NFlex>
</template>
