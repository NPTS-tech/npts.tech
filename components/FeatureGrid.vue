<script setup lang="ts">
withDefaults(defineProps<{
  columns?: 1 | 2 | 3
}>(), {
  columns: 3,
})
</script>

<template>
  <div
    class="grid grid-cols-1 gap-px bg-term-line border border-term-line"
    :class="columns === 1 ? '' : columns === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'"
  >
    <slot />
  </div>
</template>
