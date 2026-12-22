<script setup lang="ts">
// Featured side-by-side case study card (Partners page).
import type { Story } from '~/data/stories'

defineProps<{ story: Story }>()
</script>

<template>
  <NuxtLink
    :to="story.to"
    class="border border-term-line bg-term-card hover:border-term-acc grid grid-cols-1 md:grid-cols-[1fr_1.2fr]"
  >
    <img
      v-if="story.image"
      :src="story.image"
      :alt="story.imageAlt"
      class="w-full object-cover border-term-line h-full min-h-[200px] border-b md:border-b-0 md:border-r"
      loading="lazy"
    >
    <CaseStudyPlaceholder
      v-else
      label="Picture to be added"
      :bordered="false"
      class="w-full border-term-line h-full min-h-[200px] border-b md:border-b-0 md:border-r"
    />
    <div class="px-7 py-6 flex flex-col">
      <div class="text-xs text-term-dim mb-3">{{ story.partner }}</div>
      <h3 class="text-[17px] md:text-[19px] font-medium leading-[1.3] m-0 mb-3">{{ story.title }}</h3>
      <p class="font-sans text-sm leading-[1.65] text-term-mid m-0 mb-5">{{ story.excerpt }}</p>
      <span class="mt-auto self-start text-[13px] text-term-acc border-b border-term-acc/40 tap-target">Read the case study →</span>
    </div>
  </NuxtLink>
</template>
