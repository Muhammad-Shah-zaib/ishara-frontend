import { mount, RouterLinkStub } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import SettingsNav from './SettingsNav.vue'

describe('SettingsNav', () => {
  const wrapper = mount(SettingsNav, {
    props: { active: 'password' },
    global: { stubs: { RouterLink: RouterLinkStub } },
  })
  const links = wrapper.findAllComponents(RouterLinkStub)

  it('links to each section by its own path', () => {
    expect(links.map((link) => [link.text(), link.props('to')])).toEqual([
      ['Account details', '/settings/account'],
      ['Password', '/settings/password'],
    ])
  })

  it('marks only the active section as the current page', () => {
    expect(links.map((link) => link.attributes('aria-current'))).toEqual([undefined, 'page'])
  })
})
