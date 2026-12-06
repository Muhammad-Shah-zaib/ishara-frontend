<script setup lang="ts">
import { Icon } from '@iconify/vue'
import { useSignupForm } from '../../composables/useSignupForm'

const props = defineProps<{ pending?: boolean }>()

const emit = defineEmits<{
  submit: [details: { name: string; email: string; password: string }]
}>()

const { form, errors, submitted, showPassword, togglePassword, validate } = useSignupForm()

function onSubmit() {
  if (!props.pending && validate()) emit('submit', { ...form })
}
</script>

<template>
  <form class="card card-form w-full max-w-[480px] p-5 text-left sm:p-6" novalidate @submit.prevent="onSubmit">
    <div class="mb-4 sm:mb-5">
      <label class="field-label !text-sm" for="signup-name">Name</label>
      <input
        id="signup-name"
        v-model.trim="form.name"
        class="field !min-h-[44px] !text-[15px]"
        type="text"
        autocomplete="name"
        maxlength="100"
        placeholder="Your name"
        :aria-invalid="submitted && !!errors.name"
      />
      <p v-if="submitted && errors.name" class="mt-1 text-small text-ink-muted" role="alert">
        {{ errors.name }}
      </p>
    </div>

    <div class="mb-4 sm:mb-5">
      <label class="field-label !text-sm" for="signup-email">Email</label>
      <input
        id="signup-email"
        v-model.trim="form.email"
        class="field !min-h-[44px] !text-[15px]"
        type="email"
        autocomplete="email"
        placeholder="you@example.com"
        :aria-invalid="submitted && !!errors.email"
      />
      <p v-if="submitted && errors.email" class="mt-1 text-small text-ink-muted" role="alert">
        {{ errors.email }}
      </p>
    </div>

    <div class="mb-4 sm:mb-5">
      <label class="field-label !text-sm" for="signup-password">Password</label>
      <div class="relative">
        <input
          id="signup-password"
          v-model="form.password"
          class="field !min-h-[44px] !text-[15px] pr-12"
          :type="showPassword ? 'text' : 'password'"
          autocomplete="new-password"
          maxlength="128"
          placeholder="At least 8 characters"
          :aria-invalid="submitted && !!errors.password"
        />
        <button
          type="button"
          class="link absolute inset-y-0 right-0 flex min-w-[44px] cursor-pointer items-center justify-center pr-2"
          :aria-label="showPassword ? 'Hide password' : 'Show password'"
          :aria-pressed="showPassword"
          @click="togglePassword"
        >
          <Icon :icon="showPassword ? 'mdi:eye-off-outline' : 'mdi:eye-outline'" width="22" height="22" />
        </button>
      </div>
      <p v-if="submitted && errors.password" class="mt-1 text-small text-ink-muted" role="alert">
        {{ errors.password }}
      </p>
    </div>

    <button type="submit" class="btn btn-primary w-full !min-h-[46px]" :disabled="props.pending">
      {{ props.pending ? 'Creating account…' : 'Create account' }}
    </button>
  </form>
</template>
