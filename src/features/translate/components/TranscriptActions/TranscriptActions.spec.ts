import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import TranscriptActions from './TranscriptActions.vue'

const button = (wrapper: ReturnType<typeof mount>, text: string) =>
  wrapper.findAll('button').find((b) => b.text() === text)!

describe('TranscriptActions', () => {
  it('emits download and clear', async () => {
    const wrapper = mount(TranscriptActions, { props: { disabled: false } })

    await button(wrapper, 'Download .txt').trigger('click')
    await button(wrapper, 'Clear').trigger('click')

    expect(wrapper.emitted('download')).toHaveLength(1)
    expect(wrapper.emitted('clear')).toHaveLength(1)
  })

  it('disables both buttons when there is nothing to act on', () => {
    const wrapper = mount(TranscriptActions, { props: { disabled: true } })

    expect(wrapper.findAll('button').every((b) => b.attributes('disabled') !== undefined)).toBe(true)
  })
})
