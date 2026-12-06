import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import BaseDrawer from './BaseDrawer.vue'

function mountDrawer(open: boolean) {
  return mount(BaseDrawer, {
    props: { open, title: 'Settings' },
    slots: { default: '<a href="/a">First</a>' },
    global: { stubs: { teleport: true } },
    attachTo: document.body,
  })
}

describe('BaseDrawer', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('is a labelled dialog holding its slot', () => {
    const wrapper = mountDrawer(true)
    const dialog = wrapper.find('[role="dialog"]')

    expect(dialog.attributes('aria-modal')).toBe('true')
    expect(wrapper.find(`#${dialog.attributes('aria-labelledby')}`).text()).toBe('Settings')
    expect(dialog.text()).toContain('First')
  })

  it('is inert and slid away while closed', () => {
    const wrapper = mountDrawer(false)

    expect(wrapper.find('[inert]').exists()).toBe(true)
    expect(wrapper.find('[role="dialog"]').classes()).toContain('-translate-x-full')
  })

  it('closes on the close button, the backdrop and Escape', async () => {
    const wrapper = mountDrawer(true)

    await wrapper.find('button[aria-label="Close menu"]').trigger('click')
    await wrapper.find('[data-test="drawer-backdrop"]').trigger('click')
    await wrapper.find('[role="dialog"]').trigger('keydown', { key: 'Escape' })

    expect(wrapper.emitted('close')).toHaveLength(3)
  })

  it('moves focus into the panel when it opens', async () => {
    const wrapper = mountDrawer(false)

    await wrapper.setProps({ open: true })
    await new Promise((resolve) => setTimeout(resolve))

    expect(document.activeElement?.getAttribute('aria-label')).toBe('Close menu')
    wrapper.unmount()
  })
})
