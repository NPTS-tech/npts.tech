<script setup lang="ts">
defineProps<{
  label: string
  forId: string
  optional?: boolean
}>()
</script>

<template>
  <div class="grid gap-2 min-w-0">
    <label :for="forId" class="text-[13px] text-term-mid">
      {{ label }} <span v-if="optional" class="text-term-dim">(optional)</span>
    </label>
    <slot />
  </div>
</template>
