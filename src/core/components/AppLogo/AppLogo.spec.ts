import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { APP_NAME } from '@/core/constants/app'
import AppLogo from './AppLogo.vue'

describe('AppLogo', () => {
  it('shows the "i" mark next to the ishara wordmark', () => {
    const wrapper = mount(AppLogo)

    expect(wrapper.find('svg').exists()).toBe(true)
    expect(wrapper.text()).toBe(`${APP_NAME}.`)
  })

  it('hides the wordmark on phones when compact, keeping the mark', () => {
    const wrapper = mount(AppLogo, { props: { compact: true } })

    expect(wrapper.find('svg').exists()).toBe(true)
    expect(wrapper.find('.text-wordmark').classes()).toContain('max-sm:hidden')
    expect(mount(AppLogo).find('.text-wordmark').classes()).not.toContain('max-sm:hidden')
  })

  it('inverts the mark on the green footer', () => {
    const fill = (onPrimary: boolean) => mount(AppLogo, { props: { onPrimary } }).find('rect').attributes('fill')

    expect(fill(false)).toBe('#5B6B2E')
    expect(fill(true)).toBe('#FAF8F2')
  })
})
