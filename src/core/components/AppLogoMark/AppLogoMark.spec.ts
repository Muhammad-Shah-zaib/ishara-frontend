import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import AppLogoMark from './AppLogoMark.vue'

describe('AppLogoMark', () => {
  it('is decorative, hidden from screen readers', () => {
    expect(mount(AppLogoMark).find('svg').attributes('aria-hidden')).toBe('true')
  })

  it('inverts its colours on the primary background', () => {
    const fill = (onPrimary: boolean) =>
      mount(AppLogoMark, { props: { onPrimary } }).find('rect').attributes('fill')

    expect(fill(true)).not.toBe(fill(false))
  })
})
