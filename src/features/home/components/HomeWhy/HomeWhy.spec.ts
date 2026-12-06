import { mount, RouterLinkStub } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { KEY_FIGURES } from '@/core/constants/project'
import HomeWhy from './HomeWhy.vue'

describe('HomeWhy', () => {
  const wrapper = mount(HomeWhy, { global: { stubs: { RouterLink: RouterLinkStub } } })

  it('is the #why target with the mission heading', () => {
    expect(wrapper.find('section#why').exists()).toBe(true)
    expect(wrapper.find('h2').text()).toBe('Understood, without an interpreter.')
  })

  it('shows every key figure', () => {
    for (const figure of KEY_FIGURES) {
      expect(wrapper.text()).toContain(figure.value)
      expect(wrapper.text()).toContain(figure.label)
    }
  })

  it('links to the About page', () => {
    expect(wrapper.findComponent(RouterLinkStub).props('to')).toBe('/about')
  })
})
