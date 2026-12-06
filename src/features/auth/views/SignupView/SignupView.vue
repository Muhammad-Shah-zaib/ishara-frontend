<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { ApiError } from '@/core/api/client'
import { useSessionStore } from '@/core/stores/sessionStore'
import FormNotice from '../../components/FormNotice/FormNotice.vue'
import SignupForm from '../../components/SignupForm/SignupForm.vue'
import WelcomeCharacter from '../../components/WelcomeCharacter/WelcomeCharacter.vue'
import { signup } from '../../services/authService'

const router = useRouter()
const session = useSessionStore()

const pending = ref(false)
const error = ref<ApiError | null>(null)
// The account exists, but the backend wants the email verified before the first login.
const needsVerification = ref(false)

async function onSubmit(details: { name: string; email: string; password: string }) {
  pending.value = true
  error.value = null
  try {
    await signup(details.name, details.email, details.password)
    await session.login(details.email, details.password)
    router.push('/translate')
  } catch (e) {
    if (!(e instanceof ApiError)) throw e
    if (e.code === 'email_not_verified') needsVerification.value = true
    else error.value = e
  } finally {
    pending.value = false
  }
}
</script>

<template>
  <div class="flex w-full flex-col items-center gap-4 text-center sm:gap-6">
    <div class="w-[100px] sm:w-[190px]">
      <WelcomeCharacter />
    </div>
    <h1 class="text-page-title">Create your account.</h1>

    <FormNotice v-if="needsVerification" tone="info">
      Account created. Open the verification link we emailed you, then log in.
    </FormNotice>
    <template v-else>
      <FormNotice v-if="error" tone="error">{{ error.message }}</FormNotice>
      <SignupForm :pending="pending" @submit="onSubmit" />
    </template>

    <p class="text-small text-ink-muted sm:text-body">
      Already have an account?
      <RouterLink to="/login" class="link underline">Log in</RouterLink>
    </p>
  </div>
</template>
