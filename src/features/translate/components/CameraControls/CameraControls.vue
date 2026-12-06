<script setup lang="ts">
import { Icon } from '@iconify/vue'

/** `fullscreen` swaps the full-screen button for an exit button. */
defineProps<{ running: boolean; loading: boolean; canSwitch: boolean; fullscreen?: boolean }>()
defineEmits<{ toggle: []; switchCamera: []; fullscreen: [] }>()
</script>

<template>
  <div class="flex items-center gap-3">
    <button
      type="button"
      class="btn cursor-pointer disabled:cursor-wait"
      :class="fullscreen ? 'bg-primary text-on-primary' : 'bg-ink text-white'"
      :disabled="loading"
      @click="$emit('toggle')"
    >
      {{ loading ? 'Loading…' : running ? 'Stop' : 'Start' }}
    </button>
    <button
      v-if="canSwitch"
      type="button"
      class="btn-icon min-h-[52px] min-w-[52px] cursor-pointer bg-surface-card"
      aria-label="Switch camera"
      @click="$emit('switchCamera')"
    >
      <Icon icon="mdi:camera-flip-outline" width="24" height="24" />
    </button>
    <button
      type="button"
      class="btn-icon min-h-[52px] min-w-[52px] cursor-pointer bg-surface-card"
      :aria-label="fullscreen ? 'Exit full screen' : 'Full screen'"
      @click="$emit('fullscreen')"
    >
      <Icon :icon="fullscreen ? 'mdi:fullscreen-exit' : 'mdi:fullscreen'" width="26" height="26" />
    </button>
  </div>
</template>
