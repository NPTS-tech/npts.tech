<script setup lang="ts">
const route = useRoute()
const found = findDocumentCategory(String(route.params.generator))
if (!found) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}
const category = found

const documents = category.source === 'generator' ? getGeneratorDocuments(category.slug) : []
const sheets = computed(() => category.source === 'fact-sheet'
  ? getFactSheets().filter((sheet) => sheet.category === category.label)
  : [])

usePageSeo({ title: category.label, description: category.description })
</script>

<template>
  <div class="bg-term-bg text-term-fg font-mono">
    <div class="px-5 md:px-10 pt-14 md:pt-[76px] pb-14 border-b border-term-line">
      <NuxtLink to="/documents" class="inline-block mb-6 hover:opacity-80 tap-target"><SectionLabel>Documents</SectionLabel></NuxtLink>
      <h1 class="text-[34px] md:text-[52px] leading-[1.08] font-medium m-0 mb-6 -tracking-[0.02em] max-w-[24ch] text-pretty">{{ category.label }}</h1>
      <p class="font-sans text-[17px] md:text-[19px] leading-[1.6] text-term-mid m-0 max-w-[62ch] text-pretty">{{ category.description }}</p>
    </div>
    <div class="px-5 md:px-10 py-14 md:py-[68px]">
      <SheetRows v-if="category.slug === 'info-sheets'" :sheets="sheets" />
      <FactSheetGrid v-else-if="category.source === 'fact-sheet'" :sheets="sheets" />
      <DocumentList v-else :documents="documents" />
    </div>
  </div>
</template>
