import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { ApiError, apiRequest } from '@/core/api/client'
import { useSessionStore } from '../sessionStore'

vi.mock('@/core/api/client', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/core/api/client')>()),
  apiRequest: vi.fn(),
}))

const request = vi.mocked(apiRequest)
const admin = {
  id: '1',
  email: 'admin@ishara.dev',
  role: 'admin',
  email_verified: true,
  created_at: '2026-11-29T00:00:00Z',
  profile: { display_name: 'Admin', avatar_url: null },
}

describe('sessionStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    request.mockReset()
  })

  it('restores the user from the cookies on init', async () => {
    request.mockResolvedValueOnce(admin)
    const session = useSessionStore()

    await session.init()

    expect(session.ready).toBe(true)
    expect(session.isAuthenticated).toBe(true)
    expect(session.isAdmin).toBe(true)
  })

  it('stays logged out when there is no valid session', async () => {
    request.mockRejectedValueOnce(new ApiError(401, 'not_authenticated', 'Log in.'))
    const session = useSessionStore()

    await session.init()

    expect(session.ready).toBe(true)
    expect(session.user).toBeNull()
  })

  it('asks the server only once, however many times init is called', async () => {
    request.mockResolvedValueOnce(admin)
    const session = useSessionStore()

    await Promise.all([session.init(), session.init()])
    await session.init()

    expect(request).toHaveBeenCalledTimes(1)
    expect(request).toHaveBeenCalledWith('/auth/me')
  })

  it('stores the user after logging in', async () => {
    request.mockResolvedValueOnce(admin)
    const session = useSessionStore()

    await session.login('admin@ishara.dev', 'secret')

    expect(request).toHaveBeenCalledWith('/auth/login', {
      method: 'POST',
      body: { email: 'admin@ishara.dev', password: 'secret' },
    })
    expect(session.user?.email).toBe('admin@ishara.dev')
  })

  it('clears the user on logout, even if the request fails', async () => {
    const session = useSessionStore()
    session.user = admin as never
    request.mockRejectedValueOnce(new ApiError(0, 'network_error', 'Offline.'))

    await session.logout().catch(() => undefined)

    expect(session.user).toBeNull()
  })
})
