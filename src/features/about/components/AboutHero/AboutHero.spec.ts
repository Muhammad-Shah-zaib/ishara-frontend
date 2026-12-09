import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { APP_NAME } from '@/core/constants/app'
import AboutHero from './AboutHero.vue'

describe('AboutHero', () => {
  const wrapper = mount(AboutHero)

  it('has the page headline as the only h1', () => {
    expect(wrapper.findAll('h1')).toHaveLength(1)
    expect(wrapper.find('h1').text()).toBe(`The people behind ${APP_NAME}.`)
  })

  it('shows the team beside the text', () => {
    expect(wrapper.findAll('ul li h3')).toHaveLength(4)
  })

  it('says what Raabta AI is and why we built it', () => {
    expect(wrapper.text()).toContain('Pakistani Sign Language to Urdu')
    expect(wrapper.text()).toContain('without waiting for an interpreter')
  })
})
