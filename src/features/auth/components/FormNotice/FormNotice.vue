<script setup lang="ts">
import { Icon } from '@iconify/vue'

// A message above a form: an error (role="alert") or a confirmation (role="status").
const props = defineProps<{ tone: 'error' | 'info' }>()
</script>

<template>
  <div
    class="flex w-full max-w-[480px] items-start gap-3 rounded-card bg-tint p-4 text-left text-small text-ink"
    :role="props.tone === 'error' ? 'alert' : 'status'"
  >
    <Icon
      :icon="props.tone === 'error' ? 'mdi:alert-circle-outline' : 'mdi:check-circle-outline'"
      width="20"
      height="20"
      class="mt-px shrink-0"
    />
    <div class="flex-1"><slot /></div>
  </div>
</template>
