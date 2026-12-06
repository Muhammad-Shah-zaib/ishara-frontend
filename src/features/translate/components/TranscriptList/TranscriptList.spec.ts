import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import TranscriptList from './TranscriptList.vue'

describe('TranscriptList', () => {
  it('tells the user subtitles will appear when the list is empty', () => {
    const wrapper = mount(TranscriptList, { props: { entries: [] } })

    expect(wrapper.text()).toBe('Subtitles will appear here as you sign.')
    expect(wrapper.find('ul').exists()).toBe(false)
  })

  it('lists each entry with its timestamp, in order', () => {
    const wrapper = mount(TranscriptList, {
      props: { entries: [{ id: 1, time: 4, text: 'Hello.' }, { id: 2, time: 65, text: 'Thank you.' }] },
    })

    expect(wrapper.findAll('li').map((li) => li.text())).toEqual(['00:04Hello.', '01:05Thank you.'])
  })
})
