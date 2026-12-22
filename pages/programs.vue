<script setup lang="ts">
import { getFactSheets, renderFactSheetInline } from '~/utils/factSheets'

const programSheets = getFactSheets()
  .filter((sheet) => sheet.category === 'Program Sheets')
  .map((sheet) => ({
    ...sheet,
    headline: sheet.summary[0] ?? sheet.title,
    paragraphs: sheet.summary.slice(1, 3),
    details: sheet.summary.slice(3),
  }))

usePageSeo({
  title: 'Programs: Hosting, long-term support, and internships',
  description: 'NPTS hosts and supports software built for nonprofits by student teams and volunteers, and offers internships and volunteer roles with real production experience.',
})
</script>

<template>
  <PageShell>
    <PageHero
      wide-title
      compact-bottom
      eyebrow="PROGRAMS"
      title="Software that keeps working for nonprofits."
      description="Nonprofits often rely on software built by student teams and volunteers, and it can stop working once the people who built it move on. NPTS hosts and supports that software for the long term, and gives students real-world experience along the way."
    />

    <PageSection v-for="sheet in programSheets" :key="sheet.slug">
      <div class="flex items-baseline gap-3 mb-8">
        <EyebrowLabel>{{ sheet.title }}</EyebrowLabel>
        <span v-if="sheet.draft" class="text-xs text-term-warn">draft</span>
      </div>
      <div class="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-10 lg:gap-16">
        <div>
          <SectionHeading>{{ sheet.headline }}</SectionHeading>
          <p
            v-for="(paragraph, paragraphIndex) in sheet.paragraphs"
            :key="paragraphIndex"
            class="font-sans text-base leading-[1.65] text-term-mid m-0 mb-5"
            v-html="renderFactSheetInline(paragraph)"
          ></p>
          <ActionLink
            v-if="!sheet.draft"
            :href="`/documents/files/fact-sheet/${sheet.slug}.pdf`"
            external
            variant="primary"
            size="sm"
          >Download one-pager (PDF) →</ActionLink>
          <span v-else class="text-[13px] text-term-warn">Draft — PDF not published.</span>
        </div>
        <FeatureGrid v-if="sheet.details.length" :columns="1" class="self-start">
          <div v-for="(detail, detailIndex) in sheet.details" :key="detailIndex" class="bg-term-bg px-6 md:px-7 py-5">
            <p class="font-sans m-0 text-sm leading-[1.6] text-term-mid" v-html="renderFactSheetInline(detail)"></p>
          </div>
        </FeatureGrid>
      </div>
    </PageSection>

    <PageSection>
      <EyebrowLabel class="mb-8">HOSTING &amp; LONG-TERM SUPPORT</EyebrowLabel>
      <div class="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-10 lg:gap-16">
        <div>
          <SectionHeading>For the nonprofits we partner with.</SectionHeading>
          <p class="font-sans text-base leading-[1.65] text-term-mid m-0 mb-5">NPTS provides hosting and long-term support for software built for nonprofits by experiential learning programs. We help shape each project so it can be finished, review the work as it is built, and take over the finished application.</p>
          <p class="font-sans text-base leading-[1.65] text-term-mid m-0 mb-6">That way, a project doesn't go dark when a semester or a volunteer's time ends. Our partner projects include applications started by student teams at UTDesign EPICS, as well as projects NPTS develops and maintains directly.</p>
          <ActionLink to="/support" variant="primary" size="sm">Get in touch →</ActionLink>
        </div>
        <FeatureGrid :columns="1" class="self-start">
          <FeatureCard
            title="Application hosting"
            body="A stable home for the software, so it stays online for staff and the people they serve."
            size="compact"
          />
          <FeatureCard
            title="Ongoing maintenance"
            body="Fixes and updates after launch, so each application stays reliable and in use."
            size="compact"
          />
          <FeatureCard
            title="A team you can reach"
            body="A responsive team that supports you every step of the way and explains the technical side in plain language."
            size="compact"
          />
        </FeatureGrid>
      </div>
    </PageSection>

    <PageSection>
      <EyebrowLabel class="mb-8">INTERNSHIPS &amp; VOLUNTEERING</EyebrowLabel>
      <div class="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-10 lg:gap-16">
        <div>
          <SectionHeading>Keep building after the semester ends.</SectionHeading>
          <p class="font-sans text-base leading-[1.65] text-term-mid m-0 mb-6">Students from the experiential learning programs we work with can volunteer or intern with NPTS. Interns and volunteers take on live partner projects and our internal systems: you'll own something real, review other people's code, and help the students coming up behind you.</p>
          <ActionLink to="/careers#interest-form" variant="primary" size="sm">Get involved →</ActionLink>
        </div>
        <FeatureGrid :columns="1" class="self-start">
          <FeatureCard
            title="Real production experience"
            body="Work on systems with real users and real consequences — not a sandbox exercise."
            size="compact"
          />
          <FeatureCard
            title="Leadership practice"
            body="Mentor students on active projects. Running a review is a skill you can't fake later."
            size="compact"
          />
          <FeatureCard
            title="Work that serves the community"
            body="The software you maintain keeps nonprofits running, and you'll leave with shipped work you can point to."
            size="compact"
          />
        </FeatureGrid>
      </div>
    </PageSection>

    <SponsorBanner />
  </PageShell>
</template>
