<script setup lang="ts">
// The Stripe link comes from the STRIPE_DONATION_LINK setting (see STRIPE_DONATION_SETUP.md),
// falling back to NPTS's current link set in nuxt.config.ts.
const { stripeDonationLink } = useRuntimeConfig().public

usePageSeo({
  title: 'Donate',
  description: 'Donate to NPTS and help nonprofits get the technology they need without the manual work. Your donation supports every nonprofit partner we work with.',
})
</script>

<template>
  <PageShell>
    <PageHero
      wide-title
      compact-bottom
      eyebrow="DONATE"
      title="Sponsor the software nonprofits depend on."
      description="Many nonprofits don’t have the staff or budget to handle the technical side. Your donation helps NPTS give them the technology they need and keep it running."
    />

    <PageSection padding="medium">
      <EyebrowLabel class="mb-7">GIVE</EyebrowLabel>
      <SectionHeading>A force multiplier for nonprofits.</SectionHeading>
      <p class="font-sans text-base leading-[1.65] text-term-mid m-0 mb-4 max-w-[56ch]">Your donation doesn’t help just one organization. It helps NPTS build and maintain technology for every nonprofit partner we support, so more of their time goes to the people they serve.</p>
      <p class="font-sans text-base leading-[1.65] text-term-mid m-0 mb-8 max-w-[56ch]">Donations cover the hosting, maintenance, and development behind our partners’ software, and support internships and volunteer programs for the students who help do the work.</p>
      <ActionLink :href="stripeDonationLink" variant="primary" size="lg">Donate</ActionLink>
      <p class="font-sans text-sm leading-[1.65] text-term-dim mt-8 m-0 max-w-[56ch]">Interested in corporate sponsorship or a larger donation? Email <a href="mailto:info@npts.tech" class="text-term-mid border-b border-term-rule hover:text-term-acc tap-target">info@npts.tech</a>.</p>
    </PageSection>
  </PageShell>
</template>
