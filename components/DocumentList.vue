<template>
  <div class="border border-term-line">
    <div v-if="!documents.length" class="px-5 md:px-8 py-7 font-sans text-sm text-term-dim">Nothing published yet.</div>
    <template v-else>
      <div
        v-for="(doc, index) in documents"
        :key="doc.path"
        class="px-5 md:px-8 py-6 flex flex-col md:flex-row gap-4 md:gap-10 md:items-center hover:bg-term-card"
        :class="{ 'border-b border-term-line': index < documents.length - 1 }"
      >
        <div class="flex-1">
          <h3 class="text-[18px] font-medium m-0 mb-1">{{ doc.title }}</h3>
          <div class="text-xs text-term-dim">PDF</div>
        </div>
        <DownloadLink :href="doc.url" align="auto">Open PDF →</DownloadLink>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import type { PublishedDocument } from '~/utils/documents'

defineProps<{
  documents: PublishedDocument[]
}>()
</script>
