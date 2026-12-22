<script setup lang="ts">
// "Why it matters" block: a heading, intro, and numbered steps, ending with a link to the partners page.
defineProps<{
  heading: string
  intro: string
  steps: { title: string; body: string }[]
  closing?: string
}>()
</script>

<template>
  <PageSection>
    <div class="max-w-[1100px] mx-auto">
      <EyebrowLabel class="mb-5">Why it matters</EyebrowLabel>
      <SectionHeading size="sm" class="max-w-[36ch]">{{ heading }}</SectionHeading>
      <p class="font-sans text-[17px] leading-[1.75] text-term-mid m-0 mb-10 max-w-[72ch]">{{ intro }}</p>
      <FeatureGrid class="mb-10">
        <FeatureCard
          v-for="(step, i) in steps"
          :key="i"
          :number="String(i + 1).padStart(2, '0')"
          :title="step.title"
          :body="step.body"
          size="large"
        />
      </FeatureGrid>
      <p class="font-sans text-[15px] leading-[1.7] text-term-mid m-0 max-w-[72ch]">
        <template v-if="closing">{{ closing }} </template>
        <ActionLink to="/partners" variant="arrow">See all partners →</ActionLink>
      </p>
    </div>
  </PageSection>
</template>
