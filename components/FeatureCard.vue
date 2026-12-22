<script setup lang="ts">
const props = withDefaults(defineProps<{
  title: string
  body?: string
  status?: string
  number?: string
  to?: string
  size?: 'compact' | 'default' | 'home' | 'large'
}>(), {
  size: 'default',
})

const paddingClass = computed(() => {
  switch (props.size) {
    case 'home': return 'px-7 py-[26px]'
    case 'compact': return 'px-6 md:px-7 py-5'
    case 'large': return 'px-7 py-7'
    default: return 'px-7 py-6'
  }
})

const titleClass = computed(() => {
  switch (props.size) {
    case 'home': return 'm-0 text-base font-semibold group-hover:text-term-acc'
    case 'compact': return 'm-0 mb-2 text-[15px] font-semibold'
    case 'large': return 'm-0 mb-2 text-[17px] font-semibold'
    default: return 'm-0 text-[15px] font-semibold'
  }
})

const bodyClass = computed(() => [
  props.size === 'home' ? 'leading-[1.6] mb-4' : props.size === 'compact' ? 'leading-[1.6]' : props.size === 'large' ? 'leading-[1.6]' : 'leading-[1.65]',
  props.size === 'large' ? 'text-[15px]' : 'text-sm',
])
</script>

<template>
  <NuxtLink
    v-if="to"
    :to="to"
    class="group bg-term-bg hover:bg-term-card flex flex-col"
    :class="paddingClass"
  >
    <div class="flex justify-between items-baseline gap-4" :class="size === 'home' ? 'mb-[10px]' : 'mb-2'">
      <h3 :class="titleClass">{{ title }}</h3>
      <span v-if="status" class="text-xs text-term-acc">{{ status }}</span>
    </div>
    <p v-if="body" class="font-sans m-0 text-term-mid" :class="bodyClass">{{ body }}</p>
    <div v-if="$slots.footer" class="mt-auto self-start"><slot name="footer" /></div>
  </NuxtLink>
  <div v-else class="bg-term-bg flex flex-col" :class="paddingClass">
    <div v-if="number" class="text-term-acc text-[22px] mb-3">{{ number }}</div>
    <div class="flex justify-between items-baseline gap-4" :class="size === 'home' ? 'mb-[10px]' : 'mb-2'">
      <h3 :class="titleClass">{{ title }}</h3>
      <span v-if="status" class="text-xs text-term-acc">{{ status }}</span>
    </div>
    <p v-if="body" class="font-sans m-0 text-term-mid" :class="bodyClass">{{ body }}</p>
  </div>
</template>
