<script setup lang="ts">
import HandPoseIllustration from '../HandPoseIllustration/HandPoseIllustration.vue'
</script>

<template>
  <section class="container-page py-12 sm:py-20">
    <div class="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
      <div>
        <p class="text-eyebrow">About us</p>
        <h1 class="text-section-title mt-6 max-w-[14ch]">Built by students, checked by interpreters.</h1>
        <p class="mt-8 max-w-[520px] text-lead text-ink-muted">
          Ishara is our final year project. We're building a translator from Pakistani Sign Language to Urdu,
          trained on a dataset we recorded and verified with professional interpreters.
        </p>
      </div>

      <figure class="mx-auto w-full max-w-[440px] lg:ml-auto lg:mr-0">
        <HandPoseIllustration />
        <figcaption class="mt-4 text-small text-ink-muted">
          This is how our model sees you: hands, face and body reduced to points. It reads the motion, not the
          video.
        </figcaption>
      </figure>
    </div>
  </section>
</template>
