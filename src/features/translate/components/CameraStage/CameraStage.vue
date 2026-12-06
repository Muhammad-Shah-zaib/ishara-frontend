<script setup lang="ts">
import { Icon } from '@iconify/vue'
import CameraPlaceholder from '../CameraPlaceholder/CameraPlaceholder.vue'
import CaptionBar from '../CaptionBar/CaptionBar.vue'
import LiveBadge from '../LiveBadge/LiveBadge.vue'

defineProps<{ running: boolean; caption: string; captionSize: number; fps?: number; loading?: boolean }>()
</script>

<!-- The video area. The default slot holds the camera <video>; the placeholder shows when it is empty. -->
<template>
  <div class="relative aspect-[4/3] overflow-hidden rounded-card bg-stage sm:aspect-video">
    <slot><CameraPlaceholder /></slot>
    <div
      v-if="loading"
      class="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-stage text-white"
      role="status"
    >
      <Icon icon="mdi:loading" width="40" height="40" class="animate-spin" />
      <p class="text-ui">Loading the pose model…</p>
    </div>
    <LiveBadge :live="running" :fps="fps" class="absolute left-4 top-4" />
    <CaptionBar :text="caption" :size="captionSize" class="absolute inset-x-0 bottom-0" />
  </div>
</template>
