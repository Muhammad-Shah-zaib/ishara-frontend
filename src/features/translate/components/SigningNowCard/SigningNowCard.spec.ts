import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import SigningNowCard from './SigningNowCard.vue'

describe('SigningNowCard', () => {
  it('shows the line being signed with its timestamp', () => {
    const wrapper = mount(SigningNowCard, { props: { line: { time: 75, text: 'I need a doctor.' } } })

    expect(wrapper.text()).toContain('Signing now')
    expect(wrapper.find('time').text()).toBe('01:15')
    expect(wrapper.text()).toContain('I need a doctor.')
  })
})
