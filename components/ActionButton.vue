<script setup lang="ts">
withDefaults(defineProps<{
  type?: 'button' | 'submit' | 'reset'
  size?: 'sm' | 'md' | 'lg'
}>(), {
  type: 'button',
  size: 'md',
})
</script>

<template>
  <button
    :type="type"
    class="font-semibold text-term-bg bg-term-acc hover:bg-term-accHi"
    :class="size === 'lg' ? 'text-[15px] px-7 py-4 inline-block' : size === 'sm' ? 'text-sm px-5 py-3 inline-block' : 'text-[15px] px-6 py-4'"
  ><slot /></button>
</template>
