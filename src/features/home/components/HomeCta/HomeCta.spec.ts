import { mount, RouterLinkStub } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import HomeCta from './HomeCta.vue'

describe('HomeCta', () => {
  it('invites people to start translating', () => {
    const wrapper = mount(HomeCta, { global: { stubs: { RouterLink: RouterLinkStub } } })

    expect(wrapper.find('h2').text()).toBe('Ready to try it?')
    expect(wrapper.findComponent(RouterLinkStub).props('to')).toBe('/translate')
  })
})
