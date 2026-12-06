<script setup lang="ts">
import { PROJECT_PARTS } from '@/core/constants/project'
</script>

<template>
  <section class="section-y border-y border-outline bg-surface-card">
    <div class="container-page">
      <p class="text-eyebrow">01 · What we're building</p>
      <h2 class="text-section-title mt-6">One translator, three parts.</h2>

      <ol class="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
        <li v-for="(part, index) in PROJECT_PARTS" :key="part.title" class="border-t-2 border-ink pt-6">
          <p class="text-small text-ink-muted">{{ String(index + 1).padStart(2, '0') }}</p>
          <h3 class="text-item-title mt-3">{{ part.title }}</h3>
          <p class="mt-3 text-body text-ink-muted">{{ part.text }}</p>
        </li>
      </ol>

      <p class="mt-12 max-w-[760px] text-small text-ink-muted">
        <strong class="font-medium text-ink">Scope.</strong>
        This project translates one way: Pakistani Sign Language to Urdu. The other direction, Urdu to sign
        language, is being built separately by another group.
      </p>
    </div>
  </section>
</template>
