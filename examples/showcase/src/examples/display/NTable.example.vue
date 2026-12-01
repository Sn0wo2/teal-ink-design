<script setup lang="ts">
import { NTable, NTbody, NTd, NTh, NThead, NTr } from '@teal-ink/vue'

const stages = ['copyedit', 'cover', 'proofs', 'delivery']
</script>

<template>
  <NTable size="small" style="max-width: 640px">
    <NThead>
      <NTr>
        <NTh>{{ $t('examples.NTable.stage') }}</NTh>
        <NTh>{{ $t('examples.NTable.owner') }}</NTh>
        <NTh>{{ $t('examples.NTable.due') }}</NTh>
      </NTr>
    </NThead>
    <NTbody>
      <NTr v-for="stage in stages" :key="stage">
        <NTd>{{ $t(`examples.NTable.stages.${stage}.name`) }}</NTd>
        <NTd>{{ $t(`examples.NTable.stages.${stage}.owner`) }}</NTd>
        <NTd>{{ $t(`examples.NTable.stages.${stage}.due`) }}</NTd>
      </NTr>
    </NTbody>
  </NTable>
</template>
