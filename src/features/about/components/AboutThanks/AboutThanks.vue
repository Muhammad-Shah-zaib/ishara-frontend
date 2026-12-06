<script setup lang="ts">
import { ACKNOWLEDGEMENTS } from '../../constants/aboutContent'
</script>

<template>
  <section class="section-y border-y border-outline bg-surface-card">
    <div class="container-page">
      <p class="text-eyebrow">With thanks</p>
      <h2 class="text-section-title mt-6">Acknowledgements</h2>

      <div class="mt-12 grid gap-6 md:grid-cols-2">
        <article v-for="item in ACKNOWLEDGEMENTS" :key="item.title" class="card !bg-surface p-8 sm:p-10">
          <h3 class="text-item-title">{{ item.title }}</h3>
          <p class="mt-3 text-body text-ink-muted">{{ item.text }}</p>
        </article>
      </div>
    </div>
  </section>
</template>
