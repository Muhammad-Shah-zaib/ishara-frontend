import { mount, RouterLinkStub } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { DEMO_VIDEO } from '@/core/constants/media'
import HomeView from './HomeView.vue'

describe('HomeView', () => {
  const wrapper = mount(HomeView, { global: { stubs: { RouterLink: RouterLinkStub } } })

  it('renders the hero headline', () => {
    expect(wrapper.find('h1').text()).toContain('Sign it.')
    expect(wrapper.find('h1').text()).toContain('Read it instantly.')
  })

  it('has a "Why we built it" link that targets the why section', () => {
    const link = wrapper.find('a[href="#why"]')

    expect(link.exists()).toBe(true)
    expect(wrapper.find('#why').exists()).toBe(true)
  })

  it('plays the demo clip in the hero with its subtitle', () => {
    expect(wrapper.find('video').attributes('src')).toBe(DEMO_VIDEO.src)
    expect(wrapper.text()).toContain(DEMO_VIDEO.caption)
  })

  it('explains the pipeline beside the clip, without a LIVE label', () => {
    expect(wrapper.text()).toContain('How it works')
    for (const title of ['Camera', 'Pose', 'Model', 'Subtitles']) expect(wrapper.text()).toContain(title)
    expect(wrapper.find('[aria-live]').text()).toBe(DEMO_VIDEO.caption)
  })

  it('states the mission, with the key figures and a link to About', () => {
    expect(wrapper.find('#why h2').text()).toBe('Understood, without an interpreter.')
    expect(wrapper.findAll('#why article p:first-child').slice(0, 3).map((p) => p.text())).toEqual(['10 million', '250,000', '22'])
    expect(wrapper.findAllComponents(RouterLinkStub).map((link) => link.props('to'))).toContain('/about')
  })

  it('explains what is inside Ishara after the mission', () => {
    expect(wrapper.find('#why ~ #inside').exists()).toBe(true)
    expect(wrapper.find('#inside h2').text()).toBe('Our own dataset, our own model.')
  })

  it('gives tips, then answers questions in the #faq section', () => {
    expect(wrapper.text()).toContain('Get the best results.')
    expect(wrapper.find('#faq button[aria-expanded]').exists()).toBe(true)
  })

  it('shows who it is for and ends with a call to try it', () => {
    expect(wrapper.text()).toContain("Who it's for")
    expect(wrapper.text()).toContain('Ready to try it?')
    expect(wrapper.findAllComponents(RouterLinkStub).map((link) => link.props('to'))).toContain('/translate')
  })
})
