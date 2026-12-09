import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { DEMO_VIDEO } from '@/core/constants/media'
import { PIPELINE_STEPS } from '@/core/constants/pipeline'
import HomeDemo from './HomeDemo.vue'

describe('HomeDemo', () => {
  const wrapper = mount(HomeDemo)

  it('plays the demo clip with its subtitle announced politely', () => {
    expect(wrapper.find('video').attributes('src')).toBe(DEMO_VIDEO.src)
    expect(wrapper.find('[aria-live="polite"]').text()).toBe(DEMO_VIDEO.caption)
  })

  it('explains the pipeline beside the clip, without the Pose step', () => {
    expect(wrapper.text()).not.toContain('Pose')
    for (const step of PIPELINE_STEPS.filter((s) => s.title !== 'Pose')) expect(wrapper.text()).toContain(step.title)
  })
})
