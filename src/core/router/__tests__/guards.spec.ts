import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { RouteLocationNormalized } from 'vue-router'
import { ApiError, apiRequest } from '@/core/api/client'
import { useSessionStore } from '@/core/stores/sessionStore'
import type { User } from '@/core/types/user'
import { authGuard } from '../guards'

vi.mock('@/core/api/client', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/core/api/client')>()),
  apiRequest: vi.fn(),
}))

const request = vi.mocked(apiRequest)
const user: User = {
  id: '1',
  email: 'ali@example.com',
  role: 'user',
  email_verified: true,
  created_at: '2026-11-29T00:00:00Z',
  profile: { display_name: 'Ali', avatar_url: null },
}

const route = (fullPath: string, meta: RouteLocationNormalized['meta'] = {}) =>
  ({ fullPath, meta }) as RouteLocationNormalized

const loggedIn = () => request.mockResolvedValueOnce(user)
const loggedOut = () => request.mockRejectedValueOnce(new ApiError(401, 'not_authenticated', 'Log in.'))

describe('authGuard', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    request.mockReset()
  })

  it('sends a guest from a protected page to log in, remembering where they were going', async () => {
    loggedOut()

    const result = await authGuard(route('/translate?x=1', { requiresAuth: true }))

    expect(result).toEqual({ name: 'login', query: { redirect: '/translate?x=1' } })
  })

  it('lets a logged-in user open a protected page', async () => {
    loggedIn()

    expect(await authGuard(route('/translate', { requiresAuth: true }))).toBe(true)
  })

  it('sends a logged-in user away from the log in page to translate', async () => {
    loggedIn()

    expect(await authGuard(route('/login', { guestOnly: true }))).toEqual({ name: 'translate' })
  })

  it('lets a guest open the log in page', async () => {
    loggedOut()

    expect(await authGuard(route('/login', { guestOnly: true }))).toBe(true)
  })

  it('lets anyone open public pages', async () => {
    loggedOut()

    expect(await authGuard(route('/home'))).toBe(true)
    expect(await authGuard(route('/about'))).toBe(true)
  })

  it('waits for the session check before deciding, so a reload keeps a logged-in user in', async () => {
    let resolve!: (value: User) => void
    request.mockReturnValueOnce(new Promise<User>((r) => (resolve = r)))

    const pending = authGuard(route('/translate', { requiresAuth: true }))
    resolve(user)

    expect(await pending).toBe(true)
  })

  it('checks the session only once across navigations', async () => {
    loggedIn()

    await authGuard(route('/translate', { requiresAuth: true }))
    await authGuard(route('/home'))

    expect(request).toHaveBeenCalledTimes(1)
  })

  it('uses the current session after logging out, without asking the server again', async () => {
    loggedIn()
    await authGuard(route('/home'))
    request.mockResolvedValueOnce(undefined)
    await useSessionStore().logout()

    const result = await authGuard(route('/translate', { requiresAuth: true }))

    expect(result).toEqual({ name: 'login', query: { redirect: '/translate' } })
  })
})
