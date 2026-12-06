import { flushPromises, mount } from '@vue/test-utils'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { useRouter } from 'vue-router'
import { toast } from 'vue-sonner'
import { ApiError } from '@/core/api/client'
import { changePassword } from '../../services/settingsService'
import ChangePasswordForm from './ChangePasswordForm.vue'

vi.mock('../../services/settingsService', () => ({ changePassword: vi.fn() }))
vi.mock('vue-sonner', () => ({ toast: { success: vi.fn() } }))
vi.mock('vue-router', () => {
  const push = vi.fn()
  return { useRouter: () => ({ push }) }
})

async function fill(wrapper: ReturnType<typeof mount>, current: string, next: string, confirm: string) {
  await wrapper.find('#password-current').setValue(current)
  await wrapper.find('#password-next').setValue(next)
  await wrapper.find('#password-confirm').setValue(confirm)
  await wrapper.find('form').trigger('submit')
  await flushPromises()
}

describe('ChangePasswordForm', () => {
  beforeEach(() => {
    vi.mocked(changePassword).mockReset()
    vi.mocked(toast.success).mockReset()
    vi.mocked(useRouter().push).mockReset()
  })

  it('asks for the current password, a new one and its confirmation', () => {
    const labels = mount(ChangePasswordForm).findAll('label.field-label').map((label) => label.text())

    expect(labels).toEqual(['Current password', 'New password', 'Confirm new password'])
  })

  it('shows or hides all three passwords with one checkbox, and has no eye buttons', async () => {
    const wrapper = mount(ChangePasswordForm)
    const types = () => ['current', 'next', 'confirm'].map((key) => wrapper.find(`#password-${key}`).attributes('type'))

    expect(wrapper.findAll('button[type="button"]')).toHaveLength(0)
    await wrapper.find('input[type="checkbox"]').setValue(true)
    expect(types()).toEqual(['text', 'text', 'text'])

    await wrapper.find('input[type="checkbox"]').setValue(false)
    expect(types()).toEqual(['password', 'password', 'password'])
  })

  it('checks the fields before sending anything', async () => {
    const wrapper = mount(ChangePasswordForm)
    await fill(wrapper, '', 'short', 'other')

    expect(wrapper.text()).toContain('Enter your current password.')
    expect(wrapper.text()).toContain('Use at least 8 characters.')
    expect(wrapper.text()).toContain('The passwords do not match.')
    expect(changePassword).not.toHaveBeenCalled()
  })

  it('changes the password, confirms with a toast and goes back to account details', async () => {
    vi.mocked(changePassword).mockResolvedValue(undefined)
    const wrapper = mount(ChangePasswordForm)
    await fill(wrapper, 'old-pass-1', 'new-pass-2', 'new-pass-2')

    expect(changePassword).toHaveBeenCalledWith('old-pass-1', 'new-pass-2')
    expect((wrapper.find('#password-next').element as HTMLInputElement).value).toBe('')
    expect(toast.success).toHaveBeenCalledWith('Password changed.', {
      description: 'Your other devices have been logged out.',
    })
    expect(useRouter().push).toHaveBeenCalledWith('/settings/account')
  })

  it('shows a wrong current password next to that field', async () => {
    vi.mocked(changePassword).mockImplementation(async () => {
      throw new ApiError(400, 'wrong_password', 'Your current password is incorrect.')
    })
    const wrapper = mount(ChangePasswordForm)
    await fill(wrapper, 'wrong-pass', 'new-pass-2', 'new-pass-2')

    expect(wrapper.find('#password-current-error').text()).toBe('Your current password is incorrect.')
    expect(wrapper.find('#password-current-error').classes()).toContain('field-error')
    expect(wrapper.find('#password-current').attributes('aria-invalid')).toBe('true')
    expect(toast.success).not.toHaveBeenCalled()
    expect(useRouter().push).not.toHaveBeenCalled()
  })
})
