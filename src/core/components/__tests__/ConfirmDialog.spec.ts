import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import ConfirmDialog from '../ConfirmDialog.vue'

const mountDialog = (props: Partial<InstanceType<typeof ConfirmDialog>['$props']> = {}) =>
  mount(ConfirmDialog, {
    props: { open: true, title: 'Log out?', message: 'Sure?', confirmLabel: 'Log out', ...props },
    global: { stubs: { teleport: true } },
    attachTo: document.body,
  })

describe('ConfirmDialog', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('renders nothing while closed', () => {
    expect(mountDialog({ open: false }).find('[role="alertdialog"]').exists()).toBe(false)
  })

  it('shows an accessible alert dialog with the title and message', () => {
    const dialog = mountDialog().find('[role="alertdialog"]')

    expect(dialog.attributes('aria-modal')).toBe('true')
    expect(document.getElementById(dialog.attributes('aria-labelledby')!)?.textContent).toBe('Log out?')
    expect(document.getElementById(dialog.attributes('aria-describedby')!)?.textContent).toBe('Sure?')
  })

  it('emits confirm from the confirm button', async () => {
    const wrapper = mountDialog()

    await wrapper.find('[data-test="confirm-accept"]').trigger('click')

    expect(wrapper.find('[data-test="confirm-accept"]').text()).toBe('Log out')
    expect(wrapper.emitted('confirm')).toHaveLength(1)
    expect(wrapper.emitted('cancel')).toBeUndefined()
  })

  it('cancels from the cancel button, Escape and the backdrop', async () => {
    const wrapper = mountDialog()

    await wrapper.find('[data-test="confirm-cancel"]').trigger('click')
    await wrapper.find('[role="alertdialog"]').trigger('keydown', { key: 'Escape' })
    await wrapper.find('[data-test="confirm-backdrop"]').trigger('click')

    expect(wrapper.emitted('cancel')).toHaveLength(3)
  })

  it('does not cancel when clicking inside the panel', async () => {
    const wrapper = mountDialog()

    await wrapper.find('h2').trigger('click')

    expect(wrapper.emitted('cancel')).toBeUndefined()
  })

  it('moves focus to Cancel when it opens', async () => {
    const wrapper = mountDialog({ open: false })

    await wrapper.setProps({ open: true })
    await wrapper.vm.$nextTick()

    expect(document.activeElement).toBe(wrapper.find('[data-test="confirm-cancel"]').element)
  })

  it('disables both buttons and ignores cancel while pending', async () => {
    const wrapper = mountDialog({ pending: true })

    expect(wrapper.find('[data-test="confirm-cancel"]').attributes('disabled')).toBeDefined()
    expect(wrapper.find('[data-test="confirm-accept"]').attributes('disabled')).toBeDefined()
    await wrapper.find('[data-test="confirm-backdrop"]').trigger('click')
    expect(wrapper.emitted('cancel')).toBeUndefined()
  })
})
