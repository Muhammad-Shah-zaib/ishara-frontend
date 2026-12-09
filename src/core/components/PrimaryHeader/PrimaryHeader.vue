<script setup lang="ts">
import { RouterLink } from 'vue-router'
import AppLogo from '@/core/components/AppLogo/AppLogo.vue'
import UserMenu from '@/core/components/UserMenu/UserMenu.vue'
import { APP_NAME } from '@/core/constants/app'
import { useSessionStore } from '@/core/stores/sessionStore'

/**
 * Logo on the left (goes home). On the right: Translate and the user menu when logged in,
 * Log in for guests. Nothing on the right until the session check finishes, so it doesn't flash.
 */
const session = useSessionStore()
</script>

<template>
  <!-- Phones: logo mark on the left, Translate and the menu on the right.
       Wider: three columns, logo | Translate (centred) | Log in or user menu. -->
  <header class="container-page flex items-center gap-4 py-4 sm:grid sm:grid-cols-[1fr_auto_1fr]">
    <RouterLink to="/home" :aria-label="`${APP_NAME} home`" class="justify-self-start">
      <AppLogo compact />
    </RouterLink>

    <nav v-if="session.ready && session.user" aria-label="Main" class="ml-auto sm:col-start-2 sm:ml-0">
      <RouterLink
        to="/translate"
        class="text-ui py-1 text-ink-muted"
        active-class="!text-ink underline decoration-2 underline-offset-8"
      >
        Translate
      </RouterLink>
    </nav>

    <div v-if="session.ready" class="sm:col-start-3 sm:justify-self-end" :class="{ 'ml-auto sm:ml-0': !session.user }">
      <UserMenu v-if="session.user" />
      <RouterLink v-else to="/login" class="btn btn-secondary btn-sm">Log in</RouterLink>
    </div>
  </header>
</template>
