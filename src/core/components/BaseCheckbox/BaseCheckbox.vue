<script setup lang="ts">
import { Icon } from '@iconify/vue'

/** A checkbox in the Raabta AI style. Use with v-model; the label goes in the default slot. */
const checked = defineModel<boolean>({ default: false })
</script>

<!-- A real checkbox (visually hidden) drives the drawn box, so clicks, Space and screen readers all work. -->
<template>
  <label class="inline-flex min-h-[44px] cursor-pointer select-none items-center gap-3 text-ui text-ink">
    <input v-model="checked" type="checkbox" class="peer sr-only" />
    <span
      class="flex size-5 shrink-0 items-center justify-center rounded-chip border border-outline-field bg-surface-input text-on-primary transition-colors peer-checked:border-primary peer-checked:bg-primary peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary"
      aria-hidden="true"
    >
      <Icon v-if="checked" icon="mdi:check-bold" class="size-3.5" />
    </span>
    <slot />
  </label>
</template>
