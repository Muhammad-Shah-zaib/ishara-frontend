import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { TIPS } from '../../constants/homeContent'
import HomeTips from './HomeTips.vue'

describe('HomeTips', () => {
  const wrapper = mount(HomeTips)

  it('has the tips heading', () => {
    expect(wrapper.find('h2').text()).toBe('Get the best results.')
  })

  it('shows every tip', () => {
    expect(wrapper.findAll('article h3').map((h) => h.text())).toEqual(TIPS.map((tip) => tip.title))
  })
})
