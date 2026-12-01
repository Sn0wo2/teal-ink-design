<script setup lang="ts">
import { NForm, NFormItemCol, NFormItemRow, NInput, NInputNumber, NRow } from '@teal-ink/vue'
import { reactive } from 'vue'
import { useI18n } from 'vue-i18n'
import { useTranslatedRef } from '../../utils/composables'

const { t } = useI18n({ useScope: 'global' })
const order = reactive({
  recipient: useTranslatedRef(() => t('examples.NFormItemCol.recipientValue')),
  copies: 20 as number | null,
  address: '',
})
</script>

<template>
  <NForm :model="order" label-placement="top" style="max-width: 560px">
    <NRow :gutter="16">
      <NFormItemCol :span="14" :label="t('examples.NFormItemCol.recipient')" path="recipient">
        <NInput v-model:value="order.recipient" />
      </NFormItemCol>
      <NFormItemCol :span="10" :label="t('examples.NFormItemCol.copies')" path="copies">
        <NInputNumber v-model:value="order.copies" :min="1" :step="10" />
      </NFormItemCol>
    </NRow>
    <NFormItemRow :label="t('examples.NFormItemCol.address')" path="address">
      <NInput
        v-model:value="order.address"
        type="textarea"
        :autosize="{ minRows: 2 }"
        :placeholder="t('examples.NFormItemCol.addressPlaceholder')"
      />
    </NFormItemRow>
  </NForm>
</template>
