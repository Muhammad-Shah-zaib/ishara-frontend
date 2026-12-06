import { mount, RouterLinkStub } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it } from 'vitest'
import { APP_TAGLINE } from '@/core/constants/app'
import { useSessionStore } from '@/core/stores/sessionStore'
import type { User } from '@/core/types/user'
import PrimaryFooter from './PrimaryFooter.vue'

const user = { id: '1', email: 'ali@example.com', profile: { display_name: 'Ali' } } as User

// The text links in the footer nav (everything except the logo).
const footerLinks = () =>
  mount(PrimaryFooter, { global: { stubs: { RouterLink: RouterLinkStub } } })
    .findAllComponents(RouterLinkStub)
    .filter((link) => link.attributes('aria-label') === undefined)
    .map((link) => [link.text(), link.props('to')])

describe('PrimaryFooter', () => {
  beforeEach(() => setActivePinia(createPinia()))

  it('shows the tagline and a logo that links home', () => {
    const wrapper = mount(PrimaryFooter, { global: { stubs: { RouterLink: RouterLinkStub } } })

    expect(wrapper.text()).toContain(APP_TAGLINE)
    expect(wrapper.find('a[aria-label="ishara home"]').exists()).toBe(true)
  })

  it('offers About us and Log in to a guest', () => {
    expect(footerLinks()).toEqual([
      ['About us', '/about'],
      ['FAQ', '/home#faq'],
      ['Log in', '/login'],
    ])
  })

  it('offers About us and Translate when logged in', () => {
    useSessionStore().user = user

    expect(footerLinks()).toEqual([
      ['About us', '/about'],
      ['FAQ', '/home#faq'],
      ['Translate', '/translate'],
    ])
  })
})
