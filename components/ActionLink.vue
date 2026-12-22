<script setup lang="ts">
const props = withDefaults(defineProps<{
  to?: string
  href?: string
  external?: boolean
  variant?: 'primary' | 'outline' | 'arrow' | 'inline'
  size?: 'sm' | 'md' | 'lg'
}>(), {
  external: false,
  variant: 'primary',
  size: 'md',
})

const classes = computed(() => {
  const variant = props.variant
  const size = props.size

  if (variant === 'arrow') {
    return [
      'text-term-acc border-b border-term-acc/40 tap-target',
      size === 'md' ? 'text-sm' : 'text-[13px]',
    ]
  }
  if (variant === 'inline') {
    return [
      'font-semibold text-term-mid hover:text-term-acc tap-target',
      size === 'lg' ? 'text-base' : 'text-sm',
    ]
  }
  if (variant === 'outline') {
    return [
      'text-term-fg border border-term-control hover:border-term-acc',
      size === 'sm' ? 'text-[13px] px-[14px] py-[9px]' : 'text-[15px] px-6 py-4',
    ]
  }

  const sizeClass = size === 'lg'
    ? 'text-[15px] px-7 py-4 inline-block'
    : size === 'sm'
      ? 'text-sm px-5 py-3 inline-block'
      : 'text-[15px] px-6 py-4'
  return ['font-semibold text-term-bg bg-term-acc hover:bg-term-accHi', sizeClass]
})
</script>

<template>
  <NuxtLink v-if="to" :to="to" :class="classes"><slot /></NuxtLink>
  <a
    v-else
    :href="href"
    :target="external ? '_blank' : undefined"
    :rel="external ? 'noopener' : undefined"
    :class="classes"
  ><slot /></a>
</template>
