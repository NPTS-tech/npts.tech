<script setup lang="ts">
// Contact form. There's no server, so sending opens the visitor's email app
// with their message addressed to NPTS; they press send.
import { formFieldClass } from '~/utils/form'

const TO = 'info@npts.tech'

const form = reactive({
  organization: '',
  name: '',
  email: '',
  topic: 'Hosting and support for our software',
  message: '',
})
const submitted = ref(false)

function submit() {
  const subject = `${form.topic}: ${form.organization || form.name}`
  const body = [
    form.message,
    '',
    `Name: ${form.name}`,
    `Email: ${form.email}`,
    `Organization: ${form.organization || '-'}`,
  ].join('\n')
  window.open(`mailto:${TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`, '_self')
  submitted.value = true
}

usePageSeo({
  title: 'Request support',
  description: 'Contact NPTS about hosting and support for your nonprofit’s software, volunteering, sponsorship, or anything else.',
})
</script>

<template>
  <PageShell>
    <PageHero
      eyebrow="CONTACT"
      title="Get in touch."
      description="Whether you need support for your nonprofit's software, want to volunteer, or want to support our programs, we'd like to hear from you."
    />

    <PageSection padding="compact">
      <form class="grid gap-6 max-w-[560px]" @submit.prevent="submit">
        <FormField label="Organization name" for-id="cf-org" optional>
          <input id="cf-org" v-model.trim="form.organization" type="text" placeholder="Acme Community Services" :class="formFieldClass">
        </FormField>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
          <FormField label="Your name" for-id="cf-name">
            <input id="cf-name" v-model.trim="form.name" type="text" required autocomplete="name" placeholder="Jane Okafor" :class="formFieldClass">
          </FormField>
          <FormField label="Email" for-id="cf-email">
            <input id="cf-email" v-model.trim="form.email" type="email" required autocomplete="email" placeholder="jane@acme.org" :class="formFieldClass">
          </FormField>
        </div>
        <FormField label="What's this about?" for-id="cf-topic">
          <select id="cf-topic" v-model="form.topic" :class="formFieldClass">
            <option>Hosting and support for our software</option>
            <option>Volunteering or internships</option>
            <option>Corporate sponsorship or giving</option>
            <option>Something else</option>
          </select>
        </FormField>
        <FormField label="Message" for-id="cf-message">
          <textarea id="cf-message" v-model.trim="form.message" required rows="6" placeholder="Tell us a bit about what you have in mind." :class="[formFieldClass, 'leading-[1.6] resize-y']"></textarea>
        </FormField>
        <div class="flex flex-wrap items-center gap-5 mt-2">
          <ActionButton type="submit" size="md">Send message →</ActionButton>
          <span v-if="!submitted" class="text-[13px] text-term-dim">Or email <a :href="`mailto:${TO}`" class="tap-target text-term-mid hover:text-term-acc">{{ TO }}</a></span>
          <span v-else class="font-sans text-[13px] text-term-mid">Your email app should now be open with your message. Press send to finish. If nothing opened, email us at <a :href="`mailto:${TO}`" class="text-term-acc border-b border-term-acc/40 tap-target">{{ TO }}</a>.</span>
        </div>
      </form>
    </PageSection>

    <SponsorBanner />
  </PageShell>
</template>
