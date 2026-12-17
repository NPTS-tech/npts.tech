<script setup lang="ts">
usePageSeo({
  title: 'Esperanza Privacy Policy',
  description: 'Privacy Policy for Esperanza, an event sign-up application maintained by NPTS (Non-Profit Technical Support) for Esperanza Community Center and its partners.',
})

const linkClass = 'text-term-acc border-b border-term-acc/40 hover:border-term-acc'
const bodyClass = 'font-sans text-[16px] leading-[1.75] text-term-mid m-0'
const listClass = 'font-sans text-[16px] leading-[1.75] text-term-mid m-0 pl-5 list-disc space-y-2 marker:text-term-acc'
const headingClass = 'text-[19px] md:text-[21px] font-medium text-term-fg leading-[1.3] m-0 mb-3'
</script>

<template>
  <div class="bg-term-bg text-term-fg font-mono">
    <article class="max-w-[72ch] mx-auto px-5 md:px-10 py-12 md:py-16">
      <header class="pb-8 mb-8 border-b border-term-line">
        <div class="text-xs text-term-acc tracking-[0.1em] uppercase mb-3">[ PRIVACY POLICY ]</div>
        <h1 class="text-[28px] md:text-[38px] font-medium leading-[1.15] m-0 mb-3 -tracking-[0.02em]">Esperanza Privacy Policy</h1>
        <p class="text-[13px] text-term-dim m-0">
          Last Updated: <time datetime="2026-12-16">December 16th, 2026</time>
        </p>
      </header>

      <div class="flex flex-col gap-9">
        <section class="space-y-4">
          <p :class="bodyClass">
            Esperanza (hereby referred to as "Esperanza," "the App," "we," or "us") is an application maintained by NPTS (Non-Profit Technical Support). The App provides a way for people in the Esperanza community (hereby known as "users") to sign up for events hosted by Esperanza Community Center (hereby known as "admins" or "administrators") and its partners (hereby known as providers). Both admins and providers are distinct from users.
          </p>
          <p :class="bodyClass">
            This Privacy Policy explains what information the App uses, how that information is handled, and what choices you have regarding your information.
          </p>
        </section>

        <section class="space-y-4">
          <h2 :class="headingClass">What the App Uses, and Why</h2>
          <p :class="bodyClass">
            The App may access or collect information that users give on their own to provide its functionality. The data is strictly used for analytics and will not be shared.
          </p>
          <p :class="bodyClass">
            The information is stored in a database that NPTS manages. Any questions on this should be directed to
            <a href="mailto:info@npts.tech" :class="linkClass">info@npts.tech</a>.
          </p>
          <p :class="bodyClass">
            Esperanza will store your information as long as Esperanza needs it for analytics. Analytics helps admins and providers make the application and events better for users. All information is anonymized to all users (including admins and providers).
          </p>
        </section>

        <section class="space-y-4">
          <h2 :class="headingClass">What the App Doesn't Do</h2>
          <p :class="bodyClass">Esperanza does not:</p>
          <ul :class="listClass">
            <li>
              Collect data that users do not explicitly provide themselves except sessions, which are for authentication purposes, Device or Operating System version (e.g. iOS 14), and Browser type (e.g. Safari). This data is not visible to providers or admins and is strictly for technical purposes.
            </li>
            <li>Share or sell user data with any third party.</li>
          </ul>
        </section>

        <section class="space-y-4">
          <h2 :class="headingClass">Network and Third-Party Services</h2>
          <p :class="bodyClass">The app has these integrations:</p>
          <ul :class="listClass">
            <li>Geoapify integration, but no data is transmitted that is relevant to any end user.</li>
            <li>Amazon SES integration is used to send emails to users, and users may opt out of receiving emails at any time.</li>
            <li>Google Gemini integration for on-the-fly translating if necessary, though no user data is transmitted to Gemini.</li>
          </ul>
        </section>

        <section class="space-y-4">
          <h2 :class="headingClass">Permissions</h2>
          <p :class="bodyClass">
            The App may request permission to access certain device features or information. All users may decline opting in.
          </p>
          <p :class="bodyClass">These permissions may include:</p>
          <ul :class="listClass">
            <li><strong class="text-term-fg font-semibold">Notifications:</strong> Used to notify users when events are coming up.</li>
          </ul>
          <p :class="bodyClass">
            You can manage or revoke these permissions through your device's settings. Disabling certain permissions may limit some features of the App.
          </p>
        </section>

        <section class="space-y-4">
          <h2 :class="headingClass">Data Storage and Security</h2>
          <p :class="bodyClass">
            Data is stored in an encrypted and private Elastic File System on AWS managed by NPTS.
          </p>
          <p :class="bodyClass">
            Esperanza will store user data until it no longer needs it for analytics, which helps event providers and admins (Esperanza staff).
          </p>
          <p :class="bodyClass">
            If you desire your data to be deleted permanently, please contact
            <a href="mailto:info@npts.tech" :class="linkClass">info@npts.tech</a>
            for more information or use the app to delete your account and account data permanently.
          </p>
        </section>

        <section class="space-y-4">
          <h2 :class="headingClass">Children</h2>
          <p :class="bodyClass">
            The app is not really intended for use by children, but it offers an option to enter your children’s age (it’s opt-in, so you are not required to enter any data relevant to your children at all). The only data we collect about children is if a user has children, how many children they have, and an approximation of how old the children are.
          </p>
        </section>

        <section class="space-y-4">
          <h2 :class="headingClass">Changes to This Privacy Policy</h2>
          <p :class="bodyClass">
            We may update this Privacy Policy from time to time.
          </p>
          <p :class="bodyClass">
            If this policy changes, the updated version will be published at
            <NuxtLink to="/privacy/esperanza" :class="linkClass">https://npts.tech/privacy/esperanza</NuxtLink>
            with a revised Last Updated date.
          </p>
          <p :class="bodyClass">
            We encourage users to review this policy periodically.
          </p>
        </section>

        <section class="space-y-4 pt-6 border-t border-term-line">
          <h2 :class="headingClass">Contact</h2>
          <p :class="bodyClass">
            If you have questions, concerns, or requests regarding this Privacy Policy or the App's handling of information, please contact us:
          </p>
          <ul :class="listClass">
            <li><strong class="text-term-fg font-semibold">Organization:</strong> Non-Profit Technical Support</li>
            <li>
              <strong class="text-term-fg font-semibold">Email:</strong>
              <a href="mailto:info@npts.tech" :class="linkClass">info@npts.tech</a>
            </li>
            <li>
              <strong class="text-term-fg font-semibold">Website:</strong>
              <NuxtLink to="/" :class="linkClass">https://npts.tech</NuxtLink>
            </li>
          </ul>
        </section>
      </div>
    </article>
  </div>
</template>
