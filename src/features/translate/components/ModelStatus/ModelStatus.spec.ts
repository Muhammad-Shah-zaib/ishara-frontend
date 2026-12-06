import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import ModelStatus from './ModelStatus.vue'

describe('ModelStatus', () => {
  it.each([
    [true, 'Model connected'],
    [false, 'Model offline'],
  ])('when connected is %s it says "%s"', (connected, label) => {
    const wrapper = mount(ModelStatus, { props: { connected } })

    expect(wrapper.text()).toBe(label)
    expect(wrapper.attributes('role')).toBe('status')
  })
})
