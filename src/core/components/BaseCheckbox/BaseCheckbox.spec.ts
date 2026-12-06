import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import BaseCheckbox from './BaseCheckbox.vue'

describe('BaseCheckbox', () => {
  it('is a real checkbox labelled by its slot', () => {
    const wrapper = mount(BaseCheckbox, { slots: { default: 'Show passwords' } })

    expect(wrapper.find('label input[type="checkbox"]').exists()).toBe(true)
    expect(wrapper.find('label').text()).toBe('Show passwords')
  })

  it('works with v-model', async () => {
    const wrapper = mount(BaseCheckbox, {
      props: { modelValue: false, 'onUpdate:modelValue': (value: boolean) => wrapper.setProps({ modelValue: value }) },
    })

    await wrapper.find('input').setValue(true)
    expect(wrapper.props('modelValue')).toBe(true)
    expect(wrapper.find('svg, [icon]').exists()).toBe(true)

    await wrapper.find('input').setValue(false)
    expect(wrapper.props('modelValue')).toBe(false)
  })
})
