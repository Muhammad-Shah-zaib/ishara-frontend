import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { ApiError, apiRequest } from '@/core/api/client'
import type { User } from '@/core/types/user'

/** Who is logged in. Shared by the header, the auth pages and the router guard. */
export const useSessionStore = defineStore('session', () => {
  const user = ref<User | null>(null)
  /** True once the first `/auth/me` check has finished, so the UI doesn't flash "Log in". */
  const ready = ref(false)

  const isAuthenticated = computed(() => user.value !== null)
  const isAdmin = computed(() => user.value?.role === 'admin')

  // Shared, so main.ts and the router guard trigger a single `/auth/me` check.
  let restoring: Promise<void> | null = null

  /** Restores the session from the cookies, if they are still valid. Safe to call more than once. */
  function init(): Promise<void> {
    restoring ??= restore()
    return restoring
  }

  async function restore() {
    try {
      user.value = await apiRequest<User>('/auth/me')
    } catch (error) {
      if (!(error instanceof ApiError)) throw error
      user.value = null
    } finally {
      ready.value = true
    }
  }

  async function login(email: string, password: string) {
    user.value = await apiRequest<User>('/auth/login', { method: 'POST', body: { email, password } })
  }

  async function logout() {
    try {
      await apiRequest<void>('/auth/logout', { method: 'POST' })
    } finally {
      user.value = null
    }
  }

  return { user, ready, isAuthenticated, isAdmin, init, login, logout }
})
