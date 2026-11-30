import { flushPromises, mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { defineComponent, h } from 'vue'
import { ApiError, apiRequest } from '@/core/api/client'
import { useSessionStore } from '@/core/stores/sessionStore'
import type { User } from '@/core/types/user'
import UserMenu from '../UserMenu.vue'

const push = vi.fn()
vi.mock('vue-router', async (importOriginal) => ({
  ...(await importOriginal<typeof import('vue-router')>()),
  useRouter: () => ({ push }),
}))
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

// Like RouterLinkStub, but with a real href: jsdom only lets links with an href take focus.
const RouterLink = defineComponent({
  name: 'RouterLink',
  props: { to: { type: String, required: true } },
  setup: (props, { slots }) => () => h('a', { href: props.to }, slots.default?.()),
})

const mountMenu = () =>
  mount(UserMenu, {
    global: { stubs: { teleport: true, RouterLink } },
    attachTo: document.body,
  })

const openMenu = async (wrapper: ReturnType<typeof mountMenu>) => {
  await wrapper.find('[data-test="user-menu-trigger"]').trigger('click')
}

const askToLogOut = async (wrapper: ReturnType<typeof mountMenu>) => {
  await openMenu(wrapper)
  await wrapper.find('[data-test="user-menu-logout"]').trigger('click')
}

describe('UserMenu', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    useSessionStore().user = user
    request.mockReset()
    push.mockReset()
  })

  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('shows the user initial and name on a closed menu button', () => {
    const trigger = mountMenu().find('[data-test="user-menu-trigger"]')

    expect(trigger.text()).toContain('A')
    expect(trigger.text()).toContain('Ali')
    expect(trigger.attributes('aria-expanded')).toBe('false')
  })

  it('opens a menu with the email, Settings and Log out', async () => {
    const wrapper = mountMenu()

    await openMenu(wrapper)

    expect(wrapper.find('[data-test="user-menu-trigger"]').attributes('aria-expanded')).toBe('true')
    expect(wrapper.find('[role="menu"]').text()).toContain('ali@example.com')
    expect(wrapper.findAll('[role="menuitem"]').map((item) => item.text())).toEqual(['Settings', 'Log out'])
  })

  it('links Settings to /settings and closes the menu when it is chosen', async () => {
    const wrapper = mountMenu()

    await openMenu(wrapper)
    const settings = wrapper.find('[data-test="user-menu-settings"]')
    expect(settings.attributes('href')).toBe('/settings')
    await settings.trigger('click')

    expect(wrapper.find('[role="menu"]').exists()).toBe(false)
  })

  it('focuses the first item on open and moves between items with the arrow keys', async () => {
    const wrapper = mountMenu()
    const focused = () => (document.activeElement as HTMLElement).dataset.test

    await openMenu(wrapper)
    expect(focused()).toBe('user-menu-settings')

    await wrapper.find('[role="menu"]').trigger('keydown', { key: 'ArrowDown' })
    expect(focused()).toBe('user-menu-logout')

    await wrapper.find('[role="menu"]').trigger('keydown', { key: 'ArrowDown' })
    expect(focused()).toBe('user-menu-settings')

    await wrapper.find('[role="menu"]').trigger('keydown', { key: 'ArrowUp' })
    expect(focused()).toBe('user-menu-logout')
  })

  it('closes on Escape and on a click outside', async () => {
    const wrapper = mountMenu()

    await openMenu(wrapper)
    await wrapper.find('[role="menu"]').trigger('keydown', { key: 'Escape' })
    expect(wrapper.find('[role="menu"]').exists()).toBe(false)

    await openMenu(wrapper)
    document.body.click()
    await wrapper.vm.$nextTick()
    expect(wrapper.find('[role="menu"]').exists()).toBe(false)
  })

  it('asks for confirmation before logging out', async () => {
    const wrapper = mountMenu()

    await askToLogOut(wrapper)

    expect(wrapper.find('[role="menu"]').exists()).toBe(false)
    expect(wrapper.find('[role="alertdialog"]').text()).toContain('Log out?')
    expect(request).not.toHaveBeenCalled()
  })

  it('stays logged in when the confirmation is cancelled', async () => {
    const wrapper = mountMenu()

    await askToLogOut(wrapper)
    await wrapper.find('[data-test="confirm-cancel"]').trigger('click')

    expect(wrapper.find('[role="alertdialog"]').exists()).toBe(false)
    expect(useSessionStore().isAuthenticated).toBe(true)
    expect(request).not.toHaveBeenCalled()
  })

  it('logs out and goes home once confirmed', async () => {
    request.mockResolvedValueOnce(undefined)
    const wrapper = mountMenu()

    await askToLogOut(wrapper)
    await wrapper.find('[data-test="confirm-accept"]').trigger('click')
    await flushPromises()

    expect(request).toHaveBeenCalledWith('/auth/logout', { method: 'POST' })
    expect(useSessionStore().isAuthenticated).toBe(false)
    expect(push).toHaveBeenCalledWith('/home')
  })

  it('still logs out locally and goes home when the server cannot be reached', async () => {
    request.mockRejectedValueOnce(new ApiError(0, 'network_error', 'Offline.'))
    const wrapper = mountMenu()

    await askToLogOut(wrapper)
    await wrapper.find('[data-test="confirm-accept"]').trigger('click')
    await flushPromises()

    expect(useSessionStore().isAuthenticated).toBe(false)
    expect(push).toHaveBeenCalledWith('/home')
  })
})
