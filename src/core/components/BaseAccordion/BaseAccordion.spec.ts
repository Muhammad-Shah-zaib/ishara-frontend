import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import BaseAccordion from './BaseAccordion.vue'

const items = [
  { title: 'First', content: 'One' },
  { title: 'Second', content: 'Two' },
]

describe('BaseAccordion', () => {
  it('renders every item closed, each button tied to its panel', () => {
    const wrapper = mount(BaseAccordion, { props: { items } })
    const buttons = wrapper.findAll('button')

    expect(buttons.map((button) => button.text())).toEqual(['First', 'Second'])
    for (const button of buttons) {
      expect(button.attributes('aria-expanded')).toBe('false')
      const panel = wrapper.find(`#${button.attributes('aria-controls')}`)
      expect(panel.attributes('role')).toBe('region')
      expect(panel.attributes('aria-labelledby')).toBe(button.attributes('id'))
      expect(panel.attributes('inert')).toBeDefined()
    }
  })

  it('opens one panel at a time and closes it on a second click', async () => {
    const wrapper = mount(BaseAccordion, { props: { items } })
    const [first, second] = wrapper.findAll('button')

    await first!.trigger('click')
    expect(first!.attributes('aria-expanded')).toBe('true')
    expect(wrapper.find(`#${first!.attributes('aria-controls')}`).attributes('inert')).toBeUndefined()

    await second!.trigger('click')
    expect(first!.attributes('aria-expanded')).toBe('false')
    expect(second!.attributes('aria-expanded')).toBe('true')

    await second!.trigger('click')
    expect(second!.attributes('aria-expanded')).toBe('false')
  })
})
