import { createPinia } from 'pinia'
import { mount, RouterLinkStub } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import PrimaryLayout from './PrimaryLayout.vue'

describe('PrimaryLayout', () => {
  it('wraps the page in the header, main content and footer', () => {
    const wrapper = mount(PrimaryLayout, {
      slots: { default: '<p>Page body</p>' },
      global: { plugins: [createPinia()], stubs: { RouterLink: RouterLinkStub, RouterView: true } },
    })

    expect(wrapper.find('header').exists()).toBe(true)
    expect(wrapper.find('main').text()).toContain('Page body')
    expect(wrapper.find('footer').exists()).toBe(true)
  })
})
