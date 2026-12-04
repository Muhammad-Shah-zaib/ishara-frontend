import { flushPromises, mount, RouterLinkStub } from '@vue/test-utils'
import { createTestingPinia } from '@pinia/testing'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { ApiError } from '@/core/api/client'
import { useSessionStore } from '@/core/stores/sessionStore'
import { signup } from '../../services/authService'
import SignupView from '../SignupView.vue'

const push = vi.fn()
vi.mock('vue-router', async (importOriginal) => ({
  ...(await importOriginal<typeof import('vue-router')>()),
  useRouter: () => ({ push }),
}))
vi.mock('../../services/authService', () => ({ signup: vi.fn() }))

const mountView = () =>
  mount(SignupView, {
    global: {
      plugins: [createTestingPinia({ createSpy: vi.fn })],
      stubs: { RouterLink: RouterLinkStub },
    },
  })

const submit = async (wrapper: ReturnType<typeof mountView>) => {
  await wrapper.find('#signup-name').setValue('Ali')
  await wrapper.find('#signup-email').setValue('ali@example.com')
  await wrapper.find('#signup-password').setValue('secret-password')
  await wrapper.find('form').trigger('submit')
  await flushPromises()
}

describe('SignupView', () => {
  beforeEach(() => {
    push.mockReset()
    vi.mocked(signup).mockReset()
  })

  it('creates the account, logs in and opens translate', async () => {
    const wrapper = mountView()

    await submit(wrapper)

    expect(signup).toHaveBeenCalledWith('Ali', 'ali@example.com', 'secret-password')
    expect(useSessionStore().login).toHaveBeenCalledWith('ali@example.com', 'secret-password')
    expect(push).toHaveBeenCalledWith('/translate')
  })

  it('shows the API error, such as a taken email, and stays on the page', async () => {
    vi.mocked(signup).mockRejectedValueOnce(
      new ApiError(409, 'email_taken', 'An account with this email already exists.'),
    )
    const wrapper = mountView()

    await submit(wrapper)

    expect(wrapper.text()).toContain('An account with this email already exists.')
    expect(useSessionStore().login).not.toHaveBeenCalled()
    expect(push).not.toHaveBeenCalled()
  })

  it('asks to verify the email when the backend requires it before the first login', async () => {
    const wrapper = mountView()
    vi.mocked(useSessionStore().login).mockRejectedValueOnce(
      new ApiError(403, 'email_not_verified', 'Verify your email before logging in.'),
    )

    await submit(wrapper)

    expect(wrapper.text()).toContain('Open the verification link')
    expect(wrapper.find('form').exists()).toBe(false)
    expect(push).not.toHaveBeenCalled()
  })
})
