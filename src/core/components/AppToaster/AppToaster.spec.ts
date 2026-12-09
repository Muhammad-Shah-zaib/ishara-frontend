import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { toast } from 'vue-sonner'
import { APP_CONFIG } from '@/core/constants/config'
import AppToaster from './AppToaster.vue'

describe('AppToaster', () => {
  afterEach(() => {
    toast.dismiss()
  })

  it('shows a success toast with the Raabta AI styling', async () => {
    const wrapper = mount(AppToaster, { attachTo: document.body })

    toast.success('Name updated.')
    await flushPromises()

    const item = wrapper.find('[data-sonner-toast]')
    expect(item.text()).toContain('Name updated.')
    expect(item.classes()).toContain('bg-surface-input')
    expect(wrapper.find('[data-sonner-toaster]').attributes('data-y-position')).toBe('top')
    expect(wrapper.find('[data-sonner-toaster]').attributes('data-x-position')).toBe('right')
    expect(APP_CONFIG.toast.position).toBe('top-right')
    wrapper.unmount()
  })
})
