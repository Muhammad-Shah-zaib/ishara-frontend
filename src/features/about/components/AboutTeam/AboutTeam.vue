<script setup lang="ts">
import { TEAM } from '../../constants/aboutContent'
</script>

<template>
  <section class="section-y border-y border-outline bg-surface-card">
    <div class="container-page">
      <p class="text-eyebrow">03 · The team</p>
      <h2 class="text-section-title mt-6 max-w-[16ch]">Three final year students at NUST.</h2>
      <p class="mt-6 max-w-[520px] text-lead text-ink-muted">
        BSc final year students at NUST H-12, Islamabad. Ishara is our final year project.
      </p>

      <ul class="mt-12 grid gap-6 sm:grid-cols-3">
        <li v-for="member in TEAM" :key="member.name" class="card flex items-center gap-5 !bg-surface p-6">
          <span
            class="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary text-ui text-white"
            aria-hidden="true"
          >
            {{ member.initials }}
          </span>
          <h3 class="text-box-title">{{ member.name }}</h3>
        </li>
      </ul>
    </div>
  </section>
</template>
