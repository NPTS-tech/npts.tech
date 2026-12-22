<script setup lang="ts">
const route = useRoute()
const slug = String(route.params.slug)
const sheet = getFactSheet(slug)

if (!sheet) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}

usePageSeo({
  title: `${sheet.title} · NPTS`,
  description: factSheetPlainText(sheet.summary.join(' ')).slice(0, 160),
})
</script>

<template>
  <div class="bg-term-bg text-term-fg font-mono">
    <div class="px-5 md:px-10 pt-14 md:pt-[76px] pb-12 md:pb-14 border-b border-term-line">
      <NuxtLink to="/fact-sheets" class="inline-block mb-6 hover:opacity-80 tap-target"><SectionLabel>Fact sheets</SectionLabel></NuxtLink>
      <div class="text-[13px] md:text-base text-term-acc tracking-[0.1em] mb-5">{{ sheet.category }}</div>
      <h1 class="text-[34px] md:text-[52px] leading-[1.08] font-medium m-0 mb-6 -tracking-[0.02em] max-w-[26ch] text-pretty">{{ sheet.title }}</h1>
      <p v-if="sheet.draft" class="font-mono text-xs text-term-warn m-0">Draft — not for distribution.</p>
    </div>
    <div class="px-5 md:px-10 py-14 md:py-[68px] border-b border-term-line">
      <div class="max-w-[760px]">
        <p class="font-sans text-[17px] md:text-[19px] leading-[1.6] text-term-mid m-0 mb-8">The short version. Download the one-pager for the full detail.</p>
        <ul class="list-disc pl-5 m-0 mb-10 space-y-3 font-sans text-base leading-[1.65] text-term-mid">
          <li v-for="(item, index) in sheet.summary" :key="index" v-html="renderFactSheetInline(item)"></li>
        </ul>
        <div class="flex flex-wrap items-center gap-5">
          <a
            v-if="!sheet.draft"
            :href="`/documents/files/fact-sheet/${sheet.slug}.pdf`"
            target="_blank"
            rel="noopener"
            class="text-[15px] font-semibold text-term-bg bg-term-acc px-6 py-4 hover:bg-term-accHi"
          >Download the one-pager (PDF) →</a>
          <span v-else class="text-[13px] text-term-warn">Draft — PDF not published.</span>
          <NuxtLink to="/fact-sheets" class="text-[13px] text-term-acc border-b border-term-acc/40 tap-target">All fact sheets →</NuxtLink>
        </div>
      </div>
    </div>
    <SponsorBanner />
  </div>
</template>
