import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { AUDIENCES } from '@/core/constants/project'
import HomeAudience from './HomeAudience.vue'

describe('HomeAudience', () => {
  it('shows a card for each audience', () => {
    const wrapper = mount(HomeAudience)

    expect(wrapper.text()).toContain("Who it's for")
    expect(wrapper.findAll('article h3').map((h) => h.text())).toEqual(AUDIENCES.map((a) => a.title))
  })
})
