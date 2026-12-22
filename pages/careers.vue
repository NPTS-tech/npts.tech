<script setup lang="ts">
// Interest form. There's no server, so submitting opens the visitor's email app
// with their answers addressed to NPTS; they press send.
import { formFieldClass } from '~/utils/form'

const TO = 'info@npts.tech'

const form = reactive({
  name: '',
  email: '',
  interest: 'Either',
  epics: '',
  project: '',
  skills: '',
  availability: '',
  links: '',
})
const submitted = ref(false)

function submit() {
  const subject = `Internship & volunteer interest: ${form.name}`
  const body = [
    `Name: ${form.name}`,
    `Email: ${form.email}`,
    `Interested in: ${form.interest}`,
    `UTDesign EPICS: ${form.epics}`,
    `EPICS project / semester: ${form.project || '-'}`,
    `Availability: ${form.availability || '-'}`,
    `Links: ${form.links || '-'}`,
    '',
    'What I would like to work on / my skills:',
    form.skills,
  ].join('\n')
  window.open(`mailto:${TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`, '_self')
  submitted.value = true
}

usePageSeo({
  title: 'Internships and volunteering',
  description: 'Students from experiential learning programs like UTDesign EPICS can volunteer or intern with NPTS, working on live software that nonprofits rely on.',
})
</script>

<template>
  <PageShell>
    <PageHero
      eyebrow="GET INVOLVED"
      title="Volunteer programs and internships."
      description="We provide volunteer programs and internships to students of the experiential learning programs we work with. Most of our volunteers came up through UTDesign EPICS."
    />

    <PageSection id="interest-form" class="scroll-mt-6">
      <EyebrowLabel class="mb-4">INTEREST FORM</EyebrowLabel>
      <SectionHeading>Interested in volunteering or interning?</SectionHeading>
      <p class="font-sans text-base leading-[1.65] text-term-mid m-0 mb-10 max-w-[62ch]">Fill this out and we'll get in touch when there's a fit. Submitting opens your email app with your answers ready to send to <span class="text-term-fg">{{ TO }}</span>.</p>
      <form class="grid gap-6 max-w-[640px]" @submit.prevent="submit">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
          <FormField label="Name" for-id="if-name">
            <input id="if-name" v-model.trim="form.name" type="text" required autocomplete="name" :class="formFieldClass">
          </FormField>
          <FormField label="Email" for-id="if-email">
            <input id="if-email" v-model.trim="form.email" type="email" required autocomplete="email" :class="formFieldClass">
          </FormField>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
          <FormField label="Interested in" for-id="if-interest">
            <select id="if-interest" v-model="form.interest" :class="formFieldClass">
              <option>Internship</option>
              <option>Volunteering</option>
              <option>Either</option>
            </select>
          </FormField>
          <FormField label="Have you been on a UTDesign EPICS team?" for-id="if-epics">
            <select id="if-epics" v-model="form.epics" required :class="formFieldClass">
              <option value="" disabled>Choose one</option>
              <option>Yes, currently</option>
              <option>Yes, previously</option>
              <option>No</option>
            </select>
          </FormField>
        </div>
        <FormField label="EPICS project and semester" for-id="if-project" optional>
          <input id="if-project" v-model.trim="form.project" type="text" placeholder="e.g. Carson's Village, Spring 2026" :class="formFieldClass">
        </FormField>
        <FormField label="What would you like to work on, and what are you good at?" for-id="if-skills">
          <textarea id="if-skills" v-model.trim="form.skills" rows="5" required placeholder="Languages, frameworks, design, writing, anything you'd like to learn." :class="[formFieldClass, 'leading-[1.6] resize-y']"></textarea>
        </FormField>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
          <FormField label="Availability" for-id="if-availability" optional>
            <input id="if-availability" v-model.trim="form.availability" type="text" placeholder="e.g. 5 hrs/week, Fall 2026" :class="formFieldClass">
          </FormField>
          <FormField label="LinkedIn, GitHub, or portfolio" for-id="if-links" optional>
            <input id="if-links" v-model.trim="form.links" type="text" :class="formFieldClass">
          </FormField>
        </div>
        <div class="flex flex-wrap items-center gap-5 mt-2">
          <ActionButton type="submit" size="md">Submit interest →</ActionButton>
          <span v-if="submitted" class="font-sans text-[13px] text-term-mid">Your email app should now be open with your answers. Press send to finish. If nothing opened, email us at <a :href="`mailto:${TO}`" class="text-term-acc border-b border-term-acc/40 tap-target">{{ TO }}</a>.</span>
        </div>
      </form>
    </PageSection>

    <SponsorBanner />
  </PageShell>
</template>
