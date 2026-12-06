<script setup lang="ts">
import BaseAccordion from '@/core/components/BaseAccordion/BaseAccordion.vue'
import { FAQS } from '../../constants/homeContent'

const items = FAQS.map((faq) => ({ title: faq.question, content: faq.answer }))
</script>

<!-- Questions people ask before trying Ishara. -->
<template>
  <section id="faq" class="section-y scroll-mt-4">
    <div class="container-page grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-20">
      <div>
        <p class="text-eyebrow">FAQ</p>
        <h2 class="text-section-title mt-6 max-w-[12ch]">Questions, answered.</h2>
      </div>

      <BaseAccordion :items="items" />
    </div>
  </section>
</template>
