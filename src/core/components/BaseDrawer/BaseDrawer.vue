<script setup lang="ts">
import { Icon } from '@iconify/vue'
import { nextTick, onBeforeUnmount, ref, useId, watch } from 'vue'

/**
 * A panel that slides in from the left over a dimmed page. Escape, the close button and a click
 * on the backdrop close it. Focus moves into it when it opens, stays inside while open, and goes
 * back where it was when it closes. Always rendered, so it animates both ways; inert while closed.
 */
const props = defineProps<{ open: boolean; title: string }>()
const emit = defineEmits<{ close: [] }>()

const titleId = useId()
const panel = ref<HTMLElement>()
let returnFocusTo: HTMLElement | null = null

const FOCUSABLE = 'a[href], button:not(:disabled), input:not(:disabled), [tabindex]:not([tabindex="-1"])'

watch(
  () => props.open,
  async (open) => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (open) {
      returnFocusTo = document.activeElement as HTMLElement | null
      await nextTick()
      panel.value?.querySelector<HTMLElement>(FOCUSABLE)?.focus()
    } else {
      returnFocusTo?.focus()
      returnFocusTo = null
    }
  },
)
onBeforeUnmount(() => (document.body.style.overflow = ''))

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    event.stopPropagation()
    emit('close')
    return
  }
  if (event.key !== 'Tab' || !panel.value) return
  const items = [...panel.value.querySelectorAll<HTMLElement>(FOCUSABLE)]
  if (items.length === 0) return
  const first = items[0]!
  const last = items[items.length - 1]!
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  }
}
</script>

<template>
  <Teleport to="body">
    <div
      :class="open ? 'visible' : 'invisible delay-300'"
      :inert="!open || undefined"
      class="fixed inset-0 z-50 transition-[visibility]"
    >
      <div
        data-test="drawer-backdrop"
        :class="open ? 'opacity-100' : 'opacity-0'"
        class="absolute inset-0 bg-ink/40 transition-opacity duration-300"
        @click="emit('close')"
      ></div>
      <div
        ref="panel"
        role="dialog"
        aria-modal="true"
        :aria-labelledby="titleId"
        :class="open ? 'translate-x-0' : '-translate-x-full'"
        class="absolute inset-y-0 left-0 flex w-[min(300px,85vw)] flex-col border-r border-outline bg-surface p-5 transition-transform duration-300 ease-out"
        @keydown="onKeydown"
      >
        <div class="flex items-center justify-between gap-4">
          <h2 :id="titleId" class="text-card-title">{{ title }}</h2>
          <button type="button" class="btn-icon" aria-label="Close menu" @click="emit('close')">
            <Icon icon="mdi:close" class="size-5" aria-hidden="true" />
          </button>
        </div>
        <div class="mt-5 min-h-0 flex-1 overflow-y-auto"><slot /></div>
      </div>
    </div>
  </Teleport>
</template>
