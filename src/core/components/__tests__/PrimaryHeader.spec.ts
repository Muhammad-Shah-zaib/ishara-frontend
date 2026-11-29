import { mount, RouterLinkStub } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { NAV_LINKS } from '@/core/constants/navigation'
import { useSessionStore } from '@/core/stores/sessionStore'
import type { User } from '@/core/types/user'
import PrimaryHeader from '../PrimaryHeader.vue'

vi.mock('vue-router', async (importOriginal) => ({
  ...(await importOriginal<typeof import('vue-router')>()),
  useRouter: () => ({ push: vi.fn() }),
}))

const user: User = {
  id: '1',
  email: 'ali@example.com',
  role: 'user',
  email_verified: true,
  created_at: '2026-11-29T00:00:00Z',
  profile: { display_name: 'Ali', avatar_url: null },
}

const mountHeader = () =>
  mount(PrimaryHeader, { global: { stubs: { RouterLink: RouterLinkStub } } })

describe('PrimaryHeader', () => {
  beforeEach(() => setActivePinia(createPinia()))

  it('renders every navigation link', () => {
    const labels = mountHeader()
      .findAll('nav a')
      .map((link) => link.text())

    expect(labels).toEqual(NAV_LINKS.map((link) => link.label))
  })

  it('offers a log in action and no start translating button when logged out', () => {
    const text = mountHeader().text()

    expect(text).toContain('Log in')
    expect(text).not.toContain('Start translating')
  })

  it('shows the user name and a log out button when logged in', () => {
    useSessionStore().user = user
    const text = mountHeader().text()

    expect(text).toContain('Ali')
    expect(text).toContain('Log out')
    expect(text).not.toContain('Log in')
  })
})
