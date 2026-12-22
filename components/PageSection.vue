<script setup lang="ts">
withDefaults(defineProps<{
  bordered?: boolean
  padding?: 'compact' | 'default' | 'medium'
}>(), {
  bordered: true,
  padding: 'default',
})
</script>

<template>
  <section
    class="px-5 md:px-10"
    :class="[
      padding === 'compact' ? 'py-14' : padding === 'medium' ? 'py-12 md:py-14' : 'py-14 md:py-[68px]',
      { 'border-b border-term-line': bordered },
    ]"
  >
    <slot />
  </section>
</template>
