import { API_URL, apiRequest } from './client'

/**
 * Opens a WebSocket to the API: wss:// when the API is https://.
 *
 * The server checks the access cookie once, at the handshake, so `/auth/me` runs first:
 * it renews an expired cookie through the client's usual refresh.
 */
export async function openSocket(path: string): Promise<WebSocket> {
  await apiRequest('/auth/me')
  return new WebSocket(`${API_URL.replace(/^http/, 'ws')}${path}`)
}
