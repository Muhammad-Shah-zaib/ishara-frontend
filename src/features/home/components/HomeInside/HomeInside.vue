<script setup lang="ts">
import { PROJECT_PARTS } from '@/core/constants/project'
import HandPoseIllustration from '../HandPoseIllustration/HandPoseIllustration.vue'
</script>

<!-- What Ishara is made of: the hand the model sees, then dataset, model and app. -->
<template>
  <section id="inside" class="section-y scroll-mt-4 border-y border-outline bg-surface-card">
    <div class="container-page">
      <p class="text-eyebrow">Inside Ishara</p>
      <h2 class="text-section-title mt-6 max-w-[16ch]">Our own dataset, our own model.</h2>

      <div class="mt-12 grid items-start gap-12 lg:grid-cols-[minmax(0,440px)_minmax(0,1fr)] lg:gap-20">
        <figure class="mx-auto w-full max-w-[440px]">
          <HandPoseIllustration />
          <figcaption class="mt-4 text-small text-ink-muted">
            This is how our model sees you: hands, face and body reduced to points. It reads the motion, not the
            video.
          </figcaption>
        </figure>

        <div>
          <ol class="flex flex-col gap-8">
            <li
              v-for="(part, index) in PROJECT_PARTS"
              :key="part.title"
              class="grid grid-cols-[40px_minmax(0,1fr)] gap-4 border-t border-outline pt-8 first:border-t-0 first:pt-0"
            >
              <p class="text-small tabular-nums text-ink-muted">{{ String(index + 1).padStart(2, '0') }}</p>
              <div>
                <h3 class="text-item-title">{{ part.title }}</h3>
                <p class="mt-3 text-body text-ink-muted">{{ part.text }}</p>
              </div>
            </li>
          </ol>

          <p class="mt-10 rounded-card bg-tint p-6 text-body text-ink">
            <strong class="font-medium">Verified by professional interpreters.</strong>
            Two of our signers are interpreters at DeafTawk. They helped check and annotate every sentence, so
            each clip matches its Urdu meaning.
          </p>

          <p class="mt-6 text-small text-ink-muted">
            <strong class="font-medium text-ink">Scope.</strong>
            Ishara translates one way: Pakistani Sign Language to Urdu. Urdu to sign language is being built
            separately by another group.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
