import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { FAQS } from '../../constants/homeContent'
import HomeFaq from './HomeFaq.vue'

describe('HomeFaq', () => {
  const wrapper = mount(HomeFaq)

  it('is the #faq target with its heading', () => {
    expect(wrapper.find('section#faq').exists()).toBe(true)
    expect(wrapper.find('h2').text()).toBe('Questions, answered.')
  })

  it('lists every question in an accordion, all closed', () => {
    const buttons = wrapper.findAll('button[aria-expanded]')

    expect(buttons.map((button) => button.text())).toEqual(FAQS.map((faq) => faq.question))
    expect(buttons.every((button) => button.attributes('aria-expanded') === 'false')).toBe(true)
  })

  it('says the video stays on the device', () => {
    expect(wrapper.text()).toContain('Your video never leaves your device.')
  })
})
