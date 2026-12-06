import { flushPromises, mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { toast } from 'vue-sonner'
import { APP_CONFIG } from '@/core/constants/config'
import { useSessionStore } from '@/core/stores/sessionStore'
import type { User } from '@/core/types/user'
import { updateName } from '../../services/settingsService'
import AccountDetails from './AccountDetails.vue'

vi.mock('../../services/settingsService', () => ({ updateName: vi.fn() }))
vi.mock('vue-sonner', () => ({ toast: { success: vi.fn() } }))

const user: User = {
  id: '1',
  email: 'huda@example.com',
  role: 'user',
  email_verified: true,
  created_at: '2026-11-29T00:00:00Z',
  profile: { display_name: 'Huda', avatar_url: null },
}

// The pencil is a BaseButton: it acts after the ripple delay.
async function openEditor(wrapper: ReturnType<typeof mount>) {
  vi.useFakeTimers({ toFake: ['setTimeout'] })
  await wrapper.find('button[aria-label="Edit name"]').trigger('click')
  await vi.advanceTimersByTimeAsync(APP_CONFIG.button.clickDelay)
  vi.useRealTimers()
}

describe('AccountDetails', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.mocked(updateName).mockReset()
    vi.mocked(toast.success).mockReset()
  })

  it('shows the name and email, and no role for a regular user', () => {
    useSessionStore().user = user
    const text = mount(AccountDetails).text()

    expect(text).toContain('Huda')
    expect(text).toContain('huda@example.com')
    expect(text).not.toContain('Role')
  })

  it('shows the role to an admin', () => {
    useSessionStore().user = { ...user, role: 'admin' }

    expect(mount(AccountDetails).text()).toContain('Administrator')
  })

  it('edits the name from the pencil button and saves it to the session', async () => {
    const session = useSessionStore()
    session.user = user
    vi.mocked(updateName).mockResolvedValue({ ...user, profile: { ...user.profile, display_name: 'Huda Noor' } })
    const wrapper = mount(AccountDetails)

    await openEditor(wrapper)
    await wrapper.find('input[name="name"]').setValue('  Huda Noor ')
    await wrapper.find('form').trigger('submit')
    await flushPromises()

    expect(updateName).toHaveBeenCalledWith('Huda Noor')
    expect(session.user?.profile.display_name).toBe('Huda Noor')
    expect(wrapper.find('form').exists()).toBe(false)
    expect(toast.success).toHaveBeenCalledWith('Name updated.')
  })

  it('puts Cancel on the left and Save on the right, under the field', async () => {
    useSessionStore().user = user
    const wrapper = mount(AccountDetails)

    await openEditor(wrapper)
    expect(wrapper.findAll('form .justify-end button').map((button) => button.text())).toEqual(['Cancel', 'Save'])
  })

  it('refuses an empty name and cancels without saving', async () => {
    useSessionStore().user = user
    const wrapper = mount(AccountDetails)

    await openEditor(wrapper)
    await wrapper.find('input[name="name"]').setValue('   ')
    await wrapper.find('form').trigger('submit')
    expect(wrapper.find('[role="alert"]').text()).toBe('Enter your name.')

    vi.useFakeTimers({ toFake: ['setTimeout'] })
    await wrapper.findAll('button').find((button) => button.text() === 'Cancel')!.trigger('click')
    await vi.advanceTimersByTimeAsync(APP_CONFIG.button.clickDelay)
    vi.useRealTimers()
    expect(wrapper.find('form').exists()).toBe(false)
    expect(updateName).not.toHaveBeenCalled()
    expect(toast.success).not.toHaveBeenCalled()
  })
})
