import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it } from 'vitest'
import { useSessionStore } from '@/core/stores/sessionStore'
import type { User } from '@/core/types/user'
import SettingsView from '../SettingsView.vue'

const admin: User = {
  id: '1',
  email: 'admin@ishara.dev',
  role: 'admin',
  email_verified: true,
  created_at: '2026-11-29T00:00:00Z',
  profile: { display_name: 'Admin', avatar_url: null },
}

describe('SettingsView', () => {
  beforeEach(() => setActivePinia(createPinia()))

  it('shows the account details of the logged-in user', () => {
    useSessionStore().user = admin
    const text = mount(SettingsView).text()

    expect(text).toContain('Settings')
    expect(text).toContain('Admin')
    expect(text).toContain('admin@ishara.dev')
    expect(text).toContain('admin')
  })
})
