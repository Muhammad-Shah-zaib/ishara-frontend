import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { TEAM } from '../../constants/aboutContent'
import AboutTeam from './AboutTeam.vue'

describe('AboutTeam', () => {
  const wrapper = mount(AboutTeam)

  it('lists every team member by name', () => {
    expect(wrapper.findAll('li h3').map((h) => h.text())).toEqual(TEAM.map((member) => member.name))
  })

  it('shows initials that screen readers skip', () => {
    const badges = wrapper.findAll('li span')

    expect(badges.map((badge) => badge.text())).toEqual(TEAM.map((member) => member.initials))
    expect(badges.every((badge) => badge.attributes('aria-hidden') === 'true')).toBe(true)
  })
})
