import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { formatTime } from '../utils/formatTime'

export interface TranscriptEntry {
  id: number
  /** Seconds since the session started. */
  time: number
  text: string
}

export interface CurrentLine {
  time: number
  text: string
}

export const useTranscriptStore = defineStore('transcript', () => {
  const entries = ref<TranscriptEntry[]>([])
  const current = ref<CurrentLine | null>(null)
  let nextId = 1

  const hasContent = computed(() => entries.value.length > 0 || current.value !== null)

  /** Plain-text export: one "mm:ss  sentence" line per entry, current line last. */
  const asText = computed(() => {
    const lines = entries.value.map((entry) => `${formatTime(entry.time)}  ${entry.text}`)
    if (current.value) lines.push(`${formatTime(current.value.time)}  ${current.value.text}`)
    return lines.join('\n')
  })

  /** A new sentence becomes the current line; the previous one moves into the list. */
  function addSentence(text: string, time: number) {
    if (current.value) entries.value.push({ id: nextId++, ...current.value })
    current.value = { time, text }
  }

  function clear() {
    entries.value = []
    current.value = null
  }

  return { entries, current, hasContent, asText, addSentence, clear }
})
