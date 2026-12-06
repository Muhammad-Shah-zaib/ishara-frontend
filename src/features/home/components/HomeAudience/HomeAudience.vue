<script setup lang="ts">
import { AUDIENCES } from '@/core/constants/project'
</script>

<template>
  <section class="section-y border-y border-outline bg-surface-card">
    <div class="container-page">
      <p class="text-eyebrow">Who it's for</p>
      <h2 class="text-section-title mt-6 max-w-[18ch]">Made for everyday conversations.</h2>

      <div class="mt-12 grid gap-6 md:grid-cols-3">
        <article v-for="audience in AUDIENCES" :key="audience.title" class="card !bg-surface p-8">
          <h3 class="text-box-title">{{ audience.title }}</h3>
          <p class="mt-3 text-body text-ink-muted">{{ audience.text }}</p>
        </article>
      </div>
    </div>
  </section>
</template>
