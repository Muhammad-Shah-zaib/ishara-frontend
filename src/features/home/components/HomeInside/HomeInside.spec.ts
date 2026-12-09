import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { PROJECT_PARTS } from '@/core/constants/project'
import HomeInside from './HomeInside.vue'

describe('HomeInside', () => {
  const wrapper = mount(HomeInside)

  it('is the #inside section with its heading', () => {
    expect(wrapper.find('section#inside').exists()).toBe(true)
    expect(wrapper.find('h2').text()).toBe('Our own dataset, our own model.')
  })

  it('shows the hand illustration with its caption', () => {
    expect(wrapper.find('figure svg').exists()).toBe(true)
    expect(wrapper.find('figcaption').text()).toContain('reduced to points')
  })

  it('lists the three project parts in order', () => {
    expect(wrapper.findAll('ol li h3').map((h) => h.text())).toEqual(PROJECT_PARTS.map((part) => part.title))
  })

  it('says the dataset is verified, without a scope note', () => {
    expect(wrapper.text()).toContain('Our dataset is verified by professional signers.')
    expect(wrapper.text()).not.toContain('Scope.')
  })
})
