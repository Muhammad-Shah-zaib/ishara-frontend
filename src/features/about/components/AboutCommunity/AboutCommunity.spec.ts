import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { COMMUNITY_POINTS } from '../../constants/aboutContent'
import AboutCommunity from './AboutCommunity.vue'

describe('AboutCommunity', () => {
  const wrapper = mount(AboutCommunity)

  it('has the interpreters heading', () => {
    expect(wrapper.find('h2').text()).toBe('Verified by professional interpreters.')
  })

  it('shows every community point', () => {
    expect(wrapper.findAll('article h3').map((h) => h.text())).toEqual(COMMUNITY_POINTS.map((point) => point.title))
  })

  it('does not claim the signers are Deaf', () => {
    expect(wrapper.text()).not.toContain('Deaf signers')
  })
})
