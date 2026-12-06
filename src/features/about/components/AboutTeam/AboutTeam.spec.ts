import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { TEAM } from '../../constants/aboutContent'
import AboutTeam from './AboutTeam.vue'

describe('AboutTeam', () => {
  const wrapper = mount(AboutTeam)
  const cards = wrapper.findAll('li')

  it('is a labelled list with no section heading of its own', () => {
    expect(wrapper.find('ul').attributes('aria-label')).toBe('The team')
    expect(wrapper.find('h2').exists()).toBe(false)
  })

  it('keeps the exact order: supervisor, Quratulain, Huda, Shahzaib', () => {
    expect(wrapper.findAll('li h3').map((h) => h.text())).toEqual([
      'Dr Neelma Naz',
      'Quratulain Azhar',
      'Huda Noor',
      'Muhammad Shahzaib',
    ])
  })

  it('draws only the supervisor card in the primary colour, labelled Supervisor', () => {
    expect(cards.map((card) => card.classes('bg-primary'))).toEqual([true, false, false, false])
    expect(cards[0]!.text()).toContain('Supervisor')
  })

  it('shows initials that screen readers skip', () => {
    const badges = wrapper.findAll('li span')

    expect(badges.map((badge) => badge.text())).toEqual(TEAM.map((member) => member.initials))
    expect(badges.every((badge) => badge.attributes('aria-hidden') === 'true')).toBe(true)
  })

  it('renders only the roles and links that are set', () => {
    const roles = TEAM.filter((member) => member.role).length
    const links = TEAM.reduce((count, member) => count + (member.links?.length ?? 0), 0)

    expect(wrapper.findAll('li h3 + p')).toHaveLength(roles)
    expect(wrapper.findAll('li a')).toHaveLength(links)
  })
})
