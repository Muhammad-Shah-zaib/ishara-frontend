<script setup lang="ts">
import { APP_NAME } from '@/core/constants/app'
import AboutTeam from '../AboutTeam/AboutTeam.vue'
</script>

<!-- Who we are and why, with the team and supervisor stacked on the right. -->
<template>
  <section class="container-page py-12 sm:py-20">
    <div class="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
      <div>
        <p class="text-eyebrow">About us</p>
        <h1 class="text-section-title mt-6 max-w-[14ch]">The people behind {{ APP_NAME }}.</h1>
        <p class="mt-8 max-w-[520px] text-lead text-ink">
          We're a team of three at NUST H-12, Islamabad. {{ APP_NAME }}, a translator from Pakistani Sign Language to
          Urdu, is our final year project.
        </p>
        <p class="mt-6 max-w-[520px] text-body text-ink-muted">
          We're building it so a Deaf person in Pakistan can be understood without waiting for an interpreter.
        </p>
      </div>

      <AboutTeam />
    </div>
  </section>
</template>
