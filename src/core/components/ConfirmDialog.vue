<script setup lang="ts">
import { nextTick, ref, useId, watch } from 'vue'

/**
 * Modal confirmation prompt ("Log out?", "Clear transcript?"...). Focus moves to Cancel when it
 * opens, stays inside the dialog while open, and returns to where it was when it closes.
 * Escape and a click on the backdrop cancel.
 */
const props = withDefaults(
  defineProps<{
    open: boolean
    title: string
    message?: string
    confirmLabel?: string
    cancelLabel?: string
    /** Disables both buttons while the confirmed action runs. */
    pending?: boolean
  }>(),
  { confirmLabel: 'Confirm', cancelLabel: 'Cancel' },
)

const emit = defineEmits<{ confirm: []; cancel: [] }>()

const titleId = useId()
const messageId = useId()
const panel = ref<HTMLElement>()
const cancelButton = ref<HTMLButtonElement>()
let returnFocusTo: HTMLElement | null = null

watch(
  () => props.open,
  async (open) => {
    if (open) {
      returnFocusTo = document.activeElement as HTMLElement | null
      await nextTick()
      cancelButton.value?.focus()
    } else {
      returnFocusTo?.focus()
      returnFocusTo = null
    }
  },
)

function cancel() {
  if (!props.pending) emit('cancel')
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    event.stopPropagation()
    cancel()
    return
  }
  if (event.key !== 'Tab' || !panel.value) return
  // Keep Tab / Shift+Tab cycling between the dialog's own buttons.
  const buttons = [...panel.value.querySelectorAll<HTMLButtonElement>('button:not(:disabled)')]
  if (buttons.length === 0) return
  const first = buttons[0]!
  const last = buttons[buttons.length - 1]!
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
      v-if="open"
      data-test="confirm-backdrop"
      class="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4"
      @click.self="cancel"
    >
      <div
        ref="panel"
        role="alertdialog"
        aria-modal="true"
        :aria-labelledby="titleId"
        :aria-describedby="message ? messageId : undefined"
        class="card w-full max-w-md p-6 sm:p-8"
        @keydown="onKeydown"
      >
        <h2 :id="titleId" class="text-card-title">{{ title }}</h2>
        <p v-if="message" :id="messageId" class="mt-2 text-body text-ink-muted">{{ message }}</p>

        <div class="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            ref="cancelButton"
            type="button"
            data-test="confirm-cancel"
            class="btn btn-secondary btn-sm"
            :disabled="pending"
            @click="cancel"
          >
            {{ cancelLabel }}
          </button>
          <button
            type="button"
            data-test="confirm-accept"
            class="btn btn-primary btn-sm"
            :disabled="pending"
            @click="emit('confirm')"
          >
            {{ confirmLabel }}
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>
