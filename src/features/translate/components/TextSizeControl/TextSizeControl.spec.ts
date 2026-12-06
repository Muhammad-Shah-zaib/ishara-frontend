import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import TextSizeControl from './TextSizeControl.vue'

const find = (wrapper: ReturnType<typeof mount>, label: string) => wrapper.find(`button[aria-label="${label}"]`)

describe('TextSizeControl', () => {
  it('emits decrease and increase', async () => {
    const wrapper = mount(TextSizeControl, { props: { canDecrease: true, canIncrease: true } })

    await find(wrapper, 'Decrease text size').trigger('click')
    await find(wrapper, 'Increase text size').trigger('click')

    expect(wrapper.emitted('decrease')).toHaveLength(1)
    expect(wrapper.emitted('increase')).toHaveLength(1)
  })

  it('disables a button once its limit is reached', () => {
    const wrapper = mount(TextSizeControl, { props: { canDecrease: false, canIncrease: false } })

    expect(find(wrapper, 'Decrease text size').attributes('disabled')).toBeDefined()
    expect(find(wrapper, 'Increase text size').attributes('disabled')).toBeDefined()
  })
})
