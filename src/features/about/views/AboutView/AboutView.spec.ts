import { mount, RouterLinkStub } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { PROJECT_PARTS } from '@/core/constants/project'
import AboutView from './AboutView.vue'

describe('AboutView', () => {
  const wrapper = mount(AboutView, { global: { stubs: { RouterLink: RouterLinkStub } } })

  it('opens with the hero headline', () => {
    expect(wrapper.find('h1').text()).toBe('Built by students, checked by interpreters.')
  })

  it('has the three numbered sections in order', () => {
    const eyebrows = wrapper
      .findAll('p')
      .map((p) => p.text())
      .filter((text) => /^0\d · /.test(text))

    expect(eyebrows).toEqual([
      "01 · What we're building",
      '02 · Built with interpreters',
      '03 · The team',
    ])
  })

  it('lists the same three project parts as the home page, and no deep technical detail', () => {
    const items = wrapper.find('ol').findAll('h3').map((h) => h.text())

    expect(items).toEqual(PROJECT_PARTS.map((part) => part.title))
    expect(wrapper.text()).not.toContain('mBART')
  })

  it('introduces the three team members', () => {
    expect(wrapper.findAll('ul li h3').map((h) => h.text())).toEqual([
      'Muhammad Shahzaib',
      'Huda Noor',
      'Quratulain Azhar',
    ])
  })

  it('still ends with the "See it for yourself." call to action linking to Translate and Home', () => {
    expect(wrapper.text()).toContain('See it for yourself.')
    const links = wrapper.findAllComponents(RouterLinkStub).map((link) => link.props('to'))

    expect(links).toContain('/translate')
    expect(links).toContain('/home')
  })
})
