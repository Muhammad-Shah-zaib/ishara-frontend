import { afterEach, describe, expect, it, vi } from 'vitest'
import { API_URL } from '../client'
import { openSocket } from '../socket'

describe('openSocket', () => {
  afterEach(() => vi.unstubAllGlobals())

  it('renews the session first, then opens a socket on the API host', async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response('{}', { status: 200 }))
    const WebSocketMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)
    vi.stubGlobal('WebSocket', WebSocketMock)

    await openSocket('/translate/ws')

    expect(fetchMock).toHaveBeenCalledWith(`${API_URL}/auth/me`, expect.anything())
    expect(WebSocketMock).toHaveBeenCalledWith(`${API_URL.replace(/^http/, 'ws')}/translate/ws`)
  })
})
