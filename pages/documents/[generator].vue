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
  <PageShell>
    <PageHero :title="category.label" :description="category.description">
      <template #before>
        <NuxtLink to="/documents" class="inline-block mb-6 hover:opacity-80 tap-target">
          <EyebrowLabel>Documents</EyebrowLabel>
        </NuxtLink>
      </template>
    </PageHero>

    <PageSection :bordered="false">
      <SectionHeading variant="eyebrow" class="sr-only">Published documents</SectionHeading>
      <SheetRows v-if="category.source === 'fact-sheet'" :sheets="sheets" />
      <DocumentList v-else :documents="documents" />
    </PageSection>
  </PageShell>
</template>
