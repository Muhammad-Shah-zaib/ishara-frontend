import { flushPromises, mount, RouterLinkStub } from '@vue/test-utils'
import { createTestingPinia } from '@pinia/testing'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { useSessionStore } from '@/core/stores/sessionStore'
import LoginView from '../LoginView.vue'

const push = vi.fn()
const query: Record<string, string> = {}
vi.mock('vue-router', async (importOriginal) => ({
  ...(await importOriginal<typeof import('vue-router')>()),
  useRouter: () => ({ push }),
  useRoute: () => ({ query }),
}))

const logIn = async () => {
  const wrapper = mount(LoginView, {
    global: {
      plugins: [createTestingPinia({ createSpy: vi.fn })],
      stubs: { RouterLink: RouterLinkStub },
    },
  })
  await wrapper.find('input[type="email"]').setValue('ali@example.com')
  await wrapper.find('input[type="password"]').setValue('secret-password')
  await wrapper.find('form').trigger('submit')
  await flushPromises()
  return wrapper
}

describe('LoginView', () => {
  beforeEach(() => {
    push.mockReset()
    delete query.redirect
  })

  it('logs in and opens translate by default', async () => {
    await logIn()

    expect(useSessionStore().login).toHaveBeenCalledWith('ali@example.com', 'secret-password')
    expect(push).toHaveBeenCalledWith('/translate')
  })

  it('returns to the page the guard sent them from', async () => {
    query.redirect = '/translate?session=1'

    await logIn()

    expect(push).toHaveBeenCalledWith('/translate?session=1')
  })

  it.each(['https://evil.example', '//evil.example', 'translate'])(
    'ignores an off-site or malformed redirect (%s)',
    async (redirect) => {
      query.redirect = redirect

      await logIn()

      expect(push).toHaveBeenCalledWith('/translate')
    },
  )
})
