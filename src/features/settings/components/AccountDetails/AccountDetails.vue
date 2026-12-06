<script setup lang="ts">
import { Icon } from '@iconify/vue'
import { nextTick, ref } from 'vue'
import { toast } from 'vue-sonner'
import { ApiError } from '@/core/api/client'
import BaseButton from '@/core/components/BaseButton/BaseButton.vue'
import { useSessionStore } from '@/core/stores/sessionStore'
import { updateName } from '../../services/settingsService'

/** Name (editable with the pencil), email, and the role for admins only. */
const session = useSessionStore()

const editing = ref(false)
const name = ref('')
const error = ref('')
const saving = ref(false)
const input = ref<HTMLInputElement | null>(null)
const editButton = ref<InstanceType<typeof BaseButton> | null>(null)

async function startEditing() {
  name.value = session.user?.profile.display_name ?? ''
  error.value = ''
  editing.value = true
  await nextTick()
  input.value?.focus()
}

async function stopEditing() {
  editing.value = false
  error.value = ''
  await nextTick()
  editButton.value?.focus()
}

async function save() {
  const value = name.value.trim()
  if (!value) {
    error.value = 'Enter your name.'
    return
  }
  if (value === session.user?.profile.display_name) return stopEditing()

  saving.value = true
  error.value = ''
  try {
    session.user = await updateName(value)
    toast.success('Name updated.')
    await stopEditing()
  } catch (caught) {
    error.value = caught instanceof ApiError ? caught.message : 'Something went wrong. Try again.'
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <div v-if="session.user" class="card px-5 py-1 sm:px-6">
    <h2 class="sr-only">Account details</h2>

    <dl class="divide-y divide-outline">
      <!-- Top-aligned, with the label as tall as the field, so "Name" stays level with the input while editing. -->
      <div class="grid gap-1 py-3 sm:grid-cols-[110px_minmax(0,1fr)] sm:items-start sm:gap-4">
        <dt class="text-body text-ink-muted sm:flex sm:min-h-[44px] sm:items-center">Name</dt>
        <dd>
          <form v-if="editing" class="flex flex-col gap-3" novalidate @submit.prevent="save">
            <div>
              <input
                ref="input"
                v-model="name"
                class="field !min-h-[44px]"
                type="text"
                name="name"
                autocomplete="name"
                maxlength="100"
                aria-label="Name"
                :aria-invalid="!!error"
                @keydown.esc="stopEditing"
              />
              <p v-if="error" class="field-error" role="alert">{{ error }}</p>
            </div>
            <div class="flex justify-end gap-2">
              <BaseButton variant="secondary" size="sm" @click="stopEditing">Cancel</BaseButton>
              <BaseButton type="submit" size="sm" :disabled="saving">{{ saving ? 'Saving…' : 'Save' }}</BaseButton>
            </div>
          </form>
          <div v-else class="flex items-center justify-between gap-4">
            <span class="min-w-0 break-words text-body">{{ session.user.profile.display_name }}</span>
            <BaseButton ref="editButton" variant="icon" aria-label="Edit name" @click="startEditing">
              <Icon icon="mdi:pencil-outline" class="size-5" aria-hidden="true" />
            </BaseButton>
          </div>
        </dd>
      </div>

      <div class="grid gap-1 py-3 sm:grid-cols-[110px_minmax(0,1fr)] sm:items-center sm:gap-4">
        <dt class="text-body text-ink-muted">Email</dt>
        <dd class="min-w-0 break-words text-body">{{ session.user.email }}</dd>
      </div>

      <div
        v-if="session.isAdmin"
        class="grid gap-1 py-3 sm:grid-cols-[110px_minmax(0,1fr)] sm:items-center sm:gap-4"
      >
        <dt class="text-body text-ink-muted">Role</dt>
        <dd class="text-body">Administrator</dd>
      </div>
    </dl>

  </div>
</template>
