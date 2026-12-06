import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { PROJECT_PARTS } from '@/core/constants/project'
import AboutBuilding from './AboutBuilding.vue'

describe('AboutBuilding', () => {
  const wrapper = mount(AboutBuilding)

  it('lists every part of the project in order', () => {
    expect(wrapper.findAll('li h3').map((h) => h.text())).toEqual(PROJECT_PARTS.map((part) => part.title))
  })

  it('states that translation only goes from PSL to Urdu', () => {
    expect(wrapper.text()).toContain('Pakistani Sign Language to Urdu')
  })
})
