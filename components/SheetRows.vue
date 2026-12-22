<script setup lang="ts">
import type { FactSheet } from '~/utils/factSheets'
import { renderFactSheetInline } from '~/utils/factSheets'

const props = withDefaults(defineProps<{
  sheets: FactSheet[]
  headingLevel?: 'h2' | 'h3'
}>(), {
  headingLevel: 'h3',
})
</script>

<template>
  <div v-if="!sheets.length" class="border border-term-line px-5 md:px-8 py-7 font-sans text-sm text-term-dim">
    Nothing published yet.
  </div>
  <div v-else class="border border-term-line">
    <div
      v-for="(sheet, index) in sheets"
      :key="sheet.slug"
      class="px-5 md:px-8 py-6 flex flex-col md:flex-row gap-4 md:gap-8 md:items-start hover:bg-term-card"
      :class="{ 'border-b border-term-line': index < sheets.length - 1 }"
    >
      <div class="flex-1">
        <div class="flex flex-wrap items-baseline gap-3 mb-2">
          <component :is="props.headingLevel" class="text-[18px] md:text-[20px] font-medium m-0">{{ sheet.title }}</component>
          <span v-if="sheet.draft" class="text-xs text-term-warn">draft</span>
        </div>
        <ul class="list-disc pl-5 m-0 space-y-1.5 font-sans text-sm leading-[1.6] text-term-mid">
          <li v-for="(item, summaryIndex) in sheet.summary" :key="summaryIndex" v-html="renderFactSheetInline(item)"></li>
        </ul>
      </div>
      <a
        v-if="!sheet.draft"
        :href="`/documents/files/fact-sheet/${sheet.slug}.pdf`"
        target="_blank"
        rel="noopener"
        class="self-start md:self-center min-h-[44px] inline-flex items-center text-[13px] text-term-fg border border-term-rule px-4 shrink-0 hover:border-term-acc hover:text-term-acc"
      >Download one-pager (PDF) →</a>
      <span v-else class="self-start md:self-center text-[13px] text-term-warn">Draft — PDF not published.</span>
    </div>
  </div>
</template>
