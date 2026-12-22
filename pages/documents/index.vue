<script setup lang="ts">
function factSheetsFor(category: string) {
  return getFactSheets().filter((sheet) => sheet.category === category)
}

usePageSeo({
  title: 'Documents',
  description: 'NPTS info sheets, program sheets, annual reports, and budget requests, published as PDFs.',
})
</script>

<template>
  <PageShell>
    <PageHero
      eyebrow="Documents"
      title="Info sheets, program sheets, annual reports, and budget requests."
      description="Every document we publish about our work and our funding, as a PDF."
    />

    <PageSection
      v-for="(category, index) in documentCategories"
      :key="category.slug"
      :bordered="index < documentCategories.length - 1"
    >
      <div class="flex flex-col md:flex-row md:items-baseline md:justify-between gap-3 md:gap-10 mb-8">
        <NuxtLink :to="`/documents/${category.slug}`" class="hover:opacity-80 tap-target">
          <SectionHeading variant="eyebrow">{{ category.label }}</SectionHeading>
        </NuxtLink>
        <p class="font-sans text-sm text-term-dim m-0 max-w-[62ch] md:text-right">{{ category.description }}</p>
      </div>
      <SheetRows v-if="category.source === 'fact-sheet'" :sheets="factSheetsFor(category.label)" />
      <DocumentList v-else :documents="getGeneratorDocuments(category.slug)" />
    </PageSection>
  </PageShell>
</template>
