<script setup lang="ts">
import { ref } from 'vue'
import { APP_CONFIG } from '@/core/constants/config'

/**
 * A `.btn` that lets its ripple play before acting: the click (or, for type="submit", the form
 * submit) happens `delay` ms later. No delay for people who prefer reduced motion. Further
 * clicks during the wait are ignored, so a double click acts once.
 */
const props = withDefaults(
  defineProps<{
    /** `icon` is the square `.btn-icon`; give it an aria-label. */
    variant?: 'primary' | 'secondary' | 'tertiary' | 'on-primary' | 'icon'
    size?: 'md' | 'sm'
    type?: 'button' | 'submit'
    disabled?: boolean
    delay?: number
  }>(),
  { variant: 'primary', size: 'md', type: 'button', delay: APP_CONFIG.button.clickDelay },
)

const emit = defineEmits<{ click: [event: MouseEvent] }>()

const waiting = ref(false)
const root = ref<HTMLButtonElement | null>(null)
defineExpose({ focus: () => root.value?.focus() })

async function onClick(event: MouseEvent) {
  if (waiting.value) return event.preventDefault()
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  const delay = reducedMotion ? 0 : props.delay
  if (delay <= 0) return emit('click', event) // a submit button then submits as usual

  const button = event.currentTarget as HTMLButtonElement
  if (props.type === 'submit') event.preventDefault() // submit again after the wait
  waiting.value = true
  await new Promise((resolve) => setTimeout(resolve, delay))
  waiting.value = false
  emit('click', event)
  if (props.type === 'submit') button.form?.requestSubmit(button)
}
</script>

<template>
  <button
    ref="root"
    :type="type"
    :class="variant === 'icon' ? 'btn-icon' : ['btn', `btn-${variant}`, { 'btn-sm': size === 'sm' }]"
    :disabled="disabled"
    @click="onClick"
  >
    <slot />
  </button>
</template>
