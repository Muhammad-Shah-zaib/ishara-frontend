import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import TranslateIntro from './TranslateIntro.vue'

describe('TranslateIntro', () => {
  it('has the page title and instructions', () => {
    const wrapper = mount(TranslateIntro, { props: { modelConnected: true } })

    expect(wrapper.find('h1').text()).toBe('Translate')
    expect(wrapper.text()).toContain('Sign in front of your camera')
  })

  it('passes the model connection to the status', async () => {
    const wrapper = mount(TranslateIntro, { props: { modelConnected: false } })
    expect(wrapper.text()).toContain('Model offline')

    await wrapper.setProps({ modelConnected: true })
    expect(wrapper.text()).toContain('Model connected')
  })
})
