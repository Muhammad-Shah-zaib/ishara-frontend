import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import CameraPlaceholder from './CameraPlaceholder.vue'

describe('CameraPlaceholder', () => {
  it('is a decorative framing guide', () => {
    expect(mount(CameraPlaceholder).find('svg').attributes('aria-hidden')).toBe('true')
  })
})
