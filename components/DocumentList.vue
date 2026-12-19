<template>
  <div class="border border-term-line">
    <div v-if="pending" class="px-5 md:px-8 py-7 font-sans text-sm text-term-dim">Loading documents…</div>
    <div v-else-if="error" class="px-5 md:px-8 py-7 font-sans text-sm text-term-warn">
      The document list could not be loaded. Try again later, or email
      <a href="mailto:info@npts.tech" class="text-term-acc border-b border-term-acc/40">info@npts.tech</a> for a copy.
    </div>
    <div v-else-if="!documents.length" class="px-5 md:px-8 py-7 font-sans text-sm text-term-dim">Nothing published yet.</div>
    <template v-else>
      <div
        v-for="(doc, index) in documents"
        :key="doc.path"
        class="px-5 md:px-8 py-6 flex flex-col md:flex-row gap-4 md:gap-10 md:items-center hover:bg-term-card"
        :class="{ 'border-b border-term-line': index < documents.length - 1 }"
      >
        <div class="flex-1">
          <h3 class="text-[18px] font-medium m-0 mb-1">{{ doc.title }}</h3>
          <div class="text-xs text-term-dim">PDF · {{ formatSize(doc.bytes) }}</div>
        </div>
        <a
          :href="doc.url"
          target="_blank"
          rel="noopener"
          class="self-start md:self-auto min-h-[44px] inline-flex items-center text-[13px] text-term-fg border border-term-rule px-4 shrink-0 hover:border-term-acc hover:text-term-acc"
        >Open PDF →</a>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import type { PublishedDocument } from '~/composables/useDocumentManifest'

defineProps<{
  documents: PublishedDocument[]
  pending: boolean
  error: unknown
}>()

function formatSize(bytes: number): string {
  return bytes >= 1024 * 1024 ? `${(bytes / (1024 * 1024)).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`
}
</script>
