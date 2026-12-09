<script setup lang="ts">
import { Icon } from '@iconify/vue'
import { Toaster } from 'vue-sonner'
import 'vue-sonner/style.css'
import { APP_CONFIG } from '@/core/constants/config'

/**
 * The app's one toast area, mounted in App.vue. Show a toast from anywhere with
 * `import { toast } from 'vue-sonner'` and `toast.success('Saved.')` (or `toast.error`).
 * vue-sonner gives the stacking and slide animation; the look comes from the Raabta AI tokens.
 * Position and duration come from APP_CONFIG.toast.
 */
</script>

<template>
  <Toaster
    :position="APP_CONFIG.toast.position"
    :duration="APP_CONFIG.toast.duration"
    :toast-options="{
      unstyled: true,
      classes: {
        toast:
          'flex w-full items-center gap-3 rounded-card border border-outline bg-surface-input px-4 py-3 text-ink',
        title: 'text-ui font-medium',
        description: 'text-small text-ink-muted',
        icon: 'flex shrink-0',
      },
    }"
  >
    <template #success-icon>
      <Icon icon="mdi:check-circle" class="size-5 text-primary" aria-hidden="true" />
    </template>
    <template #error-icon>
      <Icon icon="mdi:alert-circle" class="size-5 text-ink" aria-hidden="true" />
    </template>
  </Toaster>
</template>
