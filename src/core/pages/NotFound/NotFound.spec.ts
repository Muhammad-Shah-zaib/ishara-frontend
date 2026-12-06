import { mount, RouterLinkStub } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import NotFound from './NotFound.vue'

describe('NotFound', () => {
  const wrapper = mount(NotFound, { global: { stubs: { RouterLink: RouterLinkStub } } })

  it('says the page was not found', () => {
    expect(wrapper.find('h1').text()).toBe('Page not found.')
  })

  it('links back to home', () => {
    expect(wrapper.findComponent(RouterLinkStub).props('to')).toBe('/home')
  })
})
