<script setup lang="ts">
const { data, pending, error } = useDocumentManifest()

function byGenerator(generator: string) {
  return data.value.filter((doc) => doc.generator === generator)
}

function factSheetsFor(category: string) {
  return getFactSheets().filter((sheet) => sheet.category === category)
}

usePageSeo({
  title: 'Documents',
  description: 'NPTS info sheets, program sheets, annual reports, and budget requests, published as PDFs.',
})
</script>

<template>
  <div class="bg-term-bg text-term-fg font-mono">
    <div class="px-5 md:px-10 pt-14 md:pt-[76px] pb-14 border-b border-term-line">
      <SectionLabel class="mb-6">Documents</SectionLabel>
      <h1 class="text-[34px] md:text-[52px] leading-[1.08] font-medium m-0 mb-6 -tracking-[0.02em] max-w-[24ch] text-pretty">Info sheets, program sheets, annual reports, and budget requests.</h1>
      <p class="font-sans text-[17px] md:text-[19px] leading-[1.6] text-term-mid m-0 max-w-[62ch] text-pretty">Every document we publish about our work and our funding, as a PDF.</p>
    </div>
    <div v-for="category in documentCategories" :key="category.slug" class="px-5 md:px-10 py-14 md:py-[68px] border-b border-term-line last:border-b-0">
      <div class="flex flex-col md:flex-row md:items-baseline md:justify-between gap-3 md:gap-10 mb-8">
        <NuxtLink :to="`/documents/${category.slug}`" class="hover:opacity-80 tap-target"><SectionLabel>{{ category.label }}</SectionLabel></NuxtLink>
        <p class="font-sans text-sm text-term-dim m-0 max-w-[62ch] md:text-right">{{ category.description }}</p>
      </div>
      <FactSheetGrid v-if="category.source === 'fact-sheet'" :sheets="factSheetsFor(category.label)" />
      <DocumentList v-else :documents="byGenerator(category.slug)" :pending="pending" :error="error" />
    </div>
  </div>
</template>
