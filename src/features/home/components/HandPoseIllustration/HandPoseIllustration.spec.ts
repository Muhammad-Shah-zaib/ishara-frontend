import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import HandPoseIllustration from './HandPoseIllustration.vue'

describe('HandPoseIllustration', () => {
  const wrapper = mount(HandPoseIllustration)

  it('is an image with a text label', () => {
    expect(wrapper.find('svg').attributes('role')).toBe('img')
    expect(wrapper.find('svg').attributes('aria-label')).toBe('A hand drawn as connected points')
  })

  it('draws the wrist, 15 joints and 5 fingertips', () => {
    expect(wrapper.findAll('circle')).toHaveLength(1 + 15 + 5 + 1) // + the background dot pattern
  })
})
