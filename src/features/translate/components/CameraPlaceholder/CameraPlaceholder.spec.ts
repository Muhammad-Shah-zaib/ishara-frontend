import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import CameraPlaceholder from './CameraPlaceholder.vue'

describe('CameraPlaceholder', () => {
  it('says the camera is off and how to start it', () => {
    const text = mount(CameraPlaceholder).text()
    expect(text).toContain('Camera is off')
    expect(text).toContain('Press Start')
  })
})
