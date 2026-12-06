import { mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import BaseButton from './BaseButton.vue'

describe('BaseButton', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['setTimeout'] })
  })
  afterEach(() => {
    vi.useRealTimers()
  })

  it('is a styled button of the chosen variant and size', () => {
    const wrapper = mount(BaseButton, { props: { variant: 'secondary', size: 'sm' }, slots: { default: 'Cancel' } })
    const button = wrapper.find('button')

    expect(button.attributes('type')).toBe('button')
    expect(button.classes()).toEqual(expect.arrayContaining(['btn', 'btn-secondary', 'btn-sm']))
    expect(button.text()).toBe('Cancel')
  })

  it('renders the icon variant as a .btn-icon', () => {
    const wrapper = mount(BaseButton, { props: { variant: 'icon' }, attrs: { 'aria-label': 'Edit name' } })

    expect(wrapper.find('button').classes()).toEqual(['btn-icon'])
    expect(wrapper.find('button').attributes('aria-label')).toBe('Edit name')
  })

  it('acts after the delay, and only once for a double click', async () => {
    const wrapper = mount(BaseButton, { props: { delay: 150 } })

    await wrapper.find('button').trigger('click')
    await wrapper.find('button').trigger('click')
    expect(wrapper.emitted('click')).toBeUndefined()

    await vi.advanceTimersByTimeAsync(150)
    expect(wrapper.emitted('click')).toHaveLength(1)
  })

  it('submits its form after the delay', async () => {
    const onSubmit = vi.fn((event: Event) => event.preventDefault())
    const wrapper = mount(
      { components: { BaseButton }, template: '<form @submit="onSubmit"><BaseButton type="submit">Save</BaseButton></form>', methods: { onSubmit } },
      { attachTo: document.body },
    )

    await wrapper.find('button').trigger('click')
    expect(onSubmit).not.toHaveBeenCalled()

    await vi.advanceTimersByTimeAsync(200)
    expect(onSubmit).toHaveBeenCalledTimes(1)
    wrapper.unmount()
  })

  it('acts at once when the delay is 0', async () => {
    const wrapper = mount(BaseButton, { props: { delay: 0 } })

    await wrapper.find('button').trigger('click')
    expect(wrapper.emitted('click')).toHaveLength(1)
  })
})
