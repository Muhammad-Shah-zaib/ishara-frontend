import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { ACKNOWLEDGEMENTS } from '../../constants/aboutContent'
import AboutThanks from './AboutThanks.vue'

describe('AboutThanks', () => {
  const wrapper = mount(AboutThanks)

  it('has the thanks heading', () => {
    expect(wrapper.find('h2').text()).toBe('Acknowledgements')
  })

  it('thanks everyone in the acknowledgements', () => {
    expect(wrapper.findAll('article h3').map((h) => h.text())).toEqual(ACKNOWLEDGEMENTS.map((item) => item.title))
  })

  it('thanks the supervisor first', () => {
    expect(wrapper.find('article h3').text()).toBe('Dr Neelma Naz')
  })

  it('shows every acknowledgement as a card in a two-column grid, with no numbers', () => {
    expect(wrapper.findAll('.md\\:grid-cols-2 > article.card')).toHaveLength(ACKNOWLEDGEMENTS.length)
    expect(wrapper.text()).not.toMatch(/\d{2} \/ \d{2}/)
  })

  it('does not claim the signers are Deaf', () => {
    expect(wrapper.text()).not.toContain('Deaf signers')
  })
})
