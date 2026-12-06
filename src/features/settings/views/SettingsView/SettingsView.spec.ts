import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it } from 'vitest'
import { createMemoryHistory, createRouter } from 'vue-router'
import { settingsRoutes } from '../../routes'
import { useSessionStore } from '@/core/stores/sessionStore'
import type { User } from '@/core/types/user'
import SettingsView from './SettingsView.vue'

const user: User = {
  id: '1',
  email: 'huda@example.com',
  role: 'user',
  email_verified: true,
  created_at: '2026-11-29T00:00:00Z',
  profile: { display_name: 'Huda', avatar_url: null },
}

async function mountAt(path: string) {
  const router = createRouter({ history: createMemoryHistory(), routes: [{ path: '/', children: settingsRoutes }] })
  await router.push(path)
  await router.isReady()
  return mount(SettingsView, { global: { plugins: [router], stubs: { teleport: true } } })
}

describe('SettingsView', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    useSessionStore().user = user
  })

  it('opens /settings on account details, with the sidebar beside it', async () => {
    const wrapper = await mountAt('/settings')

    expect(wrapper.find('h1').text()).toBe('Settings')
    expect(wrapper.findAll('nav[aria-label="Settings"]')).toHaveLength(2) // sidebar, and the drawer for phones
    expect(wrapper.find('h2').text()).toBe('Account details')
    expect(wrapper.text()).toContain('huda@example.com')
  })

  it('shows the password form at /settings/password', async () => {
    const wrapper = await mountAt('/settings/password')

    expect(wrapper.find('h2').text()).toBe('Change password')
    expect(wrapper.find('[aria-current="page"]').text()).toBe('Password')
  })

  it('opens the drawer from the menu button and closes it after picking a section', async () => {
    const wrapper = await mountAt('/settings/account')
    const button = wrapper.find('button[aria-label="Open settings menu"]')
    const drawer = () => wrapper.find('[role="dialog"]')

    expect(drawer().classes()).toContain('-translate-x-full')
    await button.trigger('click')
    expect(button.attributes('aria-expanded')).toBe('true')
    expect(drawer().classes()).toContain('translate-x-0')

    await wrapper.vm.$router.push('/settings/password')
    await wrapper.vm.$nextTick()
    expect(drawer().classes()).toContain('-translate-x-full')
  })
})
