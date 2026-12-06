<script setup lang="ts">
import { Icon } from '@iconify/vue'
import { TIPS } from '../../constants/homeContent'
</script>

<template>
  <section class="section-y border-y border-outline bg-surface-card">
    <div class="container-page">
      <p class="text-eyebrow">Before you start</p>
      <h2 class="text-section-title mt-6 max-w-[18ch]">Get the best results.</h2>

      <div class="mt-12 grid gap-6 md:grid-cols-3">
        <article v-for="tip in TIPS" :key="tip.title" class="card !bg-surface p-8">
          <span class="flex h-12 w-12 items-center justify-center rounded-full bg-tint text-primary-dark">
            <Icon :icon="tip.icon" class="size-6" aria-hidden="true" />
          </span>
          <h3 class="text-box-title mt-6">{{ tip.title }}</h3>
          <p class="mt-3 text-body text-ink-muted">{{ tip.text }}</p>
        </article>
      </div>
    </div>
  </section>
</template>
