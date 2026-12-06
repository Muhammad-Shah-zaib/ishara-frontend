<script setup lang="ts">
import { nextTick, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { toast } from 'vue-sonner'
import { ApiError } from '@/core/api/client'
import BaseButton from '@/core/components/BaseButton/BaseButton.vue'
import BaseCheckbox from '@/core/components/BaseCheckbox/BaseCheckbox.vue'
import { changePassword } from '../../services/settingsService'

type Field = 'current' | 'next' | 'confirm'

const FIELDS: { key: Field; label: string; autocomplete: string }[] = [
  { key: 'current', label: 'Current password', autocomplete: 'current-password' },
  { key: 'next', label: 'New password', autocomplete: 'new-password' },
  { key: 'confirm', label: 'Confirm new password', autocomplete: 'new-password' },
]

const form = reactive<Record<Field, string>>({ current: '', next: '', confirm: '' })
const errors = reactive<Partial<Record<Field, string>>>({})
// One checkbox shows or hides all three passwords.
const showPasswords = ref(false)
const router = useRouter()
const saving = ref(false)
const formError = ref('')
const root = ref<HTMLFormElement | null>(null)

function validate() {
  for (const key of Object.keys(errors) as Field[]) delete errors[key]
  if (!form.current) errors.current = 'Enter your current password.'
  if (form.next.length < 8) errors.next = 'Use at least 8 characters.'
  else if (form.next === form.current) errors.next = 'Choose a password different from your current one.'
  if (form.confirm !== form.next) errors.confirm = 'The passwords do not match.'
  return Object.keys(errors).length === 0
}

async function focusFirstError() {
  await nextTick()
  root.value?.querySelector<HTMLInputElement>('[aria-invalid="true"]')?.focus()
}

async function submit() {
  formError.value = ''
  if (!validate()) return focusFirstError()

  saving.value = true
  try {
    await changePassword(form.current, form.next)
    form.current = form.next = form.confirm = ''
    toast.success('Password changed.', { description: 'Your other devices have been logged out.' })
    await router.push('/settings/account')
  } catch (caught) {
    if (caught instanceof ApiError && caught.code === 'wrong_password') {
      errors.current = caught.message
      await focusFirstError()
    } else {
      formError.value = caught instanceof ApiError ? caught.message : 'Something went wrong. Try again.'
    }
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <form ref="root" class="card p-5 sm:p-6" novalidate @submit.prevent="submit">
    <h2 class="sr-only">Change password</h2>

    <div class="flex flex-col gap-4">
      <div v-for="field in FIELDS" :key="field.key">
        <label class="field-label !text-[15px]" :for="`password-${field.key}`">{{ field.label }}</label>
        <input
          :id="`password-${field.key}`"
          v-model="form[field.key]"
          class="field !min-h-[44px]"
          :type="showPasswords ? 'text' : 'password'"
          :name="`password-${field.key}`"
          :autocomplete="field.autocomplete"
          spellcheck="false"
          :aria-invalid="!!errors[field.key]"
          :aria-describedby="errors[field.key] ? `password-${field.key}-error` : undefined"
        />
        <p v-if="errors[field.key]" :id="`password-${field.key}-error`" class="field-error">
          {{ errors[field.key] }}
        </p>
      </div>

      <BaseCheckbox v-model="showPasswords" class="-my-2 self-start">Show passwords</BaseCheckbox>

      <p v-if="formError" class="field-error" role="alert">{{ formError }}</p>

      <div>
        <BaseButton type="submit" :disabled="saving">{{ saving ? 'Changing…' : 'Change password' }}</BaseButton>
        <p class="mt-2 text-small text-ink-muted">Your other devices will be logged out.</p>
      </div>
    </div>
  </form>
</template>
