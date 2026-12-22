<script setup lang="ts">
withDefaults(defineProps<{
  title: string
  eyebrow?: string
  description?: string
  centered?: boolean
  wideTitle?: boolean
  compactBottom?: boolean
}>(), {
  centered: false,
  wideTitle: false,
  compactBottom: false,
})
</script>

<template>
  <header
    class="border-b border-term-line"
    :class="centered
      ? 'px-5 md:px-10 pt-16 md:pt-[104px] pb-14 md:pb-[88px] text-center'
      : ['px-5 md:px-10 pt-14 md:pt-[76px]', compactBottom ? 'pb-12 md:pb-14' : 'pb-14']"
  >
    <slot name="before" />
    <EyebrowLabel v-if="eyebrow" :class="centered ? 'mb-7' : 'mb-6'">{{ eyebrow }}</EyebrowLabel>
    <h1
      class="font-medium m-0 text-pretty"
      :class="centered
        ? 'text-[40px] md:text-[68px] leading-[1.06] mb-7 -tracking-[0.025em]'
        : ['text-[34px] md:text-[52px] leading-[1.08] mb-6 -tracking-[0.02em]', wideTitle ? 'max-w-[26ch]' : 'max-w-[24ch]']"
    >
      {{ title }}
    </h1>
    <p
      v-if="description"
      class="font-sans m-0 text-term-mid text-pretty"
      :class="centered
        ? 'text-[17px] md:text-[20px] leading-[1.6] mx-auto max-w-[60ch]'
        : 'text-[17px] md:text-[19px] leading-[1.6] max-w-[64ch]'"
    >
      {{ description }}
    </p>
    <div v-if="$slots.actions" class="flex flex-wrap gap-[14px] justify-center mt-10">
      <slot name="actions" />
    </div>
  </header>
</template>
