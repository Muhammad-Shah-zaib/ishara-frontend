import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import CameraControls from './CameraControls.vue'

const props = { running: false, loading: false, canSwitch: true }
const button = (wrapper: ReturnType<typeof mount>, label: string) => wrapper.find(`button[aria-label="${label}"]`)

describe('CameraControls', () => {
  it('shows Start, Stop or Loading on the main button', async () => {
    const wrapper = mount(CameraControls, { props })
    expect(wrapper.find('button').text()).toBe('Start')

    await wrapper.setProps({ running: true })
    expect(wrapper.find('button').text()).toBe('Stop')

    await wrapper.setProps({ loading: true })
    expect(wrapper.find('button').text()).toBe('Loading…')
    expect(wrapper.find('button').attributes('disabled')).toBeDefined()
  })

  it('emits toggle, switchCamera and fullscreen', async () => {
    const wrapper = mount(CameraControls, { props })

    await wrapper.find('button').trigger('click')
    await button(wrapper, 'Switch camera').trigger('click')
    await button(wrapper, 'Full screen').trigger('click')

    expect(wrapper.emitted('toggle')).toHaveLength(1)
    expect(wrapper.emitted('switchCamera')).toHaveLength(1)
    expect(wrapper.emitted('fullscreen')).toHaveLength(1)
  })

  it('offers to exit full screen when in full screen', () => {
    const wrapper = mount(CameraControls, { props: { ...props, fullscreen: true } })

    expect(button(wrapper, 'Exit full screen').exists()).toBe(true)
    expect(button(wrapper, 'Full screen').exists()).toBe(false)
  })

  it('hides the switch button when there is only one camera', () => {
    const wrapper = mount(CameraControls, { props: { ...props, canSwitch: false } })

    expect(button(wrapper, 'Switch camera').exists()).toBe(false)
  })
})
