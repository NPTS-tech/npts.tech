<script setup lang="ts">
withDefaults(defineProps<{
  variant?: 'display' | 'eyebrow'
  size?: 'md' | 'sm'
}>(), {
  variant: 'display',
  size: 'md',
})
</script>

<template>
  <h2
    class="m-0"
    :class="variant === 'eyebrow'
      ? 'text-[13px] md:text-base text-term-acc tracking-[0.1em] uppercase'
      : ['font-medium mb-5', size === 'sm' ? 'text-[24px] md:text-[28px] leading-[1.25]' : 'text-[26px] md:text-[30px] leading-[1.2]']"
  >
    <template v-if="variant === 'eyebrow'">[ <slot /> ]</template>
    <template v-else><slot /></template>
  </h2>
</template>
