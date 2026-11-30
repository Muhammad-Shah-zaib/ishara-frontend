<script setup lang="ts">
import { useSessionStore } from '@/core/stores/sessionStore'

/** Account settings. Shows the account for now; editable settings come with their backend endpoints. */
const session = useSessionStore()
</script>

<template>
  <section class="container-page section-y flex flex-col gap-8">
    <h1 class="text-page-title">Settings</h1>

    <div v-if="session.user" class="card card-form max-w-xl">
      <h2 class="text-card-title">Account</h2>
      <dl class="mt-6 grid gap-4 text-body sm:grid-cols-[140px_1fr]">
        <dt class="text-ink-muted">Name</dt>
        <dd>{{ session.user.profile.display_name }}</dd>
        <dt class="text-ink-muted">Email</dt>
        <dd>{{ session.user.email }}</dd>
        <dt class="text-ink-muted">Role</dt>
        <dd class="capitalize">{{ session.user.role }}</dd>
      </dl>
    </div>
  </section>
</template>
