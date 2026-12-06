import { mount, RouterLinkStub } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import AboutCta from './AboutCta.vue'

describe('AboutCta', () => {
  it('links to Translate and back to Home', () => {
    const wrapper = mount(AboutCta, { global: { stubs: { RouterLink: RouterLinkStub } } })
    const targets = wrapper.findAllComponents(RouterLinkStub).map((link) => link.props('to'))

    expect(wrapper.find('h2').text()).toBe('See it for yourself.')
    expect(targets).toEqual(['/translate', '/home'])
  })
})
