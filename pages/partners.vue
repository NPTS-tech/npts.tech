<script setup lang="ts">
import { stories } from '~/data/stories'

// Supported applications. To add one, add an object here.
type Status = 'in progress' | 'maintenance'
const projects: {
  slug: string
  title: string
  partner: string
  description: string
  status: Status
  liveUrl?: string
}[] = [
  {
    slug: 'support-our-scrubs',
    title: 'Noble Award Nominations',
    partner: 'Support Our Scrubs',
    description: 'Lets the community nominate frontline healthcare and emergency workers for The Noble Award, with a searchable nominee database for reviewers.',
    status: 'in progress',
    liveUrl: 'https://sos-noble-awards.npts.tech',
  },
  {
    slug: 'carsons-village',
    title: 'Family Memorial Pages',
    partner: "Carson's Village",
    description: 'Automates memorial pages for grieving families (obituary, service details, photos, and donations) to ease the load on Advocates and families.',
    status: 'in progress',
  },
  {
    slug: 'kids-u-reporting',
    title: 'Kids-U Reporting',
    partner: 'Kids-U',
    description: "Database and reporting system, now running as Kids-U's internal staff site.",
    status: 'maintenance',
  },
  {
    slug: 'warren-center-inventory',
    title: 'Warren Center Inventory',
    partner: 'The Warren Center',
    description: 'Inventory tracking with secure email sign-in.',
    status: 'maintenance',
  },
  {
    slug: 'cope-text-support',
    title: 'COPE Text Support',
    partner: 'The Shaken Baby Alliance',
    description: "Admin portal for the Alliance's text-message support line for caregivers: manage caregivers, message workflows, and reports.",
    status: 'in progress',
  },
]

// Latest case study, featured in the impact section.
const featuredStories = stories.slice(0, 1)

const maintenanceCount = projects.filter(p => p.status === 'maintenance').length
const inProgressCount = projects.filter(p => p.status === 'in progress').length

usePageSeo({
  title: 'Partners and supported applications',
  description: 'The North Texas nonprofits NPTS partners with, and the software we host and support for them, from donation inventory systems to family support pages.',
})
</script>

<template>
  <PageShell>
    <PageHero
      eyebrow="PARTNERS"
      title="The nonprofits we support."
      description="Every app here was built for a nonprofit partner, most by UTDesign EPICS student teams. NPTS student interns, guided by volunteers, host and maintain them long after the project ends."
    />
    <PartnerMarquee label="Partner organizations" class="border-b border-term-line" />

    <PageSection>
      <div class="flex flex-wrap gap-2 items-baseline justify-between mb-8">
        <SectionHeading variant="eyebrow">OUR WORK</SectionHeading>
        <div class="text-[13px] text-term-dim">{{ projects.length }} total · {{ maintenanceCount }} in maintenance · {{ inProgressCount }} in progress</div>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <div v-for="project in projects" :key="project.slug" class="flex flex-col border border-term-line bg-term-card px-7 py-6 hover:border-term-acc">
          <div class="flex justify-between items-baseline gap-3 mb-3">
            <div class="text-xs text-term-dim">./{{ project.slug }}</div>
            <div class="text-xs whitespace-nowrap shrink-0" :class="project.status === 'maintenance' ? 'text-term-acc' : 'text-term-warn'">{{ project.status }}</div>
          </div>
          <h3 class="text-[17px] md:text-[19px] font-medium m-0 mb-3 leading-[1.3]">{{ project.title }}</h3>
          <p class="font-sans text-sm leading-[1.65] text-term-mid m-0 mb-4">{{ project.description }}</p>
          <div class="mt-auto flex justify-between items-baseline gap-3 h-5">
            <div class="text-sm font-semibold text-term-mid">{{ project.partner }}</div>
            <ActionLink
              v-if="project.liveUrl"
              :href="project.liveUrl"
              external
              variant="arrow"
              class="whitespace-nowrap"
            >view live →</ActionLink>
          </div>
        </div>
        <div class="border border-dashed border-term-rule px-7 py-6 flex flex-col justify-center items-start">
          <div class="text-xs text-term-dim mb-3">./your-project</div>
          <h3 class="text-[17px] md:text-[19px] font-medium m-0 mb-3 leading-[1.3] text-term-mid">This could be your organization</h3>
          <ActionLink to="/support" variant="arrow">Request support →</ActionLink>
        </div>
      </div>
    </PageSection>

    <PageSection class="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-10 lg:gap-16 items-start">
      <div>
        <EyebrowLabel class="mb-7">OUR IMPACT</EyebrowLabel>
        <SectionHeading>Read more about our impact.</SectionHeading>
        <p class="font-sans text-base leading-[1.65] text-term-mid m-0 mb-6 max-w-[44ch]">See how student-built tools are helping our partners, and what it takes to keep them running.</p>
        <ActionLink to="/case-studies" variant="arrow">All case studies →</ActionLink>
      </div>
      <CaseStudyFeatureCard v-for="story in featuredStories" :key="story.to" :story="story" />
    </PageSection>

    <SponsorBanner />
  </PageShell>
</template>
