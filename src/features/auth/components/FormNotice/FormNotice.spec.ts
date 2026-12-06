import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import FormNotice from './FormNotice.vue'

describe('FormNotice', () => {
  it('announces an error as an alert', () => {
    const wrapper = mount(FormNotice, { props: { tone: 'error' }, slots: { default: 'Wrong password' } })

    expect(wrapper.attributes('role')).toBe('alert')
    expect(wrapper.text()).toContain('Wrong password')
  })

  it('announces an info message as a status', () => {
    const wrapper = mount(FormNotice, { props: { tone: 'info' }, slots: { default: 'Email sent' } })

    expect(wrapper.attributes('role')).toBe('status')
  })
})
