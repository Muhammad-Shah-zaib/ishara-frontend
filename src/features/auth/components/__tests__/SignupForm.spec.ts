import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import SignupForm from '../SignupForm.vue'

const mountForm = (props: { pending?: boolean } = {}) => mount(SignupForm, { props })

const fill = async (wrapper: ReturnType<typeof mountForm>, password = 'secret-password') => {
  await wrapper.find('#signup-name').setValue('Ali')
  await wrapper.find('#signup-email').setValue('ali@example.com')
  await wrapper.find('#signup-password').setValue(password)
  await wrapper.find('form').trigger('submit')
}

describe('SignupForm', () => {
  it('shows validation errors and does not submit when empty', async () => {
    const wrapper = mountForm()

    await wrapper.find('form').trigger('submit')

    expect(wrapper.emitted('submit')).toBeUndefined()
    expect(wrapper.text()).toContain('Enter your name.')
    expect(wrapper.text()).toContain('Enter your email.')
    expect(wrapper.text()).toContain('Use at least 8 characters.')
  })

  it('does not submit a password shorter than the backend allows', async () => {
    const wrapper = mountForm()

    await fill(wrapper, 'short')

    expect(wrapper.emitted('submit')).toBeUndefined()
    expect(wrapper.text()).toContain('Use at least 8 characters.')
  })

  it('emits submit with the details when valid', async () => {
    const wrapper = mountForm()

    await fill(wrapper)

    expect(wrapper.emitted('submit')?.[0]).toEqual([
      { name: 'Ali', email: 'ali@example.com', password: 'secret-password' },
    ])
  })

  it('disables the submit button and does not submit while pending', async () => {
    const wrapper = mountForm({ pending: true })

    await fill(wrapper)

    expect(wrapper.find('button[type="submit"]').attributes('disabled')).toBeDefined()
    expect(wrapper.find('button[type="submit"]').text()).toBe('Creating account…')
    expect(wrapper.emitted('submit')).toBeUndefined()
  })
})
