import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import LiveBadge from './LiveBadge.vue'

describe('LiveBadge', () => {
  it('says Paused when not live, without the frame rate', () => {
    const wrapper = mount(LiveBadge, { props: { live: false, fps: 30 } })

    expect(wrapper.text()).toBe('Paused')
  })

  it('says Live with the frame rate when live', () => {
    expect(mount(LiveBadge, { props: { live: true, fps: 30 } }).text()).toContain('Live')
    expect(mount(LiveBadge, { props: { live: true, fps: 30 } }).text()).toContain('30 fps')
  })

  it('leaves the frame rate out when it is unknown', () => {
    expect(mount(LiveBadge, { props: { live: true } }).text()).toBe('Live')
  })
})
