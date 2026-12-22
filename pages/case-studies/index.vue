<script setup lang="ts">
import { stories } from '~/data/stories'

// Project summaries, built only from facts we have on record for each project.
// To add one, add an object here.
type Status = 'in progress' | 'maintenance'
const caseStudies: {
  slug: string
  title: string
  partner: string
  partnerUrl: string
  summary: string
  status: Status
  liveUrl?: string
}[] = [
  {
    slug: 'cope-text-support',
    title: 'COPE Text Support',
    partner: 'The Shaken Baby Alliance',
    partnerUrl: 'https://shakenbaby.org',
    summary: "An admin portal for the Alliance's text-message support line for caregivers. Staff use it to manage caregivers, message workflows, and reports.",
    status: 'in progress',
  },
  {
    slug: 'kids-u-reporting',
    title: 'Kids-U Reporting',
    partner: 'Kids-U',
    partnerUrl: 'https://kids-u.org',
    summary: "A database and reporting system, now running as Kids-U's internal staff site.",
    status: 'maintenance',
  },
  {
    slug: 'warren-center-inventory',
    title: 'Warren Center Inventory',
    partner: 'The Warren Center',
    partnerUrl: 'https://thewarrencenter.org',
    summary: 'Inventory tracking with secure email sign-in.',
    status: 'maintenance',
    liveUrl: 'https://twci.npts.tech',
  },
]

usePageSeo({
  title: 'Case studies',
  description: 'How NPTS and student teams build, host, and maintain software for nonprofits, and the difference it makes for the communities they serve.',
})
</script>

<template>
  <PageShell>
    <PageHero
      eyebrow="CASE STUDIES"
      title="Projects built for our partners."
      description="Bespoke solutions built for nonprofit partners through experiential learning programs, and the hosting and support that keeps them running."
    />

    <PageSection>
      <SectionHeading variant="eyebrow" class="mb-8">STORIES</SectionHeading>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
        <CaseStudyCard v-for="story in stories" :key="story.to" :story="story" />
      </div>
    </PageSection>

    <PageSection>
      <SectionHeading variant="eyebrow" class="mb-8">PROJECTS</SectionHeading>
      <div class="border border-term-line">
        <div
          v-for="(study, i) in caseStudies"
          :key="study.slug"
          class="grid grid-cols-1 md:grid-cols-[1fr_1.4fr] gap-6 md:gap-16 px-8 py-9"
          :class="{ 'border-t border-term-line': i > 0 }"
        >
          <div>
            <div class="flex items-baseline gap-4 mb-3">
              <div class="text-xs text-term-dim">./{{ study.slug }}</div>
              <div class="text-xs whitespace-nowrap" :class="study.status === 'maintenance' ? 'text-term-acc' : 'text-term-warn'">{{ study.status }}</div>
            </div>
            <h3 class="text-[26px] font-medium leading-[1.25] m-0 mb-2">{{ study.title }}</h3>
            <ActionLink :href="study.partnerUrl" external variant="inline" size="md">{{ study.partner }}</ActionLink>
          </div>
          <div>
            <p class="font-sans text-base leading-[1.65] text-term-mid m-0">{{ study.summary }}</p>
            <ActionLink
              v-if="study.liveUrl"
              :href="study.liveUrl"
              external
              variant="arrow"
              class="inline-block mt-5"
            >view live →</ActionLink>
          </div>
        </div>
      </div>
    </PageSection>

    <SponsorBanner />
  </PageShell>
</template>
