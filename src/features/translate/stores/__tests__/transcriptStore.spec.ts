import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it } from 'vitest'
import { useTranscriptStore } from '../transcriptStore'

describe('transcriptStore', () => {
  beforeEach(() => setActivePinia(createPinia()))

  it('starts empty', () => {
    const store = useTranscriptStore()

    expect(store.hasContent).toBe(false)
    expect(store.asText).toBe('')
  })

  it('makes each new sentence the current line and moves the previous one into the list', () => {
    const store = useTranscriptStore()
    store.addSentence('Hello.', 4)
    store.addSentence('How are you?', 9)

    expect(store.entries).toEqual([{ id: 1, time: 4, text: 'Hello.' }])
    expect(store.current).toEqual({ time: 9, text: 'How are you?' })
  })

  it('exports entries and the current line as timestamped text', () => {
    const store = useTranscriptStore()
    store.addSentence('Hello.', 4)
    store.addSentence('I am going to the hospital tomorrow.', 21)

    const lines = store.asText.split('\n')
    expect(lines[0]).toBe('00:04  Hello.')
    expect(lines.at(-1)).toBe('00:21  I am going to the hospital tomorrow.')
  })

  it('clear() removes everything', () => {
    const store = useTranscriptStore()
    store.addSentence('Hello.', 4)
    store.addSentence('How are you?', 9)

    store.clear()

    expect(store.entries).toEqual([])
    expect(store.current).toBeNull()
    expect(store.hasContent).toBe(false)
  })
})
