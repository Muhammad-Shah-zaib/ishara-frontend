import { mount, RouterLinkStub } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import HomeHero from './HomeHero.vue'

describe('HomeHero', () => {
  const wrapper = mount(HomeHero, { global: { stubs: { RouterLink: RouterLinkStub } } })

  it('has the headline', () => {
    expect(wrapper.find('h1').text()).toContain('Sign it.')
    expect(wrapper.find('h1').text()).toContain('Read it instantly.')
  })

  it('offers Start translating and a jump to the mission section', () => {
    expect(wrapper.findComponent(RouterLinkStub).props('to')).toBe('/translate')
    expect(wrapper.find('a[href="#why"]').exists()).toBe(true)
  })

  it('includes the demo', () => {
    expect(wrapper.find('video').exists()).toBe(true)
  })
})
