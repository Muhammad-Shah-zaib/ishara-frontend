<script setup lang="ts">
import { Icon } from '@iconify/vue'
</script>

<!-- Stand-in for the camera feed while the camera is off. -->
<template>
  <div class="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center text-white">
    <span class="flex h-16 w-16 items-center justify-center rounded-full bg-white/10">
      <Icon icon="mdi:video-outline" width="32" height="32" aria-hidden="true" />
    </span>
    <p class="text-ui">Camera is off</p>
    <p class="text-small text-white/60">Press Start to begin translating.</p>
  </div>
</template>
