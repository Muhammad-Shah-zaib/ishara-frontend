import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import CaptionBar from './CaptionBar.vue'

describe('CaptionBar', () => {
  it('shows the caption and announces it politely', () => {
    const wrapper = mount(CaptionBar, { props: { text: 'Are you hungry?', size: 28 } })

    expect(wrapper.text()).toBe('Are you hungry?')
    expect(wrapper.attributes('aria-live')).toBe('polite')
  })

  it('applies the chosen text size, capped to the screen width', () => {
    const wrapper = mount(CaptionBar, { props: { text: 'Hello', size: 32 } })

    expect(wrapper.attributes('style')).toContain('min(32px, 6vw)')
  })

  it('renders nothing when there is no text', () => {
    expect(mount(CaptionBar, { props: { text: '', size: 28 } }).find('p').exists()).toBe(false)
  })
})
