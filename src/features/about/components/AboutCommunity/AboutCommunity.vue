<script setup lang="ts">
import { COMMUNITY_POINTS } from '../../constants/aboutContent'
</script>

<template>
  <section class="section-y">
    <div class="container-page grid gap-12 lg:grid-cols-2 lg:gap-20">
      <div>
        <p class="text-eyebrow">02 · Built with interpreters</p>
        <h2 class="text-section-title mt-6 max-w-[14ch]">Verified by professional interpreters.</h2>
      </div>

      <div class="flex flex-col gap-8 lg:pt-4">
        <article
          v-for="(point, index) in COMMUNITY_POINTS"
          :key="point.title"
          :class="index > 0 ? 'border-t border-outline pt-8' : ''"
        >
          <h3 class="text-card-title">{{ point.title }}</h3>
          <p class="mt-3 text-body text-ink-muted">{{ point.text }}</p>
        </article>
      </div>
    </div>
  </section>
</template>
