import { mount, RouterLinkStub } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { APP_NAME } from '@/core/constants/app'
import { useSessionStore } from '@/core/stores/sessionStore'
import type { User } from '@/core/types/user'
import PrimaryHeader from './PrimaryHeader.vue'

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
  mount(PrimaryHeader, { global: { stubs: { RouterLink: RouterLinkStub, teleport: true } } })

const linkTargets = (wrapper: ReturnType<typeof mountHeader>) =>
  wrapper.findAllComponents(RouterLinkStub).map((link) => link.props('to'))

describe('PrimaryHeader', () => {
  beforeEach(() => setActivePinia(createPinia()))

  it('links the logo home and has no Home or About links', () => {
    useSessionStore().ready = true
    const wrapper = mountHeader()

    expect(wrapper.find(`a[aria-label="${APP_NAME} home"]`).exists()).toBe(true)
    expect(linkTargets(wrapper)).toEqual(['/home', '/login'])
    expect(wrapper.text()).not.toContain('About')
  })

  it('shows only Log in to a guest, with no Translate link', () => {
    useSessionStore().ready = true
    const wrapper = mountHeader()

    expect(wrapper.text()).toContain('Log in')
    expect(wrapper.text()).not.toContain('Translate')
    expect(linkTargets(wrapper)).not.toContain('/translate')
  })

  it('shows Translate and the user menu when logged in', () => {
    const session = useSessionStore()
    session.ready = true
    session.user = user
    const wrapper = mountHeader()

    expect(linkTargets(wrapper)).toContain('/translate')
    expect(wrapper.find('[data-test="user-menu-trigger"]').text()).toContain('Ali')
    expect(wrapper.text()).not.toContain('Log in')
  })

  it('shows nothing on the right until the session check finishes', () => {
    const wrapper = mountHeader()

    expect(wrapper.text()).not.toContain('Log in')
    expect(wrapper.find('[data-test="user-menu-trigger"]').exists()).toBe(false)
  })
})
