<script setup lang="ts">
usePageSeo({
  title: 'NPTS: Software hosting and support for nonprofits',
  description: 'Non-Profit Technical Support (NPTS) hosts and maintains the software nonprofits depend on, including tools built by student teams, so it keeps working after the semester ends.',
})
</script>

<template>
  <PageShell>
    <PageHero
      centered
      eyebrow="NON-PROFIT TECHNICAL SUPPORT"
      title="The technical backbone for your nonprofit."
      description="NPTS handles the technology behind your nonprofit, from building the tools you need to keeping them running, so your team can spend less time on manual work and more on your mission."
    >
      <template #actions>
        <ActionLink to="/support" variant="primary" size="md">Get in touch →</ActionLink>
        <ActionLink to="/programs" variant="outline" size="md">See our programs</ActionLink>
      </template>
    </PageHero>

    <PartnerMarquee label="Working with" class="border-y border-term-line" />

    <div class="grid grid-cols-1 md:grid-cols-3 border-b border-term-line">
      <div class="px-5 md:px-10 py-9 border-b md:border-b-0 md:border-r border-term-line">
        <div class="text-[40px] leading-none font-medium text-term-acc -tracking-[0.02em]">19</div>
        <div class="font-sans text-[15px] leading-[1.5] text-term-mid mt-3">Apps hosted for nonprofits</div>
      </div>
      <div class="px-5 md:px-10 py-9 border-b md:border-b-0 md:border-r border-term-line">
        <div class="text-[40px] leading-none font-medium text-term-acc -tracking-[0.02em]">63</div>
        <div class="font-sans text-[15px] leading-[1.5] text-term-mid mt-3">Students mentored</div>
      </div>
      <div class="px-5 md:px-10 py-9">
        <div class="text-[40px] leading-none font-medium text-term-acc -tracking-[0.02em]">99.96%</div>
        <div class="font-sans text-[15px] leading-[1.5] text-term-mid mt-3">90-day uptime</div>
      </div>
    </div>

    <PageSection :bordered="false">
      <SectionHeading variant="eyebrow" class="mb-[26px]">WHAT WE DO</SectionHeading>
      <FeatureGrid :columns="2">
        <FeatureCard
          to="/programs"
          title="Long-term support"
          status="active"
          body="Hosting and long-term support for the software nonprofits rely on, including tools built by student engineering teams."
          size="home"
        >
          <template #footer>
            <span class="mt-auto self-start text-[13px] text-term-acc border-b border-term-acc/40 tap-target">See our programs →</span>
          </template>
        </FeatureCard>
        <FeatureCard
          to="/careers#interest-form"
          title="Volunteer programs &amp; internships"
          status="active"
          body="Opportunities for students of the experiential learning programs we work with."
          size="home"
        >
          <template #footer>
            <span class="mt-auto self-start text-[13px] text-term-acc border-b border-term-acc/40 tap-target">Fill out the interest form →</span>
          </template>
        </FeatureCard>
      </FeatureGrid>
    </PageSection>

    <SponsorBanner />
  </PageShell>
</template>
