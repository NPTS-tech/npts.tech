<script setup lang="ts">
withDefaults(defineProps<{
  as?: 'div' | 'h2' | 'h3'
}>(), {
  as: 'div',
})
</script>

<template>
  <component :is="as" class="text-[13px] md:text-base text-term-acc tracking-[0.1em] uppercase">[ <slot /> ]</component>
</template>
