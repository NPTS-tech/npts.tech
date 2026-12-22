<script setup lang="ts">
const categories = computed(() =>
  factSheetCategories
    .map((category) => ({
      ...category,
      sheets: getFactSheets().filter((sheet) => sheet.category === category.name),
    }))
    .filter((category) => category.sheets.length),
)

usePageSeo({
  title: 'Fact sheets · NPTS',
  description: 'Short overviews of NPTS programs and information for nonprofits, funders, and students.',
})
</script>

<template>
  <div class="bg-term-bg text-term-fg font-mono">
    <div class="px-5 md:px-10 pt-14 md:pt-[76px] pb-14 border-b border-term-line">
      <SectionLabel class="mb-6">Fact sheets</SectionLabel>
      <h1 class="text-[34px] md:text-[52px] leading-[1.08] font-medium m-0 mb-6 -tracking-[0.02em] max-w-[26ch] text-pretty">Info sheets and program sheets.</h1>
      <p class="font-sans text-[17px] md:text-[19px] leading-[1.6] text-term-mid m-0 max-w-[62ch] text-pretty">Skim a sheet here, or download the one-pager PDF for the full detail.</p>
    </div>
    <div v-for="category in categories" :key="category.name" class="px-5 md:px-10 py-14 md:py-[68px] border-b border-term-line last:border-b-0">
      <div class="flex flex-col md:flex-row md:items-baseline md:justify-between gap-3 md:gap-10 mb-8">
        <SectionLabel>{{ category.name }}</SectionLabel>
        <p class="font-sans text-sm text-term-dim m-0 max-w-[62ch] md:text-right">{{ category.description }}</p>
      </div>
      <FactSheetGrid :sheets="category.sheets" />
    </div>
    <SponsorBanner />
  </div>
</template>
