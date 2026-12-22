<script setup lang="ts">
import { team } from '~/data/team'

usePageSeo({
  title: 'About',
  description: 'NPTS was founded in 2024 to host and maintain the software student teams build for nonprofits, and to give students real experience along the way.',
})
</script>

<template>
  <PageShell>
    <PageHero
      wide-title
      eyebrow="ABOUT"
      title="Investing in the next generation of engineers."
      description="NPTS keeps the software nonprofits depend on running."
    />

    <PageSection class="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
      <div>
        <SectionHeading variant="eyebrow" class="mb-6">OUR MISSION</SectionHeading>
        <p class="font-sans text-base leading-[1.7] text-term-mid m-0">Our mission is to make sure nonprofits have the technology they need. We build, host, and support the software they rely on, so their teams spend less time on manual work and more on the people they serve.</p>
      </div>
      <div>
        <SectionHeading variant="eyebrow" class="mb-6">OUR STORY</SectionHeading>
        <p class="font-sans text-base leading-[1.7] text-term-mid m-0 mb-4">NPTS was founded in 2024 by three friends who met through <a href="https://epics.utdallas.edu" class="text-term-acc border-b border-term-acc/40 tap-target">UTDesign EPICS</a>. While mentoring student teams building software for local nonprofits, they saw a gap: once a semester ended, no one was left to host and maintain what the students built. NPTS was created to fill that gap.</p>
        <p class="font-sans text-base leading-[1.7] text-term-mid m-0">Today, we support partner nonprofits across North Texas, and most of our volunteers came up through the same experiential learning programs.</p>
      </div>
    </PageSection>

    <PageSection>
      <SectionHeading variant="eyebrow" class="mb-8">BOARD OF DIRECTORS</SectionHeading>
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        <TeamCard v-for="m in team" :key="m.name" :member="m" />
      </div>
    </PageSection>

    <PageSection>
      <SectionHeading variant="eyebrow" class="mb-8">HOW WE HELP NONPROFITS</SectionHeading>
      <FeatureGrid :columns="3">
        <FeatureCard
          title="Application hosting"
          body="Hosting for custom software built for nonprofits by experiential learning programs such as UTDesign EPICS."
        />
        <FeatureCard
          title="Long-term support"
          body="Ongoing maintenance and support after delivery, so each application remains reliable and in use. New partner projects are onboarded each semester."
        />
        <FeatureCard
          title="Accessible support"
          body="In-person meetings most weeks, virtual meetings as needed, and email and Discord availability nearly 24/7."
        />
      </FeatureGrid>
    </PageSection>

    <section class="grid grid-cols-1 md:grid-cols-3 border-b border-term-line">
      <SectionHeading class="sr-only">Get involved</SectionHeading>
      <div class="px-5 md:px-10 py-12 border-b md:border-b-0 md:border-r border-term-line">
        <h3 class="text-[21px] font-medium m-0 mb-3">Run a nonprofit?</h3>
        <p class="font-sans text-sm leading-[1.65] text-term-mid m-0 mb-5">We provide hosting and long-term support for projects built by experiential learning programs.</p>
        <ActionLink to="/support" variant="arrow">Get in touch →</ActionLink>
      </div>
      <div class="px-5 md:px-10 py-12 border-b md:border-b-0 md:border-r border-term-line">
        <h3 class="text-[21px] font-medium m-0 mb-3">Want to volunteer?</h3>
        <p class="font-sans text-sm leading-[1.65] text-term-mid m-0 mb-5">Volunteer programs and internships for students of the programs we work with.</p>
        <ActionLink to="/careers" variant="arrow">Get involved →</ActionLink>
      </div>
      <div class="px-5 md:px-10 py-12">
        <h3 class="text-[21px] font-medium m-0 mb-3">Want to support us?</h3>
        <p class="font-sans text-sm leading-[1.65] text-term-mid m-0 mb-5">Sponsorship keeps student-built tools running for nonprofits after the semester ends.</p>
        <ActionLink to="/donate" variant="arrow">Support NPTS →</ActionLink>
      </div>
    </section>

    <SponsorBanner />
  </PageShell>
</template>
