<script setup lang="ts">
// The small illustration shown for each benefit on the homepage ("What changes" section).
// These are general examples drawn in the site's style, not screenshots of a specific partner.
defineProps<{ index: number }>()
const days = 40
</script>

<template>
  <!-- 01 Save staff time: a messy spreadsheet becomes a clean, synced tool -->
  <div v-if="index === 0" class="hm-vx-two">
    <div class="hm-mini hm-vx-before">
      <div class="hm-mini-head"><span class="hm-cap">inventory_v7.xlsx</span><span class="hm-cap" style="color: #d8bd62">Before</span></div>
      <div class="hm-sheet">
        <span v-for="n in 24" :key="n" :class="{ x: [3, 8, 14, 19].includes(n), y: [6, 11, 22].includes(n) }" />
      </div>
      <div class="hm-cap" style="margin-top: 12px">Counted by hand every week</div>
    </div>
    <div class="hm-vx-arrow" aria-hidden="true">→</div>
    <div class="hm-mini">
      <div class="hm-mini-head"><span class="hm-cap">Inventory</span><span class="hm-live">Synced</span></div>
      <div class="hm-ch" style="margin-top: 12px"><span>Winter coats</span><span>In stock</span></div>
      <div class="hm-ch"><span>Kids’ shoes</span><span>Low</span></div>
      <div class="hm-ch"><span>Hygiene kits</span><span>In stock</span></div>
      <div class="hm-cap" style="margin-top: 12px">Updates itself as items come and go</div>
    </div>
  </div>

  <!-- 02 Reach more people: a self-service request form that's open any time -->
  <div v-else-if="index === 1" class="hm-phone">
    <div class="hm-phone-bar" />
    <div class="hm-cap" style="color: var(--acc)">Request support</div>
    <div class="hm-phone-h">How can we help?</div>
    <div class="hm-field">Your name</div>
    <div class="hm-field">Email or phone</div>
    <div class="hm-field tall">Tell us what you need</div>
    <div class="hm-phone-btn">Send request</div>
    <div class="hm-phone-ok"><span>✓</span> Open any time, no waiting on staff</div>
  </div>

  <!-- 03 Raise more support: an example donation page -->
  <div v-else-if="index === 2" class="hm-mini">
    <div class="hm-mini-head"><span class="hm-cap">Example · campaign page</span><span class="hm-live">Live</span></div>
    <div class="hm-big" style="margin-top: 20px">$4,820</div>
    <div class="hm-cap" style="margin-bottom: 16px">of $6,000 goal</div>
    <div class="hm-prog"><i style="--w: 80%" /></div>
    <div class="hm-ch" style="margin-top: 14px"><span>Anonymous</span><span>$250</span></div>
    <div class="hm-ch"><span>A friend</span><span>$100</span></div>
    <div class="hm-ch"><span>Shared 38 times</span><span>↗</span></div>
  </div>

  <!-- 04 Prove your impact: an example report -->
  <div v-else-if="index === 3" class="hm-mini">
    <div class="hm-mini-head"><span class="hm-cap">Example · impact report</span><span class="hm-cap">This year</span></div>
    <div class="hm-report"><i v-for="(h, n) in [32, 45, 40, 58, 66, 74, 92]" :key="n" :style="{ '--h': `${h}%`, '--n': n }" /></div>
    <div class="hm-ch"><span>People served</span><span>Exact</span></div>
    <div class="hm-ch"><span>Donations raised</span><span>Exact</span></div>
    <div class="hm-ch"><span>Ready for grant reports</span><span>✓</span></div>
  </div>

  <!-- 05 A better experience: a clear, friendly confirmation for the person being served -->
  <div v-else-if="index === 4" class="hm-phone">
    <div class="hm-phone-bar" />
    <div class="hm-phone-check">✓</div>
    <div class="hm-phone-h" style="text-align: center">You’re all set</div>
    <p class="hm-phone-p">We got your request. Here’s what happens next.</p>
    <div class="hm-step"><span class="d on" />Request received</div>
    <div class="hm-step"><span class="d on" />A team member is reviewing it</div>
    <div class="hm-step"><span class="d" />We’ll reach out to you</div>
  </div>

  <!-- 06 Technology you can count on: uptime -->
  <div v-else class="hm-mini">
    <div class="hm-mini-head"><span class="hm-cap">[ Hosting ]</span><span class="hm-live">All systems running</span></div>
    <div class="hm-big" style="margin: 22px 0 18px">99.96%</div>
    <div class="is-in"><UptimeBars :count="days" :dip="24" /></div>
    <div class="hm-cap" style="margin-top: 12px">Uptime · last 90 days</div>
  </div>
</template>
