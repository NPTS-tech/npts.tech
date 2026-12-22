<script setup lang="ts">
import type { FactSheet } from '~/utils/factSheets'
import { renderFactSheetInline } from '~/utils/factSheets'

defineProps<{
  sheets: FactSheet[]
}>()
</script>

<template>
  <div v-if="!sheets.length" class="border border-term-line px-5 md:px-8 py-7 font-sans text-sm text-term-dim">
    Nothing published yet.
  </div>
  <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-5">
    <div v-for="sheet in sheets" :key="sheet.slug" class="flex flex-col border border-term-line bg-term-card px-7 py-6">
      <div class="flex justify-between items-baseline gap-3 mb-3">
        <div class="text-xs text-term-dim">./{{ sheet.slug }}</div>
        <div v-if="sheet.draft" class="text-xs text-term-warn">draft</div>
      </div>
      <h2 class="text-[21px] md:text-[23px] font-medium m-0 mb-3 leading-[1.25]">{{ sheet.title }}</h2>
      <p class="font-sans text-sm leading-[1.65] text-term-mid m-0 mb-5" v-html="renderFactSheetInline(sheet.summary[0] ?? '')"></p>
      <div class="mt-auto flex flex-wrap items-center gap-4">
        <NuxtLink :to="`/fact-sheets/${sheet.slug}`" class="text-sm font-semibold text-term-bg bg-term-acc px-5 py-3 hover:bg-term-accHi">Open fact sheet →</NuxtLink>
        <a
          v-if="!sheet.draft"
          :href="`/documents/files/fact-sheet/${sheet.slug}.pdf`"
          target="_blank"
          rel="noopener"
          class="text-[13px] text-term-acc border-b border-term-acc/40 tap-target"
        >Download PDF →</a>
      </div>
    </div>
  </div>
</template>
