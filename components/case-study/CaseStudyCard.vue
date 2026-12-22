<script setup lang="ts">
// Preview card linking to a case study. Grid card with photo on top.
import type { Story } from '~/data/stories'

defineProps<{ story: Story }>()
</script>

<template>
  <NuxtLink
    :to="story.to"
    class="border border-term-line bg-term-card hover:border-term-acc group flex flex-col"
  >
    <img
      v-if="story.image"
      :src="story.image"
      :alt="story.imageAlt"
      class="w-full object-cover border-term-line aspect-[16/9] border-b"
      loading="lazy"
    >
    <CaseStudyPlaceholder
      v-else
      label="Picture to be added"
      :bordered="false"
      class="w-full border-term-line aspect-[16/9] border-b"
    />
    <div class="px-7 py-6 flex flex-col flex-1">
      <div class="text-xs text-term-dim mb-3">{{ story.partner }}</div>
      <h3 class="text-[21px] font-medium leading-[1.3] m-0 mb-3">{{ story.title }}</h3>
      <p class="font-sans text-sm leading-[1.65] text-term-mid m-0 mb-5">{{ story.excerpt }}</p>
      <span class="mt-auto self-start text-[13px] text-term-acc border-b border-term-acc/40 tap-target">Read the case study →</span>
    </div>
  </NuxtLink>
</template>
