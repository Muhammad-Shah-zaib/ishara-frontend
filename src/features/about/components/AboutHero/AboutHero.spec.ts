import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import AboutHero from './AboutHero.vue'

describe('AboutHero', () => {
  const wrapper = mount(AboutHero)

  it('has the page headline as the only h1', () => {
    expect(wrapper.findAll('h1')).toHaveLength(1)
    expect(wrapper.find('h1').text()).toBe('Built by students, checked by interpreters.')
  })

  it('explains the hand illustration', () => {
    expect(wrapper.find('figure svg').exists()).toBe(true)
    expect(wrapper.find('figcaption').text()).toContain('reduced to points')
  })
})
