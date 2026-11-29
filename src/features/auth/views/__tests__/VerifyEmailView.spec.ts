import { flushPromises, mount, RouterLinkStub } from '@vue/test-utils'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { ApiError } from '@/core/api/client'
import { verifyEmail } from '../../services/authService'
import VerifyEmailView from '../VerifyEmailView.vue'

const query: Record<string, string> = {}
vi.mock('vue-router', async (importOriginal) => ({
  ...(await importOriginal<typeof import('vue-router')>()),
  useRoute: () => ({ query }),
}))
vi.mock('../../services/authService', () => ({ verifyEmail: vi.fn() }))

const mountView = async () => {
  const wrapper = mount(VerifyEmailView, { global: { stubs: { RouterLink: RouterLinkStub } } })
  await flushPromises()
  return wrapper
}

describe('VerifyEmailView', () => {
  beforeEach(() => {
    vi.mocked(verifyEmail).mockReset()
    delete query.token
  })

  it('verifies the token from the link', async () => {
    query.token = 'abc'
    vi.mocked(verifyEmail).mockResolvedValueOnce({ message: 'ok' })

    const wrapper = await mountView()

    expect(verifyEmail).toHaveBeenCalledWith('abc')
    expect(wrapper.text()).toContain('Email verified.')
  })

  it('explains a used or expired link', async () => {
    query.token = 'used'
    vi.mocked(verifyEmail).mockRejectedValueOnce(
      new ApiError(400, 'invalid_email_token', 'This link is invalid, expired or already used.'),
    )

    const wrapper = await mountView()

    expect(wrapper.text()).toContain("This link didn't work.")
    expect(wrapper.text()).toContain('already used')
  })

  it('fails without calling the API when the token is missing', async () => {
    const wrapper = await mountView()

    expect(verifyEmail).not.toHaveBeenCalled()
    expect(wrapper.text()).toContain('missing its token')
  })
})
