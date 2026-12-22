<script setup lang="ts">
withDefaults(defineProps<{
  href: string
  align?: 'auto' | 'center'
}>(), {
  align: 'center',
})
</script>

<template>
  <a
    :href="href"
    target="_blank"
    rel="noopener"
    class="self-start min-h-[44px] inline-flex items-center text-[13px] text-term-fg border border-term-control px-4 shrink-0 hover:border-term-acc hover:text-term-acc"
    :class="align === 'center' ? 'md:self-center' : 'md:self-auto'"
  ><slot /></a>
</template>
