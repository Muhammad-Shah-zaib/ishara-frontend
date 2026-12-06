<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { ApiError } from '@/core/api/client'
import { useSessionStore } from '@/core/stores/sessionStore'
import FormNotice from '../../components/FormNotice/FormNotice.vue'
import LoginForm from '../../components/LoginForm/LoginForm.vue'
import WelcomeCharacter from '../../components/WelcomeCharacter/WelcomeCharacter.vue'
import { resendVerification } from '../../services/authService'

const router = useRouter()
const route = useRoute()
const session = useSessionStore()

const pending = ref(false)
const error = ref<ApiError | null>(null)
const lastEmail = ref('')
const resent = ref(false)

async function onSubmit(credentials: { email: string; password: string }) {
  pending.value = true
  error.value = null
  resent.value = false
  lastEmail.value = credentials.email
  try {
    await session.login(credentials.email, credentials.password)
    router.push(safeRedirect(route.query.redirect))
  } catch (e) {
    if (!(e instanceof ApiError)) throw e
    error.value = e
  } finally {
    pending.value = false
  }
}

/** Only same-site paths: `/x` is fine, `//evil.com` and `https://...` are not. */
function safeRedirect(redirect: unknown): string {
  return typeof redirect === 'string' && redirect.startsWith('/') && !redirect.startsWith('//')
    ? redirect
    : '/translate'
}

async function onResend() {
  await resendVerification(lastEmail.value).catch(() => undefined)
  resent.value = true
}

function onGuest() {
  router.push('/home')
}
</script>

<template>
  <div class="flex w-full flex-col items-center gap-4 text-center sm:gap-6">
    <div class="w-[100px] sm:w-[190px]">
      <WelcomeCharacter />
    </div>
    <h1 class="text-page-title">Welcome back.</h1>

    <FormNotice v-if="resent" tone="info">
      If your account exists and isn't verified, a new verification link is on its way.
    </FormNotice>
    <FormNotice v-else-if="error?.code === 'email_not_verified'" tone="error">
      Verify your email before logging in. Check your inbox for the link.
      <button type="button" class="link mt-1 block cursor-pointer underline" @click="onResend">
        Send a new link
      </button>
    </FormNotice>
    <FormNotice v-else-if="error" tone="error">{{ error.message }}</FormNotice>

    <LoginForm :pending="pending" @submit="onSubmit" @guest="onGuest" />

    <p class="text-small text-ink-muted sm:text-body">
      Need an account?
      <RouterLink to="/signup" class="link underline">Sign up</RouterLink>
    </p>
  </div>
</template>
