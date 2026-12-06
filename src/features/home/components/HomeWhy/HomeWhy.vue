<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { KEY_FIGURES } from '@/core/constants/project'
</script>

<template>
  <section id="why" class="section-y scroll-mt-4 border-t border-outline">
    <div class="container-page grid gap-12 lg:grid-cols-2 lg:gap-20">
      <div>
        <p class="text-eyebrow">Our mission</p>
        <h2 class="text-section-title mt-6 max-w-[14ch]">Understood, without an interpreter.</h2>
        <p class="mt-8 max-w-[520px] text-lead text-ink-muted">
          A Deaf person in Pakistan shouldn't need an interpreter to be understood at a hospital, a bank or a
          classroom.
        </p>
        <RouterLink to="/about" class="btn btn-secondary mt-8">About the project</RouterLink>
      </div>

      <div class="grid gap-6 sm:grid-cols-2">
        <article v-for="figure in KEY_FIGURES" :key="figure.label" class="card p-8">
          <p class="text-[44px] font-semibold leading-none tracking-[-0.03em]">{{ figure.value }}</p>
          <p class="mt-3 text-body text-ink-muted">{{ figure.label }}</p>
        </article>
        <article class="card p-8">
          <h3 class="text-box-title">Why we built it</h3>
          <p class="mt-3 text-body text-ink-muted">
            Something anyone can open in a browser, with no special hardware and no appointment.
          </p>
        </article>
        <p class="text-small text-ink-muted sm:col-span-2">
          Figures from our project proposal, citing People Groups and published sign language research.
        </p>
      </div>
    </div>
  </section>
</template>
