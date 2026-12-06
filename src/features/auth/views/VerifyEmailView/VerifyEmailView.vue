<script setup lang="ts">
import { Icon } from '@iconify/vue'
import { onMounted, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { ApiError } from '@/core/api/client'
import { verifyEmail } from '../../services/authService'

// Opened from the link in the verification email: /verify-email?token=...
const route = useRoute()
const state = ref<'verifying' | 'verified' | 'failed'>('verifying')
const message = ref('')

onMounted(async () => {
  const token = typeof route.query.token === 'string' ? route.query.token : ''
  if (!token) {
    state.value = 'failed'
    message.value = 'This link is missing its token. Open the link from your email again.'
    return
  }
  try {
    await verifyEmail(token)
    state.value = 'verified'
  } catch (e) {
    if (!(e instanceof ApiError)) throw e
    state.value = 'failed'
    message.value = e.message
  }
})
</script>

<template>
  <div class="card card-form flex w-full max-w-[480px] flex-col items-center gap-4 p-6 text-center">
    <template v-if="state === 'verifying'">
      <Icon icon="mdi:email-sync-outline" width="40" height="40" class="text-primary" />
      <h1 class="text-page-title">Verifying your email…</h1>
    </template>

    <template v-else-if="state === 'verified'">
      <Icon icon="mdi:email-check-outline" width="40" height="40" class="text-primary" />
      <h1 class="text-page-title">Email verified.</h1>
      <p class="text-body text-ink-muted">Your account is ready. You can log in now.</p>
      <RouterLink to="/login" class="btn btn-primary w-full">Log in</RouterLink>
    </template>

    <template v-else>
      <Icon icon="mdi:email-alert-outline" width="40" height="40" class="text-ink" />
      <h1 class="text-page-title">This link didn't work.</h1>
      <p class="text-body text-ink-muted" role="alert">{{ message }}</p>
      <p class="text-small text-ink-muted">
        Try logging in: if your email still isn't verified, you can ask for a new link there.
      </p>
      <RouterLink to="/login" class="btn btn-secondary w-full">Go to log in</RouterLink>
    </template>
  </div>
</template>
